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
import { createDefaultColorSettings, FontManager, UnifiedRenderer } from '@mlightcad/mtext-renderer';
import { cadInlineMetrics } from '../util/AcTrMTextInlineMetrics';
import { resolveCadFontAlias } from '../util/AcTrCadFontAlias';
import { legacyCjkTrackingProbe, fitLegacyCjkTracking } from '../util/AcTrLegacyCjkTracking';
import { AcTrSubEntityTraitsUtil } from '../util';
import { cadFormattedPaddingProbe, fitCadFormattedPadding, hasLeadingCadNumberWhitespace, fitLeadingCadNumberWhitespace, fitUnbrokenCadIdentifier, canFitTrailingCadPunctuation, fitTrailingCadPunctuation, isUnbrokenCadIdentifier } from '../util/AcTrMTextWordLayout';
var AcTrMTextStyleManager = /** @class */ (function () {
    function AcTrMTextStyleManager(styeManager) {
        this.unsupportedTextStyles = {};
        this._styleManager = styeManager;
    }
    AcTrMTextStyleManager.prototype.getMeshBasicMaterial = function (traits) {
        var entityTraits = AcTrSubEntityTraitsUtil.createTraitsForMText(traits, this._styleManager.currentBackgroundColor);
        // Route MText glyph fills through the dedicated helper so their
        // linework-tier `drawOrder` semantics stay explicit even though
        // they are rasterized as meshes.
        return this._styleManager.getMTextFillMaterial(entityTraits);
    };
    AcTrMTextStyleManager.prototype.getLineBasicMaterial = function (traits) {
        var entityTraits = AcTrSubEntityTraitsUtil.createTraitsForMText(traits, this._styleManager.currentBackgroundColor);
        return this._styleManager.getLineMaterial(entityTraits, true);
    };
    return AcTrMTextStyleManager;
}());
/**
 * Singleton class for managing MText rendering using WebWorkerRenderer
 */
var AcTrMTextRenderer = /** @class */ (function () {
    function AcTrMTextRenderer() {
        // Do nothing for now
    }
    /**
     * Get the singleton instance of AcTrMTextRenderer
     */
    AcTrMTextRenderer.getInstance = function () {
        if (!AcTrMTextRenderer._instance) {
            AcTrMTextRenderer._instance = new AcTrMTextRenderer();
        }
        return AcTrMTextRenderer._instance;
    };
    /**
     * Override text renderer's default style manager with cad-viewer's style manager so
     * that cad-viewer's style manager can manage materials used by texts too.
     * @param value - New style manager
     */
    AcTrMTextRenderer.prototype.overrideStyleManager = function (value) {
        this._styleManager = value;
        // Apply immediately when the unified renderer already exists (e.g. re-init
        // or late override). Otherwise reconstruct would keep DefaultStyleManager
        // materials without `isForeground` tracking.
        if (this._renderer) {
            var styleManager = new AcTrMTextStyleManager(value);
            this._renderer.setStyleManager(styleManager);
        }
    };
    /**
     * Set URL to load fonts
     * @param value - URL to load fonts
     */
    AcTrMTextRenderer.prototype.setFontUrl = function (value) {
        this._fontUrl = value;
        this.applyFontUrl();
    };
    /**
     * Set render mode to use by mtext renderer
     * @param mode - Render mode
     */
    AcTrMTextRenderer.prototype.setRenderMode = function (mode) {
        this._renderMode = mode;
        if (this._renderer) {
            this._renderer.setDefaultMode(mode);
            this.applyFontUrl();
        }
    };
    /**
     * Sets the default text and symbol font fallback chains on the active renderer
     * and syncs them to Web Workers.
     *
     * @param fonts - A preset name, a single font name, or an ordered list of font names
     */
    AcTrMTextRenderer.prototype.setDefaultFonts = function (fonts) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this._defaultFonts = fonts;
                        return [4 /*yield*/, this.applyDefaultFonts()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Mirrors {@link FontManager.lazyFontLoading} onto the main thread and worker pool.
     */
    AcTrMTextRenderer.prototype.setLazyFontLoading = function (enabled) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this._lazyFontLoading = enabled;
                        FontManager.instance.lazyFontLoading = enabled;
                        return [4 /*yield*/, this.applyLazyFontLoading()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * When true with lazy loading, {@link asyncRenderMText} / {@link asyncRenderShape}
     * wait for referenced fonts before building glyph geometry.
     */
    AcTrMTextRenderer.prototype.setAwaitFontsBeforeDraw = function (enabled) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this._awaitFontsBeforeDraw = enabled;
                        FontManager.instance.awaitFontsBeforeDraw = enabled;
                        return [4 /*yield*/, this.applyAwaitFontsBeforeDraw()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Render MText using the current mode asynchronously
     */
    AcTrMTextRenderer.prototype.asyncRenderMText = function (mtextContent_1, textStyle_1) {
        return __awaiter(this, arguments, void 0, function (mtextContent, textStyle, colorSettings) {
            var trackingProbe, measured, paddingProbe, measured, measured, measured, measured, mtext;
            var _this = this;
            if (colorSettings === void 0) { colorSettings = createDefaultColorSettings(); }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this._renderer) {
                            throw new Error('AcTrMTextRenderer not initialized!');
                        }
                        textStyle = resolveCadFontAlias(textStyle);
                        mtextContent = cadInlineMetrics(mtextContent);
                        trackingProbe = legacyCjkTrackingProbe(mtextContent, textStyle);
                        if (!trackingProbe) return [3 /*break*/, 2];
                        return [4 /*yield*/, this._renderer.asyncRenderMText(trackingProbe, textStyle, colorSettings)];
                    case 1:
                        measured = _a.sent();
                        mtextContent = fitLegacyCjkTracking(mtextContent, textStyle, measured.createLayoutData().chars);
                        _a.label = 2;
                    case 2:
                        paddingProbe = cadFormattedPaddingProbe(mtextContent);
                        if (!paddingProbe) return [3 /*break*/, 4];
                        return [4 /*yield*/, Promise.all(paddingProbe.map(function (data) {
                                return _this._renderer.asyncRenderMText(data, textStyle, colorSettings);
                            }))];
                    case 3:
                        measured = _a.sent();
                        mtextContent = fitCadFormattedPadding(mtextContent, measured.map(function (m) { return m.createLayoutData().chars; }), textStyle);
                        return [3 /*break*/, 10];
                    case 4:
                        if (!hasLeadingCadNumberWhitespace(mtextContent)) return [3 /*break*/, 6];
                        return [4 /*yield*/, this._renderer.asyncRenderMText(__assign(__assign({}, mtextContent), { width: Infinity }), textStyle, colorSettings)];
                    case 5:
                        measured = _a.sent();
                        mtextContent = fitLeadingCadNumberWhitespace(mtextContent, measured.createLayoutData().chars);
                        return [3 /*break*/, 10];
                    case 6:
                        if (!canFitTrailingCadPunctuation(mtextContent)) return [3 /*break*/, 8];
                        return [4 /*yield*/, this._renderer.asyncRenderMText(__assign(__assign({}, mtextContent), { width: Infinity }), textStyle, colorSettings)];
                    case 7:
                        measured = _a.sent();
                        mtextContent = fitTrailingCadPunctuation(mtextContent, measured.createLayoutData().chars);
                        return [3 /*break*/, 10];
                    case 8:
                        if (!isUnbrokenCadIdentifier(mtextContent)) return [3 /*break*/, 10];
                        return [4 /*yield*/, this._renderer.asyncRenderMText(__assign(__assign({}, mtextContent), { width: Infinity }), textStyle, colorSettings)];
                    case 9:
                        measured = _a.sent();
                        mtextContent = fitUnbrokenCadIdentifier(mtextContent, measured.box.max.x - measured.box.min.x);
                        _a.label = 10;
                    case 10: return [4 /*yield*/, this._renderer.asyncRenderMText(mtextContent, textStyle, colorSettings)];
                    case 11:
                        mtext = _a.sent();
                        return [2 /*return*/, mtext];
                }
            });
        });
    };
    /**
     * Render MText using the current mode synchronously
     */
    AcTrMTextRenderer.prototype.syncRenderMText = function (mtextContent, textStyle, colorSettings) {
        var _this = this;
        if (colorSettings === void 0) { colorSettings = createDefaultColorSettings(); }
        this.ensureRendererCreated();
        if (!this._renderer) {
            throw new Error('AcTrMTextRenderer not initialized!');
        }
        textStyle = resolveCadFontAlias(textStyle);
        mtextContent = cadInlineMetrics(mtextContent);
        var trackingProbe = legacyCjkTrackingProbe(mtextContent, textStyle);
        if (trackingProbe) {
            var measured = this._renderer.syncRenderMText(trackingProbe, textStyle, colorSettings);
            mtextContent = fitLegacyCjkTracking(mtextContent, textStyle, measured.createLayoutData().chars);
        }
        var paddingProbe = cadFormattedPaddingProbe(mtextContent);
        if (paddingProbe) {
            var measured = paddingProbe.map(function (data) {
                return _this._renderer.syncRenderMText(data, textStyle, colorSettings);
            });
            mtextContent = fitCadFormattedPadding(mtextContent, measured.map(function (m) { return m.createLayoutData().chars; }), textStyle);
        }
        else if (hasLeadingCadNumberWhitespace(mtextContent)) {
            var measured = this._renderer.syncRenderMText(__assign(__assign({}, mtextContent), { width: Infinity }), textStyle, colorSettings);
            mtextContent = fitLeadingCadNumberWhitespace(mtextContent, measured.createLayoutData().chars);
        }
        else if (canFitTrailingCadPunctuation(mtextContent)) {
            var measured = this._renderer.syncRenderMText(__assign(__assign({}, mtextContent), { width: Infinity }), textStyle, colorSettings);
            mtextContent = fitTrailingCadPunctuation(mtextContent, measured.createLayoutData().chars);
        }
        else if (isUnbrokenCadIdentifier(mtextContent)) {
            var measured = this._renderer.syncRenderMText(__assign(__assign({}, mtextContent), { width: Infinity }), textStyle, colorSettings);
            mtextContent = fitUnbrokenCadIdentifier(mtextContent, measured.box.max.x - measured.box.min.x);
        }
        var mtext = this._renderer.syncRenderMText(mtextContent, textStyle, colorSettings);
        return mtext;
    };
    AcTrMTextRenderer.prototype.asyncRenderShape = function (shapeContent_1, textStyle_1) {
        return __awaiter(this, arguments, void 0, function (shapeContent, textStyle, colorSettings) {
            if (colorSettings === void 0) { colorSettings = createDefaultColorSettings(); }
            return __generator(this, function (_a) {
                if (!this._renderer) {
                    throw new Error('AcTrMTextRenderer not initialized!');
                }
                return [2 /*return*/, this._renderer.asyncRenderShape(shapeContent, textStyle, colorSettings)];
            });
        });
    };
    AcTrMTextRenderer.prototype.syncRenderShape = function (shapeContent, textStyle, colorSettings) {
        if (colorSettings === void 0) { colorSettings = createDefaultColorSettings(); }
        this.ensureRendererCreated();
        if (!this._renderer) {
            throw new Error('AcTrMTextRenderer not initialized!');
        }
        return this._renderer.syncRenderShape(shapeContent, textStyle, colorSettings);
    };
    /**
     * Initialize the renderer.
     *
     * When render mode is `main`, the unified renderer is created without
     * eagerly spawning web workers. The worker URL is still stored so worker
     * mode can be enabled later if needed.
     *
     * @param workerUrl - URL to the worker script used when render mode is `worker`
     */
    AcTrMTextRenderer.prototype.initialize = function (workerUrl) {
        var _a;
        if (workerUrl !== undefined) {
            this._workerUrl = workerUrl;
        }
        if (this._renderer) {
            this._renderer.destroy();
            this._renderer = undefined;
        }
        var mode = (_a = this._renderMode) !== null && _a !== void 0 ? _a : 'worker';
        var workerConfig = this._workerUrl ? { workerUrl: this._workerUrl } : {};
        if (mode === 'worker') {
            if (!this._workerUrl) {
                throw new Error('AcTrMTextRenderer worker URL is required for worker render mode');
            }
            this._renderer = new UnifiedRenderer('worker', workerConfig);
        }
        else {
            this._renderer = new UnifiedRenderer('main', workerConfig);
        }
        if (this._renderMode) {
            this._renderer.setDefaultMode(this._renderMode);
        }
        this.applyFontUrl();
        void this.applyDefaultFonts();
        void this.applyLazyFontLoading();
        void this.applyAwaitFontsBeforeDraw();
        if (this._styleManager) {
            var styleManager = new AcTrMTextStyleManager(this._styleManager);
            this._renderer.setStyleManager(styleManager);
        }
    };
    /**
     * Estimates memory used by mtext-renderer (loaded fonts, caches, workers).
     *
     * Prefers {@link UnifiedRenderer.estimateMemoryUsage} when the renderer is
     * initialized; otherwise falls back to the main-thread {@link FontManager}.
     */
    AcTrMTextRenderer.prototype.estimateMemoryUsage = function () {
        return __awaiter(this, void 0, void 0, function () {
            var mainThread;
            return __generator(this, function (_a) {
                if (this._renderer) {
                    return [2 /*return*/, this._renderer.estimateMemoryUsage()];
                }
                mainThread = FontManager.instance.estimateMemoryUsage({ id: 'main' });
                return [2 /*return*/, {
                        collectedAt: Date.now(),
                        totalEstimatedBytes: mainThread.totalEstimatedBytes,
                        mainThread: mainThread,
                        workers: [],
                        indexedDbFontCache: {
                            fontCount: 0,
                            totalBytes: 0,
                            fonts: []
                        }
                    }];
            });
        });
    };
    /**
     * Dispose of the renderer and reset cached configuration.
     */
    AcTrMTextRenderer.prototype.dispose = function () {
        if (this._renderer) {
            this._renderer.destroy();
            this._renderer = undefined;
        }
        this._workerUrl = undefined;
        this._renderMode = undefined;
        this._defaultFonts = undefined;
        this._lazyFontLoading = undefined;
        this._awaitFontsBeforeDraw = undefined;
    };
    /**
     * Dispose and discard the singleton instance.
     */
    AcTrMTextRenderer.resetInstance = function () {
        AcTrMTextRenderer.getInstance().dispose();
        AcTrMTextRenderer._instance = null;
    };
    AcTrMTextRenderer.prototype.ensureRendererCreated = function () {
        if (!this._renderer && this._workerUrl) {
            this.initialize(this._workerUrl);
        }
    };
    AcTrMTextRenderer.prototype.applyFontUrl = function () {
        if (this._renderer && this._fontUrl) {
            this._renderer.setFontUrl(this._fontUrl);
        }
    };
    AcTrMTextRenderer.prototype.applyDefaultFonts = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(this._renderer && this._defaultFonts !== undefined)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this._renderer.setDefaultFonts(this._defaultFonts)];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    AcTrMTextRenderer.prototype.applyLazyFontLoading = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(this._renderer && this._lazyFontLoading !== undefined)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this._renderer.setLazyFontLoading(this._lazyFontLoading)];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    AcTrMTextRenderer.prototype.applyAwaitFontsBeforeDraw = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(this._renderer && this._awaitFontsBeforeDraw !== undefined)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this._renderer.setAwaitFontsBeforeDraw(this._awaitFontsBeforeDraw)];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    AcTrMTextRenderer._instance = null;
    return AcTrMTextRenderer;
}());
export { AcTrMTextRenderer };
//# sourceMappingURL=AcTrMTextRenderer.js.map