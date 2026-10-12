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
import { AcDbDatabase, AcDbFileType, log } from '@mlightcad/data-model';
import { eventBus } from '../editor';
import { AcEdOpenMode } from '../editor/view';
import { AcApEntityService } from '../service/AcApEntityService';
import { AcApLayerService } from '../service/AcApLayerService';
import { AcApLayerStore as AcApLayerStoreImpl } from '../service/AcApLayerStore';
import { acapRunServiceEdit, LAYER_EDIT_LABEL } from '../service/AcApServiceEdit';
import { LAYER_LOCKED_FLAG } from '../service/types';
import { acapDxfTextStyleDefaults } from '../util/AcApDxfTextStyleDefaults';
import { acapConfigureBlockAttributeDisplay } from '../util/AcApBlockAttributeDisplay';
import { AcApObjectGroups } from '../service/AcApObjectGroups';
/** Sentinel stored in {@link AcApDocument.docTitle} for unsaved documents. */
export var ACAP_UNTITLED_DOC_TITLE = 'Untitled';
/**
 * Represents a CAD document that manages a drawing database and associated metadata.
 *
 * This class handles:
 * - Opening CAD files from URIs or file content (DWG/DXF formats)
 * - Managing document properties (title, access mode)
 * - Providing access to the underlying database
 * - Handling file loading errors through event emission
 */
var AcApDocument = /** @class */ (function () {
    /**
     * Creates a new document instance with an empty database.
     *
     * The document is initialized with {@link ACAP_UNTITLED_DOC_TITLE} and write mode enabled.
     */
    function AcApDocument() {
        /** The file name of the document */
        this._fileName = '';
        /** The display title of the document */
        this._docTitle = '';
        /** The access mode for the document */
        this._openMode = AcEdOpenMode.Write;
        /** Object ids temporarily hidden by HIDEOBJECTS in the current session */
        this._hiddenObjects = new Set();
        this._webCadTextPatches = [];
        this._dirtyEntityHandles = new Set();
        /** Imported text baseline: absence in the runtime is not proof of deletion. */
        this.sourceTextSnapshot = new Map();
        this._database = new AcDbDatabase();
        this.docTitle = ACAP_UNTITLED_DOC_TITLE;
        this._openMode = AcEdOpenMode.Write;
    }
    Object.defineProperty(AcApDocument.prototype, "objectGroups", {
        get: function () {
            var _a;
            return (_a = this._objectGroups) !== null && _a !== void 0 ? _a : (this._objectGroups = new AcApObjectGroups(this.database, this.sourceDxf));
        },
        enumerable: false,
        configurable: true
    });
    AcApDocument.prototype.captureSourceTextSnapshot = function () {
        var e_1, _a, e_2, _b;
        var _c, _d;
        this.sourceTextSnapshot.clear();
        try {
            for (var _e = __values(this.database.tables.blockTable.newIterator()), _f = _e.next(); !_f.done; _f = _e.next()) {
                var block = _f.value;
                try {
                    for (var _g = (e_2 = void 0, __values(block.newIterator())), _h = _g.next(); !_h.done; _h = _g.next()) {
                        var entity = _h.value;
                        var item = entity;
                        var type = String(item.dxfTypeName).toUpperCase();
                        if (type !== 'TEXT' && type !== 'MTEXT')
                            continue;
                        this.sourceTextSnapshot.set(String(item.objectId).toUpperCase(), __assign({ type: type, text: (_c = (type === 'MTEXT' ? item.contents : item.textString)) !== null && _c !== void 0 ? _c : '', width: Number(item.width) || 0 }, (type === 'MTEXT' ? { lineSpacingFactor: (_d = item.lineSpacingFactor) !== null && _d !== void 0 ? _d : 1 } : {})));
                    }
                }
                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                finally {
                    try {
                        if (_h && !_h.done && (_b = _g.return)) _b.call(_g);
                    }
                    finally { if (e_2) throw e_2.error; }
                }
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_a = _e.return)) _a.call(_e);
            }
            finally { if (e_1) throw e_1.error; }
        }
    };
    /**
     * Opens a CAD document from a URI.
     *
     * @param uri - The URI of the CAD file to open
     * @param options - Options for opening the database
     * @returns Promise resolving to true if successful, false if failed
     *
     * @example
     * ```typescript
     * const success = await document.openUri('https://example.com/drawing.dwg', {
     *   mode: AcEdOpenMode.Read
     * });
     * ```
     */
    AcApDocument.prototype.openUri = function (uri, options) {
        return __awaiter(this, void 0, void 0, function () {
            var openErrorBefore, isSuccess, baseOptions, _a;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        this._objectGroups = undefined;
                        this._sourceDxf = undefined;
                        this._sourceDxfBytes = undefined;
                        this._dirtyEntityHandles.clear();
                        this.sourceTextSnapshot.clear();
                        this._uri = uri;
                        this._openMode = (_b = options === null || options === void 0 ? void 0 : options.mode) !== null && _b !== void 0 ? _b : AcEdOpenMode.Read;
                        this._fileName = this.getFileNameFromUri(uri);
                        openErrorBefore = this._database.lastOpenError;
                        isSuccess = true;
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 3, , 4]);
                        baseOptions = __assign(__assign({}, options), { readOnly: this._openMode === AcEdOpenMode.Read });
                        return [4 /*yield*/, this._database.openUri(uri, baseOptions)];
                    case 2:
                        _c.sent();
                        acapConfigureBlockAttributeDisplay(this._database);
                        this.captureSourceTextSnapshot();
                        this.docTitle = this._fileName;
                        return [3 /*break*/, 4];
                    case 3:
                        _a = _c.sent();
                        isSuccess = false;
                        this.emitOpenFileFailed(uri, openErrorBefore);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/, isSuccess];
                }
            });
        });
    };
    /**
     * Opens a CAD document from file content.
     *
     * @param fileName - The name of the file (used to determine file type from extension)
     * @param content - The file content as string or ArrayBuffer
     * @param options - Options for opening the database
     * @returns Promise resolving to true if successful, false if failed
     *
     * @example
     * ```typescript
     * const fileContent = await fetch('drawing.dwg').then(r => r.arrayBuffer());
     * const success = await document.openDocument('drawing.dwg', fileContent, {
     *   mode: AcEdOpenMode.Write
     * });
     * ```
     */
    AcApDocument.prototype.openDocument = function (fileName, content, options) {
        return __awaiter(this, void 0, void 0, function () {
            var isSuccess, openErrorBefore, fileExtension, baseOptions, _a;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        this._objectGroups = undefined;
                        isSuccess = true;
                        this._fileName = fileName;
                        this._dirtyEntityHandles.clear();
                        this.sourceTextSnapshot.clear();
                        this._openMode = (_b = options === null || options === void 0 ? void 0 : options.mode) !== null && _b !== void 0 ? _b : AcEdOpenMode.Read;
                        openErrorBefore = this._database.lastOpenError;
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 3, , 4]);
                        fileExtension = (_c = fileName.split('.').pop()) === null || _c === void 0 ? void 0 : _c.toLocaleLowerCase();
                        if (fileExtension === 'dxf') {
                            this._sourceDxfBytes = new Uint8Array(content);
                            this._sourceDxf = new TextDecoder().decode(content);
                        }
                        else {
                            this._sourceDxfBytes = undefined;
                            this._sourceDxf = undefined;
                        }
                        baseOptions = __assign(__assign({}, options), { readOnly: this._openMode === AcEdOpenMode.Read });
                        return [4 /*yield*/, this._database.read(fileExtension === 'dxf' ? acapDxfTextStyleDefaults(content) : content, baseOptions, fileExtension == 'dwg' ? AcDbFileType.DWG : AcDbFileType.DXF)];
                    case 2:
                        _d.sent();
                        acapConfigureBlockAttributeDisplay(this._database);
                        this.captureSourceTextSnapshot();
                        this.docTitle = this._fileName;
                        return [3 /*break*/, 4];
                    case 3:
                        _a = _d.sent();
                        isSuccess = false;
                        this.emitOpenFileFailed(fileName, openErrorBefore);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/, isSuccess];
                }
            });
        });
    };
    /**
     * Clears file identity after creating a document from a template.
     *
     * Template content remains in the database; only URI, file name, and title
     * are reset so the document presents as a new unsaved drawing.
     */
    AcApDocument.prototype.resetNewDocumentIdentity = function () {
        this._uri = undefined;
        this._fileName = '';
        this.docTitle = ACAP_UNTITLED_DOC_TITLE;
    };
    Object.defineProperty(AcApDocument.prototype, "uri", {
        /**
         * Gets the URI of the document if opened from a URI.
         *
         * @returns The document URI, or undefined if not opened from URI
         */
        get: function () {
            return this._uri;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocument.prototype, "database", {
        /**
         * Gets the database object containing all drawing data.
         *
         * @returns The underlying CAD database instance
         */
        get: function () {
            return this._database;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocument.prototype, "fileName", {
        /**
         * Gets the file name of the current document.
         *
         * @returns The file name, or an empty string for untitled documents
         */
        get: function () {
            return this._fileName;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocument.prototype, "docTitle", {
        /**
         * Gets the display title of the document.
         *
         * @returns The title of the document
         */
        get: function () {
            return this._docTitle;
        },
        /**
         * Sets the display title of the document.
         *
         * Notes:
         * The browser tab title isn't updated on purpose because users may use it as
         * one component and don't want to the browser tab title changed. So if you
         * want to change the browser tab title, you can listen events
         * `AcApDocManager.events.documentActivated` to change it in your event listener.
         *
         * @param value - The new document title
         */
        set: function (value) {
            this._docTitle = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocument.prototype, "openMode", {
        /**
         * Gets the access mode of the document.
         *
         * @returns The access mode (Read, Review, or Write)
         */
        get: function () {
            return this._openMode;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Returns true when the object is temporarily hidden by HIDEOBJECTS.
     */
    AcApDocument.prototype.isObjectHidden = function (objectId) {
        return this._hiddenObjects.has(objectId);
    };
    /**
     * Records one object as temporarily hidden in the current session.
     */
    AcApDocument.prototype.addHiddenObject = function (objectId) {
        this._hiddenObjects.add(objectId);
    };
    /**
     * Returns and clears all temporarily hidden object ids.
     */
    AcApDocument.prototype.takeHiddenObjects = function () {
        var hiddenIds = __spreadArray([], __read(this._hiddenObjects), false);
        this._hiddenObjects.clear();
        return hiddenIds;
    };
    Object.defineProperty(AcApDocument.prototype, "layerService", {
        /**
         * Returns the layer service for this document's database.
         */
        get: function () {
            if (!this._layerService) {
                this._layerService = new AcApLayerService(this._database);
            }
            return this._layerService;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocument.prototype, "entityService", {
        /**
         * Returns the entity service for this document's database.
         */
        get: function () {
            if (!this._entityService) {
                this._entityService = new AcApEntityService(this._database);
            }
            return this._entityService;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocument.prototype, "sourceDxf", {
        get: function () {
            return this._sourceDxf;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocument.prototype, "sourceDxfBytes", {
        get: function () {
            return this._sourceDxfBytes;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocument.prototype, "webCadTextPatches", {
        get: function () {
            return this._webCadTextPatches;
        },
        enumerable: false,
        configurable: true
    });
    AcApDocument.prototype.setWebCadTextPatches = function (patches) {
        this._webCadTextPatches = patches !== null && patches !== void 0 ? patches : [];
    };
    AcApDocument.prototype.markEntityDirty = function (entity) {
        var _a, _b, _c, _d;
        var record = entity;
        var handle = String((_d = (_c = (_b = (_a = record.handle) !== null && _a !== void 0 ? _a : record.Handle) !== null && _b !== void 0 ? _b : record.objectId) !== null && _c !== void 0 ? _c : record.id) !== null && _d !== void 0 ? _d : '').trim();
        if (handle)
            this._dirtyEntityHandles.add(handle);
    };
    Object.defineProperty(AcApDocument.prototype, "dirtyEntityHandles", {
        get: function () {
            return this._dirtyEntityHandles;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApDocument.prototype, "layerStore", {
        /**
         * Returns the layer store for UI integrations observing this document.
         */
        get: function () {
            if (!this._layerStore) {
                this._layerStore = new AcApLayerStoreImpl(this);
            }
            return this._layerStore;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Tears down document-scoped services and session state.
     *
     * Call before replacing this document's drawing content or when discarding
     * the document. Lazy services are recreated on the next access.
     */
    AcApDocument.prototype.destroy = function () {
        var _a;
        (_a = this._layerStore) === null || _a === void 0 ? void 0 : _a.destroy();
        this._layerStore = undefined;
        this._layerService = undefined;
        this._entityService = undefined;
        this.clearLayerPreviousState();
        this.clearLayerIsoSnapshot();
        this._hiddenObjects.clear();
    };
    /**
     * Captures the current layer table state for {@link AcApLayerPCmd}.
     */
    AcApDocument.prototype.captureLayerPreviousState = function () {
        var db = this._database;
        this._layerPreviousSnapshot = {
            clayer: db.clayer,
            states: __spreadArray([], __read(db.tables.layerTable.newIterator()), false).map(function (layer) {
                var _a;
                return ({
                    name: layer.name,
                    isOn: !layer.isOff,
                    isFrozen: layer.isFrozen,
                    isLocked: (((_a = layer.standardFlags) !== null && _a !== void 0 ? _a : 0) & LAYER_LOCKED_FLAG) !== 0
                });
            })
        };
    };
    /**
     * Returns the stored `LAYERP` snapshot without clearing it.
     */
    AcApDocument.prototype.getLayerPreviousSnapshot = function () {
        return this._layerPreviousSnapshot;
    };
    /**
     * Clears the stored `LAYERP` snapshot without restoring it.
     */
    AcApDocument.prototype.clearLayerPreviousState = function () {
        this._layerPreviousSnapshot = undefined;
    };
    /**
     * Stores the latest `LAYISO` snapshot for {@link AcApLayerUnisoCmd}.
     *
     * @param snapshot - Isolation snapshot produced by `LAYISO`.
     */
    AcApDocument.prototype.setLayerIsoSnapshot = function (snapshot) {
        this._layerIsoSnapshot = snapshot;
    };
    /**
     * Consumes the stored `LAYISO` snapshot for a one-shot `LAYUNISO` restore.
     */
    AcApDocument.prototype.consumeLayerIsoSnapshot = function () {
        var snapshot = this._layerIsoSnapshot;
        this._layerIsoSnapshot = undefined;
        return snapshot;
    };
    /**
     * Clears the stored `LAYISO` snapshot without restoring it.
     */
    AcApDocument.prototype.clearLayerIsoSnapshot = function () {
        this._layerIsoSnapshot = undefined;
    };
    /**
     * Restores the previously captured `LAYERP` layer table state.
     *
     * @returns `true` when a snapshot existed and was applied.
     */
    AcApDocument.prototype.restoreLayerPreviousState = function () {
        var _this = this;
        var snapshot = this._layerPreviousSnapshot;
        if (!snapshot)
            return false;
        return acapRunServiceEdit(this._database, LAYER_EDIT_LABEL, function () {
            return AcApLayerService.applyLayerPreviousSnapshot(_this._database, snapshot);
        });
    };
    /**
     * Isolates layers using `LAYISO` semantics and stores an undo snapshot.
     *
     * @param layerNames - Names of layers to keep visible.
     * @param isolationMode - How non-isolated layers are hidden.
     * @returns Public isolation result, or `undefined` when `layerNames` is empty.
     */
    AcApDocument.prototype.isolateLayers = function (layerNames, isolationMode) {
        var result = this.layerService.isolateLayers(layerNames, isolationMode);
        if (!result)
            return undefined;
        this._layerIsoSnapshot = result.isoSnapshot;
        return {
            layerNames: result.layerNames,
            affectedLayerCount: result.affectedLayerCount
        };
    };
    /**
     * Restores the latest `LAYISO` snapshot (`LAYUNISO`).
     *
     * @returns Number of restored layers, or `undefined` when no snapshot exists.
     */
    AcApDocument.prototype.unisolateLayers = function () {
        var snapshot = this.consumeLayerIsoSnapshot();
        if (!snapshot)
            return undefined;
        return this.layerService.unisolateFromSnapshot(snapshot);
    };
    /**
     * Emits `failed-to-open-file` with structured error details from the database.
     */
    AcApDocument.prototype.emitOpenFileFailed = function (fileName, openErrorBefore) {
        if (openErrorBefore === void 0) { openErrorBefore = null; }
        var openError = this._database.lastOpenError;
        var isFreshOpenError = openError != null && openError !== openErrorBefore;
        eventBus.emit('failed-to-open-file', __assign({ fileName: fileName }, (isFreshOpenError && {
            errorCode: openError.code,
            errorMessage: openError.message
        })));
    };
    /**
     * Extracts the file name from a URI.
     *
     * @param uri - The URI to extract the file name from
     * @returns The extracted file name, or empty string if extraction fails
     * @private
     */
    AcApDocument.prototype.getFileNameFromUri = function (uri) {
        try {
            // Create a new URL object
            var url = new URL(uri);
            // Get the pathname from the URL
            var pathParts = url.pathname.split('/');
            // Return the last part of the pathname as the file name
            return pathParts[pathParts.length - 1] || '';
        }
        catch (error) {
            log.error('Invalid URI:', error);
            return '';
        }
    };
    return AcApDocument;
}());
export { AcApDocument };
//# sourceMappingURL=AcApDocument.js.map