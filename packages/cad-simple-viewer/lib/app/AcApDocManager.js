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
import { AcCmEventManager, AcDbDatabase, AcDbDatabaseConverterManager, AcDbFileType, acdbHostApplicationServices, AcDbSysVarManager, AcGeBox2d, log } from '@mlightcad/data-model';
import { AcDbLibreDwgConverter } from '@mlightcad/libredwg-converter';
import { FontManager } from '@mlightcad/mtext-renderer';
import { AcTrMTextRenderer } from '@mlightcad/three-renderer';
/**
 * The LibreDWG converter currently does not copy LWDISPLAY from the DWG
 * header into AcDbDatabase. Keep this compatibility fix at the application
 * boundary so the shared converter package continues to follow its own API.
 */
var AcApLibreDwgConverter = /** @class */ (function (_super) {
    __extends(AcApLibreDwgConverter, _super);
    function AcApLibreDwgConverter() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    AcApLibreDwgConverter.prototype.processHeader = function (model, db) {
        _super.prototype.processHeader.call(this, model, db);
        var header = model === null || model === void 0 ? void 0 : model.header;
        var value = header === null || header === void 0 ? void 0 : header.LWDISPLAY;
        if (value !== undefined && value !== null) {
            db.lwdisplay = typeof value === 'number' ? value !== 0 : Boolean(value);
        }
    };
    return AcApLibreDwgConverter;
}(AcDbLibreDwgConverter));
import { AcApAboutCmd, AcApArcCmd, AcApCacheFontCmd, AcApCircleCmd, AcApClearMeasurementsCmd, AcApConvertToDxfCmd, AcApConvertToPngCmd, AcApCopyCmd, AcApObjectGroupCmd, AcApDimLinearCmd, AcApEllipseCmd, AcApEntityPreviewCmd, AcApEraseCmd, AcApHatchCmd, AcApHideObjectsCmd, AcApImageAttachCmd, AcApInsertCmd, AcApLayerCloseCmd, AcApLayerCmd, AcApLayerCurCmd, AcApLayerDelCmd, AcApLayerFreezeCmd, AcApLayerIsoCmd, AcApLayerLockCmd, AcApLayerOnCmd, AcApLayerPCmd, AcApLayerThawCmd, AcApLayerUnisoCmd, AcApLayerUnlockCmd, AcApLayoffCmd, AcApLineCmd, AcApLogCmd, AcApMeasureAngleCmd, AcApMeasureArcCmd, AcApMeasureAreaCmd, AcApMeasureDistanceCmd, AcApMLineCmd, AcApMoveCmd, AcApMTextCmd, AcApOffsetCmd, AcApOpenCmd, AcApPanCmd, AcApPointCmd, AcApPolygonCmd, AcApPolylineCmd, AcApQNewCmd, AcApRayCmd, AcApRectCmd, AcApRedoCmd, AcApRegenCmd, AcApRevCircleCmd, AcApRevCloudCmd, AcApRevRectCmd, AcApRevVisibilityCmd, AcApRotateCmd, AcApSelectCmd, AcApSketchCmd, AcApSplineCmd, AcApSwitchBgCmd, AcApSysVarCmd, AcApUndoCmd, AcApUnisolateObjectsCmd, AcApXAttachCmd, AcApXLineCmd, AcApZoomCmd } from '../command';
import { AcEdCommandStack, AcEdOpenMode } from '../editor';
import { AcApPluginManager } from '../plugin/AcApPluginManager';
import { acapWithSecondaryDatabase } from '../util/AcApSecondaryDatabase';
import { AcTrView2d } from '../view';
import { AcApBusyIndicator } from './AcApBusyIndicator';
import { acapBindCommandServices } from './AcApCommandServices';
import { AcApContext } from './AcApContext';
import { AcApDocument } from './AcApDocument';
import { AcApFontLoader } from './AcApFontLoader';
import { acapInstallOpenFileDialog, acapUninstallOpenFileDialog, acapUpdateOpenFileDialogOptions } from './AcApOpenFileDialog';
import { AcApOpenFileProfiler } from './AcApOpenFileProfiler';
import { AcApOpenFileProgressController } from './AcApOpenFileProgressController';
import { checkWebworkerReadiness, DEFAULT_WEBWORKER_FILE_URLS, resetWebworkerReadinessCache } from './AcApWebworkerReadiness';
import { AcApXrefManager } from './AcApXrefManager';
import { AcApOpenViewMode } from './AcDbOpenDatabaseOptions';
var DEFAULT_BASE_URL = 'https://cdn.jsdelivr.net/gh/mlightcad/cad-data';
/** Default ISO drawing template loaded by {@link AcApDocManager.newDocument}. */
var DEFAULT_NEW_DRAWING_TEMPLATE = 'templates/acadiso.dxf';
/**
 * Built-in command alias table used when users do not provide explicit alias overrides.
 *
 * Rules:
 * - Key is the command global name in uppercase.
 * - Value is one or more aliases in uppercase.
 * - This table is intentionally partial; commands not listed here simply have no default aliases.
 *
 * Notes:
 * - Runtime lookup is case-insensitive because all aliases are normalized to uppercase.
 * - User-provided aliases in `AcApDocManagerOptions.commandAliases` have higher priority
 *   and will fully replace the defaults for the same command name.
 */
var DEFAULT_COMMAND_ALIASES = {
    ARC: ['A'],
    CIRCLE: ['C'],
    ELLIPSE: ['EL'],
    ERASE: ['E'],
    DIMLINEAR: ['DLI'],
    MEASUREDISTANCE: ['DI', 'DIST'],
    MEASUREAREA: ['AA', 'AREA'],
    MEASUREANGLE: ['ANG'],
    '-HATCH': ['-H'],
    IMAGEATTACH: ['IAT'],
    '-INSERT': ['I'],
    XATTACH: ['XA'],
    LAYER: ['LA'],
    '-LAYER': ['-LA'],
    LINE: ['L'],
    MLINE: ['ML'],
    MTEXT: ['T'],
    MOVE: ['M'],
    OFFSET: ['O'],
    COPY: ['CO'],
    ROTATE: ['RO'],
    OPEN: ['OP'],
    PAN: ['P'],
    POINT: ['PO'],
    POLYGON: ['POL'],
    PLINE: ['PL'],
    RAY: ['RA'],
    RECTANG: ['REC'],
    REGEN: ['RE'],
    SELECT: ['SE'],
    SPLINE: ['SPL'],
    XLINE: ['XL'],
    ZOOM: ['Z'],
    UNDO: ['U'],
    REDO: ['REDO']
};
/** AutoCAD-era default font fallback chain used when glyphs are missing. */
var DEFAULT_FONTS_PRESET = 'modern';
/**
 * Document manager that handles CAD document lifecycle and provides the main entry point for the CAD viewer.
 *
 * This singleton class manages:
 * - Document creation and opening (from URLs or file content)
 * - View and context management
 * - Command registration and execution
 * - Font loading for text rendering
 * - Event handling for document lifecycle
 *
 * The manager follows a singleton pattern to ensure only one instance manages the application state.
 */
var AcApDocManager = /** @class */ (function () {
    /**
     * Private constructor for singleton pattern.
     *
     * Creates an empty document with a 2D view and sets up the application context.
     * Registers default commands and creates an example document.
     *
     * @param options -Options for creating AcApDocManager instance
     * @private
     */
    function AcApDocManager(options) {
        if (options === void 0) { options = {}; }
        var _this = this;
        var _a, _b, _c, _d, _e;
        /** Optional OPENPROF session profiler (console stage timings) */
        this._openFileProfiler = new AcApOpenFileProfiler();
        /** Cached worker readiness; null until checked, then true or false */
        this._workersReady = null;
        /** Loaded overlay (reference/base drawing) state, keyed by overlay id */
        this._overlays = new Map();
        /** Monotonically increasing counter used to generate overlay ids */
        this._nextOverlayId = 1;
        /** Events fired during document lifecycle */
        this.events = {
            /** Fired before a document starts opening */
            documentToBeOpened: new AcCmEventManager(),
            /** Fired when a new document is created */
            documentCreated: new AcCmEventManager(),
            /** Fired when a document becomes active */
            documentActivated: new AcCmEventManager(),
            /** Fired when a worker readiness check completes */
            workersReady: new AcCmEventManager()
        };
        this._baseUrl = (_a = options.baseUrl) !== null && _a !== void 0 ? _a : DEFAULT_BASE_URL;
        this._htmlViewerRuntimeUrl = options.htmlViewerRuntimeUrl;
        this._commandAliasOverrides = this.normalizeCommandAliasConfig(options.commandAliases);
        this._openDocumentDefaults = options.openDocumentDefaults;
        if (options.useMainThreadDraw) {
            AcTrMTextRenderer.getInstance().setRenderMode('main');
        }
        else {
            AcTrMTextRenderer.getInstance().setRenderMode('worker');
        }
        FontManager.instance.setDefaultFonts(DEFAULT_FONTS_PRESET);
        FontManager.instance.lazyFontLoading = true;
        FontManager.instance.awaitFontsBeforeDraw = true;
        void AcTrMTextRenderer.getInstance().setLazyFontLoading(true);
        void AcTrMTextRenderer.getInstance().setAwaitFontsBeforeDraw(true);
        // Create one empty drawing
        var doc = new AcApDocument();
        var initialSize = (_c = (_b = options.container) === null || _b === void 0 ? void 0 : _b.getBoundingClientRect()) !== null && _c !== void 0 ? _c : {
            width: 300,
            height: 150
        };
        var callback = function () {
            var _a, _b, _c, _d, _e;
            if (options.autoResize) {
                var container = options.container;
                if (container) {
                    return {
                        width: Math.max(1, Math.floor(container.clientWidth)),
                        height: Math.max(1, Math.floor(container.clientHeight))
                    };
                }
                var box = (_a = options.container) === null || _a === void 0 ? void 0 : _a.getBoundingClientRect();
                return {
                    width: Math.max(1, Math.floor((_b = box === null || box === void 0 ? void 0 : box.width) !== null && _b !== void 0 ? _b : initialSize.width)),
                    height: Math.max(1, Math.floor((_c = box === null || box === void 0 ? void 0 : box.height) !== null && _c !== void 0 ? _c : initialSize.height))
                };
            }
            else {
                return {
                    width: (_d = options.width) !== null && _d !== void 0 ? _d : initialSize.width,
                    height: (_e = options.height) !== null && _e !== void 0 ? _e : initialSize.height
                };
            }
        };
        var view = new AcTrView2d({
            container: options.container,
            calculateSizeCallback: callback
        });
        this._context = new AcApContext(view, doc);
        this._fontLoader = new AcApFontLoader();
        var fontsUrl = (_d = options.fontsBaseUrl) !== null && _d !== void 0 ? _d : this.resolveFontsBaseUrl();
        this._fontLoader.baseUrl = fontsUrl;
        // On-demand loads go through FontManager's loader, not AcApFontLoader.
        FontManager.instance.baseUrl = fontsUrl;
        acdbHostApplicationServices().workingDatabase = doc.database;
        this._commandManager = new AcEdCommandStack();
        this.registerCommands();
        this._pluginManager = new AcApPluginManager(this._context, this._commandManager);
        var busyHost = (_e = options.busyIndicatorHost) !== null && _e !== void 0 ? _e : view.container;
        this._openFileProgress = new AcApOpenFileProgressController(busyHost);
        this._openFileProgress.setSceneBusyGate(function () { return _this.curView.isProcessingEntities; });
        this._busyIndicator = new AcApBusyIndicator(busyHost);
        acapBindCommandServices({
            showMessage: function (message, type, msgKey) {
                return _this.editor.showMessage(message, type, msgKey);
            },
            showBusyIndicator: function (message) { return _this.showBusyIndicator(message); },
            hideBusyIndicator: function () { return _this.hideBusyIndicator(); },
            withBusyIndicator: function (work, message) {
                return _this.withBusyIndicator(work, message);
            }
        });
        this.events.documentToBeOpened.addEventListener(function () {
            _this._openFileProgress.reset();
        });
        doc.database.events.openProgress.addEventListener(function (args) {
            _this._openFileProgress.handle({
                database: doc.database,
                percentage: args.percentage,
                stage: args.stage,
                subStage: args.subStage,
                subStageStatus: args.subStageStatus,
                data: args.data
            });
            // After doc header is loaded, need to set global ltscale and celtscale
            // It's too late when subStage is 'END'
            if (args.subStage === 'HEADER') {
                _this.curView.ltscale = doc.database.ltscale;
                _this.curView.celtscale = doc.database.celtscale;
                _this.curView.renderer.showLineWeight = doc.database.lwdisplay;
            }
        });
        if (options.preloadDefaultFonts) {
            void this.loadDefaultFonts();
        }
        this._webworkerFileUrls = options.webworkerFileUrls;
        this.registerWorkers(options.webworkerFileUrls);
        if (options.checkWorkersOnInit) {
            void this.areWorkersReady();
        }
        // Load plugins asynchronously (don't await to avoid blocking initialization)
        this.loadPlugins(options.plugins).catch(function (error) {
            log.error('[AcApDocManager] Error loading plugins:', error);
        });
        acapInstallOpenFileDialog({
            enabled: options.builtinOpenFileDialog !== false,
            getOpenDocumentDefaults: function () { return _this.resolveOpenDocumentDefaults(); }
        });
    }
    /**
     * Creates the singleton instance with an optional canvas element.
     *
     * This method should be called before accessing the `instance` property
     * if you want to provide a specific canvas element.
     *
     * @param options -Options for creating AcApDocManager instance
     * @returns The singleton instance
     */
    AcApDocManager.createInstance = function (options) {
        if (options === void 0) { options = {}; }
        if (AcApDocManager._instance == null) {
            AcApDocManager._instance = new AcApDocManager(options);
        }
        return this._instance;
    };
    /**
     * Checks whether configured worker scripts are reachable without creating an
     * {@link AcApDocManager} instance.
     */
    AcApDocManager.checkWebworkerReadiness = function (webworkerFileUrls) {
        return checkWebworkerReadiness(webworkerFileUrls);
    };
    Object.defineProperty(AcApDocManager, "instance", {
        /**
         * Gets the singleton instance of the document manager.
         * Throw one exception if the instance isn't created yet.
         *
         * @returns The singleton document manager instance
         */
        get: function () {
            if (!AcApDocManager._instance) {
                throw new Error('AcApDocManager instance is not created yet!');
            }
            return AcApDocManager._instance;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Destroy the view and unload all plugins
     */
    AcApDocManager.prototype.destroy = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this._pluginManager.unloadAllPlugins()];
                    case 1:
                        _a.sent();
                        this.context.doc.destroy();
                        acapUninstallOpenFileDialog();
                        AcTrMTextRenderer.resetInstance();
                        resetWebworkerReadinessCache();
                        AcApDocManager._instance = undefined;
                        return [2 /*return*/];
                }
            });
        });
    };
    Object.defineProperty(AcApDocManager.prototype, "workersReady", {
        /**
         * Last worker readiness result for this manager, or null if not checked yet.
         */
        get: function () {
            return this._workersReady;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Returns true when all configured worker files are reachable.
     *
     * Uses HEAD requests internally. A successful result is cached on this
     * instance for fast subsequent calls; failures update {@link workersReady}
     * to false but can be retried. The underlying URL probe does not cache
     * failures, so transient network errors can recover on a later call.
     */
    AcApDocManager.prototype.areWorkersReady = function () {
        var _this = this;
        if (this._workersReady === true) {
            return Promise.resolve(true);
        }
        if (!this._workersReadyCheckPromise) {
            this._workersReadyCheckPromise = checkWebworkerReadiness(this._webworkerFileUrls)
                .then(function (ready) {
                _this._workersReady = ready;
                _this._workersReadyCheckPromise = undefined;
                _this.events.workersReady.dispatch({ ready: ready });
                return ready;
            })
                .catch(function () {
                _this._workersReady = false;
                _this._workersReadyCheckPromise = undefined;
                _this.events.workersReady.dispatch({ ready: false });
                return false;
            });
        }
        return this._workersReadyCheckPromise;
    };
    Object.defineProperty(AcApDocManager.prototype, "context", {
        /**
         * Gets the current application context.
         *
         * The context binds the current document with its associated view.
         *
         * @returns The current application context
         */
        get: function () {
            return this._context;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocManager.prototype, "curDocument", {
        /**
         * Gets the currently open CAD document.
         *
         * @returns The current document instance
         */
        get: function () {
            return this._context.doc;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocManager.prototype, "mdiActiveDocument", {
        /**
         * Gets the currently active document.
         *
         * For now, this is the same as `curDocument` since only one document
         * can be active at a time.
         *
         * @returns The current active document
         */
        get: function () {
            return this._context.doc;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocManager.prototype, "curView", {
        /**
         * Gets the current 2D view used to display the drawing.
         *
         * @returns The current 2D view instance
         */
        get: function () {
            return this._context.view;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocManager.prototype, "editor", {
        /**
         * Gets the editor instance for handling user input.
         *
         * @returns The current editor instance
         */
        get: function () {
            return this._context.view.editor;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocManager.prototype, "commandManager", {
        /**
         * Gets command manager to look up and register commands
         *
         * @returns The command manager
         */
        get: function () {
            return this._commandManager;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocManager.prototype, "pluginManager", {
        /**
         * Gets plugin manager to load and unload plugins
         *
         * @returns The plugin manager
         */
        get: function () {
            return this._pluginManager;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocManager.prototype, "baseUrl", {
        /**
         * Base URL to load fonts
         */
        get: function () {
            return this._baseUrl;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocManager.prototype, "htmlViewerRuntimeUrl", {
        /**
         * URL of the offline HTML viewer runtime bundle used for HTML export.
         */
        get: function () {
            return this._htmlViewerRuntimeUrl;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Resolves colors for creating new entities.
     *
     * Returns:
     * - `entityColor`: the resolved RGB color (24-bit) to use for newly created entities.
     * - `layerColor`: the current layer's resolved RGB color (24-bit).
     */
    AcApDocManager.prototype.resolveColors = function () {
        var db = this.curDocument.database;
        var layer = db.tables.layerTable.getAt(db.clayer);
        var layerColorValue = this.resolveColorToRgb(layer === null || layer === void 0 ? void 0 : layer.color);
        var resolved = db.cecolor;
        if (resolved === null || resolved === void 0 ? void 0 : resolved.isByLayer) {
            resolved = layer === null || layer === void 0 ? void 0 : layer.color;
        }
        return {
            entityColor: this.resolveColorToRgb(resolved),
            layerColor: layerColorValue
        };
    };
    /**
     * Resolves an AcCmColor into a 24-bit RGB number.
     * Falls back to ACI 7 when the color is ByLayer/ByBlock or undefined.
     */
    AcApDocManager.prototype.resolveColorToRgb = function (color) {
        if (!color ||
            color.isByLayer ||
            color.isByBlock ||
            (color.isByACI && color.colorIndex === 7)) {
            return this.resolveAci7ForBackground();
        }
        var rgbValue = color.RGB;
        return rgbValue !== null && rgbValue !== void 0 ? rgbValue : this.resolveAci7ForBackground();
    };
    /**
     * Resolves ACI 7 based on the current viewer background color.
     * - Light background (white): use black.
     * - Dark background: use white.
     */
    AcApDocManager.prototype.resolveAci7ForBackground = function () {
        var bg = this.curView.backgroundColor;
        return bg === 0xffffff ? 0x000000 : 0xffffff;
    };
    Object.defineProperty(AcApDocManager.prototype, "avaiableFonts", {
        /**
         * Gets the list of available fonts that can be loaded.
         *
         * Note: These fonts are available for loading but may not be loaded yet.
         *
         * @returns Array of available font names
         */
        get: function () {
            return this._fontLoader.avaiableFonts;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Loads the specified fonts for text rendering.
     *
     * @param fonts - Array of font names to load
     * @returns Promise that resolves when fonts are loaded
     *
     * @example
     * ```typescript
     * await docManager.loadFonts(['Arial', 'Times New Roman']);
     * ```
     */
    AcApDocManager.prototype.loadFonts = function (fonts) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this._fontLoader.load(fonts)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Loads default fonts for CAD text rendering.
     *
     * This method loads either the specified fonts or the configured default font
     * fallback chains ({@link DEFAULT_FONTS_PRESET}, currently `modern`: text
     * `hztxt` 鈫?`simsun`, symbol `amgdt`) if no fonts are provided. The loaded
     * fonts are used for rendering CAD text entities like MText and Text in the viewer.
     *
     * It is better to load default fonts when viewer is initialized so that the viewer can
     * render text correctly if fonts used in the document are not available.
     *
     * @param fonts - Optional array of font names to load. If not provided or null,
     *               loads the active {@link FontManager.getFontsToLoad} chains
     * @returns Promise that resolves when all specified fonts are loaded
     *
     * @example
     * ```typescript
     * // Load the modern default font chain
     * await docManager.loadDefaultFonts();
     *
     * // Load specific fonts
     * await docManager.loadDefaultFonts(['Arial', 'SimSun']);
     *
     * // Load no fonts (empty array)
     * await docManager.loadDefaultFonts([]);
     * ```
     *
     * @see {@link AcApFontLoader.load} - The underlying font loading implementation
     * @see {@link createExampleDoc} - Method that uses this for example document creation
     */
    AcApDocManager.prototype.loadDefaultFonts = function (fonts) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(fonts == null)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this._fontLoader.load(__spreadArray([], __read(FontManager.instance.getFontsToLoad()), false))];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 2: return [4 /*yield*/, this._fontLoader.load(fonts)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Opens a CAD document from a URL.
     *
     * This method loads a document from the specified URL and replaces the current document.
     * It handles the complete document lifecycle including before/after open events.
     *
     * @param url - The URL of the CAD file to open
     * @param options - Optional database opening options. If not provided, default options with font loader will be used
     * @returns Promise that resolves to true if the document was successfully opened, false otherwise
     *
     * @example
     * ```typescript
     * const success = await docManager.openUrl('https://example.com/drawing.dwg');
     * if (success) {
     *   log.info('Document opened successfully');
     * }
     * ```
     */
    AcApDocManager.prototype.openUrl = function (url, options) {
        return __awaiter(this, void 0, void 0, function () {
            var isSuccess, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        options = this.setOptions(options);
                        this.onBeforeOpenDocument(options);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, this._openFileProgress.beginOpen(this.context.doc.database)
                            // TODO: The correct way is to create one new context instead of using old context and document
                        ];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.context.doc.openUri(url, options)];
                    case 3:
                        isSuccess = _a.sent();
                        this.onAfterOpenDocument(isSuccess, options);
                        return [2 /*return*/, isSuccess];
                    case 4:
                        error_1 = _a.sent();
                        this._openFileProfiler.cancel();
                        throw error_1;
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Opens a CAD document from file content.
     *
     * This method loads a document from the provided file content (binary data)
     * and replaces the current document. It handles the complete document lifecycle
     * including before/after open events.
     *
     * @param fileName - The name of the file being opened (used for format detection)
     * @param content - The file content
     * @param options - Database opening options including font loader settings
     * @returns Promise that resolves to true if the document was successfully opened, false otherwise
     *
     * @example
     * ```typescript
     * const fileContent = await file.arrayBuffer();
     * const success = await docManager.openDocument('drawing.dwg', fileContent, options);
     * ```
     */
    AcApDocManager.prototype.openDocument = function (fileName, content, options) {
        return __awaiter(this, void 0, void 0, function () {
            var isSuccess, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        options = this.setOptions(options);
                        this.onBeforeOpenDocument(options);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, this._openFileProgress.beginOpen(this.context.doc.database)
                            // TODO: The correct way is to create one new context instead of using old context and document
                        ];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.context.doc.openDocument(fileName, content, options)];
                    case 3:
                        isSuccess = _a.sent();
                        this.onAfterOpenDocument(isSuccess, options);
                        return [2 /*return*/, isSuccess];
                    case 4:
                        error_2 = _a.sent();
                        this._openFileProfiler.cancel();
                        throw error_2;
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Loads a DWG/DXF file as a read-only overlay (base drawing/reference)
     * rendered alongside the currently open document in the same WCS
     * coordinate system, without replacing it.
     *
     * Unlike {@link openDocument}, this parses the file into a standalone
     * {@link AcDbDatabase} that never becomes `curDocument` — it isn't touched
     * by undo, the layer panel/table, or selection. Overlay geometry currently
     * covers top-level entities (lines, arcs, polylines, text, hatch, etc.);
     * block (INSERT) expansion, viewports, and dimensions are not yet
     * supported and are skipped.
     *
     * @param fileName - Input file name, used to determine DWG vs DXF from its extension.
     * @param content - Input file content as an `ArrayBuffer`.
     * @param options - Input options forwarded to the underlying database read.
     * @returns The generated overlay id, used with {@link removeOverlay} and
     * {@link setOverlayVisible}.
     *
     * @example
     * ```typescript
     * const fileContent = await file.arrayBuffer();
     * const overlayId = await docManager.loadOverlay('base.dwg', fileContent);
     * docManager.setOverlayVisible(overlayId, false); // hide it later
     * docManager.removeOverlay(overlayId); // or remove it entirely
     * ```
     */
    AcApDocManager.prototype.loadOverlay = function (fileName_1, content_1) {
        return __awaiter(this, arguments, void 0, function (fileName, content, options) {
            var db, fileExtension;
            var _this = this;
            var _a;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        db = new AcDbDatabase();
                        fileExtension = (_a = fileName.split('.').pop()) === null || _a === void 0 ? void 0 : _a.toLocaleLowerCase();
                        return [4 /*yield*/, acapWithSecondaryDatabase(db, function () { return __awaiter(_this, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, db.read(content, __assign({ readOnly: true }, options), fileExtension === 'dwg' ? AcDbFileType.DWG : AcDbFileType.DXF)];
                                        case 1:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _b.sent();
                        return [2 /*return*/, this.registerOverlayDatabase(db)];
                }
            });
        });
    };
    /**
     * Registers an already-parsed read-only database as an overlay.
     *
     * Prefer this when the caller already loaded the secondary database (e.g.
     * XATTACH extents preview) to avoid reading the same file twice.
     */
    AcApDocManager.prototype.registerOverlayDatabase = function (db) {
        return __awaiter(this, void 0, void 0, function () {
            var view, layout, overlayId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        view = this.curView;
                        return [4 /*yield*/, view.addOverlayEntities(db)];
                    case 1:
                        layout = _a.sent();
                        overlayId = "overlay-".concat(this._nextOverlayId++);
                        this._overlays.set(overlayId, { db: db, layout: layout });
                        view.isDirty = true;
                        return [2 /*return*/, overlayId];
                }
            });
        });
    };
    /**
     * Removes a previously loaded overlay and disposes its rendered geometry.
     *
     * @param overlayId - Input the id returned by {@link loadOverlay}.
     * @returns True when an overlay with the given id was found and removed.
     */
    AcApDocManager.prototype.removeOverlay = function (overlayId) {
        var overlay = this._overlays.get(overlayId);
        if (!overlay)
            return false;
        var view = this.curView;
        view.cadScene.internalScene.remove(overlay.layout.internalObject);
        overlay.layout.clear();
        this._overlays.delete(overlayId);
        view.isDirty = true;
        return true;
    };
    /**
     * Shows or hides a previously loaded overlay without removing it.
     *
     * @param overlayId - Input the id returned by {@link loadOverlay}.
     * @param visible - Input whether the overlay should be visible.
     * @returns True when an overlay with the given id was found.
     */
    AcApDocManager.prototype.setOverlayVisible = function (overlayId, visible) {
        var overlay = this._overlays.get(overlayId);
        if (!overlay)
            return false;
        overlay.layout.visible = visible;
        this.curView.isDirty = true;
        return true;
    };
    /**
     * Removes all loaded overlays and disposes their geometry.
     */
    AcApDocManager.prototype.clearOverlays = function () {
        var e_1, _a;
        try {
            for (var _b = __values(__spreadArray([], __read(this._overlays.keys()), false)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var overlayId = _c.value;
                this.removeOverlay(overlayId);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
    };
    Object.defineProperty(AcApDocManager.prototype, "overlayIds", {
        /**
         * Ids of all currently loaded overlays.
         */
        get: function () {
            return Array.from(this._overlays.keys());
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Returns the rendered layout for a loaded overlay, if any.
     *
     * Used by {@link AcApXrefManager} to apply INSERT transforms to reference
     * geometry without registering the layout in {@link AcTrScene}.
     */
    AcApDocManager.prototype.getOverlayLayout = function (overlayId) {
        var _a;
        return (_a = this._overlays.get(overlayId)) === null || _a === void 0 ? void 0 : _a.layout;
    };
    /**
     * Creates a new CAD document from the default ISO drawing template.
     *
     * This method loads the predefined template (`acadiso.dxf`) from {@link baseUrl}
     * and replaces the current document in write mode with default open options.
     *
     * @param options - Optional database opening options merged with write mode
     * @returns Promise that resolves to true if the document was successfully created
     *
     * @example
     * ```typescript
     * const success = await docManager.newDocument();
     * ```
     */
    AcApDocManager.prototype.newDocument = function (options) {
        return __awaiter(this, void 0, void 0, function () {
            var baseUrl, templateUrl, openOptions, isSuccess;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        baseUrl = this.baseUrl.endsWith('/')
                            ? this.baseUrl
                            : "".concat(this.baseUrl, "/");
                        templateUrl = "".concat(baseUrl).concat(DEFAULT_NEW_DRAWING_TEMPLATE);
                        openOptions = this.setOptions(__assign(__assign({}, options), { mode: AcEdOpenMode.Write }));
                        this.onBeforeOpenDocument(openOptions);
                        return [4 /*yield*/, this._openFileProgress.beginOpen(this.context.doc.database)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.context.doc.openUri(templateUrl, openOptions)];
                    case 2:
                        isSuccess = _a.sent();
                        if (isSuccess) {
                            this.context.doc.resetNewDocumentIdentity();
                        }
                        this.onAfterOpenDocument(isSuccess, openOptions);
                        return [2 /*return*/, isSuccess];
                }
            });
        });
    };
    /**
     * Sets default options applied when opening files through the built-in OPEN dialog.
     */
    AcApDocManager.prototype.setOpenDocumentDefaults = function (defaults) {
        var _this = this;
        this._openDocumentDefaults = defaults;
        acapUpdateOpenFileDialogOptions({
            enabled: true,
            getOpenDocumentDefaults: function () { return _this.resolveOpenDocumentDefaults(); }
        });
    };
    /**
     * Resolves default open options for the built-in OPEN file dialog.
     */
    AcApDocManager.prototype.resolveOpenDocumentDefaults = function () {
        var defaults = this._openDocumentDefaults;
        if (defaults == null) {
            return { minimumChunkSize: 1000 };
        }
        if (typeof defaults === 'function') {
            return defaults();
        }
        return defaults;
    };
    /**
     * Redraws the current view. Currently it is used once you modified font mapping
     * for missed fonts so that the drawing can apply new fonts.
     */
    AcApDocManager.prototype.regen = function () {
        this.curView.clear();
        this.context.doc.database.regen();
    };
    /**
     * Resolves the font repository URL from {@link baseUrl}.
     */
    AcApDocManager.prototype.resolveFontsBaseUrl = function () {
        var base = this._baseUrl.endsWith('/')
            ? this._baseUrl
            : "".concat(this._baseUrl, "/");
        return "".concat(base, "fonts/");
    };
    /**
     * Search through all of the local and translated names in all of the command groups in the command stack
     * starting at the top of the stack trying to find a match with cmdName. If a match is found, the matched
     * AcEdCommand object is returned. Otherwise undefined is returned to indicate that the command could not
     * be found. If more than one command of the same name is present in the command stack (that is, in
     * separate command groups), then the first one found is used.
     *
     * The command which is compatible with the open mode of the current document is only returned
     *
     * @param cmdName - Input the command name to search for
     * @returns Return the matched AcEdCommand object if a match is found and compatible with the open mode of
     * the current document. Otherwise, return undefined.
     */
    AcApDocManager.prototype.lookupLocalCmd = function (cmdName) {
        return this._commandManager.lookupLocalCmd(cmdName, this.curDocument.openMode);
    };
    /**
     * Search through all of the global and untranslated names in all of the command groups in the command
     * stack starting at the top of the stack trying to find a match with cmdName. If a match is found, the
     * matched AcEdCommand object is returned. Otherwise undefined is returned to indicate that the command
     * could not be found. If more than one command of the same name is present in the command stack (that
     * is, in separate command groups), then the first one found is used.
     *
     * The command is only returned if it is compatible with that open mode of the current document.
     * Higher value modes are compatible with lower value modes.
     *
     * @param cmdName - Input the command name to search for
     * @returns Return the matched AcEdCommand object if a match is found and compatible with the open mode
     * of the current document. Otherwise, return undefined.
     */
    AcApDocManager.prototype.lookupGlobalCmd = function (cmdName) {
        return this._commandManager.lookupGlobalCmd(cmdName, this.curDocument.openMode);
    };
    /**
     * Fuzzy search for commands by prefix using the command iterator.
     *
     * This method iterates through all commands in all command groups and returns those
     * whose global or local names start with the provided prefix. The search is case-insensitive.
     * Only commands which are compatible with that open mode of the current document are returned.
     * Higher value modes are compatible with lower value modes.
     *
     * @param prefix - The prefix string to search for. Case-insensitive.
     * @returns An array of objects containing matched commands and their corresponding group names.
     */
    AcApDocManager.prototype.searchCommandsByPrefix = function (prefix) {
        return this._commandManager.searchCommandsByPrefix(prefix, this.curDocument.openMode);
    };
    /**
     * Registers all default commands available in the CAD viewer.
     *
     * This method sets up the command system by registering built-in commands including:
     * - cdxf: Convert to DXF
     * - pngout: Export to PNG
     * - log: Output debug information in console
     * - open: Open document
     * - qnew: Quick new document
     * - pan: Pan/move the view
     * - select: Select entities
     * - zoom: Zoom in/out
     *
     * All commands are registered under the system command group.
     */
    AcApDocManager.prototype.registerCommands = function () {
        var _this = this;
        var register = this._commandManager;
        /**
         * Helper for registering one built-in system command with resolved aliases.
         *
         * Alias resolution order:
         * 1. User override from `options.commandAliases`
         * 2. Built-in defaults from `DEFAULT_COMMAND_ALIASES`
         * 3. Empty list (no alias)
         *
         * @param cmdGlobalName - Global command name (language-neutral)
         * @param cmdLocalName - Localized/display command name
         * @param cmd - Command implementation instance
         */
        var addSystemCommand = function (cmdGlobalName, cmdLocalName, cmd) {
            var _a;
            var defaults = (_a = DEFAULT_COMMAND_ALIASES[cmdGlobalName.toUpperCase()]) !== null && _a !== void 0 ? _a : [];
            register.addCommand(AcEdCommandStack.SYSTEMT_COMMAND_GROUP_NAME, cmdGlobalName, cmdLocalName, cmd, _this.resolveCommandAliases(cmdGlobalName, defaults));
        };
        addSystemCommand('about', 'about', new AcApAboutCmd());
        addSystemCommand('arc', 'arc', new AcApArcCmd());
        addSystemCommand('cachefont', 'cachefont', new AcApCacheFontCmd());
        addSystemCommand('circle', 'circle', new AcApCircleCmd());
        addSystemCommand('cdxf', 'cdxf', new AcApConvertToDxfCmd());
        addSystemCommand('pngout', 'pngout', new AcApConvertToPngCmd());
        addSystemCommand('entout', 'entout', new AcApEntityPreviewCmd());
        addSystemCommand('ellipse', 'ellipse', new AcApEllipseCmd());
        addSystemCommand('erase', 'erase', new AcApEraseCmd());
        addSystemCommand('hideobjects', 'hideobjects', new AcApHideObjectsCmd());
        addSystemCommand('dimlinear', 'dimlinear', new AcApDimLinearCmd());
        addSystemCommand('measuredistance', 'measuredistance', new AcApMeasureDistanceCmd());
        addSystemCommand('measurearea', 'measurearea', new AcApMeasureAreaCmd());
        addSystemCommand('measureangle', 'measureangle', new AcApMeasureAngleCmd());
        addSystemCommand('measurearc', 'measurearc', new AcApMeasureArcCmd());
        addSystemCommand('clearmeasurements', 'clearmeasurements', new AcApClearMeasurementsCmd());
        addSystemCommand('-hatch', '-hatch', new AcApHatchCmd());
        addSystemCommand('imageattach', 'imageattach', new AcApImageAttachCmd());
        addSystemCommand('-insert', '-insert', new AcApInsertCmd());
        addSystemCommand('xattach', 'xattach', new AcApXAttachCmd());
        addSystemCommand('-layer', '-layer', new AcApLayerCmd());
        addSystemCommand('laycur', 'laycur', new AcApLayerCurCmd());
        addSystemCommand('laydel', 'laydel', new AcApLayerDelCmd());
        addSystemCommand('layfrz', 'layfrz', new AcApLayerFreezeCmd());
        addSystemCommand('layiso', 'layiso', new AcApLayerIsoCmd());
        addSystemCommand('laylck', 'laylck', new AcApLayerLockCmd());
        addSystemCommand('layon', 'layon', new AcApLayerOnCmd());
        addSystemCommand('layoff', 'layoff', new AcApLayoffCmd());
        addSystemCommand('laythw', 'laythw', new AcApLayerThawCmd());
        addSystemCommand('layuniso', 'layuniso', new AcApLayerUnisoCmd());
        addSystemCommand('layulk', 'layulk', new AcApLayerUnlockCmd());
        addSystemCommand('layerp', 'layerp', new AcApLayerPCmd());
        addSystemCommand('layerclose', 'layerclose', new AcApLayerCloseCmd());
        addSystemCommand('line', 'line', new AcApLineCmd());
        addSystemCommand('mline', 'mline', new AcApMLineCmd());
        addSystemCommand('mtext', 'mtext', new AcApMTextCmd());
        addSystemCommand('webcadgroup', 'webcadgroup', new AcApObjectGroupCmd('create'));
        addSystemCommand('webcadungroup', 'webcadungroup', new AcApObjectGroupCmd('ungroup'));
        addSystemCommand('webcadsingle', 'webcadsingle', new AcApObjectGroupCmd('single'));
        addSystemCommand('webcadwhole', 'webcadwhole', new AcApObjectGroupCmd('whole'));
        addSystemCommand('webcadcopy', 'webcadcopy', new AcApObjectGroupCmd('copy'));
        addSystemCommand('webcadmove', 'webcadmove', new AcApObjectGroupCmd('move'));
        addSystemCommand('copy', 'copy', new AcApCopyCmd());
        addSystemCommand('move', 'move', new AcApMoveCmd());
        addSystemCommand('offset', 'offset', new AcApOffsetCmd());
        addSystemCommand('rotate', 'rotate', new AcApRotateCmd());
        addSystemCommand('log', 'log', new AcApLogCmd());
        addSystemCommand('open', 'open', new AcApOpenCmd());
        addSystemCommand('pan', 'pan', new AcApPanCmd());
        addSystemCommand('point', 'point', new AcApPointCmd());
        addSystemCommand('polygon', 'polygon', new AcApPolygonCmd());
        addSystemCommand('pline', 'pline', new AcApPolylineCmd());
        addSystemCommand('qnew', 'qnew', new AcApQNewCmd());
        addSystemCommand('ray', 'ray', new AcApRayCmd());
        addSystemCommand('rectang', 'rectang', new AcApRectCmd());
        addSystemCommand('regen', 'regen', new AcApRegenCmd());
        addSystemCommand('revcircle', 'revcircle', new AcApRevCircleCmd());
        addSystemCommand('revcloud', 'revcloud', new AcApRevCloudCmd());
        addSystemCommand('revrect', 'revrect', new AcApRevRectCmd());
        addSystemCommand('revvis', 'revvis', new AcApRevVisibilityCmd());
        addSystemCommand('select', 'select', new AcApSelectCmd());
        addSystemCommand('sketch', 'sketch', new AcApSketchCmd());
        addSystemCommand('spline', 'spline', new AcApSplineCmd());
        addSystemCommand('switchbg', 'switchbg', new AcApSwitchBgCmd());
        addSystemCommand('unisolateobjects', 'unisolateobjects', new AcApUnisolateObjectsCmd());
        addSystemCommand('xline', 'xline', new AcApXLineCmd());
        addSystemCommand('undo', 'undo', new AcApUndoCmd());
        addSystemCommand('redo', 'redo', new AcApRedoCmd());
        addSystemCommand('zoom', 'zoom', new AcApZoomCmd());
        // Register system variables as commands
        var sysVars = AcDbSysVarManager.instance().getAllDescriptors();
        sysVars.forEach(function (sysVar) {
            register.addCommand(AcEdCommandStack.SYSTEMT_COMMAND_GROUP_NAME, sysVar.name, sysVar.name, new AcApSysVarCmd(), _this.resolveCommandAliases(sysVar.name, []));
        });
    };
    /**
     * Normalizes external command alias configuration into an internal map.
     *
     * Normalization rules:
     * - Command names and aliases are trimmed and converted to uppercase.
     * - Empty command names are ignored.
     * - Alias strings are deduplicated per command.
     * - Alias values identical to the command name are ignored.
     *
     * This method does not validate cross-command conflicts; conflict checks are
     * handled by `AcEdCommandStack.addCommand` during registration.
     *
     * @param config - Optional command alias configuration from user options
     * @returns Normalized alias override map keyed by command global name
     */
    AcApDocManager.prototype.normalizeCommandAliasConfig = function (config) {
        var map = new Map();
        if (!config) {
            return map;
        }
        Object.entries(config).forEach(function (_a) {
            var _b = __read(_a, 2), commandName = _b[0], aliases = _b[1];
            var normalizedCommandName = commandName.trim().toUpperCase();
            if (!normalizedCommandName) {
                return;
            }
            var aliasList = Array.isArray(aliases) ? aliases : [aliases];
            var normalizedAliases = new Set();
            aliasList.forEach(function (alias) {
                var normalizedAlias = alias.trim().toUpperCase();
                if (normalizedAlias && normalizedAlias !== normalizedCommandName) {
                    normalizedAliases.add(normalizedAlias);
                }
            });
            map.set(normalizedCommandName, __spreadArray([], __read(normalizedAliases), false));
        });
        return map;
    };
    /**
     * Resolves the final alias list for a command.
     *
     * Behavior:
     * - If the user configured aliases for this command, return that list directly.
     * - Otherwise, return normalized built-in defaults.
     *
     * All returned aliases are uppercase and deduplicated. Any alias equal to the
     * command name itself is dropped to avoid redundant/ambiguous registration.
     *
     * @param commandName - Command global name
     * @param defaultAliases - Built-in default aliases for this command
     * @returns Final aliases used for command registration
     */
    AcApDocManager.prototype.resolveCommandAliases = function (commandName, defaultAliases) {
        var normalizedCommandName = commandName.trim().toUpperCase();
        var configuredAliases = this._commandAliasOverrides.get(normalizedCommandName);
        if (configuredAliases) {
            return __spreadArray([], __read(configuredAliases), false);
        }
        var normalizedDefaults = new Set();
        defaultAliases.forEach(function (alias) {
            var normalizedAlias = alias.trim().toUpperCase();
            if (normalizedAlias && normalizedAlias !== normalizedCommandName) {
                normalizedDefaults.add(normalizedAlias);
            }
        });
        return __spreadArray([], __read(normalizedDefaults), false);
    };
    /**
     * Executes a command by its string name.
     *
     * This method looks up a registered command by name and executes it with the current context.
     * If the command is not registered yet, it attempts to load a lazy plugin whose trigger
     * matches the command name (see {@link AcApPluginManager.loadByTrigger}).
     * It checks if the command's required mode is compatible with the document's current mode.
     * If the command is not found or not compatible, an error is thrown.
     *
     * @param cmdStr - The command string to execute (e.g., 'pan', 'zoom', 'select')
     * @throws {Error} If the command is not found or if the command's mode is not compatible with the document's mode
     *
     * @example
     * ```typescript
     * docManager.sendStringToExecute('zoom');
     * docManager.sendStringToExecute('pan');
     * ```
     */
    AcApDocManager.prototype.sendStringToExecute = function (cmdStr) {
        var _this = this;
        void this.executeCommandString(cmdStr).catch(function (error) {
            var message = error instanceof Error ? error.message : String(error);
            _this.editor.showMessage(message, 'error');
            log.error("[AcApDocManager] Command failed: ".concat(cmdStr), error);
        });
    };
    /**
     * Executes a command script, loading lazy plugins when needed.
     *
     * When the command is missing from the command stack, {@link AcApPluginManager.loadByTrigger}
     * is invoked so plugins registered via {@link AcApPluginManager.registerLazyPlugin} can load.
     *
     * @param cmdStr - Command script (first line is the command name)
     */
    AcApDocManager.prototype.executeCommandString = function (cmdStr) {
        return __awaiter(this, void 0, void 0, function () {
            var lines, _a, cmdName, scriptInputs, documentMode, cmd, loaded, promise;
            var _this = this;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        lines = this.splitCommandScript(cmdStr);
                        if (!lines.length) {
                            throw new Error('Command string is empty');
                        }
                        _a = __read(lines), cmdName = _a[0], scriptInputs = _a.slice(1);
                        documentMode = this.context.doc.openMode;
                        cmd = (_b = this._commandManager.lookupGlobalCmd(cmdName)) !== null && _b !== void 0 ? _b : this._commandManager.lookupLocalCmd(cmdName, documentMode);
                        if (!!cmd) return [3 /*break*/, 2];
                        return [4 /*yield*/, this._pluginManager.loadByTrigger(cmdName)];
                    case 1:
                        loaded = _d.sent();
                        if (loaded) {
                            cmd =
                                (_c = this._commandManager.lookupGlobalCmd(cmdName)) !== null && _c !== void 0 ? _c : this._commandManager.lookupLocalCmd(cmdName, documentMode);
                        }
                        _d.label = 2;
                    case 2:
                        if (!cmd) {
                            throw new Error("Command '".concat(cmdName, "' not found"));
                        }
                        // Check mode compatibility: document mode must be >= command mode
                        if (documentMode < cmd.mode) {
                            throw new Error("Command '".concat(cmdName, "' requires mode '").concat(AcEdOpenMode[cmd.mode], "' but document is in mode '").concat(AcEdOpenMode[documentMode], "'!"));
                        }
                        // AutoCAD-style command exclusivity: cancel any in-flight command before
                        // starting this one. The previous command's pending prompt is rejected
                        // with `AcEdPromptStatus.Cancel`, and we await its `trigger()` settlement
                        // so its `commandEnded` lifecycle finishes before the new one begins.
                        return [4 /*yield*/, this._commandManager.cancelActive()];
                    case 3:
                        // AutoCAD-style command exclusivity: cancel any in-flight command before
                        // starting this one. The previous command's pending prompt is rejected
                        // with `AcEdPromptStatus.Cancel`, and we await its `trigger()` settlement
                        // so its `commandEnded` lifecycle finishes before the new one begins.
                        _d.sent();
                        this.editor.clearScriptInputs();
                        this.editor.enqueueScriptInputs(scriptInputs);
                        promise = cmd.trigger(this.context).finally(function () {
                            _this.editor.clearScriptInputs();
                            _this._commandManager.clearActive(cmd);
                        });
                        this._commandManager.markActive(cmd, this.curView, promise);
                        return [4 /*yield*/, promise];
                    case 4:
                        _d.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Splits command script into Enter-separated values.
     * First line is command name, remaining lines are queued inputs for getXXX.
     */
    AcApDocManager.prototype.splitCommandScript = function (commandScript) {
        var source = commandScript.includes('\n') || commandScript.includes('\r')
            ? commandScript
            : commandScript.replace(/\\n/g, '\n');
        var lines = source.replace(/\r\n/g, '\n').split('\n');
        if (!lines.length)
            return [];
        var cmdName = lines[0].trim();
        if (!cmdName)
            return [];
        return __spreadArray([cmdName], __read(lines.slice(1)), false);
    };
    /**
     * Configures layout information for the current view.
     *
     * Sets up the active layout block table record ID and model space block table
     * record ID based on the current document's space configuration.
     */
    AcApDocManager.prototype.setActiveLayout = function () {
        var currentView = this.curView;
        var db = this.curDocument.database;
        currentView.activeLayoutBtrId = db.currentSpaceId;
        currentView.modelSpaceBtrId = db.tables.blockTable.modelSpace.objectId;
    };
    /**
     * Performs cleanup operations before opening a new document.
     *
     * This protected method is called automatically before any document opening operation.
     * It clears the current view to prepare for the new document content.
     *
     * @protected
     */
    AcApDocManager.prototype.onBeforeOpenDocument = function (options) {
        var _a, _b;
        this.events.documentToBeOpened.dispatch({
            doc: this.context.doc,
            mode: this.getDocumentEventMode(options)
        });
        // Drop xref sessions first so their overlay ids are removed via unload.
        AcApXrefManager.instance.clearAll();
        this.clearOverlays();
        this.curView.bindDrawDatabase(this.context.doc.database);
        this.curView.progressiveRendering =
            (_a = options === null || options === void 0 ? void 0 : options.progressiveRendering) !== null && _a !== void 0 ? _a : false;
        this._openFileProgress.setSeeThroughOverlay((_b = options === null || options === void 0 ? void 0 : options.progressiveRendering) !== null && _b !== void 0 ? _b : false);
        this.curView.clear();
        this.curView.beginDocumentOpen();
        // OPENPROF: start stage timings before db.read / entity flush.
        this._openFileProfiler.begin(this.context.doc.database);
    };
    /**
     * Performs setup operations after a document opening attempt.
     *
     * This protected method is called automatically after any document opening operation.
     * If the document was successfully opened, it dispatches the documentActivated event,
     * sets up layout information, and zooms the view to fit the content.
     *
     * A large DWG/DXF parse can fail (e.g. a worker timeout) after entities have already
     * been committed to the database in earlier pipeline stages, leaving `isSuccess` false
     * while the database already has valid, non-empty extents. Without this check the view
     * never initializes and the user is left with a blank canvas despite the data being in
     * memory. When that happens, treat it as a recovered partial open so the view still
     * activates and frames whatever content did land.
     *
     * @param isSuccess - Whether the document was successfully opened
     * @protected
     */
    AcApDocManager.prototype.onAfterOpenDocument = function (isSuccess, options) {
        var _a;
        var recoveredPartialContent = !isSuccess && this.hasRecoverablePartialContent();
        if (isSuccess || recoveredPartialContent) {
            this.context.doc.destroy();
            var doc = this.context.doc;
            this.events.documentActivated.dispatch({
                doc: doc,
                mode: this.getDocumentEventMode(options)
            });
            this.setActiveLayout();
            this.curView.syncDisplaySysVars(doc.database);
            var db = doc.database;
            // View framing at document open time (see `openViewMode`):
            //
            // 1. **Paper space + has LIMMIN/LIMMAX**: frame the authoritative
            //    paper sheet rectangle (`AcDbLayout.limits`). Real-world DWGs
            //    frequently mix scales inside paper space (e.g. a title block
            //    authored in mm alongside viewport rectangles authored in m),
            //    so the entity bounding box is unreliable here 鈥?it gets
            //    dominated by the largest-scale outliers and shrinks the
            //    actual paper to a grain.
            //
            // 2. **Extents** (Read/Review default): poll `zoomToFitDrawing`
            //    and frame batch-derived geometry bounds once entities land.
            //
            // 3. **Saved** (Write default) in model space: restore VPORT
            //    `*ACTIVE`, then frame EXTMIN/EXTMAX when no saved view exists.
            //
            // 4. **Fallback** (paper without limits, or model with empty
            //    extents 鈥?typically DXF): poll `zoomToFitDrawing` and frame
            //    the populated layout bounding box once entities land.
            //
            // The pre-fix code used `db.extmin/db.extmax` (always model-space
            // EXTMIN/EXTMAX sysvars) even when opening into paper, landing on
            // coordinates that don't exist in paper WCS. Paper layout would
            // render zoomed into a random quadrant 鈥?title block looking
            // giant, viewport collapsed to pixels. See
            // `next_14_viewports_full.md` Bug C-open.
            var modelSpaceId = db.tables.blockTable.modelSpace.objectId;
            var isPaperSpaceActive = db.currentSpaceId !== modelSpaceId;
            var activeLayout = acdbHostApplicationServices().layoutManager.getActiveLayout(db);
            var layoutLimits = activeLayout === null || activeLayout === void 0 ? void 0 : activeLayout.limits;
            var openViewMode = this.resolveOpenViewMode(options);
            var view = this.curView;
            var progressiveRendering = (_a = options === null || options === void 0 ? void 0 : options.progressiveRendering) !== null && _a !== void 0 ? _a : false;
            if (isPaperSpaceActive && layoutLimits && !layoutLimits.isEmpty()) {
                view.zoomTo(layoutLimits);
            }
            else if (openViewMode === AcApOpenViewMode.Extents) {
                if (progressiveRendering) {
                    view.beginProgressiveOpenFit();
                }
                view.zoomToFitDrawing();
            }
            else if (!isPaperSpaceActive) {
                var canvasAspect = view.width / Math.max(view.height, 1);
                var vport = db.tables.viewportTable.getActiveVport();
                // Restore AutoCAD's saved *ACTIVE view without EXTMIN/EXTMAX heuristics.
                // Many real drawings store a valid saved view far from $EXTMIN/$EXTMAX
                // (e.g. title-block extents vs. model content at large coordinates).
                var activeModelViewBox = vport === null || vport === void 0 ? void 0 : vport.modelViewBox(canvasAspect);
                if (activeModelViewBox) {
                    view.zoomTo(activeModelViewBox);
                }
                else if (this.hasUsableDrawingExtents(db)) {
                    view.zoomTo(new AcGeBox2d(db.extmin, db.extmax));
                }
                else {
                    if (progressiveRendering) {
                        view.beginProgressiveOpenFit();
                    }
                    view.zoomToFitDrawing();
                }
            }
            else {
                if (progressiveRendering) {
                    view.beginProgressiveOpenFit();
                }
                view.zoomToFitDrawing();
            }
            // Tell the view we've already framed the startup layout, so that
            // when the user later switches to a different tab and back, the
            // `layoutSwitched` handler doesn't re-zoom and trash their pan/zoom
            // state on this layout. Cast is intentional: `setActiveLayout`
            // above relies on `curView` being an `AcTrView2d`, and the
            // markLayoutAsInitialized method is part of that contract.
            ;
            this.curView.markLayoutAsInitialized(db.currentSpaceId);
            // OPENPROF: db.read is done; wait for batchConvert to drain, then print.
            this._openFileProfiler.markReadCompleteAndScheduleReport(view);
            // After in-flight convert idles, materialize layers that never arrived so
            // pending INSERT/实体 flush instead of staying forever invisible.
            void this.releaseOrphanPendingAfterOpen(view);
        }
        else {
            this._openFileProfiler.cancel();
            this.curView.endProgressiveOpenFit();
            this.curView.releaseOrphanPendingEntities();
            this.regen();
        }
    };
    /**
     * Waits for entity conversion to idle, then releases orphan pending entities
     * whose layers never reached the scene (缺层假缺失). A second idle wait
     * covers the convert pass started by the flush.
     */
    AcApDocManager.prototype.releaseOrphanPendingAfterOpen = function (view) {
        return __awaiter(this, void 0, void 0, function () {
            var waitIdle, released, error_3;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        waitIdle = function () { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, Promise.resolve()];
                                    case 1:
                                        _a.sent();
                                        if (!view.isProcessingEntities)
                                            return [2 /*return*/];
                                        return [4 /*yield*/, new Promise(function (resolve) {
                                                var poll = function () {
                                                    if (!view.isProcessingEntities) {
                                                        resolve();
                                                        return;
                                                    }
                                                    setTimeout(poll, 16);
                                                };
                                                poll();
                                            })];
                                    case 2:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        }); };
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 5, , 6]);
                        return [4 /*yield*/, waitIdle()];
                    case 2:
                        _a.sent();
                        released = view.releaseOrphanPendingEntities();
                        if (!(released > 0)) return [3 /*break*/, 4];
                        return [4 /*yield*/, waitIdle()];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [3 /*break*/, 6];
                    case 5:
                        error_3 = _a.sent();
                        log.warn('[AcApDocManager] releaseOrphanPendingAfterOpen failed:', error_3);
                        view.releaseOrphanPendingEntities();
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Checks whether EXTMIN/EXTMAX describe a real drawing area usable for
     * view framing.
     *
     * AutoCAD marks unsaved/invalid extents with ±1e20 sentinel values (and
     * some writers emit other degenerate near-zero/huge pairs). Framing such
     * a box zooms the camera out to effectively infinity and the drawing
     * renders as a black canvas, so those sentinels must fall through to
     * `zoomToFitDrawing()` instead.
     *
     * @param db - Input database whose header extents are checked.
     * @returns True when EXTMIN/EXTMAX are finite, sane and span a real area.
     * @private
     */
    AcApDocManager.prototype.hasUsableDrawingExtents = function (db) {
        if (db.extents.isEmpty())
            return false;
        // Anything at or beyond this magnitude is a "no saved extents"
        // sentinel, not a coordinate a real drawing occupies.
        var SENTINEL_LIMIT = 1e15;
        var values = [db.extmin.x, db.extmin.y, db.extmax.x, db.extmax.y];
        if (values.some(function (value) { return !Number.isFinite(value); }) ||
            values.some(function (value) { return Math.abs(value) >= SENTINEL_LIMIT; })) {
            return false;
        }
        return db.extmax.x > db.extmin.x && db.extmax.y > db.extmin.y;
    };
    /**
     * Checks whether the current document's database already has usable content
     * even though the open operation reported failure.
     *
     * @returns True when the database has recoverable partial content.
     * @protected
     */
    AcApDocManager.prototype.hasRecoverablePartialContent = function () {
        var db = this.context.doc.database;
        // `db.extents` comes from the DWG/DXF header, and some DXF files omit it
        // entirely, leaving it empty even when entities parsed successfully. Check
        // for actual entities in model space first, and only fall back to the
        // (unreliable) header extents when model space itself is unavailable.
        var modelSpace = db.tables.blockTable.modelSpace;
        if (modelSpace) {
            return modelSpace.newIterator().count > 0;
        }
        return !db.extents.isEmpty();
    };
    /**
     * Sets up or validates database opening options.
     *
     * Fonts are not loaded during open; {@link FontManager.lazyFontLoading}
     * fetches them on demand while text is drawn.
     *
     * @param options - Optional database opening options to validate/modify
     * @returns The validated options object
     * @private
     */
    AcApDocManager.prototype.setOptions = function (options) {
        if (options == null) {
            options = {
                drawNoPlotLayers: false,
                progressiveRendering: false
            };
        }
        else {
            this.stripObsoleteFontOpenOptions(options);
            if (options.drawNoPlotLayers == null) {
                options.drawNoPlotLayers = false;
            }
            if (options.progressiveRendering == null) {
                options.progressiveRendering = false;
            }
        }
        return options;
    };
    /**
     * Removes removed open-time font options that integrators may still pass via
     * cast/spread so they cannot silently affect `db.read`.
     */
    AcApDocManager.prototype.stripObsoleteFontOpenOptions = function (options) {
        var legacy = options;
        var hadFontLoader = legacy.fontLoader != null;
        var hadFailOnFontLoadError = legacy.failOnFontLoadError != null;
        if (!hadFontLoader && !hadFailOnFontLoadError) {
            return;
        }
        delete legacy.fontLoader;
        delete legacy.failOnFontLoadError;
        console.warn('[AcApDocManager] Ignoring obsolete open options ' +
            [
                hadFontLoader ? 'fontLoader' : null,
                hadFailOnFontLoadError ? 'failOnFontLoadError' : null
            ]
                .filter(Boolean)
                .join(', ') +
            '; fonts load on demand via FontManager.lazyFontLoading.');
    };
    /**
     * Resolves the open mode used in document lifecycle events.
     *
     * When callers omit `mode`, document open APIs default to read mode.
     */
    AcApDocManager.prototype.getDocumentEventMode = function (options) {
        var _a;
        return (_a = options === null || options === void 0 ? void 0 : options.mode) !== null && _a !== void 0 ? _a : AcEdOpenMode.Read;
    };
    /**
     * Resolves how the view is framed when a document finishes opening.
     *
     * Explicit `openViewMode` wins; otherwise Read/Review zoom to the drawing and
     * Write restores AutoCAD's saved view.
     */
    AcApDocManager.prototype.resolveOpenViewMode = function (options) {
        if ((options === null || options === void 0 ? void 0 : options.openViewMode) != null) {
            return options.openViewMode;
        }
        var mode = this.getDocumentEventMode(options);
        return mode === AcEdOpenMode.Write
            ? AcApOpenViewMode.Saved
            : AcApOpenViewMode.Extents;
    };
    /**
     * Shows a spinner overlay, optionally with a message (e.g. HTML export).
     *
     * Supports nested calls via an internal reference count; the overlay stays
     * visible until the outermost matching {@link hideBusyIndicator} runs.
     */
    AcApDocManager.prototype.showBusyIndicator = function (message) {
        this._busyIndicator.show(message);
    };
    /**
     * Hides the spinner overlay shown by {@link showBusyIndicator}.
     *
     * No-op when the reference count is already zero.
     */
    AcApDocManager.prototype.hideBusyIndicator = function () {
        this._busyIndicator.hide();
    };
    /**
     * Updates the message on the active busy overlay.
     *
     * @param message - New message text; pass an empty string to hide the label
     */
    AcApDocManager.prototype.setBusyIndicatorMessage = function (message) {
        this._busyIndicator.setMessage(message);
    };
    /**
     * Runs {@link work} while the busy overlay is visible.
     *
     * The overlay is always hidden in a `finally` block, even when {@link work}
     * throws.
     */
    AcApDocManager.prototype.withBusyIndicator = function (work, message) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this._busyIndicator.withBusyIndicator(work, message)];
            });
        });
    };
    /**
     * Registers file format converters for CAD file processing.
     *
     * DXF needs no registration: the {@link AcDbDatabaseConverterManager}
     * singleton binds the native DXF converter in its own constructor, so the
     * converter is always attached to the same instance this app imports.
     *
     * DWG uses `@mlightcad/libredwg-converter` with a worker URL.
     *
     * Registration errors are logged without throwing so the application can
     * continue if registration fails.
     */
    AcApDocManager.prototype.registerConverters = function (webworkerFileUrls) {
        var _a;
        try {
            var converter = new AcApLibreDwgConverter({
                convertByEntityType: false,
                useWorker: true,
                parserWorkerUrl: (_a = webworkerFileUrls === null || webworkerFileUrls === void 0 ? void 0 : webworkerFileUrls.dwgParser) !== null && _a !== void 0 ? _a : DEFAULT_WEBWORKER_FILE_URLS.dwgParser
            });
            AcDbDatabaseConverterManager.instance.register(AcDbFileType.DWG, converter);
        }
        catch (error) {
            log.error('Failed to register dwg converter: ', error);
        }
    };
    /**
     * Initializes background workers used by the viewer runtime.
     *
     * This function performs two tasks:
     * - Registers the LibreDWG DWG converter (parser runs in a worker). DXF is
     *   already handled by the converter manager's built-in native converter.
     * - Initializes the MText renderer by pointing it to its dedicated Web Worker
     *   script for text layout and shaping.
     *
     * The function is safe to call during application startup. Errors during
     * initialization are handled inside the respective registration routines.
     */
    AcApDocManager.prototype.registerWorkers = function (webworkerFileUrls) {
        var _a;
        this.registerConverters(webworkerFileUrls);
        var mtextRenderer = AcTrMTextRenderer.getInstance();
        mtextRenderer.initialize((_a = webworkerFileUrls === null || webworkerFileUrls === void 0 ? void 0 : webworkerFileUrls.mtextRender) !== null && _a !== void 0 ? _a : DEFAULT_WEBWORKER_FILE_URLS.mtextRender);
        void mtextRenderer.setDefaultFonts(DEFAULT_FONTS_PRESET);
    };
    /**
     * Loads plugins automatically based on the provided configuration.
     *
     * This method is called during initialization if plugins are configured.
     * It supports loading from both configuration arrays and folder paths.
     *
     * @param pluginsConfig - Plugin loading configuration
     * @private
     */
    AcApDocManager.prototype.loadPlugins = function (pluginsConfig) {
        return __awaiter(this, void 0, void 0, function () {
            var result, error_4, result, error_5;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!pluginsConfig) {
                            return [2 /*return*/];
                        }
                        if (!(pluginsConfig.fromConfig && pluginsConfig.fromConfig.length > 0)) return [3 /*break*/, 4];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this._pluginManager.loadPluginsFromConfig(pluginsConfig.fromConfig, { continueOnError: true })];
                    case 2:
                        result = _b.sent();
                        if (result.loaded.length > 0) {
                            log.info("[AcApDocManager] Loaded ".concat(result.loaded.length, " plugin(s) from config:"), result.loaded);
                        }
                        if (result.failed.length > 0) {
                            log.warn("[AcApDocManager] Failed to load ".concat(result.failed.length, " plugin(s):"), result.failed.map(function (f) { return "".concat(f.name, ": ").concat(f.error.message); }));
                        }
                        return [3 /*break*/, 4];
                    case 3:
                        error_4 = _b.sent();
                        log.error('[AcApDocManager] Error loading plugins from config:', error_4);
                        return [3 /*break*/, 4];
                    case 4:
                        if (!pluginsConfig.fromFolder) return [3 /*break*/, 8];
                        _b.label = 5;
                    case 5:
                        _b.trys.push([5, 7, , 8]);
                        return [4 /*yield*/, this._pluginManager.loadPluginsFromFolder(pluginsConfig.fromFolder.folderPath, {
                                pluginList: pluginsConfig.fromFolder.pluginList,
                                continueOnError: (_a = pluginsConfig.fromFolder.continueOnError) !== null && _a !== void 0 ? _a : true
                            })];
                    case 6:
                        result = _b.sent();
                        if (result.loaded.length > 0) {
                            log.info("[AcApDocManager] Loaded ".concat(result.loaded.length, " plugin(s) from folder:"), result.loaded);
                        }
                        if (result.failed.length > 0) {
                            log.warn("[AcApDocManager] Failed to load ".concat(result.failed.length, " plugin(s) from folder:"), result.failed.map(function (f) { return "".concat(f.name, ": ").concat(f.error.message); }));
                        }
                        return [3 /*break*/, 8];
                    case 7:
                        error_5 = _b.sent();
                        log.error('[AcApDocManager] Error loading plugins from folder:', error_5);
                        return [3 /*break*/, 8];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    return AcApDocManager;
}());
export { AcApDocManager };
//# sourceMappingURL=AcApDocManager.js.map