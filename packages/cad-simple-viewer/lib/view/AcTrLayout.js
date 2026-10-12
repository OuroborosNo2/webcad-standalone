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
import { AcTrEntityPreview, AcTrGroup, disposePreviewSubset } from '@mlightcad/three-renderer';
import * as THREE from 'three';
import { unionSpatialQueryItems } from '../editor/view/AcEdSpatialQueryResult';
import { AcTrHierarchicalSpatialIndex } from '../spatialIndex';
import { AcTrLayer } from './AcTrLayer';
/**
 * This class represents objects contained in one AutoCAD layout (model space or paper space).
 *
 * A layout manages the organization and rendering of CAD entities within a specific coordinate space.
 * It provides functionality for:
 * - Managing entities organized by layers
 * - Spatial indexing for efficient entity queries
 * - Bounding box management for view operations
 * - Entity selection and highlighting
 * - Memory usage tracking and statistics
 *
 * Layouts use a spatial index (R-tree) for fast entity lookup operations and maintain
 * a hierarchical structure where entities are grouped by layers for efficient rendering
 * and visibility management.
 *
 * @example
 * ```typescript
 * const layout = new AcTrLayout();
 * layout.addEntity(entity);
 * const entities = layout.search(boundingBox);
 * layout.select(['entity1', 'entity2']);
 * ```
 */
var AcTrLayout = /** @class */ (function () {
    /**
     * Creates a new layout instance.
     * Initializes the layout with empty collections and a spatial index.
     */
    function AcTrLayout() {
        /**
         * True when this layout renders a read-only reference/overlay drawing.
         * Reference layouts are not registered in {@link AcTrScene}'s layout map
         * and must not participate in selection, grips, or host edits.
         */
        this.isReference = false;
        this._group = new THREE.Group();
        this._spatialIndex = new AcTrHierarchicalSpatialIndex();
        this._cachedBox = new THREE.Box3();
        this._boxDirty = true;
        this._extentExcludedObjectIds = new Set();
        this._layers = new Map();
        this._insertLayerByObjectId = new Map();
        this._isLoaded = false;
    }
    Object.defineProperty(AcTrLayout.prototype, "internalObject", {
        /**
         * The internal THREE.js object to use by scene. This is internally used only. Try to avoid using it.
         * @internal
         */
        get: function () {
            return this._group;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrLayout.prototype, "layers", {
        /**
         * Gets the map of layers in this layout.
         *
         * @returns Map of layer names to layer objects
         */
        get: function () {
            return this._layers;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrLayout.prototype, "box", {
        /**
         * Gets the bounding box that contains all entities in this layout.
         *
         * Derived from packed batch vertex buffers (same source as GPU draw data),
         * not from accumulated {@link AcTrEntity.wcsBbox} metadata.
         *
         * @returns The layout's bounding box
         */
        get: function () {
            if (this._boxDirty) {
                this.recomputeBox();
            }
            return this._cachedBox;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Recomputes {@link box} from batch geometry across all visible layers.
     */
    AcTrLayout.prototype.computeBatchBoundingBox = function (target) {
        if (target === void 0) { target = new THREE.Box3(); }
        if (this._boxDirty) {
            this.recomputeBox();
        }
        return target.copy(this._cachedBox);
    };
    AcTrLayout.prototype.recomputeBox = function () {
        var _this = this;
        this._cachedBox.makeEmpty();
        var scratch = new THREE.Box3();
        this._layers.forEach(function (layer) {
            layer.computeBatchBoundingBox(scratch, _this._extentExcludedObjectIds);
            if (!scratch.isEmpty()) {
                _this._cachedBox.union(scratch);
            }
        });
        this._boxDirty = false;
    };
    AcTrLayout.prototype.invalidateBox = function () {
        this._boxDirty = true;
    };
    Object.defineProperty(AcTrLayout.prototype, "isLoaded", {
        /**
         * The flag indicating whether the layout is loaded/activated.
         *
         * @returns The flag indicating whether the layout is loaded/activated.
         */
        get: function () {
            return this._isLoaded;
        },
        /**
         * Sets the flag indicating whether the layout is loaded/activated.
         *
         * @param value - The flag indicating whether the layout is loaded/activated.
         */
        set: function (value) {
            this._isLoaded = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrLayout.prototype, "visible", {
        /**
         * The visibility of this layout.
         * When set to false, the entire layout and all its contents are hidden.
         */
        get: function () {
            return this._group.visible;
        },
        set: function (value) {
            this._group.visible = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrLayout.prototype, "entityCount", {
        /**
         * The number of entities stored in this layout.
         * Calculates the total by summing entities across all layers.
         */
        get: function () {
            var count = 0;
            this._layers.forEach(function (layer) { return (count += layer.entityCount); });
            return count;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrLayout.prototype, "spatialIndexStats", {
        /**
         * Approximate spatial-index memory / cardinality stats for this layout.
         */
        get: function () {
            return this._spatialIndex.getStats();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrLayout.prototype, "stats", {
        /**
         * The statistics of this layout.
         * Provides detailed information about memory usage and entity counts.
         */
        get: function () {
            var layers = [];
            var totalGeometrySize = 0;
            var totalMappingSize = 0;
            var lineTotalSize = 0;
            var meshTotalSize = 0;
            var pointTotalSize = 0;
            var unbatchedTotalSize = 0;
            var unbatchedTotalCount = 0;
            var unbatchedByType = {
                line: 0,
                mesh: 0,
                point: 0,
                other: 0
            };
            this._layers.forEach(function (layer) {
                var stats = layer.stats;
                layers.push(stats);
                lineTotalSize +=
                    stats.line.indexed.geometrySize + stats.line.nonIndexed.geometrySize;
                meshTotalSize +=
                    stats.mesh.indexed.geometrySize + stats.mesh.nonIndexed.geometrySize;
                pointTotalSize +=
                    stats.point.indexed.geometrySize + stats.point.nonIndexed.geometrySize;
                unbatchedTotalSize += stats.unbatched.geometrySize;
                unbatchedTotalCount += stats.unbatched.count;
                unbatchedByType.line += stats.unbatched.byType.line;
                unbatchedByType.mesh += stats.unbatched.byType.mesh;
                unbatchedByType.point += stats.unbatched.byType.point;
                unbatchedByType.other += stats.unbatched.byType.other;
                totalGeometrySize += stats.summary.totalGeometrySize;
                totalMappingSize += stats.summary.totalMappingSize;
            });
            return {
                layers: layers,
                summary: {
                    entityCount: this.entityCount,
                    totalSize: {
                        line: lineTotalSize,
                        mesh: meshTotalSize,
                        point: pointTotalSize,
                        unbatched: unbatchedTotalSize,
                        geometry: totalGeometrySize,
                        mapping: totalMappingSize,
                        unbatchedCount: unbatchedTotalCount,
                        unbatchedByType: unbatchedByType
                    }
                }
            };
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Clears all entities from the layout.
     * Removes all layers, resets the bounding box, and clears the spatial index.
     *
     * @returns This layout instance for method chaining
     */
    AcTrLayout.prototype.clear = function () {
        this._layers.forEach(function (layer) {
            layer.clear();
        });
        this._layers.clear();
        this._cachedBox.makeEmpty();
        this._boxDirty = true;
        this._extentExcludedObjectIds.clear();
        this._insertLayerByObjectId.clear();
        this._spatialIndex.clear();
        return this;
    };
    /**
     * Re-render points with latest point style settings.
     * Updates the visual representation of all point entities across all layers.
     *
     * @param displayMode - Input display mode of points
     */
    AcTrLayout.prototype.rerenderPoints = function (displayMode) {
        this._layers.forEach(function (layer) {
            layer.rerenderPoints(displayMode);
        });
    };
    /**
     * Return true if the object with the specified object id is intersected with the ray by using raycast.
     *
     * @param objectId - Input object id of object to check for intersection with the ray.
     * @param raycaster - Input raycaster to check intersection
     * @returns True if the object intersects with the ray, false otherwise
     */
    AcTrLayout.prototype.isIntersectWith = function (objectId, raycaster) {
        var layers = this.getLayersByObjectId(objectId);
        for (var index = 0; index < layers.length; ++index) {
            var layer = layers[index];
            if (layer && layer.isIntersectWith(objectId, raycaster))
                return true;
        }
        return false;
    };
    AcTrLayout.prototype.hasVisibleEntity = function (objectId) {
        return this.getLayersByObjectId(objectId).some(function (layer) { return layer.visible; });
    };
    /**
     * Add one AutoCAD entity into this layout. If layer group referenced by the entity doesn't exist, create one
     * layer group and add this entity this group.
     *
     * @param entity - Input AutoCAD entity to be added into this layout.
     * @param extendBbox - Input the flag whether to extend the bounding box of the scene by union the bounding box
     * of the specified entity. Defaults to true.
     * @returns This layout instance for method chaining
     *
     * @throws {Error} When entity is missing required objectId or layerName
     */
    AcTrLayout.prototype.addEntity = function (entity, extendBbox) {
        if (extendBbox === void 0) { extendBbox = true; }
        if (!entity.objectId) {
            throw new Error('Object id is required to add one entity!');
        }
        if (!entity.layerName) {
            throw new Error('Layer name is required to add one entity!');
        }
        var layer = this._layers.get(entity.layerName);
        if (!layer) {
            throw new Error("layer '".concat(entity.layerName, "' doesn't exist!"));
        }
        layer.addEntity(entity);
        var insertLayerName = entity.userData.insertLayerName;
        if (insertLayerName) {
            this._insertLayerByObjectId.set(entity.objectId, insertLayerName);
        }
        if (!extendBbox) {
            this._extentExcludedObjectIds.add(entity.objectId);
        }
        else {
            this._extentExcludedObjectIds.delete(entity.objectId);
        }
        this.invalidateBox();
        this.registerEntitySpatialIndex(entity);
        return this;
    };
    /**
     * Adds an entity via direct batch append (no temporary drawable tree).
     *
     * @returns `true` when geometry and spatial index were registered.
     */
    AcTrLayout.prototype.addDirectEntity = function (meta, extendBbox) {
        if (extendBbox === void 0) { extendBbox = true; }
        if (!meta.objectId) {
            throw new Error('Object id is required to add one entity!');
        }
        if (!meta.layerName) {
            throw new Error('Layer name is required to add one entity!');
        }
        var layer = this._layers.get(meta.layerName);
        if (!layer) {
            throw new Error("layer '".concat(meta.layerName, "' doesn't exist!"));
        }
        var appended = layer.addDirectEntity(meta);
        if (!appended) {
            return false;
        }
        if (!extendBbox) {
            this._extentExcludedObjectIds.add(meta.objectId);
        }
        else {
            this._extentExcludedObjectIds.delete(meta.objectId);
        }
        this.invalidateBox();
        this.registerSpatialIndexBox(meta.objectId, meta.wcsBbox);
        return true;
    };
    /**
     * Remove the specified entity from this layout.
     *
     * @param objectId - Input the object id of the entity to remove
     * @returns Return true if remove the specified entity successfully. Otherwise, return false.
     */
    AcTrLayout.prototype.removeEntity = function (objectId) {
        var e_1, _a;
        var result = false;
        try {
            for (var _b = __values(this._layers), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _1 = _d[0], layer = _d[1];
                if (layer.removeEntity(objectId)) {
                    result = true;
                }
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
        if (result) {
            this._spatialIndex.removeById(objectId);
            this._extentExcludedObjectIds.delete(objectId);
            this._insertLayerByObjectId.delete(objectId);
            this.invalidateBox();
        }
        return result;
    };
    /**
     * Update the specified entity in this layout.
     *
     * @param entity - Input the entity to update
     * @returns Return true if update the specified entity successfully. Otherwise, return false.
     */
    AcTrLayout.prototype.updateEntity = function (entity) {
        var e_2, _a;
        try {
            for (var _b = __values(this._layers), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _2 = _d[0], layer = _d[1];
                if (layer.updateEntity(entity)) {
                    var insertLayerName = entity.userData.insertLayerName;
                    if (insertLayerName) {
                        this._insertLayerByObjectId.set(entity.objectId, insertLayerName);
                    }
                    this._spatialIndex.removeById(entity.objectId);
                    this.registerEntitySpatialIndex(entity);
                    this.invalidateBox();
                    return true;
                }
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_2) throw e_2.error; }
        }
        return false;
    };
    /**
     * Returns true when any layer in this layout contains the entity.
     */
    AcTrLayout.prototype.hasEntity = function (objectId) {
        var e_3, _a;
        try {
            for (var _b = __values(this._layers), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _3 = _d[0], layer = _d[1];
                if (layer.hasEntity(objectId)) {
                    return true;
                }
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_3) throw e_3.error; }
        }
        return false;
    };
    /**
     * Updates entity visibility without rebuilding batched geometry.
     */
    AcTrLayout.prototype.setEntityVisible = function (objectId, visible) {
        var e_4, _a;
        var updated = false;
        try {
            for (var _b = __values(this._layers), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _4 = _d[0], layer = _d[1];
                if (layer.setEntityVisible(objectId, visible)) {
                    updated = true;
                }
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_4) throw e_4.error; }
        }
        if (updated) {
            this.invalidateBox();
        }
        return updated;
    };
    /**
     * Returns the current scene visibility for one entity.
     */
    AcTrLayout.prototype.getEntityVisible = function (objectId) {
        var e_5, _a;
        try {
            for (var _b = __values(this._layers), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _5 = _d[0], layer = _d[1];
                var visible = layer.getEntityVisible(objectId);
                if (visible !== undefined) {
                    return visible;
                }
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_5) throw e_5.error; }
        }
        return undefined;
    };
    /**
     * Returns true when requested entities can be previewed in this layout.
     *
     * Uses batch bounds only and does not clone preview geometry.
     *
     * @param entityIds - Database object ids required for preview creation
     * @param options - When {@link AcTrEntityPreviewRootOptions.requireAllEntities} is
     *   true (default), every id must be present; otherwise at least one id is enough
     */
    AcTrLayout.prototype.canCreateEntityPreview = function (entityIds, options) {
        var e_6, _a;
        var _b;
        if (entityIds.length === 0) {
            return false;
        }
        var requireAllEntities = (_b = options === null || options === void 0 ? void 0 : options.requireAllEntities) !== null && _b !== void 0 ? _b : true;
        if (requireAllEntities) {
            try {
                for (var entityIds_1 = __values(entityIds), entityIds_1_1 = entityIds_1.next(); !entityIds_1_1.done; entityIds_1_1 = entityIds_1.next()) {
                    var id = entityIds_1_1.value;
                    if (!this.hasEntity(id)) {
                        return false;
                    }
                    var scratch = new THREE.Box3();
                    this.computeEntityPreviewBoundsBox([id], scratch);
                    if (scratch.isEmpty()) {
                        return false;
                    }
                }
            }
            catch (e_6_1) { e_6 = { error: e_6_1 }; }
            finally {
                try {
                    if (entityIds_1_1 && !entityIds_1_1.done && (_a = entityIds_1.return)) _a.call(entityIds_1);
                }
                finally { if (e_6) throw e_6.error; }
            }
            return true;
        }
        return !this.computeEntityPreviewBoundsBox(entityIds).isEmpty();
    };
    /**
     * Returns entity ids that have drawable batch bounds in this layout.
     *
     * @param entityIds - Database object ids to check
     */
    AcTrLayout.prototype.findPreviewableEntityIds = function (entityIds) {
        var e_7, _a;
        var previewable = [];
        try {
            for (var entityIds_2 = __values(entityIds), entityIds_2_1 = entityIds_2.next(); !entityIds_2_1.done; entityIds_2_1 = entityIds_2.next()) {
                var id = entityIds_2_1.value;
                if (!this.hasEntity(id)) {
                    continue;
                }
                var scratch = new THREE.Box3();
                this.computeEntityPreviewBoundsBox([id], scratch);
                if (!scratch.isEmpty()) {
                    previewable.push(id);
                }
            }
        }
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (entityIds_2_1 && !entityIds_2_1.done && (_a = entityIds_2.return)) _a.call(entityIds_2);
            }
            finally { if (e_7) throw e_7.error; }
        }
        return previewable;
    };
    /**
     * Computes world-space bounds for the requested entities from packed batch data.
     *
     * This avoids building a preview subset or traversing cloned drawables.
     *
     * @param entityIds - Database object ids to measure
     * @param target - Optional output box
     * @returns Axis-aligned bounds box, empty when nothing matched
     */
    AcTrLayout.prototype.computeEntityPreviewBoundsBox = function (entityIds, target) {
        var e_8, _a;
        if (target === void 0) { target = new THREE.Box3(); }
        target.makeEmpty();
        if (entityIds.length === 0) {
            return target;
        }
        var includeObjectIds = new Set(entityIds);
        var scratch = new THREE.Box3();
        try {
            for (var _b = __values(this._layers.values()), _c = _b.next(); !_c.done; _c = _b.next()) {
                var layer = _c.value;
                layer.computeBatchBoundingBox(scratch, undefined, includeObjectIds);
                if (!scratch.isEmpty()) {
                    target.union(scratch);
                }
            }
        }
        catch (e_8_1) { e_8 = { error: e_8_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_8) throw e_8.error; }
        }
        return target;
    };
    /**
     * Computes a 2D preview framing box for the requested entities in this layout.
     *
     * @param entityIds - Database object ids to measure
     * @param margin - Margin multiplier applied around the raw bounds
     */
    AcTrLayout.prototype.computeEntityPreviewBounds2d = function (entityIds, margin) {
        if (margin === void 0) { margin = 1.1; }
        var box = this.computeEntityPreviewBoundsBox(entityIds);
        return AcTrEntityPreview.box3ToBounds2d(box, margin);
    };
    /**
     * Builds one preview root group by extracting GPU-resident geometry from layer batches.
     *
     * Entities that are missing from this layout or cannot be extracted are skipped.
     * Returns `null` only when no drawable geometry could be collected.
     *
     * @param entityIds - Database object ids to include in the preview overlay
     * @returns Preview root group, or `null` when no preview geometry was extracted
     */
    AcTrLayout.prototype.createEntityPreviewRoot = function (entityIds, options) {
        var e_9, _a, e_10, _b, e_11, _c, e_12, _d;
        var _e, _f;
        var missingEntity = (_e = options === null || options === void 0 ? void 0 : options.missingEntity) !== null && _e !== void 0 ? _e : 'fail';
        var requireAllEntities = (_f = options === null || options === void 0 ? void 0 : options.requireAllEntities) !== null && _f !== void 0 ? _f : false;
        if (requireAllEntities) {
            try {
                for (var entityIds_3 = __values(entityIds), entityIds_3_1 = entityIds_3.next(); !entityIds_3_1.done; entityIds_3_1 = entityIds_3.next()) {
                    var id = entityIds_3_1.value;
                    if (!this.hasEntity(id)) {
                        return null;
                    }
                }
            }
            catch (e_9_1) { e_9 = { error: e_9_1 }; }
            finally {
                try {
                    if (entityIds_3_1 && !entityIds_3_1.done && (_a = entityIds_3.return)) _a.call(entityIds_3);
                }
                finally { if (e_9) throw e_9.error; }
            }
        }
        var idsByLayer = new Map();
        try {
            for (var entityIds_4 = __values(entityIds), entityIds_4_1 = entityIds_4.next(); !entityIds_4_1.done; entityIds_4_1 = entityIds_4.next()) {
                var id = entityIds_4_1.value;
                var layers = this.getLayersByObjectId(id);
                if (layers.length === 0) {
                    if (requireAllEntities || missingEntity === 'fail') {
                        return null;
                    }
                    continue;
                }
                try {
                    for (var layers_1 = (e_11 = void 0, __values(layers)), layers_1_1 = layers_1.next(); !layers_1_1.done; layers_1_1 = layers_1.next()) {
                        var layer = layers_1_1.value;
                        var layerIds = idsByLayer.get(layer);
                        if (!layerIds) {
                            layerIds = new Set();
                            idsByLayer.set(layer, layerIds);
                        }
                        layerIds.add(id);
                    }
                }
                catch (e_11_1) { e_11 = { error: e_11_1 }; }
                finally {
                    try {
                        if (layers_1_1 && !layers_1_1.done && (_c = layers_1.return)) _c.call(layers_1);
                    }
                    finally { if (e_11) throw e_11.error; }
                }
            }
        }
        catch (e_10_1) { e_10 = { error: e_10_1 }; }
        finally {
            try {
                if (entityIds_4_1 && !entityIds_4_1.done && (_b = entityIds_4.return)) _b.call(entityIds_4);
            }
            finally { if (e_10) throw e_10.error; }
        }
        if (idsByLayer.size === 0) {
            return null;
        }
        var previewRoot = new THREE.Group();
        previewRoot.name = 'EntityPreviewRoot';
        try {
            for (var idsByLayer_1 = __values(idsByLayer), idsByLayer_1_1 = idsByLayer_1.next(); !idsByLayer_1_1.done; idsByLayer_1_1 = idsByLayer_1.next()) {
                var _g = __read(idsByLayer_1_1.value, 2), layer = _g[0], ids = _g[1];
                var idList = __spreadArray([], __read(ids), false);
                var subset = layer.createPreviewSubset(idList, {
                    // Complex blocks/hatches may need several drawable slots per entity.
                    maxSlots: Math.max(10000, idList.length * 8),
                    missingEntity: missingEntity
                });
                if (!subset || subset.children.length === 0) {
                    if (missingEntity === 'fail') {
                        disposePreviewSubset(previewRoot);
                        return null;
                    }
                    continue;
                }
                previewRoot.add(subset);
            }
        }
        catch (e_12_1) { e_12 = { error: e_12_1 }; }
        finally {
            try {
                if (idsByLayer_1_1 && !idsByLayer_1_1.done && (_d = idsByLayer_1.return)) _d.call(idsByLayer_1);
            }
            finally { if (e_12) throw e_12.error; }
        }
        if (previewRoot.children.length === 0) {
            return null;
        }
        return previewRoot;
    };
    /**
     * Gets the layer with the specified name from this layout
     * @param name - Layer name
     * @returns - The layer with the specified name in this layout
     */
    AcTrLayout.prototype.getLayer = function (name) {
        return this._layers.get(name);
    };
    /**
     * Adds layer into this layout. If the layer already exist, do nothing.
     *
     * @param name - Input layer name
     * @returns Return added layer or the existing layer in this layout if one layer
     * group already exists in this layout.
     */
    AcTrLayout.prototype.addLayer = function (info) {
        var name = info.name;
        var layer = this._layers.get(name);
        if (layer === undefined) {
            layer = new AcTrLayer(info);
            this._layers.set(name, layer);
            this._group.add(layer.internalObject);
        }
        return layer;
    };
    /**
     * Updates layer information (such as visibility). If the layer doesn't exist, do nothing.
     * @param info - The layer information
     * @returns Returns the updated layer group.
     */
    AcTrLayout.prototype.updateLayer = function (info) {
        var layer = this._layers.get(info.name);
        if (layer) {
            // TODO: Handle layer name changes
            var wasVisible = layer.visible;
            layer.update(info);
            if (wasVisible !== layer.visible) {
                this.invalidateBox();
            }
        }
        return layer;
    };
    /**
     * Applies AutoCAD INSERT-layer freeze semantics across decomposed fragments.
     *
     * Freezing the INSERT's own layer hides every scene bucket that shares that
     * INSERT object id, including geometry bucketed onto other layers — even when
     * the INSERT has no fragment on its own layer (only other-layer buckets).
     * Thawing restores those other-layer buckets (the INSERT layer group
     * visibility is handled separately by {@link updateLayer}).
     *
     * @param insertLayerName - Layer being frozen or thawed.
     * @param frozen - True when the layer is now frozen.
     * @returns Object ids whose cross-layer visibility was changed.
     */
    AcTrLayout.prototype.applyInsertLayerFreeze = function (insertLayerName, frozen) {
        var e_13, _a, e_14, _b;
        var touched = [];
        try {
            for (var _c = __values(this._insertLayerByObjectId), _d = _c.next(); !_d.done; _d = _c.next()) {
                var _e = __read(_d.value, 2), objectId = _e[0], layerName = _e[1];
                if (layerName !== insertLayerName) {
                    continue;
                }
                var changed = false;
                try {
                    for (var _f = (e_14 = void 0, __values(this.getLayersByObjectId(objectId))), _g = _f.next(); !_g.done; _g = _f.next()) {
                        var layer = _g.value;
                        // INSERT-layer bucket visibility comes from the layer group itself.
                        if (layer.name === insertLayerName) {
                            continue;
                        }
                        if (layer.setEntityVisible(objectId, !frozen)) {
                            changed = true;
                        }
                    }
                }
                catch (e_14_1) { e_14 = { error: e_14_1 }; }
                finally {
                    try {
                        if (_g && !_g.done && (_b = _f.return)) _b.call(_f);
                    }
                    finally { if (e_14) throw e_14.error; }
                }
                if (changed) {
                    touched.push(objectId);
                }
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_13) throw e_13.error; }
        }
        if (touched.length > 0) {
            this.invalidateBox();
        }
        return touched;
    };
    /**
     * Hover the specified entities.
     * Applies hover highlighting to the entities with the given IDs.
     *
     * @param ids - Array of entity object IDs to hover
     */
    AcTrLayout.prototype.hover = function (ids) {
        this.applyHighlightToLayers(ids, function (layer, entityIds) {
            return layer.hover(entityIds);
        });
    };
    /**
     * Unhover the specified entities.
     * Removes hover highlighting from the entities with the given IDs.
     *
     * @param ids - Array of entity object IDs to unhover
     */
    AcTrLayout.prototype.unhover = function (ids) {
        this.applyHighlightToLayers(ids, function (layer, entityIds) {
            return layer.unhover(entityIds);
        });
    };
    /**
     * Select the specified entities.
     * Applies selection highlighting to the entities with the given IDs.
     *
     * @param ids - Array of entity object IDs to select
     */
    AcTrLayout.prototype.select = function (ids) {
        this.applyHighlightToLayers(ids, function (layer, entityIds) {
            return layer.select(entityIds);
        });
    };
    /**
     * Unselect the specified entities.
     * Removes selection highlighting from the entities with the given IDs.
     *
     * @param ids - Array of entity object IDs to unselect
     */
    AcTrLayout.prototype.unselect = function (ids) {
        this.applyHighlightToLayers(ids, function (layer, entityIds) {
            return layer.unselect(entityIds);
        });
    };
    /**
     * Groups entity ids by render layer and applies one bulk highlight call per layer.
     *
     * @param ids - Entity object ids whose highlight state should change.
     * @param apply - Layer callback invoked once per layer with its grouped entity ids.
     */
    AcTrLayout.prototype.applyHighlightToLayers = function (ids, apply) {
        var e_15, _a, e_16, _b;
        var layerToIds = new Map();
        try {
            for (var ids_1 = __values(ids), ids_1_1 = ids_1.next(); !ids_1_1.done; ids_1_1 = ids_1.next()) {
                var id = ids_1_1.value;
                var layers = this.getLayersByObjectId(id);
                try {
                    for (var layers_2 = (e_16 = void 0, __values(layers)), layers_2_1 = layers_2.next(); !layers_2_1.done; layers_2_1 = layers_2.next()) {
                        var layer = layers_2_1.value;
                        var bucket = layerToIds.get(layer);
                        if (bucket) {
                            bucket.push(id);
                        }
                        else {
                            layerToIds.set(layer, [id]);
                        }
                    }
                }
                catch (e_16_1) { e_16 = { error: e_16_1 }; }
                finally {
                    try {
                        if (layers_2_1 && !layers_2_1.done && (_b = layers_2.return)) _b.call(layers_2);
                    }
                    finally { if (e_16) throw e_16.error; }
                }
            }
        }
        catch (e_15_1) { e_15 = { error: e_15_1 }; }
        finally {
            try {
                if (ids_1_1 && !ids_1_1.done && (_a = ids_1.return)) _a.call(ids_1);
            }
            finally { if (e_15) throw e_15.error; }
        }
        layerToIds.forEach(function (entityIds, layer) { return apply(layer, entityIds); });
    };
    /**
     * Search entities intersected or contained in the specified bounding box.
     * Uses the spatial index for efficient querying of entities within the given bounds.
     *
     * @param box - Input the query bounding box (2D or 3D)
     * @returns Return query results containing entity IDs and their bounds
     */
    AcTrLayout.prototype.search = function (box, options) {
        return this._spatialIndex.search({
            minX: box.min.x,
            minY: box.min.y,
            maxX: box.max.x,
            maxY: box.max.y
        }, options);
    };
    /**
     * Returns all layers that contain renderable entities associated with
     * the specified AutoCAD object ID.
     *
     * In AutoCAD, an INSERT entity may reference multiple child entities that
     * reside on different layers. During rendering, this engine groups entities
     * by layer and assigns each group the INSERT entity's object ID.
     *
     * As a result, a single object ID (typically from an INSERT entity) may
     * correspond to multiple layers, and this method returns all such layers.
     *
     * @param objectId - The AutoCAD object ID to search for (e.g. an INSERT entity ID)
     * @returns An array of layers containing entities associated with the given object ID;
     *          returns an empty array if no matching layers are found
     */
    AcTrLayout.prototype.getLayersByObjectId = function (objectId) {
        var e_17, _a;
        var layers = [];
        try {
            for (var _b = __values(this._layers), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), _6 = _d[0], layer = _d[1];
                if (layer.hasEntity(objectId)) {
                    layers.push(layer);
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
        return layers;
    };
    /**
     * Gets optional child bounding boxes used to build a child-level spatial index
     * for one render entity.
     *
     * Some rendering paths (for example INSERT decomposition across layers) cannot
     * provide a single `AcTrGroup` hierarchy for child indexing. In these cases,
     * precomputed child query items are attached to `entity.userData` and consumed
     * here so snapping and fine-grained spatial queries can still resolve
     * sub-entities correctly.
     *
     * @param entity - The render entity that may carry `spatialIndexChildBoxes` in
     *                 its `userData`.
     * @returns The child query boxes when available and non-empty; otherwise
     *          `undefined`.
     */
    AcTrLayout.prototype.getSpatialIndexChildBoxes = function (entity) {
        var boxes = entity.userData.spatialIndexChildBoxes;
        if (!boxes || boxes.length === 0) {
            return undefined;
        }
        return boxes;
    };
    /**
     * Registers one render entity in the layout spatial index.
     *
     * Inserts a root bounding box for coarse queries and, when child geometry is
     * available, builds a child-level index so snapping and fine-grained spatial
     * queries can resolve sub-entities (for example block references).
     *
     * Root bounds are chosen in this order:
     * 1. Union of {@link getSpatialIndexChildBoxes} when precomputed child boxes
     *    are attached to `entity.userData`.
     * 2. Union of `AcTrGroup.wcsChildBoxes` when the entity is a block group.
     * 3. The entity's own `wcsBbox` as a fallback.
     *
     * Child indexing uses `ensureChildIndex` for userData child boxes (typical of
     * INSERT paths split across layers) or `createChildIndex` for a single
     * `AcTrGroup` hierarchy.
     *
     * @param entity - The render entity to index. Called from
     *                 {@link addEntity} and {@link updateEntity} after layer
     *                 membership is updated.
     */
    AcTrLayout.prototype.registerEntitySpatialIndex = function (entity) {
        var spatialIndexChildBoxes = this.getSpatialIndexChildBoxes(entity);
        var rootBox;
        if (spatialIndexChildBoxes && spatialIndexChildBoxes.length > 0) {
            var union = unionSpatialQueryItems(spatialIndexChildBoxes);
            rootBox = {
                minX: union.minX,
                minY: union.minY,
                maxX: union.maxX,
                maxY: union.maxY,
                id: entity.objectId
            };
        }
        else if (entity instanceof AcTrGroup && entity.wcsChildBoxes.length > 0) {
            var union = unionSpatialQueryItems(entity.wcsChildBoxes.map(function (box) { return ({
                minX: box.minX,
                minY: box.minY,
                maxX: box.maxX,
                maxY: box.maxY,
                id: box.id
            }); }));
            rootBox = {
                minX: union.minX,
                minY: union.minY,
                maxX: union.maxX,
                maxY: union.maxY,
                id: entity.objectId
            };
        }
        else {
            rootBox = {
                minX: entity.wcsBbox.min.x,
                minY: entity.wcsBbox.min.y,
                maxX: entity.wcsBbox.max.x,
                maxY: entity.wcsBbox.max.y,
                id: entity.objectId
            };
        }
        this._spatialIndex.insert({
            minX: rootBox.minX,
            minY: rootBox.minY,
            maxX: rootBox.maxX,
            maxY: rootBox.maxY,
            id: entity.objectId
        });
        if (spatialIndexChildBoxes && spatialIndexChildBoxes.length > 0) {
            entity.wcsBbox.min.set(rootBox.minX, rootBox.minY, entity.wcsBbox.min.z);
            entity.wcsBbox.max.set(rootBox.maxX, rootBox.maxY, entity.wcsBbox.max.z);
        }
        // Some INSERT rendering paths split one block reference into multiple layer
        // groups (AcTrEntity instead of AcTrGroup). Keep child-box index via userData
        // so object snap can still resolve gsMark to sub-entities.
        if (spatialIndexChildBoxes) {
            this._spatialIndex.ensureChildIndex(entity.objectId, spatialIndexChildBoxes);
        }
        else if (entity instanceof AcTrGroup) {
            // If it is one block group, build spatial index for entities in this block.
            this._spatialIndex.createChildIndex(entity);
        }
    };
    /**
     * Registers a simple axis-aligned WCS box in the spatial index by object id.
     */
    AcTrLayout.prototype.registerSpatialIndexBox = function (objectId, wcsBbox) {
        this._spatialIndex.insert({
            minX: wcsBbox.min.x,
            minY: wcsBbox.min.y,
            maxX: wcsBbox.max.x,
            maxY: wcsBbox.max.y,
            id: objectId
        });
    };
    return AcTrLayout;
}());
export { AcTrLayout };
//# sourceMappingURL=AcTrLayout.js.map