var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
import { AcCmColor, AcCmColorMethod, AcCmUiYieldGate, AcDbAttribute, AcDbBlockReference, acdbHostApplicationServices, AcDbLayerTableRecord, AcDbMText, AcDbRasterImage, AcDbRay, AcDbSysVarManager, AcDbTable, AcDbText, AcDbViewport, AcDbXline, AcGeBox2d, AcGePoint2d, log } from '@mlightcad/data-model';
import { AcDbSystemVariables } from '@mlightcad/data-model';
import { AcTrEntity, AcTrGlyphEntity, AcTrGroup, AcTrRenderer, AcTrViewportView } from '@mlightcad/three-renderer';
import { AcTrMatrixUtil } from '@mlightcad/three-renderer';
import * as THREE from 'three';
import Stats from 'three/examples/jsm/libs/stats.module';
import { acapConfigureBlockAttributeDisplay } from '../util/AcApBlockAttributeDisplay';
import { CSS2DRenderer } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { AcApDocManager, AcApSettingManager } from '../app';
import { AcEdBaseView, AcEdConditionWaiter, AcEdCorsorType, AcEdGripManager, AcEdMTextEditor, AcEdOpenMode, AcEdViewMode, eventBus, resolvePointerSelectionAction } from '../editor';
import { ACGI_MODEL_SPACE_BACKGROUND, isModelSpaceDatabase, readLayoutBackgroundColor } from '../editor/global/AcEdUiColor';
import { isEffectiveSpatialQueryHit } from '../editor/view/AcEdSpatialQueryResult';
import { AcTrGeometryUtil } from '../util';
import { acapRunDatabaseEdit } from '../util/AcApDatabaseEdit';
import { AcEdViewKeyHandler } from './AcEdViewKeyHandler';
import { shouldExtendBboxForDirectEntity, tryBuildDirectEntityMeta } from './AcTrDirectBatch';
import { AcTrEntityDisplayController } from './AcTrEntityDisplayController';
import { assertAcTrGroupWcsBboxesConsistent, unionGroupWcsChildBoxes } from './AcTrGroupWcsBboxAssert';
import { AcTrInheritedLayerMaterialMapper } from './AcTrInheritedLayerMaterialMapper';
import { AcTrLayer } from './AcTrLayer';
import { AcTrLayerAppearanceController } from './AcTrLayerAppearanceController';
import { AcTrLayout } from './AcTrLayout';
import { AcTrLayoutView } from './AcTrLayoutView';
import { AcTrLayoutViewManager } from './AcTrLayoutViewManager';
import { sortPickResults } from './AcTrPickResultUtil';
import { AcTrProgressiveOpenFitController } from './AcTrProgressiveOpenFitController';
import { AcTrScene } from './AcTrScene';
function isWebCadTableEntity(entity) {
    var _a, _b;
    var anyEntity = entity;
    var dxfType = String((_b = (_a = anyEntity.dxfTypeName) !== null && _a !== void 0 ? _a : anyEntity.type) !== null && _b !== void 0 ? _b : '');
    return entity instanceof AcDbTable || /^(ACAD_TABLE|AcDbTable|Table)$/i.test(dxfType);
}
/**
 * Default view option values
 */
export var DEFAULT_VIEW_2D_OPTIONS = {
    background: ACGI_MODEL_SPACE_BACKGROUND
};
/**
 * A 2D CAD viewer component that renders CAD drawings using Three.js.
 *
 * This class extends {@link AcEdBaseView} and provides functionality for:
 * - Rendering 2D CAD drawings with Three.js WebGL renderer
 * - Handling user interactions (pan, zoom, select)
 * - Managing layouts, layers, and entities
 * - Supporting various CAD file formats (DWG, DXF)
 *
 * @example
 * ```typescript
 * const viewer = new AcTrView2d({
 *   canvas: document.getElementById('canvas') as HTMLCanvasElement,
 *   background: 0x000000,
 *   calculateSizeCallback: () => ({
 *     width: window.innerWidth,
 *     height: window.innerHeight
 *   })
 * });
 * ```
 */
var AcTrView2d = /** @class */ (function (_super) {
    __extends(AcTrView2d, _super);
    /**
     * Creates a new 2D CAD viewer instance.
     *
     * @param options - Configuration options for the viewer
     * @param options.container - Optional HTML container element. If not provided, a new container will be created
     * @param options.calculateSizeCallback - Optional callback function to calculate canvas size on window resize
     * @param options.background - Optional background color as hex number (default: 0x000000)
     */
    function AcTrView2d(options) {
        if (options === void 0) { options = DEFAULT_VIEW_2D_OPTIONS; }
        var _this = this;
        var _a, _b;
        var mergedOptions = __assign(__assign({}, DEFAULT_VIEW_2D_OPTIONS), options);
        var container = (_a = mergedOptions.container) !== null && _a !== void 0 ? _a : document.createElement('div');
        mergedOptions.container = container;
        container.style.overflow = 'hidden';
        var renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        container.appendChild(renderer.domElement);
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.maxWidth = '100%';
        renderer.domElement.style.maxHeight = '100%';
        _this = _super.call(this, renderer.domElement, container) || this;
        /**
         * ID of the currently scheduled requestAnimationFrame callback.
         *
         * This value is used to:
         * - Track whether the animation loop is currently running
         * - Prevent scheduling multiple animation loops
         * - Cancel the animation loop when the view is paused, hidden, or disposed
         *
         * A value of `null` indicates that no animation frame is currently scheduled.
         */
        _this._rafId = null;
        /** Flag indicating the camera moved and must redraw even when content is clean. */
        _this._cameraDirty = false;
        /**
         * Block table record ids of layouts whose entities are currently being
         * batch-converted into the scene. Used by
         * {@link AcTrView2d.loadLayoutEntitiesIfNeeded} to guard against
         * re-entrant calls before the convert drain flips
         * `AcTrLayout.isLoaded` to `true`, which would otherwise duplicate
         * entities when the same layout tab is clicked twice in quick succession.
         */
        _this._loadingLayouts = new Set();
        /**
         * Block table record ids of layouts that have already received an
         * initial zoom-to-fit. Used by the `layoutSwitched` handler to apply
         * the auto-zoom **only on the first user visit** to each layout, and
         * to preserve the camera state on subsequent visits (matches AutoCAD's
         * per-tab view persistence).
         *
         * Cannot be inferred from `_layoutViewManager.has(btrId)` because
         * `addLayout` pre-creates an `AcTrLayoutView` for every layout in the
         * DWG at document load time — by the time the user clicks a layout
         * tab the view already exists, so "first existence of view" is
         * always false. This set tracks the orthogonal question "has the user
         * actually focused on this layout before?".
         *
         * Marked from two entry points:
         *  - `onAfterOpenDocument` (via `markLayoutAsInitialized`): the
         *    document's startup layout is initialized externally, so we don't
         *    auto-zoom again when the user clicks back to it.
         *  - `layoutSwitched` handler: after the first user-driven switch
         *    completes its initial zoom-to-fit.
         */
        _this._initializedLayouts = new Set();
        /**
         * Layouts already framed by `AcApDocManager.onAfterOpenDocument` before a
         * first-visit async zoom runs. Suppresses redundant `applyInitialZoom` /
         * `zoomToFitDrawing(..., layoutBtrId)` callbacks that would override the
         * application layer's initial camera when startup and layout-switch events
         * race during document open.
         */
        _this._externallyFramedLayouts = new Set();
        /**
         * Monotonic token for the current async zoom-to-fit request. A DWG can
         * continue dispatching layers/entities after `onAfterOpenDocument` returns,
         * so an early empty-scene fit must remain pending until the active layout
         * actually has drawable bounds.
         */
        _this._fitRequestId = 0;
        /** Timer used to retry a fit while parser/layout events are still arriving. */
        _this._fitRetryTimer = null;
        /**
         * Layer names with an in-flight {@link convertMissingEntitiesOnLayer} pass.
         *
         * {@link updateLayer} triggers that conversion fire-and-forget when a layer
         * becomes visible again. Rapid or repeated layer-on events for the same name
         * would otherwise start parallel {@link batchConvert} runs over the same
         * pending entities. `hasEntity` prevents duplicate scene entries, but not the
         * wasted conversion work — this set skips re-entry until the current pass ends.
         */
        _this._convertingLayers = new Set();
        /**
         * Entities can be streamed by the DWG converter before their layer-table
         * records reach the view. Keep those source entities until addLayer() has
         * created the corresponding scene layer instead of losing them after the
         * first failed conversion attempt.
         *
         * If the layer never arrives (DXF/DWG 缺层定义), {@link releaseOrphanPendingEntities}
         * synthesizes a default layer so INSERT/几何不会永久假缺失（P1.7 / G2）。
         */
        _this._pendingEntitiesByLayer = new Map();
        /**
         * True while a document open is in flight (onBefore→onAfter release).
         * During open, missing scene layers stay pending so late layerAppended can
         * flush with the real layer record; after open, orphans are materialized.
         */
        _this._documentOpenActive = false;
        /**
         * When true, entity conversion during document open yields cooperatively so
         * geometry paints incrementally while the open overlay is still visible.
         */
        _this._progressiveRendering = false;
        /**
         * Serial convert queue for progressive opens. Chunks from `entityAppended`
         * enqueue here and a single drain loop runs {@link batchConvert}, so scene
         * convert overlaps ENTITY flush instead of waiting for a post-open
         * `setTimeout` storm after the loading overlay hides.
         */
        _this._convertQueue = [];
        /** In-flight progressive convert drain; shared so awaiters wait for the queue. */
        _this._convertDrainPromise = null;
        /**
         * Serializes renderer-backed conversion passes. The renderer's direct
         * primitive capture is stateful, so concurrent batchConvert calls can make a
         * nested INSERT/table draw return an empty placeholder.
         */
        _this._batchConvertChain = Promise.resolve();
        /**
         * Bumped by {@link clear} so an in-flight {@link batchConvert} abandons
         * scene writes and counter updates after the view has been reset for a new
         * document open.
         */
        _this._convertEpoch = 0;
        /** Last time progressive open marked the canvas dirty for paint. */
        _this._lastProgressivePaintAt = 0;
        /** Mid-open WebGL paints while progressive convert was still running. */
        _this._progressivePaintCount = 0;
        /** Cooperative yields taken inside progressive {@link batchConvert}. */
        _this._progressiveYieldCount = 0;
        /**
         * In-flight glyph/group geometry jobs that await fonts via asyncDraw.
         * Counted separately so linework convert can continue while text waits.
         */
        _this._pendingGeometryJobs = 0;
        _this.animate = function () {
            var _a;
            _this._rafId = requestAnimationFrame(_this.animate);
            _this.events.renderFrame.dispatch({
                render: _this._renderer,
                camera: _this.internalCamera
            });
            var stillLoading = _this._numOfEntitiesToProcess > 0;
            var deferRenderWhileLoading = stillLoading && !_this._progressiveRendering;
            var cameraChanged = _this._cameraDirty;
            _this._cameraDirty = false;
            if (!_this._isDirty && !stillLoading && !cameraChanged)
                return;
            if (deferRenderWhileLoading)
                return;
            if (!_this._isDirty && !cameraChanged)
                return;
            if (_this._progressiveRendering && stillLoading) {
                _this._progressivePaintCount++;
            }
            var needsRedraw = _this._layoutViewManager.render(_this._scene);
            if (_this.internalCamera) {
                _this._css2dRenderer.render(_this._scene.internalScene, _this.internalCamera);
            }
            (_a = _this._stats) === null || _a === void 0 ? void 0 : _a.update();
            // Do not re-dirty every frame during progressive open — paint is throttled
            // from geometry batches to keep total open time down. Counter hitting 0
            // still forces a final dirty in decreaseNumOfEntitiesToProcess().
            _this._isDirty = needsRedraw;
        };
        _this._gripManager = new AcEdGripManager(_this);
        _this._keyHandler = new AcEdViewKeyHandler(_this);
        if (options.calculateSizeCallback) {
            _this.setCalculateSizeCallback(options.calculateSizeCallback);
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(_this.width, _this.height);
        _this._renderer = new AcTrRenderer(renderer);
        var fontMapping = AcApSettingManager.instance.fontMapping;
        _this._renderer.setFontMapping(fontMapping);
        _this._renderer.events.fontNotFound.addEventListener(function (args) {
            var _a;
            eventBus.emit('font-not-found', {
                fontName: args.fontName,
                count: (_a = args.count) !== null && _a !== void 0 ? _a : 0
            });
        });
        _this._scene = _this.createScene();
        _this._layerAppearance = new AcTrLayerAppearanceController(_this._scene, _this._renderer);
        _this._inheritedLayerMaterialMapper = new AcTrInheritedLayerMaterialMapper(function (layerName) { return _this._layerAppearance.getEffectiveLayerTraits(layerName); }, _this._renderer);
        // Initialize background color through setter to keep renderer/cursor in sync.
        _this.backgroundColor =
            (_b = mergedOptions.background) !== null && _b !== void 0 ? _b : ACGI_MODEL_SPACE_BACKGROUND;
        _this._stats = _this.createStats(AcApSettingManager.instance.isShowStats);
        // Layout background sysvars drive the canvas clear colour and ACI-7
        // inversion (`MODELBKCOLOR` for model space, `PAPERBKCOLOR` for the
        // active layout). `COLORTHEME` only affects UI chrome — see
        // `useDark` / `AcEdUiTheme`, not the renderer foreground.
        var sysVarManager = AcDbSysVarManager.instance();
        var modelBkVar = AcDbSystemVariables.MODELBKCOLOR.toLowerCase();
        var paperBkVar = AcDbSystemVariables.PAPERBKCOLOR.toLowerCase();
        sysVarManager.events.sysVarChanged.addEventListener(function (args) {
            var nameLower = args.name.toLowerCase();
            if (nameLower === modelBkVar || nameLower === paperBkVar) {
                var isModelSpace = _this.isModelSpaceLayout(args.database);
                var applies = (nameLower === modelBkVar && isModelSpace) ||
                    (nameLower === paperBkVar && !isModelSpace);
                if (!applies) {
                    return;
                }
                _this.applyCanvasBackground(readLayoutBackgroundColor(args.database, isModelSpace));
            }
        });
        AcApSettingManager.instance.events.modified.addEventListener(function (args) {
            if (args.key == 'isShowStats') {
                _this.toggleStatsVisibility(_this._stats, args.value);
            }
        });
        var selectionStartWcs = null;
        var selectionStartCanvas = null;
        var selectionPreviewEl = null;
        var canHandleSelectionGesture = function () {
            return (_this.mode === AcEdViewMode.SELECTION &&
                !_this.editor.isActive &&
                !AcEdMTextEditor.getActiveInputBox() &&
                !_this._gripManager.isDragging);
        };
        var clearSelectionPreview = function () {
            selectionPreviewEl === null || selectionPreviewEl === void 0 ? void 0 : selectionPreviewEl.remove();
            selectionPreviewEl = null;
        };
        _this.canvas.addEventListener('mousedown', function (e) {
            if (e.button !== 0)
                return;
            if (!canHandleSelectionGesture())
                return;
            selectionStartCanvas = _this.viewportToCanvas({
                x: e.clientX,
                y: e.clientY
            });
            selectionStartWcs = _this.screenToWorld(selectionStartCanvas);
            selectionPreviewEl = document.createElement('div');
            selectionPreviewEl.className = 'ml-jig-preview-rect';
            _this.container.appendChild(selectionPreviewEl);
        });
        _this.canvas.addEventListener('mousemove', function (e) {
            if (!selectionStartWcs || !selectionPreviewEl || !selectionStartCanvas) {
                return;
            }
            var curCanvas = _this.viewportToCanvas({ x: e.clientX, y: e.clientY });
            var curWcs = _this.screenToWorld(curCanvas);
            var p1 = _this.worldToScreen(selectionStartWcs);
            var p2 = _this.worldToScreen(curWcs);
            var left = Math.min(p1.x, p2.x);
            var top = Math.min(p1.y, p2.y);
            var width = Math.abs(p1.x - p2.x);
            var height = Math.abs(p1.y - p2.y);
            var mode = _this.getSelectionMode(selectionStartCanvas, curCanvas);
            var action = _this.getPointerSelectionAction(e);
            var style = _this.getSelectionPreviewStyle(mode, action);
            Object.assign(selectionPreviewEl.style, {
                left: "".concat(left, "px"),
                top: "".concat(top, "px"),
                width: "".concat(width, "px"),
                height: "".concat(height, "px"),
                borderStyle: style.borderStyle,
                background: style.background
            });
            selectionPreviewEl.style.setProperty('--line-color', style.lineColor);
        });
        _this.canvas.addEventListener('mouseup', function (e) {
            if (_this._gripManager.isDragging) {
                selectionStartWcs = null;
                selectionStartCanvas = null;
                clearSelectionPreview();
                return;
            }
            if (!selectionStartWcs || !selectionStartCanvas)
                return;
            var endCanvas = _this.viewportToCanvas({
                x: e.clientX,
                y: e.clientY
            });
            var endWcs = _this.screenToWorld(endCanvas);
            clearSelectionPreview();
            var action = _this.getPointerSelectionAction(e);
            if (_this.isSelectionClick(selectionStartCanvas, endCanvas)) {
                var picked = _this.pick(endWcs);
                if (picked.length > 0) {
                    _this.applySelection([picked[0].id], action);
                }
                else if (action === 'replace') {
                    _this.selectionSet.clear();
                }
            }
            else {
                var box = new AcGeBox2d()
                    .expandByPoint(selectionStartWcs)
                    .expandByPoint(endWcs);
                var mode = _this.getSelectionMode(selectionStartCanvas, endCanvas);
                _this.selectByBoxWithMode(box, mode, action);
            }
            selectionStartWcs = null;
            selectionStartCanvas = null;
        });
        _this.canvas.addEventListener('dblclick', function (e) {
            if (e.button !== 0)
                return;
            if (!canHandleSelectionGesture())
                return;
            if (AcApDocManager.instance.curDocument.openMode !== AcEdOpenMode.Write) {
                return;
            }
            void _this.openPickedEntityEditor(e);
        });
        // When using OrbitControls in THREE.js, it attaches its own event listeners to the DOM elements,
        // such as the canvas or the entire document. This can interfere with other event listeners you
        // add, including the keydown event.
        document.addEventListener('keydown', function (e) {
            _this._keyHandler.handleKeyDown(e);
        });
        acdbHostApplicationServices().layoutManager.events.layoutSwitched.addEventListener(function (args) {
            var btrId = args.layout.blockTableRecordId;
            // "First visit" is tracked separately from view existence because
            // `addLayout` pre-creates an `AcTrLayoutView` for every layout in
            // the DWG at load time — `_layoutViewManager.has(btrId)` is
            // therefore `true` even for layouts the user has never focused
            // on, and "first visit" computed from it would always be false.
            // We use a dedicated set instead, marked here on first switch and
            // also from `markLayoutAsInitialized` when the document opens
            // straight into a layout (AcApDocManager has already framed it).
            // Each AcTrLayoutView owns its own camera, so on subsequent
            // visits the previous camera state is naturally restored and we
            // must NOT zoom-to-fit again — that would be jarring and
            // diverges from how AutoCAD preserves per-tab view state.
            var isFirstVisit = !_this._initializedLayouts.has(btrId);
            _this._initializedLayouts.add(btrId);
            // Clear measurement overlays before swapping layouts.
            // Measurements are screen/coordinate-anchored — their dimension
            // text, hatch indicators, and HTML overlays were laid out in
            // the previous layout's WCS (paper coords, ~unit scale) and
            // would render at nonsense positions in a different layout
            // (model WCS is typically O(10^5) larger, paper layouts use
            // their own sheet coords). Selection state is intentionally
            // **not** cleared here: it is entity-id-based and the same
            // entity stays selected wherever it is rendered (the model
            // entity drilled through a paper viewport remains visually
            // selected when the user returns to model space, matching
            // AutoCAD desktop's behaviour).
            //
            // Dynamic import avoids a circular dependency: the cleanup
            // module already imports `AcTrView2d` for its
            // `htmlTransientManager` cast, so a static import here would
            // create a cycle. The cost (one extra microtask) is
            // negligible for a layout switch.
            void import('../command/measure/AcApClearMeasurementsCmd').then(function (_a) {
                var clearAllMeasurements = _a.clearAllMeasurements;
                return clearAllMeasurements(_this);
            });
            _this.activeLayoutBtrId = btrId;
            _this.createLayoutViewIfNeeded(btrId);
            _this.loadLayoutEntitiesIfNeeded(btrId);
            _this.refreshCanvasBackgroundForActiveLayout();
            _this._isDirty = true;
            if (isFirstVisit) {
                _this.applyInitialZoom(btrId, args.layout);
            }
        });
        _this._css2dRenderer = new CSS2DRenderer();
        _this._css2dRenderer.setSize(_this.width, _this.height);
        _this._css2dRenderer.domElement.style.position = 'absolute';
        _this._css2dRenderer.domElement.style.top = '0px';
        _this._css2dRenderer.domElement.style.left = '0px';
        _this._css2dRenderer.domElement.style.pointerEvents = 'none';
        _this._css2dRenderer.domElement.style.zIndex = '99998';
        _this._css2dRenderer.domElement.style.maxWidth = '100%';
        _this._css2dRenderer.domElement.style.maxHeight = '100%';
        container.appendChild(_this._css2dRenderer.domElement);
        _this._missedImages = new Map();
        _this._layoutViewManager = new AcTrLayoutViewManager();
        _this._progressiveOpenFit = new AcTrProgressiveOpenFitController(function (box, margin) {
            _this.activeLayoutView.zoomTo(box, margin !== null && margin !== void 0 ? margin : 1.1);
            _this._isDirty = true;
        });
        _this._entityDisplay = new AcTrEntityDisplayController(function (layerName) {
            return _this.resolveLayerInfo(layerName);
        });
        _this.initialize();
        _this.onWindowResize();
        _this._isDirty = true;
        _this.startAnimationLoop();
        _this._numOfEntitiesToProcess = 0;
        _this._pendingGeometryJobs = 0;
        return _this;
    }
    AcTrView2d.prototype.getPointerSelectionAction = function (e) {
        return resolvePointerSelectionAction(e);
    };
    /**
     * Initializes the viewer after renderer and camera are created.
     *
     * This method sets up the initial cursor and can be overridden by child classes
     * to add custom initialization logic.
     *
     * @protected
     */
    AcTrView2d.prototype.initialize = function () {
        // This method is called after camera and render are created.
        // Children class can override this method to add its own logic
        this.setCursor(AcEdCorsorType.Crosshair);
    };
    Object.defineProperty(AcTrView2d.prototype, "mode", {
        /**
         * Gets the current view mode (selection or pan).
         *
         * @returns The current view mode
         * @inheritdoc
         */
        get: function () {
            var activeLayoutView = this.activeLayoutView;
            return activeLayoutView ? activeLayoutView.mode : AcEdViewMode.SELECTION;
        },
        /**
         * Sets the view mode (selection or pan).
         *
         * @param value - The view mode to set
         */
        set: function (value) {
            this.activeLayoutView.mode = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "renderer", {
        /**
         * Gets the Three.js renderer wrapper used for CAD rendering.
         *
         * @returns The renderer instance
         */
        get: function () {
            return this._renderer;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "gripManager", {
        /** Grip point manager for the view (Write mode only). */
        get: function () {
            return this._gripManager;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "isDirty", {
        /**
         * Gets whether the view needs to be re-rendered.
         *
         * @returns True if the view is dirty and needs re-rendering
         */
        get: function () {
            return this._isDirty;
        },
        /**
         * Sets whether the view needs to be re-rendered.
         *
         * @param value - True to mark the view as needing re-rendering
         */
        set: function (value) {
            this._isDirty = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "isProcessingEntities", {
        /**
         * True while batch conversion or deferred glyph/group geometry is still
         * running.
         *
         * Parsing can report 100% before this reaches zero; callers opening files
         * should wait on this (as {@link zoomToFitDrawing} does) before hiding
         * progress UI or assuming the canvas is ready.
         */
        get: function () {
            return this._numOfEntitiesToProcess > 0 || this._pendingGeometryJobs > 0;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "progressiveRendering", {
        /**
         * Whether entity conversion during document open is deferred for progressive display.
         */
        get: function () {
            return this._progressiveRendering;
        },
        set: function (value) {
            this._progressiveRendering = value;
            this.resetProgressiveOpenStats();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "progressiveOpenStats", {
        /**
         * Progressive-open counters for OPENPROF / palette (paints while converting,
         * cooperative yields). Reset when progressive mode is enabled for an open.
         */
        get: function () {
            return {
                paintCount: this._progressivePaintCount,
                yieldCount: this._progressiveYieldCount
            };
        },
        enumerable: false,
        configurable: true
    });
    AcTrView2d.prototype.resetProgressiveOpenStats = function () {
        this._progressivePaintCount = 0;
        this._progressiveYieldCount = 0;
        this._lastProgressivePaintAt = 0;
    };
    /**
     * Enables progressive camera framing while entities are batch-converted at
     * document open. Pair with {@link zoomToFitDrawing} for the final accurate fit.
     */
    AcTrView2d.prototype.beginProgressiveOpenFit = function () {
        this._progressiveOpenFit.begin(this._numOfEntitiesToProcess);
    };
    /**
     * Disables progressive open framing after the final zoom-to-fit runs.
     */
    AcTrView2d.prototype.endProgressiveOpenFit = function () {
        this._progressiveOpenFit.end();
    };
    /**
     * Marks the start of a document open so missing-layer entities stay pending
     * until real layer-table records arrive (or open completes).
     */
    AcTrView2d.prototype.beginDocumentOpen = function () {
        this._documentOpenActive = true;
    };
    /**
     * For layers that never reached the scene after open (or after interactive
     * edits), create a default layer record / scene bucket and flush pending
     * entities. Returns how many source entities were released for conversion.
     *
     * This is a pipeline capability fix (缺层假缺失), not a visual nudge.
     */
    AcTrView2d.prototype.releaseOrphanPendingEntities = function () {
        var e_1, _a;
        if (this._pendingEntitiesByLayer.size === 0) {
            this._documentOpenActive = false;
            return 0;
        }
        var released = 0;
        var layerNames = __spreadArray([], __read(this._pendingEntitiesByLayer.keys()), false);
        try {
            for (var layerNames_1 = __values(layerNames), layerNames_1_1 = layerNames_1.next(); !layerNames_1_1.done; layerNames_1_1 = layerNames_1.next()) {
                var layerName = layerNames_1_1.value;
                released += this.materializeOrphanLayer(layerName);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (layerNames_1_1 && !layerNames_1_1.done && (_a = layerNames_1.return)) _a.call(layerNames_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
        this._documentOpenActive = false;
        return released;
    };
    Object.defineProperty(AcTrView2d.prototype, "missedData", {
        /**
         * Gets information about missing data during rendering (fonts, images, xrefs).
         *
         * @returns Object containing maps of missing fonts/images and unresolved xrefs
         */
        get: function () {
            return {
                fonts: this._renderer.missedFonts,
                images: this._missedImages,
                xrefs: this.collectUnresolvedXrefs()
            };
        },
        enumerable: false,
        configurable: true
    });
    AcTrView2d.prototype.collectUnresolvedXrefs = function () {
        var _a, _b;
        try {
            var db = (_b = (_a = AcApDocManager.instance) === null || _a === void 0 ? void 0 : _a.curDocument) === null || _b === void 0 ? void 0 : _b.database;
            if (!db)
                return [];
            // Available once @mlightcad/data-model exports getUnresolvedXrefs on the
            // block table (realdwg-web). Soft-detect so older package versions still run.
            var blockTable = db.tables.blockTable;
            if (typeof blockTable.getUnresolvedXrefs !== 'function') {
                return [];
            }
            return blockTable.getUnresolvedXrefs().map(function (btr) { return ({
                name: btr.name,
                pathName: btr.pathName,
                isOverlay: btr.isOverlayReference
            }); });
        }
        catch (_c) {
            return [];
        }
    };
    Object.defineProperty(AcTrView2d.prototype, "center", {
        get: function () {
            return this.activeLayoutView.center;
        },
        set: function (value) {
            this.activeLayoutView.center = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "backgroundColor", {
        /**
         * Gets the background color of the view.
         *
         * The color is represented as a 24-bit hexadecimal RGB number, e.g.,
         * `0x000000` for black.
         */
        get: function () {
            return this._renderer.getClearColor();
        },
        /**
         * Sets the background color of the view.
         *
         * @param value - The background color as a 24-bit hexadecimal RGB number
         */
        set: function (value) {
            this.applyCanvasBackground(value);
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Applies canvas background colour from layout background sysvars or explicit
     * API calls. Also refreshes ACI-7 foreground inversion via the style
     * manager. Does not touch `COLORTHEME` / UI chrome.
     */
    AcTrView2d.prototype.applyCanvasBackground = function (value) {
        this._renderer.setClearColor(value);
        // Updates style-manager background, repaints ACI-7 / bg-follow materials.
        this._renderer.currentBackgroundColor = value;
        this._layerAppearance.refreshTextMaterialsInObjectTree(this._scene.internalScene);
        this.resyncForegroundLayersForBackground();
        this.editor.syncCursorBackground(value);
        this._isDirty = true;
    };
    /**
     * Rebuilds byLayer materials on ACI-7 (foreground) layers after a canvas
     * background change.
     *
     * The scene traversal above only reaches entity wrappers that still expose
     * `refreshTextMaterials` — but `AcTrBatchedGroup.addEntity` flattens glyph
     * entities into cloned drawable subtrees at add time, so for already-batched
     * layouts it matches nothing and ACI-7 byLayer text kept its build-time
     * colour (white text on a white canvas, #464). Entity-level ACI-7 materials
     * are foreground-tracked and repainted by the style manager, but byLayer
     * materials on an ACI-7 layer were created before the manager knew the
     * layer colour and are not. Re-running the live layer sync — the same path
     * a layer-table colour edit uses, which the #464 workaround exploited —
     * rebuilds them against the background set just above, with foreground
     * tracking attached for subsequent switches.
     */
    AcTrView2d.prototype.resyncForegroundLayersForBackground = function () {
        var e_2, _a;
        var _b;
        var database = this._renderer.context.database;
        if (!database)
            return;
        try {
            for (var _c = __values(database.tables.layerTable.newIterator()), _d = _c.next(); !_d.done; _d = _c.next()) {
                var layer = _d.value;
                if ((_b = layer.color) === null || _b === void 0 ? void 0 : _b.isForeground) {
                    this._layerAppearance.syncFromLiveRecord(layer, true);
                }
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_2) throw e_2.error; }
        }
    };
    AcTrView2d.prototype.isModelSpaceLayout = function (database) {
        if (!database) {
            return this.activeLayoutBtrId === this.modelSpaceBtrId;
        }
        return isModelSpaceDatabase(database);
    };
    /**
     * Binds the active drawing database on the renderer draw context.
     *
     * Called before document read so layer-table traits are available while layers
     * are appended during open, and again after open to refresh display sysvars.
     */
    AcTrView2d.prototype.bindDrawDatabase = function (database) {
        this._renderer.context.database = database;
    };
    /**
     * Re-reads layout background sysvars from the active database. Called after
     * a document is opened so DWG-stored values take effect.
     */
    AcTrView2d.prototype.syncDisplaySysVars = function (database) {
        this.bindDrawDatabase(database);
        this.applyCanvasBackground(readLayoutBackgroundColor(database, this.isModelSpaceLayout(database)));
    };
    /**
     * Converts and renders model-space entities from a standalone, independently
     * parsed database (an overlay/reference drawing) into a dedicated
     * {@link AcTrLayout} added directly to the THREE scene.
     *
     * The returned layout is intentionally **not** registered in
     * {@link AcTrScene}'s owner-id-keyed layout map, so it never participates in
     * layout-tab switching, the primary document's layer table/panel, undo
     * stack, or selection set. Toggle visibility via the returned layout's
     * `visible` property, and tear it down by removing `internalObject` from
     * `cadScene.internalScene` and calling `clear()`.
     *
     * Scope: draws top-level geometry, text, hatch, and block-reference
     * (INSERT) entities, including entities that expand to multi-layer groups
     * (dimensions, tables). A multi-layer group stays bucketed under its
     * INSERT's layer — overlay layers are display-only, so per-fragment layer
     * re-parenting (see `handleGroup`) is intentionally not replicated here.
     * Viewports are not supported for overlays and are skipped.
     *
     * @param overlayDb - Input a database parsed independently of the active
     * document (e.g. via `new AcDbDatabase().read(...)`).
     * @returns The layout containing the converted overlay entities.
     */
    AcTrView2d.prototype.addOverlayEntities = function (overlayDb) {
        return __awaiter(this, void 0, void 0, function () {
            var layout, _a, _b, layer, previousDatabase, modelSpace, _c, _d, entity, threeEntity, error_1, e_3_1;
            var e_4, _e, e_3, _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        layout = new AcTrLayout();
                        layout.isReference = true;
                        layout.internalObject.userData.isReference = true;
                        this._scene.internalScene.add(layout.internalObject);
                        try {
                            for (_a = __values(overlayDb.tables.layerTable.newIterator()), _b = _a.next(); !_b.done; _b = _a.next()) {
                                layer = _b.value;
                                layout.addLayer({
                                    name: layer.name,
                                    isOff: layer.isOff,
                                    isFrozen: layer.isFrozen,
                                    color: layer.color
                                });
                            }
                        }
                        catch (e_4_1) { e_4 = { error: e_4_1 }; }
                        finally {
                            try {
                                if (_b && !_b.done && (_e = _a.return)) _e.call(_a);
                            }
                            finally { if (e_4) throw e_4.error; }
                        }
                        previousDatabase = this._renderer.context.database;
                        this._renderer.context.database = overlayDb;
                        _g.label = 1;
                    case 1:
                        _g.trys.push([1, , 12, 13]);
                        modelSpace = overlayDb.tables.blockTable.modelSpace;
                        _g.label = 2;
                    case 2:
                        _g.trys.push([2, 9, 10, 11]);
                        _c = __values(modelSpace.newIterator()), _d = _c.next();
                        _g.label = 3;
                    case 3:
                        if (!!_d.done) return [3 /*break*/, 8];
                        entity = _d.value;
                        if (entity instanceof AcDbViewport)
                            return [3 /*break*/, 7];
                        _g.label = 4;
                    case 4:
                        _g.trys.push([4, 6, , 7]);
                        threeEntity = this.drawEntity(entity, false);
                        if (!threeEntity)
                            return [3 /*break*/, 7];
                        threeEntity.objectId = entity.objectId;
                        threeEntity.ownerId = entity.ownerId;
                        threeEntity.layerName = entity.layer;
                        threeEntity.visible = entity.visibility !== false;
                        if (threeEntity instanceof AcTrGroup &&
                            threeEntity.isOnTheSameLayer) {
                            // Children authored on layer "0" inherit the INSERT layer for
                            // ByLayer traits (color, etc.), same as the primary-document path.
                            this._inheritedLayerMaterialMapper.remap(threeEntity.children, '0', threeEntity.layerName);
                        }
                        return [4 /*yield*/, this.finishEntityGeometry(threeEntity, false)];
                    case 5:
                        _g.sent();
                        layout.addEntity(threeEntity);
                        threeEntity.dispose();
                        return [3 /*break*/, 7];
                    case 6:
                        error_1 = _g.sent();
                        // One unconvertible entity must not abort the whole overlay.
                        log.error("[AcTrView2d] Failed to convert overlay entity ".concat(entity.objectId, " (").concat(entity.type, "):"), error_1);
                        return [3 /*break*/, 7];
                    case 7:
                        _d = _c.next();
                        return [3 /*break*/, 3];
                    case 8: return [3 /*break*/, 11];
                    case 9:
                        e_3_1 = _g.sent();
                        e_3 = { error: e_3_1 };
                        return [3 /*break*/, 11];
                    case 10:
                        try {
                            if (_d && !_d.done && (_f = _c.return)) _f.call(_c);
                        }
                        finally { if (e_3) throw e_3.error; }
                        return [7 /*endfinally*/];
                    case 11: return [3 /*break*/, 13];
                    case 12:
                        this._renderer.context.database = previousDatabase;
                        return [7 /*endfinally*/];
                    case 13: return [2 /*return*/, layout];
                }
            });
        });
    };
    /**
     * Re-apply canvas background after a layout tab switch using the sysvar for
     * the newly active layout (model or paper space).
     */
    AcTrView2d.prototype.refreshCanvasBackgroundForActiveLayout = function () {
        var _a, _b;
        var docManager = AcApDocManager;
        var database = (_b = (_a = docManager._instance) === null || _a === void 0 ? void 0 : _a.curDocument) === null || _b === void 0 ? void 0 : _b.database;
        if (!database)
            return;
        var isModelSpace = this.activeLayoutBtrId === this.modelSpaceBtrId;
        this.applyCanvasBackground(readLayoutBackgroundColor(database, isModelSpace));
    };
    Object.defineProperty(AcTrView2d.prototype, "modelSpaceBtrId", {
        /**
         * The block table record id of the model space
         */
        get: function () {
            return this._scene.modelSpaceBtrId;
        },
        set: function (value) {
            this._scene.modelSpaceBtrId = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "activeLayoutBtrId", {
        /**
         * The block table record id associated with the active layout
         */
        get: function () {
            return this._scene.activeLayoutBtrId;
        },
        set: function (value) {
            this._layoutViewManager.activeLayoutBtrId = value;
            this._scene.activeLayoutBtrId = value;
            this._isDirty = true;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "activeLayoutView", {
        /**
         * The active layout view
         */
        get: function () {
            return this._layoutViewManager.activeLayoutView;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "stats", {
        /**
         * The statistics of the current scene
         */
        get: function () {
            return this._scene.stats;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "cadScene", {
        /**
         * CAD scene graph used for rendering and HTML export.
         */
        get: function () {
            return this._scene;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Converts every drawable entity into the scene before offline export.
     *
     * Interactive viewing skips off/frozen layers for performance; HTML snapshots
     * store layer visibility separately and need full geometry so the exported
     * layer panel can toggle layers on later.
     *
     * Converted geometry remains in the live scene after this call completes.
     */
    AcTrView2d.prototype.ensureEntitiesConvertedForExport = function (options) {
        return __awaiter(this, void 0, void 0, function () {
            var includeInvisibleLayers, db, pending, _a, _b, _c, layoutBtrId, blockTableRecord;
            var e_5, _d;
            var _this = this;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        includeInvisibleLayers = (options === null || options === void 0 ? void 0 : options.includeInvisibleLayers) !== false;
                        db = AcApDocManager.instance.curDocument.database;
                        pending = [];
                        try {
                            for (_a = __values(this._scene.layouts), _b = _a.next(); !_b.done; _b = _a.next()) {
                                _c = __read(_b.value, 1), layoutBtrId = _c[0];
                                blockTableRecord = db.tables.blockTable.getIdAt(layoutBtrId);
                                if (!blockTableRecord) {
                                    continue;
                                }
                                pending.push.apply(pending, __spreadArray([], __read(this._entityDisplay.collectMissingEntitiesForExport(blockTableRecord, function (objectId) { return _this.hasEntity(objectId); }, includeInvisibleLayers)), false));
                            }
                        }
                        catch (e_5_1) { e_5 = { error: e_5_1 }; }
                        finally {
                            try {
                                if (_b && !_b.done && (_d = _a.return)) _d.call(_a);
                            }
                            finally { if (e_5) throw e_5.error; }
                        }
                        if (pending.length === 0) {
                            return [2 /*return*/];
                        }
                        this._numOfEntitiesToProcess += pending.length;
                        return [4 /*yield*/, this.enqueueBatchConvert(pending, { forExport: true })];
                    case 1:
                        _e.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    Object.defineProperty(AcTrView2d.prototype, "internalScene", {
        /**
         * The internal THREE scene used by this view.
         */
        get: function () {
            return this._scene.internalScene;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "htmlTransientManager", {
        /**
         * The HTML transient elements manager for placing overlays anchored to world coordinates.
         */
        get: function () {
            return this._scene.htmlTransientManager;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "internalCamera", {
        /**
         * The internal THREE camera used by current active layout.
         */
        get: function () {
            var _a;
            return (_a = this.activeLayoutView) === null || _a === void 0 ? void 0 : _a.internalCamera;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "ltscale", {
        /**
         * Sets global ltscale
         */
        set: function (scale) {
            this._renderer.ltscale = scale;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrView2d.prototype, "celtscale", {
        /**
         * Sets global celtscale
         */
        set: function (scale) {
            this._renderer.celtscale = scale;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.screenToWorld = function (point) {
        var activeLayoutView = this.activeLayoutView;
        return activeLayoutView
            ? activeLayoutView.screenToWorld(point)
            : new AcGePoint2d(point);
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.worldToScreen = function (point) {
        var activeLayoutView = this.activeLayoutView;
        return activeLayoutView
            ? activeLayoutView.worldToScreen(point)
            : new AcGePoint2d(point);
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.zoomTo = function (box, margin) {
        if (margin === void 0) { margin = 1.1; }
        this.activeLayoutView.zoomTo(box, margin);
        this._isDirty = true;
    };
    /**
     * Re-render points with latest point style settings
     * @param displayMode Input display mode of points
     */
    AcTrView2d.prototype.rerenderPoints = function (displayMode) {
        var activeLayout = this._scene.activeLayout;
        if (activeLayout) {
            activeLayout.rerenderPoints(displayMode);
            this._isDirty = true;
        }
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.zoomToFitDrawing = function (timeout, layoutBtrId) {
        var _this = this;
        if (timeout === void 0) { timeout = 0; }
        this.cancelPendingFit();
        var requestId = this._fitRequestId;
        var startedAt = performance.now();
        var deadline = timeout > 0 ? startedAt + timeout : startedAt + 60000;
        var tryFit = function () {
            if (requestId !== _this._fitRequestId)
                return;
            if (layoutBtrId &&
                _this.activeLayoutBtrId !== layoutBtrId) {
                _this._fitRetryTimer = null;
                return;
            }
            // Include deferred glyph/group jobs so text extents land before final
            // fit. In particular, do not treat an empty scene as "ready": layer
            // and entity events may still be queued after document activation.
            var box = _this.resolveLayoutFitBox();
            var timedOut = performance.now() >= deadline;
            if (!_this.isProcessingEntities && box) {
                if (layoutBtrId && _this._externallyFramedLayouts.delete(layoutBtrId)) {
                    _this.endProgressiveOpenFit();
                }
                else {
                    _this._progressiveOpenFit.applyFinalFit(function () {
                        return _this.resolveLayoutFitBox();
                    });
                    _this.endProgressiveOpenFit();
                }
                _this._fitRetryTimer = null;
                return;
            }
            // Preserve the old timeout behavior: once an explicit timeout expires,
            // use whatever bounds are available and stop waiting. With the default
            // timeout, keep a bounded grace period so an empty new drawing cannot
            // leave a timer alive forever.
            if (timedOut) {
                if (box) {
                    if (layoutBtrId && _this._externallyFramedLayouts.delete(layoutBtrId)) {
                        _this.endProgressiveOpenFit();
                    }
                    else {
                        _this._progressiveOpenFit.applyFinalFit(function () {
                            return _this.resolveLayoutFitBox();
                        });
                        _this.endProgressiveOpenFit();
                    }
                }
                else {
                    _this.endProgressiveOpenFit();
                }
                _this._fitRetryTimer = null;
                return;
            }
            _this._fitRetryTimer = window.setTimeout(tryFit, 300);
        };
        tryFit();
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.zoomToFitLayer = function (layerName) {
        var activeLayout = this._scene.activeLayout;
        if (activeLayout) {
            var layer = activeLayout.getLayer(layerName);
            if (layer && !layer.box.isEmpty()) {
                var box = AcTrGeometryUtil.threeBox3dToGeBox2d(layer.box);
                this.zoomTo(box);
                this._isDirty = true;
                return true;
            }
        }
        return false;
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.flyTo = function (point, scale) {
        this.activeLayoutView.flyTo(point, scale);
        this._isDirty = true;
    };
    AcTrView2d.prototype.openPickedEntityEditor = function (e) {
        return __awaiter(this, void 0, void 0, function () {
            var point, worldPoint, picked, entity, attributedBlock, readable, value_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        point = this.viewportToCanvas({
                            x: e.clientX,
                            y: e.clientY
                        });
                        worldPoint = this.screenToWorld(point);
                        picked = this.pick(worldPoint, undefined, true);
                        if (!picked.length)
                            return [2 /*return*/];
                        entity = AcApDocManager.instance.curDocument.database.tables.blockTable.getEntityById(picked[0].id);
                        if (!entity)
                            return [2 /*return*/];
                        attributedBlock = this.resolveAttributedBlockReference(entity);
                        if (attributedBlock) {
                            e.preventDefault();
                            this.selectionSet.clear();
                            this.selectionSet.add(attributedBlock.objectId);
                            AcApDocManager.instance.sendStringToExecute('attedit');
                            return [2 /*return*/];
                        }
                        if (entity.dxfTypeName === 'TEXT' && entity instanceof AcDbText) {
                            e.preventDefault();
                            readable = entity.textString.replace(/\\U\+([0-9a-f]{4})/gi, function (_match, hex) { return String.fromCharCode(parseInt(hex, 16)); });
                            value_1 = window.prompt('修改单行文字（留空可清空；取消则保留原文）', readable);
                            if (value_1 !== null && value_1 !== readable) {
                                acapRunDatabaseEdit(entity.database, 'Edit Text', function () {
                                    var opened = entity.database.openEntityForWrite(entity);
                                    if (opened instanceof AcDbText)
                                        opened.textString = value_1;
                                });
                            }
                            return [2 /*return*/];
                        }
                        if (!(entity instanceof AcDbMText))
                            return [2 /*return*/];
                        e.preventDefault();
                        return [4 /*yield*/, this.editMTextEntity(entity)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Resolves an attributed INSERT from a picked block reference or attribute.
     */
    AcTrView2d.prototype.resolveAttributedBlockReference = function (entity) {
        if (entity instanceof AcDbBlockReference) {
            if (entity.attributeIterator().count > 0)
                return entity;
            return undefined;
        }
        if (entity instanceof AcDbAttribute) {
            var owner = AcApDocManager.instance.curDocument.database.tables.blockTable.getEntityById(entity.ownerId);
            if (owner instanceof AcDbBlockReference &&
                owner.attributeIterator().count > 0) {
                return owner;
            }
        }
        return undefined;
    };
    AcTrView2d.prototype.editMTextEntity = function (mtext) {
        return __awaiter(this, void 0, void 0, function () {
            var db, editor, applied, result_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        db = mtext.database;
                        // Hide the in-scene MTEXT while the inline editor renders its own copy; otherwise
                        // both draw at once (double text) when the user double-clicks to edit.
                        // this.removeEntity(mtext)
                        this._isDirty = true;
                        editor = new AcEdMTextEditor();
                        applied = false;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, , 3, 4]);
                        return [4 /*yield*/, editor.open({
                                view: this,
                                location: mtext.location,
                                width: this.resolveMTextEditorWidth(mtext),
                                textHeight: this.resolveMTextEditorTextHeight(mtext),
                                initialText: mtext.contents,
                                initialLineSpacingFactor: mtext.lineSpacingFactor,
                                initialAttachmentPoint: mtext.attachmentPoint,
                                toolbarFontFamilies: this.getMTextToolbarFontFamilies()
                            })
                            // Editor initialization may normalize height/anchors. Do not write those
                            // normalized values back when the user merely opens and closes the text.
                        ];
                    case 2:
                        result_1 = _a.sent();
                        // Editor initialization may normalize height/anchors. Do not write those
                        // normalized values back when the user merely opens and closes the text.
                        if (!result_1 || result_1.unchanged)
                            return [2 /*return*/];
                        acapRunDatabaseEdit(db, 'Edit MText', function () {
                            var opened = db.openEntityForWrite(mtext);
                            if (!(opened instanceof AcDbMText))
                                return;
                            opened.location = result_1.location;
                            opened.contents = _this.cleanMTextContents(mtext.contents, result_1.contents);
                            opened.width = result_1.width;
                            opened.height = result_1.height;
                            opened.lineSpacingFactor = result_1.lineSpacingFactor;
                            opened.attachmentPoint = result_1.attachmentPoint;
                        });
                        applied = true;
                        return [3 /*break*/, 4];
                    case 3:
                        if (!applied) {
                            this.updateEntity(mtext);
                            this._isDirty = true;
                        }
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    AcTrView2d.prototype.cleanMTextContents = function (originalContents, editedContents) {
        var result = editedContents.replace(/\\c16777215;/g, '');
        if (!/[\\{}]/.test(originalContents)) {
            result = result
                .replace(/\\[A-Za-z][^;]*;/g, '')
                .replace(/[{}]/g, '')
                .replace(/\\P/g, '\n');
        }
        return result;
    };
    AcTrView2d.prototype.resolveMTextEditorWidth = function (mtext) {
        var width = Number(mtext.width);
        if (Number.isFinite(width) && width > 0)
            return width;
        return 1e-4;
    };
    AcTrView2d.prototype.resolveMTextEditorTextHeight = function (mtext) {
        var textHeight = Number(mtext.height);
        if (Number.isFinite(textHeight) && textHeight > 0)
            return textHeight;
        return this.pixelsToWorldY(24);
    };
    AcTrView2d.prototype.pixelsToWorldY = function (pixels) {
        var p0 = this.screenToWorld({ x: 0, y: 0 });
        var p1 = this.screenToWorld({ x: 0, y: pixels });
        return Math.max(Math.abs(p1.y - p0.y), 1e-4);
    };
    AcTrView2d.prototype.getMTextToolbarFontFamilies = function () {
        return Array.from(new Set(AcApDocManager.instance.avaiableFonts
            .flatMap(function (fontInfo) { return fontInfo.name; })
            .map(function (fontName) { return fontName.trim(); })
            .filter(function (fontName) { return fontName.length > 0; })));
    };
    /**
     * @inheritdoc
     *
     * In **paper space** layouts the selection pipeline supports
     * "drill-through": clicks inside a viewport rectangle resolve against
     * the model-space entities that are visually rendered through that
     * viewport, rather than picking the viewport's border. Clicks **near**
     * the border still pick the `AcDbViewport` entity itself so the user
     * can grip, move, lock or delete the viewport.
     *
     * This mirrors AutoCAD **web** behaviour (single-click selection of
     * model content through the viewport). The desktop ARX behaviour
     * (explicit MSPACE/PSPACE modes, CVPORT system variable, double-click
     * to enter mspace) is a separate, larger feature — tracked in
     * `.claude/plans/next_14_viewports_full.md` PR-γ Option A. We
     * intentionally do **not** implement it here.
     *
     * The border vs interior decision uses a tolerance derived from
     * `selectionBoxSize` (the same pixel-sized hit radius used elsewhere
     * in pick) converted to paper-space WCS via `pointToBox`. This keeps
     * the gesture consistent with how other entity edges behave — you
     * don't have to land pixel-perfect on the viewport line to grab it.
     */
    AcTrView2d.prototype.pick = function (point, hitRadius, pickOneOnly) {
        var e_6, _a;
        if (point == null)
            point = this.curPos;
        var results = [];
        var activeLayout = this._scene.activeLayout;
        if (!activeLayout)
            return results;
        var activeLayoutView = this.activeLayoutView;
        var effectiveHitRadius = hitRadius !== null && hitRadius !== void 0 ? hitRadius : this.selectionBoxSize;
        var paperBox = activeLayoutView.pointToBox(point, effectiveHitRadius);
        var threshold = Math.max(paperBox.size.width / 2, paperBox.size.height / 2);
        // Identify drill-through viewports (paper space only): viewports whose
        // paper rectangle contains the click AND whose border is NOT within
        // tolerance of the click. The border tolerance is the average of the
        // hit-box width/height — a robust, scale-aware proxy for "user is
        // trying to grab the frame, not click inside".
        var isPaperSpace = activeLayoutView.layoutBtrId !== this._scene.modelSpaceBtrId;
        var borderTolerance = (paperBox.size.width + paperBox.size.height) / 2;
        var drillThroughViewports = [];
        var drillThroughViewportIds = new Set();
        if (isPaperSpace) {
            try {
                for (var _b = __values(activeLayoutView.viewportViews), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var vpView = _c.value;
                    if (vpView.containsPaperPoint(point) &&
                        !vpView.isNearPaperBorder(point, borderTolerance)) {
                        drillThroughViewports.push(vpView);
                        drillThroughViewportIds.add(vpView.viewport.id);
                    }
                }
            }
            catch (e_6_1) { e_6 = { error: e_6_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_6) throw e_6.error; }
            }
        }
        // 1) Resolve hits in the active layout. Skip the `AcDbViewport`
        //    entity for any viewport we're drilling through — otherwise the
        //    rectangle's bounding box always wins (it covers the whole click
        //    region) and selection feels "stuck on the frame".
        var firstQueryResults = this._scene.search(paperBox);
        var raycaster = activeLayoutView.resetRaycaster(point, threshold);
        firstQueryResults.forEach(function (item) {
            if (drillThroughViewportIds.has(item.id))
                return;
            if (!isEffectiveSpatialQueryHit(item))
                return;
            if (activeLayout.isIntersectWith(item.id, raycaster)) {
                results.push(item);
            }
        });
        // 2) For each drill-through viewport, resolve hits against the
        //    model-space layout using the viewport's own camera/raycaster.
        if (drillThroughViewports.length > 0) {
            this.pickThroughViewports(point, paperBox, drillThroughViewports, results);
        }
        var sortedResults = sortPickResults(results, point);
        return pickOneOnly ? sortedResults.slice(0, 1) : sortedResults;
    };
    /**
     * Resolves hits against the model-space layout for each viewport the
     * click drills through. Appends the matches into `results` (caller
     * sorts/dedups). Kept private and separate from `pick` so the main
     * pick path stays a single straight read.
     *
     * Each viewport gets its own raycaster shot (using the viewport view's
     * own camera, which is zoomed to `viewport.viewBox` in model WCS), so
     * a click that lands in overlapping viewports correctly resolves
     * against each viewport's particular model framing.
     *
     * `pickThroughViewports` does NOT consult the active (paper) layout's
     * spatial index — that work is already done by the caller. It only
     * adds model-space results that would otherwise be invisible to the
     * paper-space pick.
     */
    AcTrView2d.prototype.pickThroughViewports = function (paperPoint, paperBox, viewports, results) {
        var e_7, _a;
        var modelLayout = this._scene.modelSpaceLayout;
        if (!modelLayout)
            return;
        // Half-extent of the paper-space hit box (== "radius" in paper WCS).
        // Multiplied per viewport by its paper→model scale, this becomes a
        // model-WCS radius that the per-viewport raycaster threshold and the
        // spatial-index probe both use. This keeps the hit area visually
        // consistent across viewports at different zoom levels.
        var paperHalfRadius = (paperBox.size.width + paperBox.size.height) / 4;
        var _loop_1 = function (vpView) {
            var modelPt = vpView.paperPointToModel(paperPoint);
            var modelRadius = paperHalfRadius * vpView.paperToModelScale;
            if (modelRadius <= 0)
                return "continue";
            var modelBox = new AcGeBox2d().setFromPoints([
                new AcGePoint2d(modelPt.x - modelRadius, modelPt.y - modelRadius),
                new AcGePoint2d(modelPt.x + modelRadius, modelPt.y + modelRadius)
            ]);
            var vpRaycaster = vpView.resetRaycaster(modelPt, modelRadius);
            var modelHits = modelLayout.search(modelBox);
            modelHits.forEach(function (item) {
                if (!isEffectiveSpatialQueryHit(item))
                    return;
                if (modelLayout.isIntersectWith(item.id, vpRaycaster)) {
                    results.push(item);
                }
            });
        };
        try {
            for (var viewports_1 = __values(viewports), viewports_1_1 = viewports_1.next(); !viewports_1_1.done; viewports_1_1 = viewports_1.next()) {
                var vpView = viewports_1_1.value;
                _loop_1(vpView);
            }
        }
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (viewports_1_1 && !viewports_1_1.done && (_a = viewports_1.return)) _a.call(viewports_1);
            }
            finally { if (e_7) throw e_7.error; }
        }
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.search = function (box, options) {
        return this._scene.search(box, options);
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.select = function (point) {
        var idsAdded = [];
        var results = this.pick(point);
        results.forEach(function (item) { return idsAdded.push(item.id); });
        if (idsAdded.length > 0)
            this.selectionSet.add(idsAdded);
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.selectByBox = function (box) {
        this.selectByBoxWithMode(box, 'crossing', 'add');
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.addLayer = function (layer) {
        this._scene.addLayer(this.toLayerInfo(layer));
        this._layerAppearance.syncFromLiveRecord(layer);
        this.flushPendingEntitiesForLayer(layer.name);
        this._isDirty = true;
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.updateLayer = function (layer, changes) {
        var e_8, _a;
        var touchedObjectIds = this._scene.updateLayer(this.toLayerInfo(layer)).touchedObjectIds;
        this.flushPendingEntitiesForLayer(layer.name);
        if (this._layerAppearance.layerStyleMayHaveChanged(changes)) {
            this._layerAppearance.syncFromLiveRecord(layer);
        }
        if (this._entityDisplay.layerVisibilityMayHaveChanged(changes)) {
            var layerInfo = this.toLayerInfo(layer);
            // Normal entities convert when the layer is on and thawed. INSERTs also
            // convert when thawed while still off (Off must not skip multi-layer
            // block contents).
            if (AcTrLayer.isLayerVisible(layerInfo) || !layerInfo.isFrozen) {
                void this.convertMissingEntitiesOnLayer(layer.name);
            }
        }
        try {
            // Thawing an INSERT layer may restore cross-layer fragments that were
            // session-hidden; reapply that state.
            for (var touchedObjectIds_1 = __values(touchedObjectIds), touchedObjectIds_1_1 = touchedObjectIds_1.next(); !touchedObjectIds_1_1.done; touchedObjectIds_1_1 = touchedObjectIds_1.next()) {
                var objectId = touchedObjectIds_1_1.value;
                this.applySessionHiddenObjectState(objectId);
            }
        }
        catch (e_8_1) { e_8 = { error: e_8_1 }; }
        finally {
            try {
                if (touchedObjectIds_1_1 && !touchedObjectIds_1_1.done && (_a = touchedObjectIds_1.return)) _a.call(touchedObjectIds_1);
            }
            finally { if (e_8) throw e_8.error; }
        }
        this._isDirty = true;
    };
    /**
     * Add the specified transient entity or entities into this view
     * @param entity Input one or multiple transient entities
     */
    AcTrView2d.prototype.addTransientEntity = function (entity) {
        var _this = this;
        var entities = Array.isArray(entity) ? entity : [entity];
        var epoch = this._convertEpoch;
        var _loop_2 = function (i) {
            var entity_1 = entities[i];
            var threeEntity = this_1.drawEntity(entity_1, true);
            if (threeEntity) {
                threeEntity.objectId = entity_1.objectId;
                void threeEntity
                    .asyncDraw()
                    .then(function () {
                    // Drop stale transients started before clear()/regen invalidated the view.
                    if (epoch !== _this._convertEpoch) {
                        threeEntity.dispose();
                        return;
                    }
                    _this._scene.addTransientEntity(threeEntity);
                    _this._isDirty = true;
                })
                    .catch(function (error) {
                    log.error('[AcTrView2d] Transient entity geometry failed:', error);
                    threeEntity.dispose();
                });
            }
        };
        var this_1 = this;
        for (var i = 0; i < entities.length; ++i) {
            _loop_2(i);
        }
    };
    /**
     * Remove the specified transient entity from this view
     * @param objectId Input the object id of the transient entity to remove
     */
    AcTrView2d.prototype.removeTransientEntity = function (objectId) {
        this._scene.removeTransientEntity(objectId);
        this._isDirty = true;
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.canCreateEntityPreview = function (entityIds) {
        return this._scene.canCreatePreview(entityIds);
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.createEntityPreview = function (entityIds) {
        var handleId = this._scene.createPreview(entityIds);
        if (handleId) {
            this._isDirty = true;
        }
        return handleId;
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.updateEntityPreview = function (handleId, matrix) {
        if (this._scene.updatePreview(handleId, AcTrMatrixUtil.createMatrix4(matrix))) {
            this._isDirty = true;
        }
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.removeEntityPreview = function (handleId) {
        if (this._scene.removePreview(handleId)) {
            this._isDirty = true;
        }
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.updateTransientPreviewTransforms = function (transforms) {
        if (this._scene.updateTransientPreviewTransforms(transforms.map(function (entry) { return ({
            objectId: entry.objectId,
            matrix: AcTrMatrixUtil.createMatrix4(entry.matrix)
        }); }))) {
            this._isDirty = true;
        }
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.addEntity = function (entity) {
        var e_9, _a, _b;
        var input = Array.isArray(entity) ? entity : [entity];
        var entities = [];
        try {
            for (var input_1 = __values(input), input_1_1 = input_1.next(); !input_1_1.done; input_1_1 = input_1.next()) {
                var item = input_1_1.value;
                var layerName = this.entityLayerName(item);
                if (layerName && !this._scene.layers.has(layerName)) {
                    this.queuePendingEntity(item, layerName);
                }
                else {
                    entities.push(item);
                }
            }
        }
        catch (e_9_1) { e_9 = { error: e_9_1 }; }
        finally {
            try {
                if (input_1_1 && !input_1_1.done && (_a = input_1.return)) _a.call(input_1);
            }
            finally { if (e_9) throw e_9.error; }
        }
        if (entities.length === 0) {
            return;
        }
        this._numOfEntitiesToProcess += entities.length;
        if (this._progressiveRendering) {
            (_b = this._convertQueue).push.apply(_b, __spreadArray([], __read(entities), false));
            void this.drainConvertQueue();
        }
        else {
            void this.enqueueBatchConvert(entities);
        }
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.removeEntity = function (entity) {
        var _this = this;
        var entities = Array.isArray(entity) ? entity : [entity];
        entities.forEach(function (entity) { return _this._scene.removeEntity(entity.objectId); });
        this._isDirty = true;
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.hasEntity = function (objectId) {
        return this._scene.hasEntity(objectId);
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.getEntityVisible = function (objectId) {
        return this._scene.getEntityVisible(objectId);
    };
    /**
     * Updates entity visibility without rebuilding batched geometry.
     */
    AcTrView2d.prototype.updateEntityVisibility = function (entity) {
        if (!this._scene.setEntityVisible(entity.objectId, entity.visibility)) {
            return false;
        }
        this._isDirty = true;
        return true;
    };
    /**
     * Updates scene visibility for one entity without changing the database.
     */
    AcTrView2d.prototype.setEntitySceneVisible = function (objectId, visible) {
        if (!this._scene.setEntityVisible(objectId, visible)) {
            return false;
        }
        this._isDirty = true;
        return true;
    };
    /**
     * Reapplies session-only hidden state after an entity enters the scene.
     */
    AcTrView2d.prototype.applySessionHiddenObjectState = function (objectId) {
        if (!AcApDocManager.instance.curDocument.isObjectHidden(objectId)) {
            return;
        }
        this._scene.setEntityVisible(objectId, false);
    };
    /**
     * Rebuilds scene geometry for entities whose shape or styling changed.
     *
     * Pure translations should use {@link translateEntity} instead.
     *
     * Attribute entities are drawn as part of their owning INSERT, so attribute
     * edits are remapped to the parent {@link AcDbBlockReference} before the
     * scene is updated.
     */
    AcTrView2d.prototype.updateEntity = function (entity) {
        var _this = this;
        var entities = this.resolveSceneUpdateEntities(Array.isArray(entity) ? entity : [entity]);
        if (entities.length === 0)
            return;
        var selectedIds = entities
            .map(function (item) { return item.objectId; })
            .filter(function (objectId) { return _this.selectionSet.has(objectId); });
        for (var i = 0; i < entities.length; ++i) {
            var item = entities[i];
            if (this._scene.hasEntity(item.objectId)) {
                this._scene.removeEntity(item.objectId);
            }
        }
        this._numOfEntitiesToProcess += entities.length;
        // Reconvert through the same path as initial load so block references are
        // split by layer correctly and deferred MTEXT/SHAPE geometry is drawn.
        void (function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.enqueueBatchConvert(entities)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.waitUntilDeferredGeometryIdle()];
                    case 2:
                        _a.sent();
                        if (selectedIds.length > 0) {
                            this.highlight(selectedIds);
                        }
                        this._gripManager.refresh();
                        return [2 /*return*/];
                }
            });
        }); })();
        this._isDirty = true;
        // Not sure why texture for image entity isn't updated even if 'isDirty' flag is already set to true.
        // So add one timeout event to set 'isDirty' flag to true again to make it work
        setTimeout(function () {
            _this._isDirty = true;
        }, 100);
    };
    /**
     * Maps entities that are not independently drawn in the scene to the
     * drawable entity that must be rebuilt (for example ATTRIB → INSERT).
     */
    AcTrView2d.prototype.resolveSceneUpdateEntities = function (entities) {
        var e_10, _a;
        var _b;
        var db = (_b = AcApDocManager.instance.curDocument) === null || _b === void 0 ? void 0 : _b.database;
        var resolved = [];
        var seen = new Set();
        try {
            for (var entities_1 = __values(entities), entities_1_1 = entities_1.next(); !entities_1_1.done; entities_1_1 = entities_1.next()) {
                var entity = entities_1_1.value;
                var target = entity;
                if (entity instanceof AcDbAttribute) {
                    var owner = db === null || db === void 0 ? void 0 : db.tables.blockTable.getEntityById(entity.ownerId);
                    if (!(owner instanceof AcDbBlockReference)) {
                        continue;
                    }
                    target = owner;
                }
                if (seen.has(target.objectId))
                    continue;
                seen.add(target.objectId);
                resolved.push(target);
            }
        }
        catch (e_10_1) { e_10 = { error: e_10_1 }; }
        finally {
            try {
                if (entities_1_1 && !entities_1_1.done && (_a = entities_1.return)) _a.call(entities_1);
            }
            finally { if (e_10) throw e_10.error; }
        }
        return resolved;
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.addLayout = function (layout) {
        this._scene.addEmptyLayout(layout.blockTableRecordId);
        this.createLayoutViewIfNeeded(layout.blockTableRecordId);
        this._isDirty = true;
    };
    /**
     * Marks a layout as already framed by an external caller (typically
     * `AcApDocManager.onAfterOpenDocument`, which zooms the startup
     * layout right after parsing). Subsequent first-visit async zoom
     * callbacks (`applyInitialZoom`, `zoomToFitDrawing(..., layoutBtrId)`)
     * for this btrId are suppressed so they do not override the
     * application layer's initial camera.
     *
     * This is the public counterpart of the `_initializedLayouts` set —
     * exposed so the application layer can stay in sync with the view's
     * notion of "which layouts have been framed already" without
     * needing access to private state.
     */
    AcTrView2d.prototype.markLayoutAsInitialized = function (layoutBtrId) {
        this._initializedLayouts.add(layoutBtrId);
        this._externallyFramedLayouts.add(layoutBtrId);
    };
    /**
     * Resolves the 2D box to frame for the active layout once entities are
     * converted. Uses {@link AcTrScene.box}, which is derived from batch geometry.
     */
    AcTrView2d.prototype.resolveLayoutFitBox = function () {
        var sceneBox = this._scene.box;
        if (sceneBox && !sceneBox.isEmpty()) {
            return AcTrGeometryUtil.threeBox3dToGeBox2d(sceneBox);
        }
        return undefined;
    };
    /**
     * Applies the initial zoom-to-fit for a layout the user just switched
     * into for the first time. Picks the best available "what should the
     * camera frame?" signal in this order:
     *
     * 1. **`AcDbLayout.limits`** (LIMMIN/LIMMAX) — only when it actually
     *    contains the layout's viewports. Many real DWGs ship with garbage
     *    limits (e.g. `(0,0)-(12,9)` from a legacy template setup) that
     *    don't reflect the actual paper sheet. We reject those by
     *    checking containment against `viewportsBoundingBox`.
     *
     * 2. **`AcTrLayoutView.viewportsBoundingBox`** — bounding box of all
     *    real user viewports in the layout. In production sheets viewports
     *    typically span 70-90% of the paper, so this is a great proxy for
     *    the printable area and (crucially) ignores outliers like title
     *    blocks authored in a different unit/scale.
     *
     * 3. **`AcDbLayout.extents`** — the layout's own EXTMIN/EXTMAX, if
     *    populated. Many parsers leave this empty (we've seen `(0,0)-(0,0)`),
     *    so it sits below the viewport-based heuristic.
     *
     * 4. **`resolveLayoutFitBox`** (entity extents from batch geometry) —
     *    last-resort fallback for layouts with no viewports and no
     *    sensible limits/extents (e.g. a freshly created empty paper).
     *    Vulnerable to scale-mismatch outliers, but better than no zoom.
     *
     * **Critically, this runs through `AcEdConditionWaiter`**: at the
     * moment `layoutSwitched` fires, the layout's entities (including its
     * `AcDbViewport`s) have not yet been batch-converted into the scene
     * — `loadLayoutEntitiesIfNeeded` chunked-converts via the progressive
     * convert queue (or direct `batchConvert`).
     * Without the waiter, `viewportsBoundingBox` returns undefined and
     * the strategy degrades into (1) zooming to garbage `limits`, or
     * (4) zooming to an empty scene box. The waiter polls
     * {@link isProcessingEntities} (convert queue + deferred glyph jobs)
     * and only fires the heuristic once conversion and text geometry finish.
     */
    AcTrView2d.prototype.applyInitialZoom = function (btrId, layout) {
        var _this = this;
        var waiter = new AcEdConditionWaiter(function () { return !_this.isProcessingEntities; }, function () {
            if (_this._externallyFramedLayouts.delete(btrId)) {
                return;
            }
            var limits = layout.limits;
            var layoutView = _this._layoutViewManager.getAt(btrId);
            var vpsBox = layoutView === null || layoutView === void 0 ? void 0 : layoutView.viewportsBoundingBox;
            var limitsContainsViewports = (function () {
                if (!limits || limits.isEmpty())
                    return false;
                if (!vpsBox)
                    return true;
                return (limits.min.x <= vpsBox.min.x &&
                    limits.min.y <= vpsBox.min.y &&
                    limits.max.x >= vpsBox.max.x &&
                    limits.max.y >= vpsBox.max.y);
            })();
            if (limits && !limits.isEmpty() && limitsContainsViewports) {
                _this.zoomTo(limits);
            }
            else if (vpsBox) {
                _this.zoomTo(vpsBox);
            }
            else if (layout.extents && !layout.extents.isEmpty()) {
                var extents = layout.extents;
                _this.zoomTo(new AcGeBox2d({ x: extents.min.x, y: extents.min.y }, { x: extents.max.x, y: extents.max.y }));
            }
            else {
                var box = _this.resolveLayoutFitBox();
                if (box) {
                    _this.zoomTo(box);
                }
            }
            _this._isDirty = true;
        }, 300, 0);
        waiter.start();
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.clear = function () {
        // Invalidate any in-flight progressive convert so it neither paints into
        // the cleared scene nor double-decrements the processing counter.
        this._convertEpoch++;
        this.cancelPendingFit();
        this._convertQueue.length = 0;
        this._numOfEntitiesToProcess = 0;
        this._pendingGeometryJobs = 0;
        this._pendingEntitiesByLayer.clear();
        this._initializedLayouts.clear();
        this._externallyFramedLayouts.clear();
        this._scene.clear();
        this._isDirty = true;
        this._missedImages.clear();
        this._renderer.dispose();
    };
    /**
     * Cancels a fit belonging to a previous document/open request.
     *
     * The token is checked by the retry callback, so clearing a view cannot
     * allow a late timer from the previous DWG to move the new document camera.
     */
    AcTrView2d.prototype.cancelPendingFit = function () {
        this._fitRequestId++;
        if (this._fitRetryTimer !== null) {
            clearTimeout(this._fitRetryTimer);
            this._fitRetryTimer = null;
        }
    };
    /**
     * Drains the progressive convert queue on a single serial worker so ENTITY
     * flush chunks can enqueue while conversion overlaps the loading overlay.
     *
     * Concurrent callers share the same promise; if more entities are queued
     * after a drain finishes, a follow-up drain is started.
     */
    AcTrView2d.prototype.drainConvertQueue = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this._convertDrainPromise) return [3 /*break*/, 4];
                        return [4 /*yield*/, this._convertDrainPromise];
                    case 1:
                        _a.sent();
                        if (!(this._convertQueue.length > 0)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.drainConvertQueue()];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3: return [2 /*return*/];
                    case 4:
                        this._convertDrainPromise = (function () { return __awaiter(_this, void 0, void 0, function () {
                            var batch;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!(this._convertQueue.length > 0)) return [3 /*break*/, 2];
                                        batch = this._convertQueue.splice(0, this._convertQueue.length);
                                        return [4 /*yield*/, this.enqueueBatchConvert(batch)];
                                    case 1:
                                        _a.sent();
                                        return [3 /*break*/, 0];
                                    case 2: return [2 /*return*/];
                                }
                            });
                        }); })().finally(function () {
                            _this._convertDrainPromise = null;
                        });
                        return [4 /*yield*/, this._convertDrainPromise];
                    case 5:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Marks the canvas dirty for progressive open, throttled to avoid painting
     * on every entity (which dominated total open time).
     */
    AcTrView2d.prototype.markProgressiveDirty = function (force) {
        if (force === void 0) { force = false; }
        var now = performance.now();
        if (force ||
            now - this._lastProgressivePaintAt >=
                AcTrView2d.PROGRESSIVE_OPEN_PAINT_INTERVAL_MS) {
            this._isDirty = true;
            this._lastProgressivePaintAt = now;
        }
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.highlight = function (ids) {
        if (this._scene.select(ids))
            this._isDirty = true;
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.unhighlight = function (ids) {
        if (this._scene.unselect(ids))
            this._isDirty = true;
    };
    AcTrView2d.prototype.stopAnimationLoop = function () {
        if (this._rafId != null) {
            cancelAnimationFrame(this._rafId);
            this._rafId = null;
        }
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.onHover = function (id) {
        if (this._scene.hover([id]))
            this._isDirty = true;
    };
    /**
     * @inheritdoc
     */
    AcTrView2d.prototype.onUnhover = function (id) {
        if (this._scene.unhover([id]))
            this._isDirty = true;
    };
    AcTrView2d.prototype.createScene = function () {
        return new AcTrScene();
    };
    AcTrView2d.prototype.createStats = function (show) {
        var stats = new Stats();
        document.body.appendChild(stats.dom);
        // Show Stats component at the right-bottom corner of the window
        var statsDom = stats.dom;
        statsDom.style.position = 'fixed';
        statsDom.style.inset = 'unset';
        statsDom.style.bottom = '30px';
        statsDom.style.right = '0px';
        this.toggleStatsVisibility(stats, show);
        return stats;
    };
    AcTrView2d.prototype.onWindowResize = function () {
        _super.prototype.onWindowResize.call(this);
        this._renderer.setSize(this.width, this.height);
        this._css2dRenderer.setSize(this.width, this.height);
        this._layoutViewManager.resize(this.width, this.height);
        this._isDirty = true;
    };
    AcTrView2d.prototype.startAnimationLoop = function () {
        if (this._rafId == null) {
            this._rafId = requestAnimationFrame(this.animate);
        }
    };
    /**
     * Create the layout view with the specified block table record id.
     * @param layoutBtrId Input the block table record id associated with the layout view.
     */
    AcTrView2d.prototype.createLayoutViewIfNeeded = function (layoutBtrId) {
        var _this = this;
        var layoutView = this._layoutViewManager.getAt(layoutBtrId);
        if (layoutView == null) {
            layoutView = new AcTrLayoutView(this._renderer, layoutBtrId, this.width, this.height);
            layoutView.events.viewChanged.addEventListener(function () {
                _this._progressiveOpenFit.onLayoutViewChanged();
                _this._cameraDirty = true;
                _this._isDirty = true;
                _this.events.viewChanged.dispatch();
                _this.clearHover();
            });
            this._layoutViewManager.add(layoutView);
        }
        return layoutView;
    };
    /**
     * Load entities from the specified layout if they haven't been loaded yet.
     * This ensures that when switching to a layout, all its entities are available for rendering.
     *
     * Two non-obvious invariants are enforced here:
     *
     * 1. The layout is looked up by `layoutBtrId` (the argument), not by
     *    `this._scene.activeLayout`. The active layout reference happens to
     *    match in the current `layoutSwitched` handler call site, but relying
     *    on it would silently miss layouts that are pre-loaded ahead of
     *    becoming active (e.g. background prefetch).
     * 2. The `_loadingLayouts` guard prevents re-entrance while the
     *    convert drain is still in flight. Without it,
     *    clicking the same layout tab twice in quick succession (or
     *    `layoutSwitched` firing twice during the async window) would iterate
     *    the block table record again and duplicate every entity in the
     *    layout — visible as ghosted overdraw and double the spatial-index
     *    weight.
     *
     * @param layoutBtrId Input the block table record id of the layout
     */
    AcTrView2d.prototype.loadLayoutEntitiesIfNeeded = function (layoutBtrId) {
        var e_11, _a;
        var _this = this;
        try {
            var db = AcApDocManager.instance.curDocument.database;
            var blockTableRecord = db.tables.blockTable.getIdAt(layoutBtrId);
            if (!blockTableRecord) {
                return;
            }
            var existingLayout = this._scene.layouts.get(layoutBtrId);
            if (existingLayout && existingLayout.isLoaded) {
                return;
            }
            if (this._loadingLayouts.has(layoutBtrId)) {
                return;
            }
            // Ensure `AcTrViewportView`s exist for every real `AcDbViewport`
            // in this layout when the layout's entities were already streamed
            // in by the document parser. There is a race in the parser-driven
            // load path: `addLayout(layout)` creates the `AcTrLayoutView`,
            // but the parser may dispatch the AcDbViewport entities before
            // that happens. When that races, `batchConvert`'s viewport
            // handler does `_layoutViewManager.getAt(entity.ownerId)`, gets
            // `undefined`, and **silently skips creating the
            // AcTrViewportView**. The reload path below used to mask this by
            // re-running batchConvert after the layoutView existed, but the
            // entityCount-skip optimization that follows removes that
            // side-effect, so we do the viewport-view-only pass explicitly
            // here. Skipped when the layout is empty — in that case the
            // batchConvert path below will create the viewport views directly
            // as it processes each entity.
            var layoutView = this._layoutViewManager.getAt(layoutBtrId);
            if (existingLayout &&
                existingLayout.entityCount > 0 &&
                layoutView &&
                layoutView.viewportCount === 0) {
                this.ensureViewportViews(blockTableRecord, layoutView);
            }
            // Model space (and any other layout pre-populated by the document
            // parser at open time) lands here without `isLoaded` ever having
            // been flipped — the initial entity stream goes through
            // `addEntity()` directly, bypassing this method. Without this
            // guard, switching back to model space from a paper layout would
            // re-iterate the full block table record and re-batch-convert
            // every entity (5759+ on real DWGs), freezing the UI for several
            // seconds AND duplicating entities (every entity ends up in the
            // layout twice, doubling the spatial-index weight and render
            // cost).
            //
            // If the layout already has entities, the parser has finished
            // loading them — flip the flag and bail. The reload path below
            // is only for layouts whose entities were never streamed in
            // (typically non-active paper-space layouts loaded on first user
            // visit).
            if (existingLayout && existingLayout.entityCount > 0) {
                existingLayout.isLoaded = true;
                return;
            }
            // Ensure layout exists in scene. `addEmptyLayout` is idempotent, but
            // guarding the call avoids an unnecessary Map probe + log noise.
            if (!existingLayout) {
                this._scene.addEmptyLayout(layoutBtrId);
            }
            // Collect all entities from this layout
            var entities_2 = [];
            var iterator = blockTableRecord.newIterator();
            try {
                for (var iterator_1 = __values(iterator), iterator_1_1 = iterator_1.next(); !iterator_1_1.done; iterator_1_1 = iterator_1.next()) {
                    var entity = iterator_1_1.value;
                    entities_2.push(entity);
                }
            }
            catch (e_11_1) { e_11 = { error: e_11_1 }; }
            finally {
                try {
                    if (iterator_1_1 && !iterator_1_1.done && (_a = iterator_1.return)) _a.call(iterator_1);
                }
                finally { if (e_11) throw e_11.error; }
            }
            if (entities_2.length === 0) {
                // Empty layout (e.g. a freshly-created paper space tab). Mark as
                // loaded immediately so subsequent visits short-circuit.
                var layout = this._scene.layouts.get(layoutBtrId);
                if (layout) {
                    layout.isLoaded = true;
                }
                return;
            }
            // Load entities asynchronously when progressive rendering is enabled.
            this._loadingLayouts.add(layoutBtrId);
            this._numOfEntitiesToProcess += entities_2.length;
            var convert = function () { return __awaiter(_this, void 0, void 0, function () {
                var layout;
                var _a;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _b.trys.push([0, , 5, 6]);
                            if (!this._progressiveRendering) return [3 /*break*/, 2];
                            (_a = this._convertQueue).push.apply(_a, __spreadArray([], __read(entities_2), false));
                            return [4 /*yield*/, this.drainConvertQueue()];
                        case 1:
                            _b.sent();
                            return [3 /*break*/, 4];
                        case 2: return [4 /*yield*/, this.enqueueBatchConvert(entities_2)];
                        case 3:
                            _b.sent();
                            _b.label = 4;
                        case 4:
                            layout = this._scene.layouts.get(layoutBtrId);
                            if (layout) {
                                layout.isLoaded = true;
                            }
                            return [3 /*break*/, 6];
                        case 5:
                            this._loadingLayouts.delete(layoutBtrId);
                            return [7 /*endfinally*/];
                        case 6: return [2 /*return*/];
                    }
                });
            }); };
            void convert();
        }
        catch (error) {
            log.error('[AcTrView2d] Error loading layout entities:', error);
        }
    };
    /**
     * Show or hide stats component
     * @param show If it is true, show stats component. Otherwise, hide stats component.
     * Default value is false.
     */
    AcTrView2d.prototype.toggleStatsVisibility = function (stats, show) {
        if (show) {
            stats.dom.style.display = 'block'; // Show the stats
        }
        else {
            stats.dom.style.display = 'none'; // Hide the stats
        }
    };
    AcTrView2d.prototype.toLayerInfo = function (layer) {
        return {
            name: layer.name,
            isFrozen: layer.isFrozen,
            isOff: layer.isOff,
            color: layer.color
        };
    };
    AcTrView2d.prototype.resolveLayerInfo = function (layerName) {
        var layer = AcApDocManager.instance.curDocument.database.tables.layerTable.getAt(layerName);
        return layer ? this.toLayerInfo(layer) : undefined;
    };
    /**
     * Converts entities on the given layer that were skipped while the layer was
     * off/frozen and therefore are not yet present in the scene.
     */
    AcTrView2d.prototype.convertMissingEntitiesOnLayer = function (layerName) {
        return __awaiter(this, void 0, void 0, function () {
            var db, blockTableRecord, pending_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this._convertingLayers.has(layerName)) {
                            return [2 /*return*/];
                        }
                        this._convertingLayers.add(layerName);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, , 3, 4]);
                        db = AcApDocManager.instance.curDocument.database;
                        blockTableRecord = db.tables.blockTable.getIdAt(this.activeLayoutBtrId);
                        if (!blockTableRecord) {
                            return [2 /*return*/];
                        }
                        pending_1 = this._entityDisplay.collectMissingEntitiesOnLayer(layerName, blockTableRecord, function (objectId) { return _this.hasEntity(objectId); });
                        if (pending_1.length === 0) {
                            return [2 /*return*/];
                        }
                        this._numOfEntitiesToProcess += pending_1.length;
                        return [4 /*yield*/, this.enqueueBatchConvert(pending_1)];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        this._convertingLayers.delete(layerName);
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    AcTrView2d.prototype.drawEntity = function (entity, delay) {
        if (entity instanceof AcDbBlockReference && entity.blockTableRecord)
            acapConfigureBlockAttributeDisplay(entity.database, entity.blockTableRecord);
        if (isWebCadTableEntity(entity))
            this.normalizeWebCadOdaDuplicateTableCellText(entity);
        return entity.worldDraw(this._renderer, delay);
    };
    /**
     * ODA's ACAD2010 DXF output can contain the same cell value twice in the
     * ACAD_TABLE payload while the table's anonymous *T block contains the
     * authored MTEXT only once. The regular table renderer uses the payload,
     * so labels such as "型号" are displayed as "型号型号".
     *
     * Only collapse an exact repeated half when that half is independently
     * present in the anonymous block. This keeps legitimate repeated text
     * untouched and makes the repair specific to the ODA representation.
     */
    AcTrView2d.prototype.normalizeWebCadOdaDuplicateTableCellText = function (entity) {
        var e_12, _a;
        var _b, _c, _d, _e;
        var table = entity;
        var block = table.blockTableRecord;
        if (!block || typeof block.newIterator !== 'function')
            return 0;
        var authoredTexts = new Set();
        try {
            try {
                for (var _f = __values(block.newIterator()), _g = _f.next(); !_g.done; _g = _f.next()) {
                    var child = _g.value;
                    var text = this.webcadPlainEntityText(child);
                    if (text)
                        authoredTexts.add(text);
                }
            }
            catch (e_12_1) { e_12 = { error: e_12_1 }; }
            finally {
                try {
                    if (_g && !_g.done && (_a = _f.return)) _a.call(_f);
                }
                finally { if (e_12) throw e_12.error; }
            }
        }
        catch (_h) {
            return 0;
        }
        if (authoredTexts.size === 0)
            return 0;
        var rows = Number((_c = (_b = table.numRows) !== null && _b !== void 0 ? _b : table._numRows) !== null && _c !== void 0 ? _c : 0);
        var columns = Number((_e = (_d = table.numColumns) !== null && _d !== void 0 ? _d : table._numColumns) !== null && _e !== void 0 ? _e : 0);
        var cellAt = table.cell;
        if (!Number.isInteger(rows) ||
            !Number.isInteger(columns) ||
            rows <= 0 ||
            columns <= 0 ||
            typeof cellAt !== 'function') {
            return 0;
        }
        var changed = 0;
        for (var row = 0; row < rows; row++) {
            for (var column = 0; column < columns; column++) {
                var cell = cellAt.call(table, row * columns + column);
                if (!cell)
                    continue;
                var text = typeof (cell === null || cell === void 0 ? void 0 : cell.text) === 'string' ? cell.text : '';
                if (!text || text.length % 2 !== 0)
                    continue;
                var half = text.slice(0, text.length / 2);
                if (half !== text.slice(text.length / 2))
                    continue;
                if (!authoredTexts.has(this.webcadNormalizeText(half)))
                    continue;
                cell.text = half;
                changed++;
            }
        }
        return changed;
    };
    AcTrView2d.prototype.webcadPlainEntityText = function (entity) {
        var record = entity;
        var raw = [
            record.textString,
            record.TextString,
            record.text,
            record.Text,
            record.contents,
            record.Contents,
            record.value,
            record.Value,
            record.plainText,
            record.PlainText
        ].find(function (value) { return typeof value === 'string' && value.trim(); });
        return this.webcadNormalizeText(String(raw !== null && raw !== void 0 ? raw : ''));
    };
    AcTrView2d.prototype.webcadNormalizeText = function (value) {
        return value
            .replace(/\\P/g, '')
            .replace(/\{\\[^;]+;/g, '')
            .replace(/[{}]/g, '')
            .replace(/\\[A-Za-z][^;]*;?/g, '')
            .replace(/[\\_*\s]/g, '')
            .toLowerCase();
    };
    /**
     * Finishes geometry for a converted entity.
     *
     * Glyph entities and block groups use {@link AcTrEntity.asyncDraw} so
     * {@link FontManager.awaitFontsBeforeDraw} can wait for fonts without
     * relying on a full-scene regen. Other entities keep the sync finalize path.
     */
    AcTrView2d.prototype.finishEntityGeometry = function (threeEntity, _progressive) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(threeEntity instanceof AcTrGroup)) return [3 /*break*/, 2];
                        // Compacted INSERT templates may skip syncDraw when fonts are awaited
                        // later; still walk for empty glyph shells. Skip only when there is
                        // nothing left to finalize.
                        if (threeEntity.isCompacted &&
                            threeEntity.getSourceEntities().length === 0 &&
                            !this.groupHasPendingGlyphGeometry(threeEntity)) {
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, threeEntity.asyncDraw()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                    case 2:
                        if (threeEntity.hasDrawableGeometry()) {
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, threeEntity.asyncDraw()];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AcTrView2d.prototype.needsDeferredFontGeometry = function (threeEntity) {
        return (threeEntity instanceof AcTrGlyphEntity ||
            threeEntity instanceof AcTrGroup);
    };
    AcTrView2d.prototype.groupHasPendingGlyphGeometry = function (group) {
        var pending = false;
        group.traverse(function (child) {
            if (child instanceof AcTrGlyphEntity &&
                !child.hasDrawableGeometry()) {
                pending = true;
            }
        });
        return pending;
    };
    /**
     * Runs glyph/group geometry finalize off the main convert loop so other
     * entities keep converting while fonts download.
     */
    AcTrView2d.prototype.enqueueDeferredGeometry = function (run, epoch) {
        var _this = this;
        if (epoch !== this._convertEpoch) {
            return;
        }
        this._pendingGeometryJobs++;
        void run()
            .then(function () {
            // Convert counter often hits 0 before fonts finish; without this,
            // text added later never paints until the user pans/zooms.
            if (epoch === _this._convertEpoch) {
                _this._isDirty = true;
            }
        })
            .catch(function (error) {
            log.error('[AcTrView2d] Deferred entity geometry failed:', error);
        })
            .finally(function () {
            if (epoch === _this._convertEpoch) {
                _this._pendingGeometryJobs = Math.max(0, _this._pendingGeometryJobs - 1);
                if (_this._pendingGeometryJobs === 0) {
                    _this._isDirty = true;
                }
            }
        });
    };
    /**
     * Waits until side-pool glyph/group jobs for the current convert epoch finish.
     * Used by entity updates that must highlight after text is in the scene.
     */
    AcTrView2d.prototype.waitUntilDeferredGeometryIdle = function () {
        return __awaiter(this, void 0, void 0, function () {
            var epoch;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        epoch = this._convertEpoch;
                        _a.label = 1;
                    case 1:
                        if (!(epoch === this._convertEpoch &&
                            this._pendingGeometryJobs > 0)) return [3 /*break*/, 3];
                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 0); })];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 1];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Walks the given block table record once and creates one
     * `AcTrViewportView` for every real `AcDbViewport` entity it finds
     * (skipping the default paper-space viewport that is filtered
     * everywhere else by `AcTrViewportView.isDefaultPaperSpaceViewport`).
     *
     * This is the recovery pass for paper-space layouts whose viewport
     * entities reached `batchConvert` before the `AcTrLayoutView` was
     * created — those entities were drawn and added to the scene, but
     * the viewport-view creation step silently no-oped (lookup returned
     * undefined). Without this recovery, paper-space viewports would not
     * get scissors and the layout would render incorrectly. See the
     * call site in `loadLayoutEntitiesIfNeeded` for the full context.
     *
     * Cheap operation: only AcDbViewport entities are inspected; for a
     * typical sheet that's a handful of entities even on 5000-entity
     * paper layouts.
     */
    AcTrView2d.prototype.ensureViewportViews = function (blockTableRecord, layoutView) {
        var e_13, _a;
        var iterator = blockTableRecord.newIterator();
        try {
            for (var iterator_2 = __values(iterator), iterator_2_1 = iterator_2.next(); !iterator_2_1.done; iterator_2_1 = iterator_2.next()) {
                var entity = iterator_2_1.value;
                if (!(entity instanceof AcDbViewport))
                    continue;
                if (AcTrViewportView.isDefaultPaperSpaceViewport(entity))
                    continue;
                var viewportView = new AcTrViewportView(layoutView, entity.toGiViewport(), this._renderer);
                layoutView.addViewport(viewportView);
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (iterator_2_1 && !iterator_2_1.done && (_a = iterator_2.return)) _a.call(iterator_2);
            }
            finally { if (e_13) throw e_13.error; }
        }
    };
    /**
     * Converts the specified database entities to three entities
     * @param entities - The database entities
     * @returns The converted three entities
     */
    AcTrView2d.prototype.enqueueBatchConvert = function (entities, options) {
        var _this = this;
        if (options === void 0) { options = {}; }
        var run = this._batchConvertChain.then(function () {
            return _this.batchConvert(entities, options);
        });
        // Keep the chain alive after a failed entity conversion so later document
        // batches still run and report their own errors.
        this._batchConvertChain = run.catch(function (error) {
            log.error('[AcTrView2d] Entity conversion batch failed:', error);
        });
        return run;
    };
    AcTrView2d.prototype.batchConvert = function (entities_3) {
        return __awaiter(this, arguments, void 0, function (entities, options) {
            var epoch, progressive, yieldGate, yieldToEventLoop, _loop_3, this_2, i;
            var _this = this;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        epoch = this._convertEpoch;
                        progressive = this._progressiveRendering && !options.forExport;
                        yieldGate = progressive
                            ? new AcCmUiYieldGate(AcTrView2d.PROGRESSIVE_OPEN_YIELD_BUDGET_MS)
                            : undefined;
                        yieldToEventLoop = function () {
                            return new Promise(function (resolve) { return setTimeout(resolve, 0); });
                        };
                        _loop_3 = function (i) {
                            var entity, layerName, isWebCadTable, shouldConvert, directMeta, added, threeEntity_1, isTableGroup, tableGroupUserData, isMultiLayerGroup, deferGeometry, isExtendBbox_1, commitEntity, layoutView, viewportView, fileName, error_2, didYield;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        entity = entities[i];
                                        _b.label = 1;
                                    case 1:
                                        _b.trys.push([1, 9, 10, 11]);
                                        // Document was cleared / replaced while this batch was draining.
                                        if (epoch !== this_2._convertEpoch) {
                                            return [2 /*return*/, "continue"];
                                        }
                                        layerName = this_2.entityLayerName(entity);
                                        if (layerName && !this_2._scene.layers.has(layerName)) {
                                            this_2.queuePendingEntity(entity, layerName);
                                            return [2 /*return*/, "continue"];
                                        }
                                        // Skip the default paper-space viewport (`*Paper_Space`) entirely:
                                        // it is an AutoCAD-internal viewport that exists in every paper
                                        // layout and must not be drawn (would render a giant rectangle in
                                        // the paper coordinate system), nor added to the spatial index
                                        // (would stretch the layout's bounding box and break
                                        // zoomToFitDrawing), nor turned into an AcTrViewportView (would
                                        // setScissor over most of the canvas and squeeze the real user
                                        // viewports into a corner). See
                                        // `AcTrViewportView.isDefaultPaperSpaceViewport` for the criterion
                                        // and the rationale (legacy `number === 1` is unreliable across
                                        // parsers).
                                        if (entity instanceof AcDbViewport &&
                                            AcTrViewportView.isDefaultPaperSpaceViewport(entity)) {
                                            return [2 /*return*/, "continue"];
                                        }
                                        isWebCadTable = isWebCadTableEntity(entity);
                                        shouldConvert = options.forExport
                                            ? this_2._entityDisplay.shouldConvertForExport(entity)
                                            : this_2._entityDisplay.shouldConvert(entity);
                                        if (!shouldConvert)
                                            return [2 /*return*/, "continue"];
                                        directMeta = isWebCadTable
                                            ? null
                                            : tryBuildDirectEntityMeta(entity, this_2._renderer);
                                        if (directMeta) {
                                            added = false;
                                            try {
                                                added = this_2._scene.addDirectEntity(directMeta, shouldExtendBboxForDirectEntity(entity));
                                                if (added) {
                                                    this_2.applySessionHiddenObjectState(entity.objectId);
                                                    if (progressive) {
                                                        this_2.markProgressiveDirty();
                                                        this_2._progressiveOpenFit.afterGeometryBatch(function () { return _this.resolveLayoutFitBox(); }, i);
                                                    }
                                                }
                                            }
                                            finally {
                                                directMeta.geometry.dispose();
                                            }
                                            if (added) {
                                                return [2 /*return*/, "continue"];
                                            }
                                            // Append refused (e.g. invisible) — fall through to the legacy path.
                                        }
                                        threeEntity_1 = this_2.drawEntity(entity, false);
                                        // Viewports may produce no border geometry (e.g. on a no-plot layer) while
                                        // still needing an AcTrViewportView for model content below.
                                        if (!threeEntity_1 && !(entity instanceof AcDbViewport))
                                            return [2 /*return*/, "continue"];
                                        if (!threeEntity_1) return [3 /*break*/, 8];
                                        threeEntity_1.objectId = entity.objectId;
                                        threeEntity_1.ownerId = entity.ownerId;
                                        threeEntity_1.layerName = entity.layer;
                                        threeEntity_1.visible = entity.visibility !== false;
                                        if (threeEntity_1 instanceof AcTrGroup &&
                                            threeEntity_1.isOnTheSameLayer) {
                                            // Even when a block expands to a single layer bucket, children authored on
                                            // layer "0" still inherit the INSERT layer for ByLayer traits (color, etc.).
                                            this_2._inheritedLayerMaterialMapper.remap(threeEntity_1.children, '0', threeEntity_1.layerName);
                                            threeEntity_1.userData.insertLayerName = threeEntity_1.layerName;
                                        }
                                        isTableGroup = isWebCadTable && threeEntity_1 instanceof AcTrGroup;
                                        if (isTableGroup) {
                                            tableGroupUserData = threeEntity_1.userData;
                                            tableGroupUserData.webcadTableGroup = true;
                                        }
                                        isMultiLayerGroup = threeEntity_1 instanceof AcTrGroup &&
                                            (isTableGroup || !threeEntity_1.isOnTheSameLayer);
                                        deferGeometry = !options.forExport && this_2.needsDeferredFontGeometry(threeEntity_1);
                                        if (!isMultiLayerGroup) return [3 /*break*/, 5];
                                        if (!deferGeometry) return [3 /*break*/, 2];
                                        this_2.enqueueDeferredGeometry(function () {
                                            return _this.handleGroup(threeEntity_1, progressive, epoch);
                                        }, epoch);
                                        return [3 /*break*/, 4];
                                    case 2: return [4 /*yield*/, this_2.handleGroup(threeEntity_1, progressive, epoch)];
                                    case 3:
                                        _b.sent();
                                        _b.label = 4;
                                    case 4: return [3 /*break*/, 8];
                                    case 5:
                                        isExtendBbox_1 = !(entity instanceof AcDbRay || entity instanceof AcDbXline);
                                        commitEntity = function () { return __awaiter(_this, void 0, void 0, function () {
                                            var _this = this;
                                            return __generator(this, function (_a) {
                                                switch (_a.label) {
                                                    case 0: return [4 /*yield*/, this.finishEntityGeometry(threeEntity_1, progressive)];
                                                    case 1:
                                                        _a.sent();
                                                        if (epoch !== this._convertEpoch) {
                                                            threeEntity_1.dispose();
                                                            return [2 /*return*/];
                                                        }
                                                        if (threeEntity_1 instanceof AcTrGroup) {
                                                            this.syncGroupSpatialBoundsForIndexing(threeEntity_1);
                                                        }
                                                        this._scene.addEntity(threeEntity_1, isExtendBbox_1);
                                                        this.applySessionHiddenObjectState(entity.objectId);
                                                        // Release memory occupied by this entity
                                                        threeEntity_1.dispose();
                                                        if (progressive) {
                                                            this.markProgressiveDirty();
                                                            this._progressiveOpenFit.afterGeometryBatch(function () { return _this.resolveLayoutFitBox(); }, i);
                                                        }
                                                        return [2 /*return*/];
                                                }
                                            });
                                        }); };
                                        if (!deferGeometry) return [3 /*break*/, 6];
                                        this_2.enqueueDeferredGeometry(commitEntity, epoch);
                                        return [3 /*break*/, 8];
                                    case 6: return [4 /*yield*/, commitEntity()];
                                    case 7:
                                        _b.sent();
                                        _b.label = 8;
                                    case 8:
                                        if (epoch !== this_2._convertEpoch) {
                                            return [2 /*return*/, "continue"];
                                        }
                                        if (entity instanceof AcDbViewport) {
                                            // Default paper-space viewport was already filtered out at the
                                            // top of the loop, so anything that reaches here is a real
                                            // user-created viewport. The redundant check below is kept as
                                            // a defensive guard in case a future refactor reorders the
                                            // early-skip — it costs ~nothing and prevents a regression.
                                            if (!AcTrViewportView.isDefaultPaperSpaceViewport(entity)) {
                                                layoutView = this_2._layoutViewManager.getAt(entity.ownerId);
                                                if (layoutView) {
                                                    viewportView = new AcTrViewportView(layoutView, entity.toGiViewport(), this_2._renderer);
                                                    layoutView.addViewport(viewportView);
                                                }
                                            }
                                        }
                                        else if (entity instanceof AcDbRasterImage) {
                                            fileName = entity.imageFileName;
                                            if (fileName && !entity.image) {
                                                this_2._missedImages.set(entity.objectId, fileName);
                                            }
                                        }
                                        return [3 /*break*/, 11];
                                    case 9:
                                        error_2 = _b.sent();
                                        log.error("[AcTrView2d] Failed to convert entity ".concat(entity.objectId, " (").concat(entity.type, "):"), error_2);
                                        return [3 /*break*/, 11];
                                    case 10:
                                        // Counter was reset in clear() when the epoch advanced; do not
                                        // decrease again or isProcessingEntities can go negative/warn.
                                        if (epoch === this_2._convertEpoch) {
                                            this_2.decreaseNumOfEntitiesToProcess();
                                        }
                                        return [7 /*endfinally*/];
                                    case 11:
                                        if (epoch !== this_2._convertEpoch) {
                                            return [2 /*return*/, "continue"];
                                        }
                                        if (!yieldGate) return [3 /*break*/, 13];
                                        return [4 /*yield*/, yieldGate.maybeYield(yieldToEventLoop)];
                                    case 12:
                                        didYield = _b.sent();
                                        if (didYield) {
                                            this_2._progressiveYieldCount++;
                                        }
                                        _b.label = 13;
                                    case 13: return [2 /*return*/];
                                }
                            });
                        };
                        this_2 = this;
                        i = 0;
                        _a.label = 1;
                    case 1:
                        if (!(i < entities.length)) return [3 /*break*/, 4];
                        return [5 /*yield**/, _loop_3(i)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        ++i;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    AcTrView2d.prototype.entityLayerName = function (entity) {
        var _a;
        try {
            return String((_a = entity.layer) !== null && _a !== void 0 ? _a : '');
        }
        catch (_b) {
            return '';
        }
    };
    AcTrView2d.prototype.queuePendingEntity = function (entity, layerName) {
        if (!layerName || !entity.objectId)
            return;
        var pending = this._pendingEntitiesByLayer.get(layerName);
        if (!pending) {
            pending = new Map();
            this._pendingEntitiesByLayer.set(layerName, pending);
        }
        pending.set(entity.objectId, entity);
        // After open, a layer absent from the table will never layerAppended —
        // materialize immediately so interactive/API inserts are not lost.
        if (!this._documentOpenActive) {
            this.materializeOrphanLayer(layerName);
        }
    };
    AcTrView2d.prototype.flushPendingEntitiesForLayer = function (layerName) {
        var pending = this._pendingEntitiesByLayer.get(layerName);
        if (!pending || pending.size === 0) {
            return;
        }
        this._pendingEntitiesByLayer.delete(layerName);
        this.addEntity(Array.from(pending.values()));
    };
    AcTrView2d.prototype.resolveDrawDatabase = function () {
        var _a, _b, _c;
        try {
            return ((_c = (_b = (_a = AcApDocManager.instance) === null || _a === void 0 ? void 0 : _a.curDocument) === null || _b === void 0 ? void 0 : _b.database) !== null && _c !== void 0 ? _c : this._renderer.context.database);
        }
        catch (_d) {
            return this._renderer.context.database;
        }
    };
    /**
     * Ensures a scene layer exists for an orphan pending bucket, then flushes.
     * Prefer syncing an existing DB record; otherwise synthesize a default layer
     * (ACI-7 / Continuous) so conversion can proceed.
     */
    AcTrView2d.prototype.materializeOrphanLayer = function (layerName) {
        var _a;
        var pending = this._pendingEntitiesByLayer.get(layerName);
        var pendingCount = (_a = pending === null || pending === void 0 ? void 0 : pending.size) !== null && _a !== void 0 ? _a : 0;
        if (pendingCount === 0) {
            return 0;
        }
        if (this._scene.layers.has(layerName)) {
            this.flushPendingEntitiesForLayer(layerName);
            return pendingCount;
        }
        var db = this.resolveDrawDatabase();
        var existing = db === null || db === void 0 ? void 0 : db.tables.layerTable.getAt(layerName);
        if (existing) {
            // DB has the layer but scene missed layerAppended — sync + flush.
            this.addLayer(existing);
            return pendingCount;
        }
        if (db) {
            db.tables.layerTable.add(new AcDbLayerTableRecord({
                name: layerName,
                isOff: false,
                isPlottable: true,
                color: new AcCmColor(AcCmColorMethod.ByACI, 7),
                linetype: 'Continuous'
            }));
            // layerAppended → addLayer → flushPendingEntitiesForLayer
            if (this._pendingEntitiesByLayer.has(layerName)) {
                // Listener path missed (e.g. no AcApContext yet) — force scene + flush.
                this._scene.addLayer({
                    name: layerName,
                    isFrozen: false,
                    isOff: false,
                    color: new AcCmColor(AcCmColorMethod.ByACI, 7)
                });
                this.flushPendingEntitiesForLayer(layerName);
            }
            return pendingCount;
        }
        this._scene.addLayer({
            name: layerName,
            isFrozen: false,
            isOff: false,
            color: new AcCmColor(AcCmColorMethod.ByACI, 7)
        });
        this.flushPendingEntitiesForLayer(layerName);
        return pendingCount;
    };
    /**
     * Rebuilds block-reference child boxes and aligns aggregate {@link AcTrGroup.wcsBbox}
     * with their union before spatial-index registration.
     */
    AcTrView2d.prototype.syncGroupSpatialBoundsForIndexing = function (group) {
        group.refreshWcsChildBoxesFromChildren();
        if (group.wcsChildBoxes.length === 0) {
            return;
        }
        var childBoxes = group.wcsChildBoxes.map(function (box) { return ({
            minX: box.minX,
            minY: box.minY,
            maxX: box.maxX,
            maxY: box.maxY,
            id: box.id
        }); });
        group.wcsBbox = unionGroupWcsChildBoxes(group);
        var userData = group.userData;
        userData.spatialIndexChildBoxes = childBoxes;
    };
    AcTrView2d.prototype.handleGroup = function (group_1, progressive_1) {
        return __awaiter(this, arguments, void 0, function (group, progressive, epoch) {
            var tableGroupUserData, groupChildBoxes_1, children, objectsGroupByLayer, children_1, children_1_1, child, renderContext, groupObjectId, groupLayerName, groupChildBoxes, aggregateSpatialBbox;
            var e_14, _a;
            var _this = this;
            if (epoch === void 0) { epoch = this._convertEpoch; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.finishEntityGeometry(group, progressive)];
                    case 1:
                        _b.sent();
                        if (epoch !== this._convertEpoch) {
                            group.dispose();
                            return [2 /*return*/];
                        }
                        this.syncGroupSpatialBoundsForIndexing(group);
                        tableGroupUserData = group.userData;
                        if (tableGroupUserData.webcadTableGroup) {
                            groupChildBoxes_1 = group.wcsChildBoxes.map(function (box) { return ({
                                minX: box.minX,
                                minY: box.minY,
                                maxX: box.maxX,
                                maxY: box.maxY,
                                id: box.id
                            }); });
                            if (groupChildBoxes_1.length > 0) {
                                group.wcsBbox = unionGroupWcsChildBoxes(group);
                            }
                            tableGroupUserData.spatialIndexChildBoxes = groupChildBoxes_1;
                            tableGroupUserData.insertLayerName = group.layerName;
                            this._layerAppearance.refreshTextMaterialsInObjectTree(group);
                            // The same ACAD_TABLE may be submitted by both the initial model-space
                            // batch and a later missing-entity/font pass. Batched groups normally
                            // accumulate geometry for one object id, which is correct for split
                            // INSERTs but duplicates every table label. A table conversion is a
                            // complete representation, so replace an earlier copy atomically.
                            if (this._scene.hasEntity(group.objectId)) {
                                this._scene.removeEntity(group.objectId);
                            }
                            this._scene.addEntity(group, true);
                            this.applySessionHiddenObjectState(group.objectId);
                            group.dispose();
                            if (progressive) {
                                this.markProgressiveDirty();
                                this._progressiveOpenFit.afterGeometryBatch(function () {
                                    return _this.resolveLayoutFitBox();
                                });
                            }
                            return [2 /*return*/];
                        }
                        children = group.children;
                        objectsGroupByLayer = new Map();
                        children.forEach(function (child) {
                            var _a;
                            if (child.visible === false) {
                                return;
                            }
                            var layerName = child.userData.layerName;
                            if (!objectsGroupByLayer.has(layerName)) {
                                objectsGroupByLayer.set(layerName, []);
                            }
                            (_a = objectsGroupByLayer.get(layerName)) === null || _a === void 0 ? void 0 : _a.push(child);
                        });
                        // Important:
                        // Sometimes one group may contain huge amount of objects (> 100,000). So it is important
                        // to re-parent object with the fast approach. Calling add/remove method in THREE.Object3D
                        // is very slow because it do lots of things
                        // - Remove children from old group
                        // - Insert them into new group
                        // - Reset parent pointer
                        // - Do one updateMatrixWorld() at the end (optional)
                        // So we operate its children directly.
                        group.children = [];
                        try {
                            for (children_1 = __values(children), children_1_1 = children_1.next(); !children_1_1.done; children_1_1 = children_1.next()) {
                                child = children_1_1.value;
                                child.parent = null;
                            }
                        }
                        catch (e_14_1) { e_14 = { error: e_14_1 }; }
                        finally {
                            try {
                                if (children_1_1 && !children_1_1.done && (_a = children_1.return)) _a.call(children_1);
                            }
                            finally { if (e_14) throw e_14.error; }
                        }
                        renderContext = group.renderContext;
                        groupObjectId = group.objectId;
                        groupLayerName = group.layerName;
                        // AcDbRenderingCache.draw (and similar paths such as AcDbTable) already call
                        // applyMatrix on the group, which updates wcsBbbox and wcsChildBoxes to WCS.
                        // Do not multiply group.matrix here — that would double-transform spatial bounds.
                        if (process.env.NODE_ENV !== 'production') {
                            assertAcTrGroupWcsBboxesConsistent(group);
                        }
                        groupChildBoxes = group.wcsChildBoxes.map(function (box) { return ({
                            minX: box.minX,
                            minY: box.minY,
                            maxX: box.maxX,
                            maxY: box.maxY,
                            id: box.id
                        }); });
                        aggregateSpatialBbox = groupChildBoxes.length > 0
                            ? unionGroupWcsChildBoxes(group)
                            : group.wcsBbox.clone();
                        if (groupChildBoxes.length > 0) {
                            group.wcsBbox = aggregateSpatialBbox.clone();
                        }
                        objectsGroupByLayer.forEach(function (objects, layerName) {
                            // Nested layer-0 may already be resolved to an inner INSERT layer during
                            // flatten. Remaining "0" buckets inherit this (outermost) INSERT layer.
                            var effectiveLayerName = layerName === '0' ? groupLayerName : layerName;
                            // Material remap must still treat authored layer-0 drawables as layer-0
                            // ByLayer even when nest resolution already rewrote layerName.
                            var sourceLayerForMaterials = objects.some(function (object) {
                                var _a;
                                var data = object.userData;
                                return ((_a = data.authoredLayerName) !== null && _a !== void 0 ? _a : layerName) === '0';
                            })
                                ? '0'
                                : layerName;
                            // Keep runtime layer metadata/material cache aligned with the inherited layer so
                            // later layer style edits (color, linetype, lineweight, transparency) target this
                            // object set correctly.
                            _this._inheritedLayerMaterialMapper.remap(objects, sourceLayerForMaterials, effectiveLayerName);
                            // One INSERT can expand to children from multiple layers. Here we create one
                            // render entity per layer bucket but preserve the INSERT object id for all
                            // buckets, so selection/highlight still maps back to the same database object.
                            // Within each layer bucket, the object id remains unique in scene indexing.
                            var entity = new AcTrEntity(renderContext);
                            entity.applyMatrix4(group.matrix);
                            entity.objectId = groupObjectId;
                            entity.ownerId = group.ownerId;
                            // If block-definition entities are on layer "0", this bucket now uses the layer
                            // of the block reference itself (effectiveLayerName).
                            entity.layerName = effectiveLayerName;
                            entity.userData.insertLayerName = groupLayerName;
                            entity.wcsBbox = aggregateSpatialBbox.clone();
                            var entityUserData = entity.userData;
                            entityUserData.spatialIndexChildBoxes = groupChildBoxes;
                            // Important:
                            // DO NOT USE spread operator when adding objects because it may be one very large array
                            // and can result in maximum call stack size exceeded
                            for (var i = 0; i < objects.length; i++) {
                                entity.add(objects[i]);
                            }
                            _this._layerAppearance.refreshTextMaterialsInObjectTree(entity);
                            _this._scene.addEntity(entity, true);
                            _this.applySessionHiddenObjectState(groupObjectId);
                            entity.dispose();
                        });
                        group.dispose();
                        if (progressive) {
                            this.markProgressiveDirty();
                            this._progressiveOpenFit.afterGeometryBatch(function () {
                                return _this.resolveLayoutFitBox();
                            });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AcTrView2d.prototype.decreaseNumOfEntitiesToProcess = function () {
        this._numOfEntitiesToProcess--;
        if (this._numOfEntitiesToProcess < 0) {
            this._numOfEntitiesToProcess = 0;
            log.warn('Something wrong! The number of entities to process should not be less than 0.');
        }
        else if (this._numOfEntitiesToProcess === 0) {
            // Always mark dirty when the queue drains. Progressive open throttles
            // mid-open paints, so the last batch would otherwise never redraw until
            // the user pans/zooms (animate bails when !_isDirty && !stillLoading).
            this._isDirty = true;
        }
    };
    /**
     * Wall-time between cooperative yields during progressive open (ms).
     * Kept relatively large so convert throughput stays close to the
     * non-progressive path; smaller budgets made open 2–3× slower.
     */
    AcTrView2d.PROGRESSIVE_OPEN_YIELD_BUDGET_MS = 300;
    /**
     * Minimum interval between progressive mid-open paints (ms).
     * Full-scene WebGL paints dominate open wall time on large drawings;
     * paint much less often than we yield.
     */
    AcTrView2d.PROGRESSIVE_OPEN_PAINT_INTERVAL_MS = 1000;
    return AcTrView2d;
}(AcEdBaseView));
export { AcTrView2d };
//# sourceMappingURL=AcTrView2d.js.map