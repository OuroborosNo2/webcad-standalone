var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import { AcDbOpenDatabaseError } from '@mlightcad/data-model';
import { AcTrFontLoader } from '@mlightcad/three-renderer';
import { eventBus } from '../editor';
var lastFontLoadStats = null;
/** Returns timing from the most recent {@link AcApFontLoader.load} call. */
export function getLastFontLoadStats() {
    return lastFontLoadStats ? __assign({}, lastFontLoadStats) : null;
}
function isMeshFontInfo(info) {
    var _a, _b;
    var type = String((_a = info.type) !== null && _a !== void 0 ? _a : '').toLowerCase();
    if (type === 'mesh' || type === 'ttf' || type === 'otf' || type === 'woff') {
        return true;
    }
    var file = String((_b = info.file) !== null && _b !== void 0 ? _b : '').toLowerCase();
    return (file.endsWith('.ttf') ||
        file.endsWith('.otf') ||
        file.endsWith('.woff') ||
        file.endsWith('.woff2'));
}
/**
 * Viewer-side font loader for explicit loads (default fonts, missing-font UI).
 *
 * Drawing open no longer collects or awaits fonts in data-model. Text entities
 * load faces on demand via {@link FontManager.lazyFontLoading}. This class is
 * still used for {@link AcApDocManager.loadFonts} /
 * {@link AcApDocManager.loadDefaultFonts}.
 *
 * Mesh/TTF/WOFF fonts (e.g. `simsun.woff`) are expensive to re-parse from
 * IndexedDB. When {@link deferMeshFonts} is true and a load mixes SHX with
 * mesh fonts, SHX is awaited first and mesh continues in the background.
 * Mesh-only loads always await so callers like
 * {@link AcApFontUtil.ensureDrawingFontLoaded} see a ready face.
 *
 * @example
 * ```typescript
 * const fontLoader = new AcApFontLoader();
 * await fontLoader.load(['Arial', 'SimSun']);
 * ```
 */
var AcApFontLoader = /** @class */ (function () {
    /**
     * Creates a new font loader instance.
     */
    function AcApFontLoader() {
        /**
         * When true (default), mixed SHX+mesh {@link load} calls await only SHX;
         * mesh fonts continue in the background. Mesh-only loads still await.
         */
        this.deferMeshFonts = true;
        /** Serialize overlapping loads (init defaults vs UI loads) to avoid double-parse. */
        this._loadChain = Promise.resolve();
        this._loader = new AcTrFontLoader();
    }
    Object.defineProperty(AcApFontLoader.prototype, "baseUrl", {
        /**
         * Base URL to load fonts
         */
        get: function () {
            return this._loader.baseUrl;
        },
        set: function (value) {
            this._loader.baseUrl = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApFontLoader.prototype, "avaiableFonts", {
        /**
         * Available fonts already fetched into the underlying loader cache.
         */
        get: function () {
            return this._loader.avaiableFonts;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Fetches available font metadata from the font repository.
     */
    AcApFontLoader.prototype.getAvaiableFonts = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this._loader.getAvailableFonts()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    /**
     * Loads the given font names. With {@link deferMeshFonts}, mixed SHX+mesh
     * loads await SHX first; mesh-only loads always await.
     */
    AcApFontLoader.prototype.load = function (fontNames) {
        return __awaiter(this, void 0, void 0, function () {
            var run, result;
            var _this = this;
            return __generator(this, function (_a) {
                run = function () { return _this.loadInternal(fontNames); };
                result = this._loadChain.then(run, run);
                this._loadChain = result.then(function () { return undefined; }, function () { return undefined; });
                return [2 /*return*/, result];
            });
        });
    };
    AcApFontLoader.prototype.loadInternal = function (fontNames) {
        return __awaiter(this, void 0, void 0, function () {
            var totalStartedAt, loadStatus, criticalFonts, deferredFonts, metaMs, criticalLoadMs, deferredLoadMs, metaStartedAt, available, byName, available_1, available_1_1, info, _a, _b, name_1, fontNames_1, fontNames_1_1, raw, key, info, shouldDeferMesh, criticalStartedAt, _c, deferredStartedAt, deferredStatus, stats_1, deferredStartedAt_1, error_1;
            var e_1, _d, e_2, _e, e_3, _f;
            var _this = this;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        totalStartedAt = performance.now();
                        loadStatus = [];
                        criticalFonts = [];
                        deferredFonts = [];
                        metaMs = 0;
                        criticalLoadMs = 0;
                        deferredLoadMs = 0;
                        _g.label = 1;
                    case 1:
                        _g.trys.push([1, 9, , 10]);
                        metaStartedAt = performance.now();
                        return [4 /*yield*/, this._loader.getAvailableFonts()];
                    case 2:
                        available = _g.sent();
                        metaMs = performance.now() - metaStartedAt;
                        byName = new Map();
                        try {
                            for (available_1 = __values(available), available_1_1 = available_1.next(); !available_1_1.done; available_1_1 = available_1.next()) {
                                info = available_1_1.value;
                                try {
                                    for (_a = (e_2 = void 0, __values(info.name)), _b = _a.next(); !_b.done; _b = _a.next()) {
                                        name_1 = _b.value;
                                        byName.set(name_1.toLowerCase(), info);
                                    }
                                }
                                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                                finally {
                                    try {
                                        if (_b && !_b.done && (_e = _a.return)) _e.call(_a);
                                    }
                                    finally { if (e_2) throw e_2.error; }
                                }
                            }
                        }
                        catch (e_1_1) { e_1 = { error: e_1_1 }; }
                        finally {
                            try {
                                if (available_1_1 && !available_1_1.done && (_d = available_1.return)) _d.call(available_1);
                            }
                            finally { if (e_1) throw e_1.error; }
                        }
                        try {
                            for (fontNames_1 = __values(fontNames), fontNames_1_1 = fontNames_1.next(); !fontNames_1_1.done; fontNames_1_1 = fontNames_1.next()) {
                                raw = fontNames_1_1.value;
                                key = raw.toLowerCase();
                                info = byName.get(key);
                                if (this.deferMeshFonts && info && isMeshFontInfo(info)) {
                                    deferredFonts.push(raw);
                                }
                                else {
                                    criticalFonts.push(raw);
                                }
                            }
                        }
                        catch (e_3_1) { e_3 = { error: e_3_1 }; }
                        finally {
                            try {
                                if (fontNames_1_1 && !fontNames_1_1.done && (_f = fontNames_1.return)) _f.call(fontNames_1);
                            }
                            finally { if (e_3) throw e_3.error; }
                        }
                        shouldDeferMesh = this.deferMeshFonts &&
                            deferredFonts.length > 0 &&
                            criticalFonts.length > 0;
                        criticalStartedAt = performance.now();
                        if (!(criticalFonts.length > 0)) return [3 /*break*/, 4];
                        return [4 /*yield*/, this._loader.load(criticalFonts)];
                    case 3:
                        _c = _g.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        _c = [];
                        _g.label = 5;
                    case 5:
                        loadStatus = _c;
                        criticalLoadMs = performance.now() - criticalStartedAt;
                        if (!(deferredFonts.length > 0 && !shouldDeferMesh)) return [3 /*break*/, 7];
                        deferredStartedAt = performance.now();
                        return [4 /*yield*/, this._loader.load(deferredFonts)];
                    case 6:
                        deferredStatus = _g.sent();
                        deferredLoadMs = performance.now() - deferredStartedAt;
                        loadStatus = __spreadArray(__spreadArray([], __read(loadStatus), false), __read(deferredStatus), false);
                        return [3 /*break*/, 8];
                    case 7:
                        if (shouldDeferMesh) {
                            // Still in flight when load() resolves; null until the callback fills it in.
                            deferredLoadMs = null;
                        }
                        _g.label = 8;
                    case 8:
                        stats_1 = {
                            fontCount: fontNames.length,
                            criticalFonts: __spreadArray([], __read(criticalFonts), false),
                            deferredFonts: __spreadArray([], __read(deferredFonts), false),
                            metaMs: metaMs,
                            criticalLoadMs: criticalLoadMs,
                            deferredLoadMs: deferredLoadMs,
                            deferred: shouldDeferMesh,
                            totalMs: performance.now() - totalStartedAt
                        };
                        lastFontLoadStats = stats_1;
                        if (shouldDeferMesh && deferredFonts.length > 0) {
                            deferredStartedAt_1 = performance.now();
                            void this._loader.load(deferredFonts).then(function (status) {
                                if (lastFontLoadStats === stats_1) {
                                    stats_1.deferredLoadMs = performance.now() - deferredStartedAt_1;
                                }
                                _this.emitPartialFailures(status);
                            }, function (error) {
                                if (lastFontLoadStats === stats_1) {
                                    stats_1.deferredLoadMs = performance.now() - deferredStartedAt_1;
                                }
                                logDeferredFontError(error);
                            });
                        }
                        return [3 /*break*/, 10];
                    case 9:
                        error_1 = _g.sent();
                        throw new AcDbOpenDatabaseError(error_1 instanceof Error ? error_1.message : String(error_1), 'font_load_failed', { cause: error_1 });
                    case 10:
                        this.emitPartialFailures(loadStatus);
                        return [2 /*return*/];
                }
            });
        });
    };
    AcApFontLoader.prototype.emitPartialFailures = function (loadStatus) {
        var fontsNotFound = [];
        var fontsNotLoaded = [];
        loadStatus.forEach(function (item) {
            if (item.status === 'NotFound') {
                fontsNotFound.push(item.fontName);
            }
            else if (item.status === 'FailedToLoad') {
                fontsNotLoaded.push({
                    fontName: item.fontName,
                    url: item.url
                });
            }
        });
        if (fontsNotFound.length > 0) {
            eventBus.emit('fonts-not-found', {
                fonts: fontsNotFound
            });
        }
        if (fontsNotLoaded.length > 0) {
            eventBus.emit('fonts-not-loaded', {
                fonts: fontsNotLoaded
            });
        }
    };
    return AcApFontLoader;
}());
export { AcApFontLoader };
function logDeferredFontError(error) {
    console.warn('[AcApFontLoader] Deferred mesh font load failed; text may use SHX fallbacks.', error);
}
//# sourceMappingURL=AcApFontLoader.js.map