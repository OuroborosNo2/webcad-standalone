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
import { AcDbRenderingCache, AcDbLayout, AcDbSystemVariables, AcDbSysVarManager } from '@mlightcad/data-model';
import { AcTrView2d } from '../view';
import { canApplyVisibilityOnlySceneUpdate } from './AcApEntityUpdate';
function asEntityList(entity) {
    return Array.isArray(entity) ? entity : [entity];
}
/**
 * Application context that binds a CAD document with its associated view.
 *
 * This class establishes the connection between a CAD document (containing the drawing database)
 * and its visual representation (the view). It handles event forwarding between the document
 * and view to keep them synchronized.
 *
 * The context manages:
 * - Entity lifecycle events (add, modify, remove)
 * - Layer visibility changes
 * - System variable changes (like point display mode)
 * - Entity selection and highlighting
 *
 * @example
 * ```typescript
 * const document = new AcApDocument();
 * const view = new AcTrView2d();
 * const context = new AcApContext(view, document);
 *
 * // The context will automatically sync changes between document and view
 * // For example, when entities are added to the document, they appear in the view
 * ```
 */
var AcApContext = /** @class */ (function () {
    /**
     * Creates a new application context that binds a document with its view.
     *
     * The constructor sets up event listeners to synchronize the document and view:
     * - Entity additions/modifications are reflected in the view
     * - Layer visibility changes update the view
     * - System variable changes (like point display mode) update rendering
     * - Entity selections show/hide grip points
     *
     * @param view - The view used to display the drawing
     * @param doc - The document containing the drawing database
     */
    function AcApContext(view, doc) {
        var _this = this;
        this._view = view;
        this._doc = doc;
        var routeSharedMembers = function (entity) {
            var list = asEntityList(entity);
            var owned = new Set(__spreadArray([], __read(doc.database.tables.blockTable.newIterator()), false).filter(function (b) { return b.name.startsWith('WEBCAD_BLOCK_'); }).map(function (b) { return b.objectId; }));
            var nested = list.filter(function (e) { return owned.has(e.ownerId); });
            if (!nested.length)
                return false;
            AcDbRenderingCache.instance.clear();
            var owners = new Set(nested.map(function (e) { return e.ownerId; }));
            var refs = __spreadArray([], __read(doc.database.tables.blockTable.modelSpace.newIterator()), false).filter(function (e) { var _a; return owners.has((_a = e.blockTableRecord) === null || _a === void 0 ? void 0 : _a.objectId); });
            if (refs.length)
                queueMicrotask(function () { return _this.view.updateEntity(refs); });
            return nested.length === list.length;
        };
        // Add entity to scene
        doc.database.events.entityAppended.addEventListener(function (args) {
            if (routeSharedMembers(args.entity))
                return;
            var pending = asEntityList(args.entity).filter(function (entity) { return !_this.view.hasEntity(entity.objectId); });
            if (pending.length === 0) {
                return;
            }
            _this.view.addEntity(pending.length === 1 ? pending[0] : pending);
        });
        // Update entity
        doc.database.events.entityModified.addEventListener(function (args) {
            if (routeSharedMembers(args.entity))
                return;
            var eventArgs = args;
            _this._doc.markEntityDirty(eventArgs.entity);
            var view = _this.view;
            if (view instanceof AcTrView2d &&
                canApplyVisibilityOnlySceneUpdate(eventArgs, function (objectId) { return view.hasEntity(objectId); }, function (objectId) { return view.getEntityVisible(objectId); }) &&
                view.updateEntityVisibility(eventArgs.entity)) {
                return;
            }
            _this.view.updateEntity(eventArgs.entity);
        });
        // Erase entity
        doc.database.events.entityErased.addEventListener(function (args) {
            if (routeSharedMembers(args.entity))
                return;
            var pending = asEntityList(args.entity).filter(function (entity) {
                return _this.view.hasEntity(entity.objectId);
            });
            if (pending.length === 0) {
                return;
            }
            _this.view.removeEntity(pending.length === 1 ? pending[0] : pending);
        });
        // Set layer visibility
        doc.database.events.layerAppended.addEventListener(function (args) {
            _this._view.addLayer(args.layer);
        });
        // Update layer information such as visibility
        doc.database.events.layerModified.addEventListener(function (args) {
            _this._view.updateLayer(args.layer, args.changes);
        });
        // Set point display mode
        AcDbSysVarManager.instance().events.sysVarChanged.addEventListener(function (args) {
            if (args.name == AcDbSystemVariables.PDMODE.toLowerCase()) {
                ;
                _this._view.rerenderPoints(args.database.pdmode);
            }
            else if (args.name == AcDbSystemVariables.LWDISPLAY.toLowerCase()) {
                var view_1 = _this._view;
                var showLineWeight = !!args.database.lwdisplay;
                if (view_1.renderer.showLineWeight !== showLineWeight) {
                    view_1.renderer.showLineWeight = showLineWeight;
                    // Existing line objects may need different geometry/material classes.
                    // Regenerate to rebuild scene content using the new display mode.
                    view_1.clear();
                    args.database.regen();
                }
            }
        });
        doc.database.events.dictObjetSet.addEventListener(function (args) {
            if (args.object instanceof AcDbLayout) {
                _this._view.addLayout(args.object);
            }
        });
        // Show their grip points when entities are selected
        view.selectionSet.events.selectionAdded.addEventListener(function (args) {
            view.highlight(args.ids);
        });
        // Hide their grip points when entities are deselected
        view.selectionSet.events.selectionRemoved.addEventListener(function (args) {
            view.unhighlight(args.ids);
        });
    }
    Object.defineProperty(AcApContext.prototype, "view", {
        /**
         * Gets the view component that renders the CAD drawing.
         *
         * @returns The associated view instance
         */
        get: function () {
            return this._view;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApContext.prototype, "doc", {
        /**
         * Gets the document containing the CAD database.
         *
         * @returns The associated document instance
         */
        get: function () {
            return this._doc;
        },
        enumerable: false,
        configurable: true
    });
    return AcApContext;
}());
export { AcApContext };
//# sourceMappingURL=AcApContext.js.map