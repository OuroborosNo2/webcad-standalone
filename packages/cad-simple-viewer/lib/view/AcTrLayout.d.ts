import { AcDbObjectId, AcGeBox2d, AcGeBox3d } from '@mlightcad/data-model';
import { AcTrDirectEntityMeta, AcTrEntity } from '@mlightcad/three-renderer';
import * as THREE from 'three';
import { AcEdLayerInfo } from '../editor';
import type { AcTrSpatialSearchOptions } from '../spatialIndex/AcTrSpatialIndex';
import { AcTrLayer, AcTrLayerStats } from './AcTrLayer';
/** Options for {@link AcTrLayout.createEntityPreviewRoot}. */
export interface AcTrEntityPreviewRootOptions {
    /**
     * Behavior when one entity id cannot be extracted from a layer batch group.
     *
     * - `fail` (default): dispose the partial preview and return `null`
     * - `skip`: ignore that id and continue with the remaining ids
     */
    missingEntity?: 'fail' | 'skip';
    /** When true, every requested id must exist in this layout. */
    requireAllEntities?: boolean;
}
/**
 * Interface representing statistics for a layout.
 * Provides detailed information about the layout's content including
 * layer statistics and memory usage breakdown.
 */
export interface AcTrLayoutStats {
    /** Statistics for each layer in the layout */
    layers: AcTrLayerStats[];
    /** Summary statistics for the entire layout */
    summary: {
        /** Total number of entities across all layers */
        entityCount: number;
        /** Memory usage breakdown by object type */
        totalSize: {
            /** Memory used by line geometries (bytes) */
            line: number;
            /** Memory used by mesh geometries (bytes) */
            mesh: number;
            /** Memory used by point geometries (bytes) */
            point: number;
            /** Memory used by unbatched geometries (bytes) */
            unbatched: number;
            /** Total geometry memory usage (bytes) */
            geometry: number;
            /** Memory used by entity mappings (bytes) */
            mapping: number;
            /** Number of unbatched objects */
            unbatchedCount: number;
            /** Unbatched object count by type */
            unbatchedByType: {
                line: number;
                mesh: number;
                point: number;
                other: number;
            };
        };
    };
}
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
export declare class AcTrLayout {
    /** The group that contains all entities in this layout */
    private _group;
    /** Spatial index tree for efficient entity queries */
    private _spatialIndex;
    /** Cached layout bounds derived from packed batch vertex buffers */
    private _cachedBox;
    /** When true, {@link box} is recomputed from batch geometry on next read */
    private _boxDirty;
    /** Entity ids excluded from layout bounds (e.g. RAY/XLINE) */
    private _extentExcludedObjectIds;
    /** Map of layers indexed by layer name */
    private _layers;
    /**
     * INSERT object id → INSERT's own layer name. Used when freezing an INSERT
     * layer to hide fragments that were bucketed onto other layers.
     */
    private _insertLayerByObjectId;
    /** The flag indicating whether the layout is loaded/activated */
    private _isLoaded;
    /**
     * True when this layout renders a read-only reference/overlay drawing.
     * Reference layouts are not registered in {@link AcTrScene}'s layout map
     * and must not participate in selection, grips, or host edits.
     */
    isReference: boolean;
    /**
     * Creates a new layout instance.
     * Initializes the layout with empty collections and a spatial index.
     */
    constructor();
    /**
     * The internal THREE.js object to use by scene. This is internally used only. Try to avoid using it.
     * @internal
     */
    get internalObject(): THREE.Group<THREE.Object3DEventMap>;
    /**
     * Gets the map of layers in this layout.
     *
     * @returns Map of layer names to layer objects
     */
    get layers(): Map<string, AcTrLayer>;
    /**
     * Gets the bounding box that contains all entities in this layout.
     *
     * Derived from packed batch vertex buffers (same source as GPU draw data),
     * not from accumulated {@link AcTrEntity.wcsBbox} metadata.
     *
     * @returns The layout's bounding box
     */
    get box(): THREE.Box3;
    /**
     * Recomputes {@link box} from batch geometry across all visible layers.
     */
    computeBatchBoundingBox(target?: THREE.Box3): THREE.Box3;
    private recomputeBox;
    private invalidateBox;
    /**
     * The flag indicating whether the layout is loaded/activated.
     *
     * @returns The flag indicating whether the layout is loaded/activated.
     */
    get isLoaded(): boolean;
    /**
     * Sets the flag indicating whether the layout is loaded/activated.
     *
     * @param value - The flag indicating whether the layout is loaded/activated.
     */
    set isLoaded(value: boolean);
    /**
     * The visibility of this layout.
     * When set to false, the entire layout and all its contents are hidden.
     */
    get visible(): boolean;
    set visible(value: boolean);
    /**
     * The number of entities stored in this layout.
     * Calculates the total by summing entities across all layers.
     */
    get entityCount(): number;
    /**
     * Approximate spatial-index memory / cardinality stats for this layout.
     */
    get spatialIndexStats(): import("../spatialIndex").AcTrSpatialIndexStats;
    /**
     * The statistics of this layout.
     * Provides detailed information about memory usage and entity counts.
     */
    get stats(): AcTrLayoutStats;
    /**
     * Clears all entities from the layout.
     * Removes all layers, resets the bounding box, and clears the spatial index.
     *
     * @returns This layout instance for method chaining
     */
    clear(): this;
    /**
     * Re-render points with latest point style settings.
     * Updates the visual representation of all point entities across all layers.
     *
     * @param displayMode - Input display mode of points
     */
    rerenderPoints(displayMode: number): void;
    /**
     * Return true if the object with the specified object id is intersected with the ray by using raycast.
     *
     * @param objectId - Input object id of object to check for intersection with the ray.
     * @param raycaster - Input raycaster to check intersection
     * @returns True if the object intersects with the ray, false otherwise
     */
    isIntersectWith(objectId: string, raycaster: THREE.Raycaster): boolean;
    hasVisibleEntity(objectId: AcDbObjectId): boolean;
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
    addEntity(entity: AcTrEntity, extendBbox?: boolean): this;
    /**
     * Adds an entity via direct batch append (no temporary drawable tree).
     *
     * @returns `true` when geometry and spatial index were registered.
     */
    addDirectEntity(meta: AcTrDirectEntityMeta, extendBbox?: boolean): boolean;
    /**
     * Remove the specified entity from this layout.
     *
     * @param objectId - Input the object id of the entity to remove
     * @returns Return true if remove the specified entity successfully. Otherwise, return false.
     */
    removeEntity(objectId: AcDbObjectId): boolean;
    /**
     * Update the specified entity in this layout.
     *
     * @param entity - Input the entity to update
     * @returns Return true if update the specified entity successfully. Otherwise, return false.
     */
    updateEntity(entity: AcTrEntity): boolean;
    /**
     * Returns true when any layer in this layout contains the entity.
     */
    hasEntity(objectId: AcDbObjectId): boolean;
    /**
     * Updates entity visibility without rebuilding batched geometry.
     */
    setEntityVisible(objectId: AcDbObjectId, visible: boolean): boolean;
    /**
     * Returns the current scene visibility for one entity.
     */
    getEntityVisible(objectId: AcDbObjectId): boolean | undefined;
    /**
     * Returns true when requested entities can be previewed in this layout.
     *
     * Uses batch bounds only and does not clone preview geometry.
     *
     * @param entityIds - Database object ids required for preview creation
     * @param options - When {@link AcTrEntityPreviewRootOptions.requireAllEntities} is
     *   true (default), every id must be present; otherwise at least one id is enough
     */
    canCreateEntityPreview(entityIds: AcDbObjectId[], options?: Pick<AcTrEntityPreviewRootOptions, 'requireAllEntities'>): boolean;
    /**
     * Returns entity ids that have drawable batch bounds in this layout.
     *
     * @param entityIds - Database object ids to check
     */
    findPreviewableEntityIds(entityIds: AcDbObjectId[]): AcDbObjectId[];
    /**
     * Computes world-space bounds for the requested entities from packed batch data.
     *
     * This avoids building a preview subset or traversing cloned drawables.
     *
     * @param entityIds - Database object ids to measure
     * @param target - Optional output box
     * @returns Axis-aligned bounds box, empty when nothing matched
     */
    computeEntityPreviewBoundsBox(entityIds: AcDbObjectId[], target?: THREE.Box3): THREE.Box3;
    /**
     * Computes a 2D preview framing box for the requested entities in this layout.
     *
     * @param entityIds - Database object ids to measure
     * @param margin - Margin multiplier applied around the raw bounds
     */
    computeEntityPreviewBounds2d(entityIds: AcDbObjectId[], margin?: number): AcGeBox2d | null;
    /**
     * Builds one preview root group by extracting GPU-resident geometry from layer batches.
     *
     * Entities that are missing from this layout or cannot be extracted are skipped.
     * Returns `null` only when no drawable geometry could be collected.
     *
     * @param entityIds - Database object ids to include in the preview overlay
     * @returns Preview root group, or `null` when no preview geometry was extracted
     */
    createEntityPreviewRoot(entityIds: AcDbObjectId[], options?: AcTrEntityPreviewRootOptions): THREE.Group | null;
    /**
     * Gets the layer with the specified name from this layout
     * @param name - Layer name
     * @returns - The layer with the specified name in this layout
     */
    getLayer(name: string): AcTrLayer | undefined;
    /**
     * Adds layer into this layout. If the layer already exist, do nothing.
     *
     * @param name - Input layer name
     * @returns Return added layer or the existing layer in this layout if one layer
     * group already exists in this layout.
     */
    addLayer(info: AcEdLayerInfo): AcTrLayer;
    /**
     * Updates layer information (such as visibility). If the layer doesn't exist, do nothing.
     * @param info - The layer information
     * @returns Returns the updated layer group.
     */
    updateLayer(info: AcEdLayerInfo): AcTrLayer | undefined;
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
    applyInsertLayerFreeze(insertLayerName: string, frozen: boolean): AcDbObjectId[];
    /**
     * Hover the specified entities.
     * Applies hover highlighting to the entities with the given IDs.
     *
     * @param ids - Array of entity object IDs to hover
     */
    hover(ids: AcDbObjectId[]): void;
    /**
     * Unhover the specified entities.
     * Removes hover highlighting from the entities with the given IDs.
     *
     * @param ids - Array of entity object IDs to unhover
     */
    unhover(ids: AcDbObjectId[]): void;
    /**
     * Select the specified entities.
     * Applies selection highlighting to the entities with the given IDs.
     *
     * @param ids - Array of entity object IDs to select
     */
    select(ids: AcDbObjectId[]): void;
    /**
     * Unselect the specified entities.
     * Removes selection highlighting from the entities with the given IDs.
     *
     * @param ids - Array of entity object IDs to unselect
     */
    unselect(ids: AcDbObjectId[]): void;
    /**
     * Groups entity ids by render layer and applies one bulk highlight call per layer.
     *
     * @param ids - Entity object ids whose highlight state should change.
     * @param apply - Layer callback invoked once per layer with its grouped entity ids.
     */
    private applyHighlightToLayers;
    /**
     * Search entities intersected or contained in the specified bounding box.
     * Uses the spatial index for efficient querying of entities within the given bounds.
     *
     * @param box - Input the query bounding box (2D or 3D)
     * @returns Return query results containing entity IDs and their bounds
     */
    search(box: AcGeBox2d | AcGeBox3d, options?: AcTrSpatialSearchOptions): import("../editor").AcEdSpatialQueryResultItemEx[];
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
    private getLayersByObjectId;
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
    private getSpatialIndexChildBoxes;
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
    private registerEntitySpatialIndex;
    /**
     * Registers a simple axis-aligned WCS box in the spatial index by object id.
     */
    private registerSpatialIndexBox;
}
//# sourceMappingURL=AcTrLayout.d.ts.map