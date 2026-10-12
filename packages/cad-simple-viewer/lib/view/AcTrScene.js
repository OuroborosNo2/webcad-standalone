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
import { log } from '@mlightcad/data-model';
import { AcTrEntityPreview, AcTrHtmlTransientManager, AcTrPreviewOverlayManager, AcTrTransientManager } from '@mlightcad/three-renderer';
import * as THREE from 'three';
import { AcTrLayout } from './AcTrLayout';
/**
 * Three.js scene manager for CAD drawings with hierarchical organization.
 *
 * The scene manages the complete visual representation of a CAD drawing using
 * a hierarchical structure that mirrors CAD data organization:
 *
 * ```
 * Scene
 * └── Layout (AcTrLayout) - Paper space or model space
 *     └── Layer (AcTrLayer) - Drawing layers for organization
 *         └── Entity (AcTrEntity) - Individual CAD entities (lines, arcs, etc.)
 * ```
 *
 * ## Key Responsibilities
 * - **Layout Management**: Handles multiple layouts (model space and paper spaces)
 * - **Layer Organization**: Manages layer visibility and entity grouping
 * - **Entity Rendering**: Provides access to all renderable CAD entities
 * - **Spatial Queries**: Calculates bounding boxes and spatial relationships
 * - **Three.js Integration**: Maintains the underlying Three.js scene
 *
 * The scene automatically manages the active layout and provides efficient
 * access to entities for rendering, selection, and spatial operations.
 *
 * @example
 * ```typescript
 * const scene = new AcTrScene();
 *
 * // Set up model space
 * scene.modelSpaceBtrId = modelSpaceId;
 *
 * // Add entities to layers
 * const entity = new AcTrLine(...);
 * scene.addEntity(entity, layerName);
 *
 * // Get all visible entities for rendering
 * const entities = scene.getAllEntities();
 *
 * // Get scene bounds for zoom operations
 * const bounds = scene.box;
 * ```
 */
var AcTrScene = /** @class */ (function () {
    /**
     * Creates a new CAD scene instance.
     *
     * Initializes the Three.js scene and layout management structures.
     */
    function AcTrScene() {
        this._scene = new THREE.Scene();
        this._transientManager = new AcTrTransientManager(this._scene);
        this._htmlTransientManager = new AcTrHtmlTransientManager(this._scene);
        this._previewOverlayManager = new AcTrPreviewOverlayManager(this._scene);
        this._layers = new Map();
        this._layouts = new Map();
        this._activeLayoutBtrId = '';
        this._modelSpaceBtrId = '';
    }
    Object.defineProperty(AcTrScene.prototype, "htmlTransientManager", {
        /**
         * The HTML transient elements manager for this scene
         */
        get: function () {
            return this._htmlTransientManager;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrScene.prototype, "layers", {
        /**
         * The layers in this scene
         */
        get: function () {
            return this._layers;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrScene.prototype, "layouts", {
        /**
         * The layouts in this scene
         */
        get: function () {
            return this._layouts;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrScene.prototype, "box", {
        /**
         * The bounding box of the visibile objects in this secene
         */
        get: function () {
            var layout = this.activeLayout;
            if (!layout)
                return undefined;
            var box = layout.box;
            return box.isEmpty() ? undefined : box;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrScene.prototype, "internalScene", {
        /**
         * The scene object of THREE.js. This is internally used only. Try to avoid using it.
         */
        get: function () {
            return this._scene;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrScene.prototype, "modelSpaceBtrId", {
        /**
         * The block table record id of the model space
         */
        get: function () {
            return this._modelSpaceBtrId;
        },
        set: function (value) {
            this._modelSpaceBtrId = value;
            if (!this._layouts.has(value)) {
                throw new Error("[AcTrScene] No layout assiciated with the specified block table record id '".concat(value, "'!"));
            }
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrScene.prototype, "activeLayoutBtrId", {
        /**
         * The block table record id associated with the current active layout
         */
        get: function () {
            return this._activeLayoutBtrId;
        },
        set: function (value) {
            this._activeLayoutBtrId = value;
            this._layouts.forEach(function (layout, key) {
                layout.visible = value == key;
            });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrScene.prototype, "activeLayout", {
        /**
         * Get active layout
         */
        get: function () {
            if (this._activeLayoutBtrId && this._layouts.has(this._activeLayoutBtrId)) {
                return this._layouts.get(this._activeLayoutBtrId);
            }
            return undefined;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrScene.prototype, "modelSpaceLayout", {
        /**
         * Get the layout of the model space
         */
        get: function () {
            if (this._modelSpaceBtrId && this._layouts.has(this._modelSpaceBtrId)) {
                return this._layouts.get(this._modelSpaceBtrId);
            }
            return undefined;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrScene.prototype, "stats", {
        /**
         * The statistics of this scene
         */
        get: function () {
            var layouts = [];
            var entityCount = 0;
            var lineSize = 0;
            var meshSize = 0;
            var pointSize = 0;
            var unbatchedSize = 0;
            var geometrySize = 0;
            var mappingSize = 0;
            var unbatchedCount = 0;
            var unbatchedByType = {
                line: 0,
                mesh: 0,
                point: 0,
                other: 0
            };
            this._layouts.forEach(function (layout) { return layouts.push(layout.stats); });
            layouts.forEach(function (layout) {
                entityCount += layout.summary.entityCount;
                lineSize += layout.summary.totalSize.line;
                meshSize += layout.summary.totalSize.mesh;
                pointSize += layout.summary.totalSize.point;
                unbatchedSize += layout.summary.totalSize.unbatched;
                geometrySize += layout.summary.totalSize.geometry;
                mappingSize += layout.summary.totalSize.mapping;
                unbatchedCount += layout.summary.totalSize.unbatchedCount;
                unbatchedByType.line += layout.summary.totalSize.unbatchedByType.line;
                unbatchedByType.mesh += layout.summary.totalSize.unbatchedByType.mesh;
                unbatchedByType.point += layout.summary.totalSize.unbatchedByType.point;
                unbatchedByType.other += layout.summary.totalSize.unbatchedByType.other;
            });
            return {
                layouts: layouts,
                summary: {
                    layoutCount: layouts.length,
                    entityCount: entityCount,
                    totalSize: {
                        line: lineSize,
                        mesh: meshSize,
                        point: pointSize,
                        unbatched: unbatchedSize,
                        geometry: geometrySize,
                        mapping: mappingSize,
                        unbatchedCount: unbatchedCount,
                        unbatchedByType: unbatchedByType
                    }
                }
            };
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Add one empty layout with the specified block table record id as the its key.
     *
     * This method is idempotent: when a layout already exists for the given
     * `ownerId`, the existing instance is returned untouched and no new THREE
     * group is attached to the scene. Re-creating eagerly would leak the
     * previous `AcTrLayout.internalObject` as an orphan child of `_scene`
     * (still rendered every frame and still indexed by ray/spatial queries),
     * which manifested as "ghost" entities from previously-visited layouts
     * accumulating on layout switches.
     *
     * @param ownerId Input the block table record id associated with this layout
     * @returns Return the layout associated with `ownerId` — newly created when
     * absent, or the pre-existing instance when already registered.
     */
    AcTrScene.prototype.addEmptyLayout = function (ownerId) {
        var existing = this._layouts.get(ownerId);
        if (existing)
            return existing;
        var layout = new AcTrLayout();
        this._layouts.set(ownerId, layout);
        this._scene.add(layout.internalObject);
        layout.visible = ownerId == this._activeLayoutBtrId;
        this._layers.forEach(function (layer) {
            layout.addLayer(layer);
        });
        return layout;
    };
    /**
     * Clear scene
     * @returns Return this scene
     */
    AcTrScene.prototype.clear = function () {
        var _this = this;
        this._layouts.forEach(function (layout) {
            _this._scene.remove(layout.internalObject);
            layout.clear();
        });
        this._layouts.clear();
        this._layers.clear();
        this._transientManager.clear();
        this._htmlTransientManager.clear();
        this._previewOverlayManager.clear();
        this._scene.clear();
        this._transientManager = new AcTrTransientManager(this._scene);
        this._htmlTransientManager = new AcTrHtmlTransientManager(this._scene);
        this._previewOverlayManager = new AcTrPreviewOverlayManager(this._scene);
        return this;
    };
    /**
     * Hover the specified entities. Propagates the request to **every**
     * layout in the scene, not just the active one — entities picked
     * through a paper-space viewport (drill-through) live in the model
     * layout while the active layout at pick time is paper, so the
     * hover/select state must reach both. Layouts that don't own the
     * given entity ids no-op gracefully (`getLayersByObjectId` returns
     * an empty array there).
     */
    AcTrScene.prototype.hover = function (ids) {
        if (this._layouts.size === 0)
            return false;
        this._layouts.forEach(function (layout) { return layout.hover(ids); });
        return true;
    };
    /**
     * Unhover the specified entities across all layouts. See {@link hover}
     * for rationale on propagation.
     */
    AcTrScene.prototype.unhover = function (ids) {
        if (this._layouts.size === 0)
            return false;
        this._layouts.forEach(function (layout) { return layout.unhover(ids); });
        return true;
    };
    /**
     * Select the specified entities across all layouts.
     *
     * This is what makes drill-through selection visually consistent: a
     * click inside a paper-space viewport resolves to a model entity, but
     * the active layout at that moment is paper. Without propagating to
     * the model layout, the selection would be silently lost — the entity
     * goes into `selectionSet` but no highlight ever renders. The bug
     * manifested as "I click on a line in the viewport and nothing
     * visibly selects" (debug logs confirmed `firstPicked` was the
     * correct entity, but the highlight never appeared).
     *
     * Cross-layout propagation also restores symmetry of
     * `select`/`unselect`: a model entity highlighted via paper drill
     * must un-highlight when the user replaces the selection from any
     * layout, not just the one where it was originally picked.
     */
    AcTrScene.prototype.select = function (ids) {
        if (this._layouts.size === 0)
            return false;
        this._layouts.forEach(function (layout) { return layout.select(ids); });
        return true;
    };
    /**
     * Unselect the specified entities across all layouts. See
     * {@link select} for rationale.
     */
    AcTrScene.prototype.unselect = function (ids) {
        if (this._layouts.size === 0)
            return false;
        this._layouts.forEach(function (layout) { return layout.unselect(ids); });
        return true;
    };
    /**
     * Search entities intersected or contained in the specified bounding box.
     * @param box Input the query bounding box
     * @returns Return query results
     */
    AcTrScene.prototype.search = function (box, options) {
        var activeLayout = this.activeLayout;
        return activeLayout ? activeLayout.search(box, options) : [];
    };
    AcTrScene.prototype.addLayer = function (layer) {
        var updatedLayers = [];
        this._layers.set(layer.name, layer);
        this._layouts.forEach(function (layout) {
            var updatedLayer = layout.addLayer(layer);
            if (updatedLayer)
                updatedLayers.push(updatedLayer);
        });
        return updatedLayers;
    };
    AcTrScene.prototype.updateLayer = function (layer) {
        var _a;
        var previous = this._layers.get(layer.name);
        var wasFrozen = (_a = previous === null || previous === void 0 ? void 0 : previous.isFrozen) !== null && _a !== void 0 ? _a : false;
        var updatedLayers = [];
        this._layers.set(layer.name, layer);
        var touchedObjectIds = new Set();
        this._layouts.forEach(function (layout) {
            var e_1, _a, e_2, _b;
            var updatedLayer = layout.updateLayer(layer);
            if (updatedLayer)
                updatedLayers.push(updatedLayer);
            if (layer.isFrozen && !wasFrozen) {
                try {
                    for (var _c = __values(layout.applyInsertLayerFreeze(layer.name, true)), _d = _c.next(); !_d.done; _d = _c.next()) {
                        var id = _d.value;
                        touchedObjectIds.add(id);
                    }
                }
                catch (e_1_1) { e_1 = { error: e_1_1 }; }
                finally {
                    try {
                        if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
                    }
                    finally { if (e_1) throw e_1.error; }
                }
            }
            else if (!layer.isFrozen && wasFrozen) {
                try {
                    for (var _e = __values(layout.applyInsertLayerFreeze(layer.name, false)), _f = _e.next(); !_f.done; _f = _e.next()) {
                        var id = _f.value;
                        touchedObjectIds.add(id);
                    }
                }
                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                finally {
                    try {
                        if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
                    }
                    finally { if (e_2) throw e_2.error; }
                }
            }
        });
        return { updatedLayers: updatedLayers, touchedObjectIds: touchedObjectIds };
    };
    /**
     * Invokes a callback for every scene layer group with the given name across layouts.
     *
     * @param layerName - Layer name shared by each layout's {@link AcTrLayer} bucket.
     * @param fn - Callback invoked with the scene layer and owning layout.
     */
    AcTrScene.prototype.forEachSceneLayer = function (layerName, fn) {
        this._layouts.forEach(function (layout) {
            var sceneLayer = layout.getLayer(layerName);
            if (sceneLayer) {
                fn(sceneLayer, layout);
            }
        });
    };
    /**
     * Add the specified transient entity into this scene
     * @param entity Input one transient entity
     */
    AcTrScene.prototype.addTransientEntity = function (entity) {
        this._transientManager.update(entity);
    };
    /**
     * Remove the specified transient entity from this scene
     * @param objectId Input the object id of the transient entity to remove
     */
    AcTrScene.prototype.removeTransientEntity = function (objectId) {
        this._transientManager.remove(objectId);
    };
    /**
     * Applies world transforms to existing transient entities without reconverting
     * database entities on every cursor move.
     */
    AcTrScene.prototype.updateTransientPreviewTransforms = function (transforms) {
        return this._transientManager.applyTransforms(transforms.map(function (entry) { return ({
            id: entry.objectId,
            matrix: entry.matrix
        }); }));
    };
    /**
     * Returns true when every requested entity can be previewed in the active layout.
     *
     * Uses batch bounds only and does not clone preview geometry.
     *
     * @param entityIds - Database object ids required for preview creation
     */
    AcTrScene.prototype.canCreatePreview = function (entityIds) {
        var layout = this.activeLayout;
        if (!layout) {
            return false;
        }
        return layout.canCreateEntityPreview(entityIds, {
            requireAllEntities: true
        });
    };
    /**
     * Computes a 2D framing box for preview export without cloning drawables.
     *
     * @param entityIds - Database object ids to measure
     * @param margin - Margin multiplier applied around the raw bounds
     * @param scope - Layout search order; defaults to {@link AcTrEntityPreviewScope active-first}
     */
    AcTrScene.prototype.computeEntityPreviewBounds2d = function (entityIds, margin, scope) {
        if (margin === void 0) { margin = 1.1; }
        if (scope === void 0) { scope = 'active-first'; }
        var box = this.computeEntityPreviewBoundsBox(entityIds, scope);
        return AcTrEntityPreview.box3ToBounds2d(box, margin);
    };
    /**
     * Returns entity ids that can be previewed using the same layout policy as
     * {@link createEntityPreviewRoot}.
     *
     * @param entityIds - Database object ids to check
     * @param scope - Layout search order; defaults to {@link AcTrEntityPreviewScope active-first}
     */
    AcTrScene.prototype.findPreviewableEntityIds = function (entityIds, scope) {
        var e_3, _a, e_4, _b, e_5, _c;
        if (scope === void 0) { scope = 'active-first'; }
        if (entityIds.length === 0) {
            return [];
        }
        if (scope === 'all') {
            var previewable = [];
            var pending_1 = new Set(entityIds);
            try {
                for (var _d = __values(this.getOrderedLayouts('all')), _e = _d.next(); !_e.done; _e = _d.next()) {
                    var layout = _e.value;
                    if (pending_1.size === 0) {
                        break;
                    }
                    var claimable = layout.findPreviewableEntityIds(__spreadArray([], __read(pending_1), false));
                    if (claimable.length === 0) {
                        continue;
                    }
                    previewable.push.apply(previewable, __spreadArray([], __read(claimable), false));
                    try {
                        for (var claimable_1 = (e_4 = void 0, __values(claimable)), claimable_1_1 = claimable_1.next(); !claimable_1_1.done; claimable_1_1 = claimable_1.next()) {
                            var id = claimable_1_1.value;
                            pending_1.delete(id);
                        }
                    }
                    catch (e_4_1) { e_4 = { error: e_4_1 }; }
                    finally {
                        try {
                            if (claimable_1_1 && !claimable_1_1.done && (_b = claimable_1.return)) _b.call(claimable_1);
                        }
                        finally { if (e_4) throw e_4.error; }
                    }
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
                }
                finally { if (e_3) throw e_3.error; }
            }
            return previewable;
        }
        try {
            for (var _f = __values(this.getOrderedLayouts('active-first')), _g = _f.next(); !_g.done; _g = _f.next()) {
                var layout = _g.value;
                var claimable = layout.findPreviewableEntityIds(entityIds);
                if (claimable.length > 0) {
                    return claimable;
                }
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (_g && !_g.done && (_c = _f.return)) _c.call(_f);
            }
            finally { if (e_5) throw e_5.error; }
        }
        return [];
    };
    /**
     * Builds one merged preview root, searching layouts in priority order.
     *
     * Entities that are missing from a layout or cannot be extracted are skipped.
     * With {@link AcTrEntityPreviewScope.all}, each entity is taken from the first
     * layout that can preview it so geometry is not duplicated.
     *
     * @param entityIds - Database object ids to include in the preview overlay
     * @param options - Optional layout search order and per-layout extraction policy
     * @returns Preview root group, or `null` when no preview geometry was extracted
     */
    AcTrScene.prototype.createEntityPreviewRoot = function (entityIds, options) {
        var e_6, _a;
        var _b;
        if (entityIds.length === 0) {
            return null;
        }
        var scope = (_b = options === null || options === void 0 ? void 0 : options.scope) !== null && _b !== void 0 ? _b : 'active-first';
        var layoutOptions = __assign({ missingEntity: 'skip' }, options === null || options === void 0 ? void 0 : options.layoutOptions);
        if (scope === 'all') {
            return this.mergeEntityPreviewRoots(entityIds, this.getOrderedLayouts('all'), layoutOptions);
        }
        try {
            for (var _c = __values(this.getOrderedLayouts('active-first')), _d = _c.next(); !_d.done; _d = _c.next()) {
                var layout = _d.value;
                var root = layout.createEntityPreviewRoot(entityIds, layoutOptions);
                if (root) {
                    return root;
                }
            }
        }
        catch (e_6_1) { e_6 = { error: e_6_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_6) throw e_6.error; }
        }
        return null;
    };
    /**
     * Merges preview roots from the given layouts into one group.
     *
     * Each entity id is assigned to the first layout that can preview it.
     */
    AcTrScene.prototype.mergeEntityPreviewRoots = function (entityIds, layouts, layoutOptions) {
        var e_7, _a, e_8, _b;
        var pending = new Set(entityIds);
        var previewRoot = new THREE.Group();
        previewRoot.name = 'EntityPreviewRoot';
        try {
            for (var layouts_1 = __values(layouts), layouts_1_1 = layouts_1.next(); !layouts_1_1.done; layouts_1_1 = layouts_1.next()) {
                var layout = layouts_1_1.value;
                if (pending.size === 0) {
                    break;
                }
                var claimable = layout.findPreviewableEntityIds(__spreadArray([], __read(pending), false));
                if (claimable.length === 0) {
                    continue;
                }
                var layoutRoot = layout.createEntityPreviewRoot(claimable, layoutOptions);
                if (!layoutRoot) {
                    continue;
                }
                previewRoot.add(layoutRoot);
                try {
                    for (var claimable_2 = (e_8 = void 0, __values(claimable)), claimable_2_1 = claimable_2.next(); !claimable_2_1.done; claimable_2_1 = claimable_2.next()) {
                        var id = claimable_2_1.value;
                        pending.delete(id);
                    }
                }
                catch (e_8_1) { e_8 = { error: e_8_1 }; }
                finally {
                    try {
                        if (claimable_2_1 && !claimable_2_1.done && (_b = claimable_2.return)) _b.call(claimable_2);
                    }
                    finally { if (e_8) throw e_8.error; }
                }
            }
        }
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (layouts_1_1 && !layouts_1_1.done && (_a = layouts_1.return)) _a.call(layouts_1);
            }
            finally { if (e_7) throw e_7.error; }
        }
        return previewRoot.children.length > 0 ? previewRoot : null;
    };
    /**
     * Returns layouts in priority order for preview lookup.
     */
    AcTrScene.prototype.getOrderedLayouts = function (scope) {
        var e_9, _a;
        if (scope === 'all') {
            return __spreadArray([], __read(this._layouts.values()), false);
        }
        var ordered = [];
        var active = this.activeLayout;
        var model = this.modelSpaceLayout;
        if (active) {
            ordered.push(active);
        }
        if (model && model !== active) {
            ordered.push(model);
        }
        try {
            for (var _b = __values(this._layouts.values()), _c = _b.next(); !_c.done; _c = _b.next()) {
                var layout = _c.value;
                if (layout !== active && layout !== model) {
                    ordered.push(layout);
                }
            }
        }
        catch (e_9_1) { e_9 = { error: e_9_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_9) throw e_9.error; }
        }
        return ordered;
    };
    /**
     * Computes batch bounds for requested entities using the same layout policy as
     * {@link createEntityPreviewRoot}.
     */
    AcTrScene.prototype.computeEntityPreviewBoundsBox = function (entityIds, scope) {
        var e_10, _a, e_11, _b, e_12, _c;
        if (scope === void 0) { scope = 'active-first'; }
        var target = new THREE.Box3();
        var scratch = new THREE.Box3();
        if (scope === 'all') {
            var pending_2 = new Set(entityIds);
            try {
                for (var _d = __values(this.getOrderedLayouts('all')), _e = _d.next(); !_e.done; _e = _d.next()) {
                    var layout = _e.value;
                    if (pending_2.size === 0) {
                        break;
                    }
                    var claimable = layout.findPreviewableEntityIds(__spreadArray([], __read(pending_2), false));
                    if (claimable.length === 0) {
                        continue;
                    }
                    layout.computeEntityPreviewBoundsBox(claimable, scratch);
                    if (!scratch.isEmpty()) {
                        target.union(scratch);
                    }
                    try {
                        for (var claimable_3 = (e_11 = void 0, __values(claimable)), claimable_3_1 = claimable_3.next(); !claimable_3_1.done; claimable_3_1 = claimable_3.next()) {
                            var id = claimable_3_1.value;
                            pending_2.delete(id);
                        }
                    }
                    catch (e_11_1) { e_11 = { error: e_11_1 }; }
                    finally {
                        try {
                            if (claimable_3_1 && !claimable_3_1.done && (_b = claimable_3.return)) _b.call(claimable_3);
                        }
                        finally { if (e_11) throw e_11.error; }
                    }
                }
            }
            catch (e_10_1) { e_10 = { error: e_10_1 }; }
            finally {
                try {
                    if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
                }
                finally { if (e_10) throw e_10.error; }
            }
            return target;
        }
        try {
            for (var _f = __values(this.getOrderedLayouts('active-first')), _g = _f.next(); !_g.done; _g = _f.next()) {
                var layout = _g.value;
                layout.computeEntityPreviewBoundsBox(entityIds, scratch);
                if (!scratch.isEmpty()) {
                    target.copy(scratch);
                    return target;
                }
            }
        }
        catch (e_12_1) { e_12 = { error: e_12_1 }; }
        finally {
            try {
                if (_g && !_g.done && (_c = _f.return)) _c.call(_f);
            }
            finally { if (e_12) throw e_12.error; }
        }
        target.makeEmpty();
        return target;
    };
    /**
     * Creates one batched preview overlay for command jigs.
     *
     * Only the active layout is searched and every requested entity must be present.
     *
     * @param entityIds - Database object ids to include in the preview overlay
     * @returns Preview handle id, or `null` when preview creation failed
     */
    AcTrScene.prototype.createPreview = function (entityIds) {
        var layout = this.activeLayout;
        if (!layout) {
            return null;
        }
        var root = layout.createEntityPreviewRoot(entityIds, {
            missingEntity: 'fail',
            requireAllEntities: true
        });
        if (!root) {
            return null;
        }
        return this._previewOverlayManager.add(root).id;
    };
    /**
     * Updates the transform of one batched preview overlay.
     *
     * @param handleId - Preview handle returned by {@link createPreview}
     * @param matrix - World transform copied onto the preview root
     * @returns `true` when the handle exists and the transform was applied
     */
    AcTrScene.prototype.updatePreview = function (handleId, matrix) {
        return this._previewOverlayManager.update(handleId, matrix);
    };
    /**
     * Removes one batched preview overlay.
     *
     * @param handleId - Preview handle returned by {@link createPreview}
     * @returns `true` when the handle existed and was removed
     */
    AcTrScene.prototype.removePreview = function (handleId) {
        return this._previewOverlayManager.remove(handleId);
    };
    /**
     * Add one persistent entity (stored in the drawing database) into this scene. If the layout
     * associated with this entity doesn't exist, then create one layout, add this layout into
     * this scene, and add the entity into the layout.
     * @param entity Input AutoCAD entity to be added into scene.
     * @param extendBbox Input the flag whether to extend the bounding box of this scene by union the bounding box
     * of the specified entity.
     * @returns Return this scene
     */
    AcTrScene.prototype.addEntity = function (entity, extendBbox) {
        if (extendBbox === void 0) { extendBbox = true; }
        var ownerId = entity.ownerId;
        if (ownerId) {
            var layout = this._layouts.get(ownerId);
            if (!layout) {
                layout = this.addEmptyLayout(ownerId);
            }
            layout.addEntity(entity, extendBbox);
        }
        else {
            log.warn('[AcTrSecene] The owner id of one entity cannot be empty!');
        }
        return this;
    };
    /**
     * Adds an entity via direct batch append (no temporary drawable tree).
     *
     * @returns `true` when geometry was registered in the target layout.
     */
    AcTrScene.prototype.addDirectEntity = function (meta, extendBbox) {
        if (extendBbox === void 0) { extendBbox = true; }
        var ownerId = meta.ownerId;
        if (!ownerId) {
            log.warn('[AcTrSecene] The owner id of one entity cannot be empty!');
            return false;
        }
        var layout = this._layouts.get(ownerId);
        if (!layout) {
            layout = this.addEmptyLayout(ownerId);
        }
        return layout.addDirectEntity(meta, extendBbox);
    };
    /**
     * Remove the specified persistent entity (stored in the drawing database) from this scene.
     * @param objectId Input the object id of the entity to remove
     * @returns Return true if remove the specified entity successfully. Otherwise, return false.
     */
    AcTrScene.prototype.removeEntity = function (objectId) {
        var e_13, _a;
        try {
            for (var _b = __values(this._layouts), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _1 = _d[0], layout = _d[1];
                if (layout.removeEntity(objectId))
                    return true;
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_13) throw e_13.error; }
        }
        return false;
    };
    /**
     * Update the specified persistent entity (stored in the drawing database) in this scene.
     * @param objectId Input the entity to update
     * @returns Return true if update the specified entity successfully. Otherwise, return false.
     */
    AcTrScene.prototype.updateEntity = function (entity) {
        var e_14, _a;
        try {
            for (var _b = __values(this._layouts), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _2 = _d[0], layout = _d[1];
                if (layout.updateEntity(entity))
                    return true;
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_14) throw e_14.error; }
        }
        return false;
    };
    /**
     * Returns true when the entity is present in any layout.
     */
    AcTrScene.prototype.hasEntity = function (objectId) {
        var e_15, _a;
        try {
            for (var _b = __values(this._layouts), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _3 = _d[0], layout = _d[1];
                if (layout.hasEntity(objectId)) {
                    return true;
                }
            }
        }
        catch (e_15_1) { e_15 = { error: e_15_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_15) throw e_15.error; }
        }
        return false;
    };
    /**
     * Updates entity visibility without rebuilding batched geometry.
     */
    AcTrScene.prototype.setEntityVisible = function (objectId, visible) {
        var e_16, _a;
        var updated = false;
        try {
            for (var _b = __values(this._layouts), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _4 = _d[0], layout = _d[1];
                if (layout.setEntityVisible(objectId, visible)) {
                    updated = true;
                }
            }
        }
        catch (e_16_1) { e_16 = { error: e_16_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_16) throw e_16.error; }
        }
        return updated;
    };
    /**
     * Returns the current scene visibility for one entity.
     */
    AcTrScene.prototype.getEntityVisible = function (objectId) {
        var e_17, _a;
        try {
            for (var _b = __values(this._layouts), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _5 = _d[0], layout = _d[1];
                var visible = layout.getEntityVisible(objectId);
                if (visible !== undefined) {
                    return visible;
                }
            }
        }
        catch (e_17_1) { e_17 = { error: e_17_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_17) throw e_17.error; }
        }
        return undefined;
    };
    return AcTrScene;
}());
export { AcTrScene };
//# sourceMappingURL=AcTrScene.js.map