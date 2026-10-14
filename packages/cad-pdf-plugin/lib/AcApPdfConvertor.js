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
import { AcApSettingManager, resolveExportDownloadName } from '@mlightcad/cad-simple-viewer';
import { AcSvgRenderer } from '@mlightcad/cad-svg-plugin';
import { jsPDF } from 'jspdf';
import { svg2pdf } from 'svg2pdf.js';
import { collectBatchesFromObject3D } from '@mlightcad/cad-html-plugin';
import { sceneBatchesToSvg } from './AcApSceneVectorSvg';
import { waitForPdfSceneReady } from './AcApSceneReady';
import { resolveWebCadEmbeddedFont } from './AcApPdfFontResolver';
/**
 * Pick PDF page size: explicit override, else ISO paper matching viewBox aspect.
 * Portrait A4 (210×297) when tall; landscape A4/A3 when wide — never force landscape.
 */
export function resolvePdfPageSizeMm(pageWidthMm, pageHeightMm, vbWidth, vbHeight) {
    if (typeof pageWidthMm === 'number' &&
        typeof pageHeightMm === 'number' &&
        pageWidthMm > 0 &&
        pageHeightMm > 0 &&
        Number.isFinite(pageWidthMm) &&
        Number.isFinite(pageHeightMm)) {
        return { pageWidth: pageWidthMm, pageHeight: pageHeightMm };
    }
    var w = Math.abs(vbWidth) || 210;
    var h = Math.abs(vbHeight) || 297;
    var landscape = w >= h;
    var longSide = Math.max(w, h);
    // Process-card DXF units ≈ mm; long side >350 → A3.
    if (longSide > 350) {
        return landscape
            ? { pageWidth: 420, pageHeight: 297 }
            : { pageWidth: 297, pageHeight: 420 };
    }
    return landscape
        ? { pageWidth: 297, pageHeight: 210 }
        : { pageWidth: 210, pageHeight: 297 };
}
/**
 * Utility class for converting CAD drawings to PDF format.
 *
 * Reuses the SVG renderer pipeline and converts the resulting SVG to a
 * vector PDF using jsPDF + svg2pdf.js.
 */
var AcApPdfConvertor = /** @class */ (function () {
    function AcApPdfConvertor() {
    }
    /**
     * Renders the current drawing to PDF and triggers a browser download.
     */
    AcApPdfConvertor.prototype.convert = function (context_1) {
        return __awaiter(this, arguments, void 0, function (context, options) {
            var svgString, downloadName;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.buildSvg(context, options)];
                    case 1:
                        svgString = _a.sent();
                        downloadName = resolveExportDownloadName(context.doc.fileName || context.doc.docTitle, 'pdf');
                        return [4 /*yield*/, this.downloadAsPdf(svgString, downloadName, options)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AcApPdfConvertor.prototype.buildSvg = function (context_1) {
        return __awaiter(this, arguments, void 0, function (context, options) {
            var view, showLineWeight, scene, layout, lines, meshes, _a, _b, _c, layer, state, batches, entities, renderer, entities_1, entities_1_1, entity;
            var e_1, _d, e_2, _e;
            var _f;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        if (!options.renderedScene) return [3 /*break*/, 3];
                        view = context.view;
                        showLineWeight = options.showLineWeight !== false;
                        // 场景 batch 只有在 LineMaterial 路径下才带 lineWidth；失败只警告不崩。
                        return [4 /*yield*/, this.tryEnableSceneLineWeight(view, context, showLineWeight)];
                    case 1:
                        // 场景 batch 只有在 LineMaterial 路径下才带 lineWidth；失败只警告不崩。
                        _g.sent();
                        return [4 /*yield*/, waitForPdfSceneReady(view)];
                    case 2:
                        _g.sent();
                        scene = view.cadScene;
                        layout = scene.activeLayout;
                        if (!layout)
                            throw new Error('No rendered layout available for vector PDF');
                        lines = [];
                        meshes = [];
                        try {
                            for (_a = __values(layout.layers), _b = _a.next(); !_b.done; _b = _a.next()) {
                                _c = __read(_b.value, 2), layer = _c[1];
                                state = scene.layers.get(layer.name);
                                if ((state === null || state === void 0 ? void 0 : state.isOff) || (state === null || state === void 0 ? void 0 : state.isFrozen))
                                    continue;
                                batches = collectBatchesFromObject3D(layer.internalObject);
                                lines.push.apply(lines, __spreadArray([], __read(batches.lineBatches), false));
                                meshes.push.apply(meshes, __spreadArray([], __read(batches.meshBatches), false));
                            }
                        }
                        catch (e_1_1) { e_1 = { error: e_1_1 }; }
                        finally {
                            try {
                                if (_b && !_b.done && (_d = _a.return)) _d.call(_a);
                            }
                            finally { if (e_1) throw e_1.error; }
                        }
                        return [2 /*return*/, sceneBatchesToSvg(lines, meshes, {
                                monochrome: !!options.monochrome,
                                colorProfile: (_f = options.colorProfile) !== null && _f !== void 0 ? _f : 'autocad',
                                showLineWeight: showLineWeight
                            })];
                    case 3:
                        AcSvgRenderer.prepareExport();
                        entities = context.doc.database.tables.blockTable.modelSpace.newIterator();
                        renderer = new AcSvgRenderer();
                        this.configureRenderer(renderer, context, options.backgroundColor, options.showLineWeight);
                        try {
                            for (entities_1 = __values(entities), entities_1_1 = entities_1.next(); !entities_1_1.done; entities_1_1 = entities_1.next()) {
                                entity = entities_1_1.value;
                                entity.worldDraw(renderer);
                            }
                        }
                        catch (e_2_1) { e_2 = { error: e_2_1 }; }
                        finally {
                            try {
                                if (entities_1_1 && !entities_1_1.done && (_e = entities_1.return)) _e.call(entities_1);
                            }
                            finally { if (e_2) throw e_2.error; }
                        }
                        return [2 /*return*/, renderer.exportAsync()];
                }
            });
        });
    };
    AcApPdfConvertor.prototype.configureRenderer = function (renderer, context, backgroundColor, showLineWeight) {
        var _a;
        var db = context.doc.database;
        renderer.ltscale = db.ltscale;
        renderer.celtscale = db.celtscale;
        renderer.showLineWeight = showLineWeight !== null && showLineWeight !== void 0 ? showLineWeight : !!db.lwdisplay;
        renderer.setFontMapping(AcApSettingManager.instance.fontMapping);
        var view = context.view;
        var bg = (_a = backgroundColor !== null && backgroundColor !== void 0 ? backgroundColor : view === null || view === void 0 ? void 0 : view.backgroundColor) !== null && _a !== void 0 ? _a : 0xffffff;
        renderer.currentBackgroundColor = bg;
        renderer.changeForeground(bg === 0 ? 0xffffff : 0x000000);
    };
    /**
     * 场景 PDF 需要 LineMaterial.linewidth 才能分层级；尽量打开 LWDISPLAY。
     * 保护性：任何失败只 console.warn，不抛崩导出。
     */
    AcApPdfConvertor.prototype.tryEnableSceneLineWeight = function (view, context, showLineWeight) {
        return __awaiter(this, void 0, void 0, function () {
            var renderer, db, err_1, message;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!showLineWeight)
                            return [2 /*return*/];
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        renderer = view.renderer;
                        if (renderer.showLineWeight)
                            return [2 /*return*/];
                        // 直接改 renderer + regen；不写 lwdisplay，避免 sysVar 监听重复 clear。
                        renderer.showLineWeight = true;
                        db = context.doc.database;
                        if (typeof view.clear === 'function')
                            view.clear();
                        if (typeof db.regen === 'function')
                            db.regen();
                        return [4 /*yield*/, waitForPdfSceneReady(view)];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        err_1 = _a.sent();
                        message = err_1 instanceof Error ? err_1.message : String(err_1);
                        console.warn('[cad-pdf-plugin] 场景线宽开启失败，将回退等宽描边:', message);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    AcApPdfConvertor.prototype.downloadAsPdf = function (svgString, downloadName, options) {
        return __awaiter(this, void 0, void 0, function () {
            var parser, svgDoc, svgEl, _a, minX, minY, maxX, maxY, width, height, margin, paddedWidth, paddedHeight, vb, vbWidth, vbHeight, _b, pageWidth, pageHeight, scale, drawWidth, drawHeight, offsetX, offsetY, svgStrokeWidth_1, orientation, pdf, fontFamily_1, songFontFamily_1;
            var _this = this;
            var _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        parser = new DOMParser();
                        svgDoc = parser.parseFromString(svgString, 'image/svg+xml');
                        svgEl = svgDoc.documentElement;
                        if (options.frameBBox) {
                            _a = __read(options.frameBBox, 4), minX = _a[0], minY = _a[1], maxX = _a[2], maxY = _a[3];
                            width = Math.max(maxX - minX, 1e-6);
                            height = Math.max(maxY - minY, 1e-6);
                            margin = Math.max((_c = options.fitMargin) !== null && _c !== void 0 ? _c : 1.02, 1);
                            paddedWidth = width * margin;
                            paddedHeight = height * margin;
                            svgEl.setAttribute('viewBox', "".concat((minX + maxX - paddedWidth) / 2, " ").concat(-(minY + maxY + paddedHeight) / 2, " ").concat(paddedWidth, " ").concat(paddedHeight));
                        }
                        vb = (_d = svgEl.getAttribute('viewBox')) === null || _d === void 0 ? void 0 : _d.trim().split(/\s+/).map(Number);
                        vbWidth = vb && vb.length === 4 ? Math.abs(vb[2]) : 210;
                        vbHeight = vb && vb.length === 4 ? Math.abs(vb[3]) : 297;
                        _b = resolvePdfPageSizeMm(options.pageWidthMm, options.pageHeightMm, vbWidth, vbHeight), pageWidth = _b.pageWidth, pageHeight = _b.pageHeight;
                        scale = Math.min(pageWidth / vbWidth, pageHeight / vbHeight);
                        drawWidth = vbWidth * scale;
                        drawHeight = vbHeight * scale;
                        offsetX = (pageWidth - drawWidth) / 2;
                        offsetY = (pageHeight - drawHeight) / 2;
                        // 线宽层级开启时禁止 hairline 一刀切（会抹平粗细）。
                        if (options.hairlineWidthMm && options.showLineWeight === false) {
                            svgStrokeWidth_1 = options.hairlineWidthMm / scale;
                            svgEl.querySelectorAll('[vector-effect="non-scaling-stroke"]').forEach(function (element) {
                                element.setAttribute('stroke-width', String(svgStrokeWidth_1));
                                element.removeAttribute('vector-effect');
                            });
                        }
                        orientation = pageWidth >= pageHeight ? 'landscape' : 'portrait';
                        pdf = new jsPDF({
                            orientation: orientation,
                            unit: 'mm',
                            format: [pageWidth, pageHeight],
                            compress: true,
                            floatPrecision: 6
                        });
                        if (!(options.fontUrl && !options.renderedScene)) return [3 /*break*/, 4];
                        fontFamily_1 = options.fontFamily || 'WEBCADFangSong';
                        return [4 /*yield*/, this.registerEmbeddedFont(pdf, options.fontUrl, fontFamily_1, 'webcad-fangsong.ttf')];
                    case 1:
                        _e.sent();
                        songFontFamily_1 = options.songFontUrl
                            ? options.songFontFamily || 'WEBCADSong'
                            : undefined;
                        if (!(options.songFontUrl && songFontFamily_1)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.registerEmbeddedFont(pdf, options.songFontUrl, songFontFamily_1, 'webcad-song.ttf')];
                    case 2:
                        _e.sent();
                        _e.label = 3;
                    case 3:
                        svgEl.querySelectorAll('text').forEach(function (text) {
                            var family = _this.resolveEmbeddedTextFont(text, fontFamily_1, songFontFamily_1);
                            text.setAttribute('font-family', family);
                            text.querySelectorAll('tspan').forEach(function (span) { return span.setAttribute('font-family', family); });
                        });
                        _e.label = 4;
                    case 4: return [4 /*yield*/, svg2pdf(svgEl, pdf, {
                            x: offsetX,
                            y: offsetY,
                            width: drawWidth,
                            height: drawHeight
                        })];
                    case 5:
                        _e.sent();
                        pdf.save(downloadName);
                        return [2 /*return*/];
                }
            });
        });
    };
    AcApPdfConvertor.prototype.registerEmbeddedFont = function (pdf, fontUrl, fontFamily, fileName) {
        return __awaiter(this, void 0, void 0, function () {
            var response, bytes, _a, binary, chunkSize, offset, _b, _c, style;
            var e_3, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0: return [4 /*yield*/, fetch(fontUrl)];
                    case 1:
                        response = _e.sent();
                        if (!response.ok) {
                            throw new Error("PDF font request failed (".concat(fontFamily, "): ").concat(response.status));
                        }
                        _a = Uint8Array.bind;
                        return [4 /*yield*/, response.arrayBuffer()];
                    case 2:
                        bytes = new (_a.apply(Uint8Array, [void 0, _e.sent()]))();
                        binary = '';
                        chunkSize = 0x8000;
                        for (offset = 0; offset < bytes.length; offset += chunkSize) {
                            binary += String.fromCharCode.apply(String, __spreadArray([], __read(bytes.subarray(offset, offset + chunkSize)), false));
                        }
                        pdf.addFileToVFS(fileName, btoa(binary));
                        try {
                            for (_b = __values(['normal', 'bold', 'italic', 'bolditalic']), _c = _b.next(); !_c.done; _c = _b.next()) {
                                style = _c.value;
                                pdf.addFont(fileName, fontFamily, style);
                            }
                        }
                        catch (e_3_1) { e_3 = { error: e_3_1 }; }
                        finally {
                            try {
                                if (_c && !_c.done && (_d = _b.return)) _d.call(_b);
                            }
                            finally { if (e_3) throw e_3.error; }
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AcApPdfConvertor.prototype.resolveEmbeddedTextFont = function (text, fallbackFontFamily, songFontFamily) {
        if (!songFontFamily)
            return fallbackFontFamily;
        var declaredFamilies = __spreadArray([
            text.getAttribute('font-family') || '',
            text.getAttribute('style') || ''
        ], __read(Array.from(text.querySelectorAll(':scope > tspan')).flatMap(function (span) { return [
            span.getAttribute('font-family') || '',
            span.getAttribute('style') || ''
        ]; })), false).join(' ');
        return resolveWebCadEmbeddedFont(declaredFamilies, fallbackFontFamily, songFontFamily);
    };
    return AcApPdfConvertor;
}());
export { AcApPdfConvertor };
//# sourceMappingURL=AcApPdfConvertor.js.map