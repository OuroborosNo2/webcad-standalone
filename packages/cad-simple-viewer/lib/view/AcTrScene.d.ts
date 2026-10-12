import { AcDbObjectId, AcGeBox2d, AcGeBox3d } from '@mlightcad/data-model';
import { AcTrDirectEntityMeta, AcTrEntity, AcTrHtmlTransientManager } from '@mlightcad/three-renderer';
import * as THREE from 'three';
import { AcEdLayerInfo } from '../editor';
import type { AcTrSpatialSearchOptions } from '../spatialIndex/AcTrSpatialIndex';
import { AcTrLayer } from './AcTrLayer';
import { type AcTrEntityPreviewRootOptions, AcTrLayout, AcTrLayoutStats } from './AcTrLayout';
/** Layout search order when building entity preview geometry. */
export type AcTrEntityPreviewScope = 'active-first' | 'all';
export interface AcTrSceneStats {
    layouts: AcTrLayoutStats[];
    summary: {
        layoutCount: number;
        entityCount: number;
        totalSize: {
            line: number;
            mesh: number;
            point: number;
            unbatched: number;
            geometry: number;
            mapping: number;
            unbatchedCount: number;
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
export declare class AcTrScene {
    /** The underlying Three.js scene object */
    private _scene;
    /** Map of layout ID to layout object */
    private _layers;
    /** Map of layout ID to layout object */
    private _layouts;
    /** ID of the currently active layout */
    private _activeLayoutBtrId;
    /** ID of the model space layout */
    private _modelSpaceBtrId;
    /** Transient objects manager */
    private _transientManager;
    /** HTML transient elements manager */
    private _htmlTransientManager;
    /** Batched preview overlay manager */
    private _previewOverlayManager;
    /**
     * Creates a new CAD scene instance.
     *
     * Initializes the Three.js scene and layout management structures.
     */
    constructor();
    /**
     * The HTML transient elements manager for this scene
     */
    get htmlTransientManager(): AcTrHtmlTransientManager;
    /**
     * The layers in this scene
     */
    get layers(): Map<string, AcEdLayerInfo>;
    /**
     * The layouts in this scene
     */
    get layouts(): Map<string, AcTrLayout>;
    /**
     * The bounding box of the visibile objects in this secene
     */
    get box(): THREE.Box3 | undefined;
    /**
     * The scene object of THREE.js. This is internally used only. Try to avoid using it.
     */
    get internalScene(): THREE.Scene;
    /**
     * The block table record id of the model space
     */
    get modelSpaceBtrId(): AcDbObjectId;
    set modelSpaceBtrId(value: AcDbObjectId);
    /**
     * The block table record id associated with the current active layout
     */
    get activeLayoutBtrId(): string;
    set activeLayoutBtrId(value: string);
    /**
     * Get active layout
     */
    get activeLayout(): AcTrLayout | undefined;
    /**
     * Get the layout of the model space
     */
    get modelSpaceLayout(): AcTrLayout | undefined;
    /**
     * The statistics of this scene
     */
    get stats(): AcTrSceneStats;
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
    addEmptyLayout(ownerId: AcDbObjectId): AcTrLayout;
    /**
     * Clear scene
     * @returns Return this scene
     */
    clear(): this;
    /**
     * Hover the specified entities. Propagates the request to **every**
     * layout in the scene, not just the active one — entities picked
     * through a paper-space viewport (drill-through) live in the model
     * layout while the active layout at pick time is paper, so the
     * hover/select state must reach both. Layouts that don't own the
     * given entity ids no-op gracefully (`getLayersByObjectId` returns
     * an empty array there).
     */
    hover(ids: AcDbObjectId[]): boolean;
    /**
     * Unhover the specified entities across all layouts. See {@link hover}
     * for rationale on propagation.
     */
    unhover(ids: AcDbObjectId[]): boolean;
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
    select(ids: AcDbObjectId[]): boolean;
    /**
     * Unselect the specified entities across all layouts. See
     * {@link select} for rationale.
     */
    unselect(ids: AcDbObjectId[]): boolean;
    /**
     * Search entities intersected or contained in the specified bounding box.
     * @param box Input the query bounding box
     * @returns Return query results
     */
    search(box: AcGeBox2d | AcGeBox3d, options?: AcTrSpatialSearchOptions): import("../editor").AcEdSpatialQueryResultItemEx[];
    addLayer(layer: AcEdLayerInfo): AcTrLayer[];
    updateLayer(layer: AcEdLayerInfo): {
        updatedLayers: AcTrLayer[];
        touchedObjectIds: Set<string>;
    };
    /**
     * Invokes a callback for every scene layer group with the given name across layouts.
     *
     * @param layerName - Layer name shared by each layout's {@link AcTrLayer} bucket.
     * @param fn - Callback invoked with the scene layer and owning layout.
     */
    forEachSceneLayer(layerName: string, fn: (sceneLayer: AcTrLayer, layout: AcTrLayout) => void): void;
    /**
     * Add the specified transient entity into this scene
     * @param entity Input one transient entity
     */
    addTransientEntity(entity: AcTrEntity): void;
    /**
     * Remove the specified transient entity from this scene
     * @param objectId Input the object id of the transient entity to remove
     */
    removeTransientEntity(objectId: AcDbObjectId): void;
    /**
     * Applies world transforms to existing transient entities without reconverting
     * database entities on every cursor move.
     */
    updateTransientPreviewTransforms(transforms: ReadonlyArray<{
        objectId: AcDbObjectId;
        matrix: THREE.Matrix4;
    }>): boolean;
    /**
     * Returns true when every requested entity can be previewed in the active layout.
     *
     * Uses batch bounds only and does not clone preview geometry.
     *
     * @param entityIds - Database object ids required for preview creation
     */
    canCreatePreview(entityIds: AcDbObjectId[]): boolean;
    /**
     * Computes a 2D framing box for preview export without cloning drawables.
     *
     * @param entityIds - Database object ids to measure
     * @param margin - Margin multiplier applied around the raw bounds
     * @param scope - Layout search order; defaults to {@link AcTrEntityPreviewScope active-first}
     */
    computeEntityPreviewBounds2d(entityIds: AcDbObjectId[], margin?: number, scope?: AcTrEntityPreviewScope): AcGeBox2d | null;
    /**
     * Returns entity ids that can be previewed using the same layout policy as
     * {@link createEntityPreviewRoot}.
     *
     * @param entityIds - Database object ids to check
     * @param scope - Layout search order; defaults to {@link AcTrEntityPreviewScope active-first}
     */
    findPreviewableEntityIds(entityIds: AcDbObjectId[], scope?: AcTrEntityPreviewScope): AcDbObjectId[];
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
    createEntityPreviewRoot(entityIds: AcDbObjectId[], options?: {
        scope?: AcTrEntityPreviewScope;
        layoutOptions?: AcTrEntityPreviewRootOptions;
    }): THREE.Group | null;
    /**
     * Merges preview roots from the given layouts into one group.
     *
     * Each entity id is assigned to the first layout that can preview it.
     */
    private mergeEntityPreviewRoots;
    /**
     * Returns layouts in priority order for preview lookup.
     */
    private getOrderedLayouts;
    /**
     * Computes batch bounds for requested entities using the same layout policy as
     * {@link createEntityPreviewRoot}.
     */
    private computeEntityPreviewBoundsBox;
    /**
     * Creates one batched preview overlay for command jigs.
     *
     * Only the active layout is searched and every requested entity must be present.
     *
     * @param entityIds - Database object ids to include in the preview overlay
     * @returns Preview handle id, or `null` when preview creation failed
     */
    createPreview(entityIds: AcDbObjectId[]): string | null;
    /**
     * Updates the transform of one batched preview overlay.
     *
     * @param handleId - Preview handle returned by {@link createPreview}
     * @param matrix - World transform copied onto the preview root
     * @returns `true` when the handle exists and the transform was applied
     */
    updatePreview(handleId: string, matrix: THREE.Matrix4): boolean;
    /**
     * Removes one batched preview overlay.
     *
     * @param handleId - Preview handle returned by {@link createPreview}
     * @returns `true` when the handle existed and was removed
     */
    removePreview(handleId: string): boolean;
    /**
     * Add one persistent entity (stored in the drawing database) into this scene. If the layout
     * associated with this entity doesn't exist, then create one layout, add this layout into
     * this scene, and add the entity into the layout.
     * @param entity Input AutoCAD entity to be added into scene.
     * @param extendBbox Input the flag whether to extend the bounding box of this scene by union the bounding box
     * of the specified entity.
     * @returns Return this scene
     */
    addEntity(entity: AcTrEntity, extendBbox?: boolean): this;
    /**
     * Adds an entity via direct batch append (no temporary drawable tree).
     *
     * @returns `true` when geometry was registered in the target layout.
     */
    addDirectEntity(meta: AcTrDirectEntityMeta, extendBbox?: boolean): boolean;
    /**
     * Remove the specified persistent entity (stored in the drawing database) from this scene.
     * @param objectId Input the object id of the entity to remove
     * @returns Return true if remove the specified entity successfully. Otherwise, return false.
     */
    removeEntity(objectId: AcDbObjectId): boolean;
    /**
     * Update the specified persistent entity (stored in the drawing database) in this scene.
     * @param objectId Input the entity to update
     * @returns Return true if update the specified entity successfully. Otherwise, return false.
     */
    updateEntity(entity: AcTrEntity): boolean;
    /**
     * Returns true when the entity is present in any layout.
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
}
//# sourceMappingURL=AcTrScene.d.ts.map