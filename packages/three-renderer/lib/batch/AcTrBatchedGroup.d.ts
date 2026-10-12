import { AcGePoint3dLike, AcGiSubEntityTraits } from '@mlightcad/data-model';
import * as THREE from 'three';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { AcTrEntity } from '../object';
import { AcTrStyleManager } from '../style/AcTrStyleManager';
import { AcTrBatchedLine } from './AcTrBatchedLine';
import { AcTrBatchedLine2 } from './AcTrBatchedLine2';
import { AcTrBatchedMesh } from './AcTrBatchedMesh';
import { AcTrBatchedPoint } from './AcTrBatchedPoint';
/**
 * Union of batch container classes resolved by {@link THREE.Object3D.getObjectById}
 * when {@link AcTrBatchedGroup} performs entity-level operations.
 *
 * Covers line, wide-line, and mesh render paths. Each container packs many
 * entity geometries into shared GPU buffers and exposes per-slot APIs such as
 * {@link AcTrBatchedLine.setVisibleAt | setVisibleAt},
 * {@link AcTrBatchedLine.deleteGeometry | deleteGeometry}, and
 * {@link AcTrBatchedLine.intersectWith | intersectWith}.
 *
 * Point batches ({@link AcTrBatchedPoint}) use the same slot-addressing model but
 * are typed separately where the group needs point-specific behavior.
 *
 * @see {@link AcTrOriginBatch} for the superset used in internal batch maps.
 */
export type AcTrBatchedObject = AcTrBatchedLine | AcTrBatchedLine2 | AcTrBatchedMesh;
/**
 * Any batch container stored in an origin-split batch map inside
 * {@link AcTrBatchedGroup}.
 *
 * Extends {@link AcTrBatchedObject} with {@link AcTrBatchedPoint}, which renders
 * CAD point entities as `THREE.Points`. All variants share a stable world-space
 * {@link AcTrBatchedLine.origin | origin} so vertex data can be rebased for
 * float32 precision on large-coordinate drawings.
 */
type AcTrOriginBatch = AcTrBatchedLine | AcTrBatchedLine2 | AcTrBatchedMesh | AcTrBatchedPoint;
/**
 * Material-keyed registry of batch containers that may be split by world origin.
 *
 * - **Key** — Three.js material id (`Material.id`). Geometries with the same
 *   material are candidates for the same draw call.
 * - **Value** — One or more batch containers for that material. When geometry
 *   from distant world regions cannot safely share one rebasing origin, the group
 *   creates additional containers via {@link AcTrBatchedGroup.resolveOriginBatch}.
 *
 * @typeParam T - Concrete batch container type (line, mesh, point, etc.).
 */
type AcTrOriginBatchMap<T extends AcTrOriginBatch> = Map<number, T[]>;
/**
 * Reverse lookup from one logical CAD entity to a single geometry slot inside a
 * batched container.
 *
 * A decomposed entity (for example an INSERT or multi-pass layer bucket) may
 * occupy several slots; {@link AcTrBatchedGroup} stores an array of these entries
 * per entity object id in `_entitiesMap`.
 */
export interface AcTrEntityInBatchedObject {
    /**
     * Three.js object id (`Object3D.id`) of the batched container that owns the slot.
     *
     * Used with {@link THREE.Object3D.getObjectById} to retrieve the container
     * before calling per-slot batch APIs.
     */
    batchedObjectId: number;
    /**
     * Stable geometry slot id assigned by the batch container when the entity
     * geometry was appended.
     *
     * Identifies the sub-range inside the packed buffer for visibility toggles,
     * deletion, raycast filtering, and highlight cloning.
     */
    batchId: number;
}
/**
 * Options for {@link AcTrBatchedGroup.appendLineGeometry},
 * {@link AcTrBatchedGroup.appendPointGeometry}, and related direct-append APIs.
 */
export interface AcTrDirectAppendOptions {
    /** Database object id used for erase / visibility / highlight lookup. */
    objectId: string;
    /** Initial slot visibility; defaults to `true`. */
    visible?: boolean;
    /** Point entities: world position for bbox intersection. */
    position?: AcGePoint3dLike;
}
export interface AcTrGeometrySize {
    /** Number of batch containers in this category. */
    count: number;
    /** Estimated GPU geometry memory in bytes. */
    geometrySize: number;
    /** Estimated CPU-side mapping metadata size in bytes. */
    mappingSize: number;
}
export interface AcTrGeometryInfo {
    /** Statistics for indexed geometry containers. */
    indexed: AcTrGeometrySize;
    /** Statistics for non-indexed geometry containers. */
    nonIndexed: AcTrGeometrySize;
}
export interface AcTrUnbatchedGroupStats {
    /** Number of unbatched render objects. */
    count: number;
    /** Estimated geometry memory of unbatched objects in bytes. */
    geometrySize: number;
    byType: {
        /** Count of line-like unbatched objects. */
        line: number;
        /** Count of mesh unbatched objects. */
        mesh: number;
        /** Count of point unbatched objects. */
        point: number;
        /** Count of other unbatched objects. */
        other: number;
    };
}
export interface AcTrBatchedGroupStats {
    summary: {
        /** Total number of entities currently tracked by this group. */
        entityCount: number;
        /** Total estimated geometry memory in bytes (batched + unbatched). */
        totalGeometrySize: number;
        /** Total estimated metadata mapping memory in bytes. */
        totalMappingSize: number;
    };
    /** Mesh batch statistics. */
    mesh: AcTrGeometryInfo;
    /** Line batch statistics. */
    line: AcTrGeometryInfo;
    /** Point batch statistics. */
    point: AcTrGeometryInfo;
    /** Unbatched object statistics. */
    unbatched: AcTrUnbatchedGroupStats;
}
/**
 * Options for {@link AcTrBatchedGroup.createPreviewSubset}.
 */
export interface AcTrPreviewSubsetOptions {
    /** Preview line style. Dashed rendering is best-effort in phase 1. */
    style?: 'normal' | 'dashed';
    /** Maximum number of drawable slots to extract. */
    maxSlots?: number;
    /**
     * Behavior when one entity id cannot be extracted from this batch group.
     *
     * - `fail` (default): dispose the partial subset and return `null`
     * - `skip`: ignore that id and continue with the remaining ids
     */
    missingEntity?: 'fail' | 'skip';
}
/**
 * Aggregates and manages all batched render objects belonging to one CAD
 * layer/layout group.
 *
 * Entities are distributed into per-material batch containers (line/mesh/point
 * and wide-line variants). Multiple containers may share one material when their
 * world-space origins are too far apart for safe float32 rebasing. Unsupported
 * render paths are stored in a dedicated unbatched group.
 */
export declare class AcTrBatchedGroup extends THREE.Group {
    private static readonly INITIAL_LINE_VERTEX_CAPACITY;
    private static readonly INITIAL_LINE_INDEX_CAPACITY;
    private static readonly INITIAL_MESH_VERTEX_CAPACITY;
    private static readonly INITIAL_MESH_INDEX_CAPACITY;
    private static readonly INITIAL_POINT_VERTEX_CAPACITY;
    /**
     * Cached highlight material clones keyed by source material and highlight kind.
     *
     * Shared across all {@link AcTrBatchedGroup} instances for unbatched drawables.
     * Entries are evicted when the source material is disposed.
     */
    private static readonly sharedHighlightMaterialsBySource;
    private static readonly onSourceMaterialDisposed;
    /**
     * Batched line map for line segments without vertex index.
     * - the key is material id
     * - the value is one or more batched lines split by world origin
     */
    private _lineBatches;
    /**
     * Batched line map for lines with vertex index.
     * - the key is material id
     * - the value is one or more batched lines split by world origin
     */
    private _lineWithIndexBatches;
    /**
     * Batched line map for wide lines rendered as THREE.LineSegments2.
     * - the key is material id
     * - the value is one or more batched line2 containers split by world origin
     */
    private _line2Batches;
    /**
     * Batched mesh map for meshes without vertex index.
     * - the key is material id
     * - the value is one or more batched meshes split by world origin
     */
    private _meshBatches;
    /**
     * Batched mesh map for meshes with vertex index.
     * - the key is material id
     * - the value is one or more batched meshes split by world origin
     */
    private _meshWithIndexBatches;
    /**
     * Batched mesh map for points rendered as THREE.Points
     * - the key is material id
     * - the value is one or more batched point containers split by world origin
     */
    private _pointBatches;
    /**
     * Batched mesh map for points rendered as THREE.LineSegments
     * - the key is material id
     * - the value is one or more batched lines split by world origin
     */
    private _pointSymbolBatches;
    /**
     * Legacy overlay container retained for {@link createPreviewSubset} and
     * {@link appendEntityOverlayDrawables}. Slot-mask and in-place material swap
     * no longer populate this group for selection or hover.
     */
    private _selectedObjects;
    /**
     * Legacy overlay container retained for preview extraction. Hover and selection
     * use slot-mask or in-place material swap instead of overlay drawables.
     */
    private _hoverObjects;
    /** Entity ids whose unbatched drawables are currently selection-highlighted. */
    private _unbatchedSelectedIds;
    /** Entity ids whose unbatched drawables are currently hover-highlighted. */
    private _unbatchedHoveredIds;
    /**
     * Non-batched objects (for render paths that cannot be merged, e.g. fat lines).
     */
    private _unbatchedObjects;
    /** Per-entity list of unbatched cloned objects, allocated lazily. */
    private _unbatchedEntities;
    /**
     * All entities added in this group.
     * - The key is object id of the entity
     * - The value is the entity's position information in the batched objects
     */
    private _entitiesMap;
    /**
     * Creates an empty batched group with highlight and unbatched child containers.
     */
    constructor();
    /**
     * The number of entities stored in this batched group
     */
    get entityCount(): number;
    /**
     * The statistics data of this batched group
     */
    get stats(): AcTrBatchedGroupStats;
    /**
     * Rebuilds point-symbol batches for a new point display mode.
     */
    rerenderPoints(displayMode: number): void;
    /**
     * Computes axis-aligned bounds from packed batch vertex data and visible
     * unbatched drawables. Prefer this over entity-level bounding boxes when
     * framing the view — it reflects what is actually rendered in GPU buffers.
     */
    computeBoundingBox(target?: THREE.Box3, options?: {
        excludeObjectIds?: ReadonlySet<string>;
        includeObjectIds?: ReadonlySet<string>;
    }): THREE.Box3;
    /**
     * Clears all batched/unbatched data and disposes owned resources.
     */
    clear(): this;
    /**
     * Update material of batch objects
     * @param oldId - Id of the old material associated with batch objects
     * @param material - The new material associated with the batch object
     */
    updateMaterial(oldId: number, material: THREE.Material): void;
    /**
     * Refreshes batched and unbatched drawables after a layer-table style change.
     *
     * Runs one unbatched-object traversal for text refresh, cache id patching, and
     * layer-bound remapping instead of scanning the full batched geometry tree.
     */
    syncAppearanceFromRecord(layerName: string, layerTraits: Partial<AcGiSubEntityTraits>, materials: Record<number, THREE.Material>, needsIdPatch: boolean, getLayerBoundMaterial: (material: THREE.Material, layerName: string, layerTraits?: Partial<AcGiSubEntityTraits>) => THREE.Material | undefined, styleManager?: AcTrStyleManager): void;
    /**
     * Rebinds layer-bound batch materials after a layer-table style change.
     *
     * Batched MTEXT/TEXT glyphs and cloned unbatched drawables may not share the
     * same material instance as the style-manager cache entry updated by
     * {@link AcTrStyleManager.updateLayerMaterial}.
     */
    rebindMaterialsForLayer(layerName: string, layerTraits: Partial<AcGiSubEntityTraits>, getLayerBoundMaterial: (material: THREE.Material, layerName: string, layerTraits?: Partial<AcGiSubEntityTraits>) => THREE.Material | undefined, styleManager?: AcTrStyleManager): void;
    private rebindBatchedMaterialsForLayer;
    private rebindUnbatchedDrawableMaterial;
    /**
     * Rebinds MTEXT/TEXT glyph materials under unbatched placement roots.
     *
     * Entity wrappers are not kept in the scene tree after batching, so layer
     * colour updates must rematerialize the cloned glyph subtrees directly.
     */
    rematerializeLayerTextDrawables(layerName: string, styleManager: AcTrStyleManager, layerTraits?: Partial<AcGiSubEntityTraits>): void;
    private resolveLayerBoundMaterial;
    private resolveLayerBoundReplacement;
    private refreshLayerBoundMaterialColor;
    private getMaterialDisplayRgb;
    /**
     * Return true if this group contains the entity with the specified object id. Otherwise, return false.
     * @param objectId Input the object id of one entity
     * @returns Return true if this group contains the entity with the specified object id. Otherwise,
     * return false.
     */
    hasEntity(objectId: string): boolean;
    /**
     * Updates visibility for one entity without removing it from batch containers.
     *
     * @param objectId - Entity object id.
     * @param visible - Desired visibility state.
     * @returns `true` when the entity exists in this group.
     */
    setEntityVisible(objectId: string, visible: boolean): boolean;
    /**
     * Returns the current scene visibility for one entity, or `undefined` when
     * the entity is not present in this group.
     */
    getEntityVisible(objectId: string): boolean | undefined;
    /**
     * Adds one converted entity into batch/unbatched containers.
     */
    addEntity(entity: AcTrEntity): void;
    /**
     * Appends pre-built indexed/non-indexed line geometry directly into a line
     * batch without creating a temporary {@link THREE.LineSegments} / `AcTrLine`.
     *
     * Geometry must already be in local coordinates relative to `worldOffset`
     * (bbox-center rebase). This method mutates the geometry during rebase into
     * the batch origin; the caller must dispose it afterward.
     *
     * @returns `false` when `visible` is false or append fails.
     */
    appendLineGeometry(geometry: THREE.BufferGeometry, material: THREE.Material, worldOffset: THREE.Vector3, options: AcTrDirectAppendOptions): boolean;
    /**
     * Appends pre-built fat-line geometry directly into a `LineSegments2` batch
     * without creating a temporary {@link LineSegments2} / `AcTrLine`.
     *
     * Geometry must already be in local coordinates relative to `worldOffset`.
     * The caller must dispose the geometry afterward.
     *
     * @returns `false` when `visible` is false or append fails.
     */
    appendLine2Geometry(geometry: LineSegmentsGeometry, material: THREE.Material, worldOffset: THREE.Vector3, options: AcTrDirectAppendOptions): boolean;
    /**
     * Appends pre-built point geometry directly into a point batch without
     * creating a temporary {@link THREE.Points} / {@link AcTrPoint}.
     *
     * Geometry must already be in local coordinates relative to `worldOffset`.
     * The caller must dispose the geometry afterward.
     */
    appendPointGeometry(geometry: THREE.BufferGeometry, material: THREE.Material, worldOffset: THREE.Vector3, options: AcTrDirectAppendOptions): boolean;
    /**
     * Appends pre-built mesh geometry directly into a mesh batch without
     * creating a temporary {@link THREE.Mesh} / {@link AcTrPolygon}.
     *
     * Geometry must already be in local coordinates relative to `worldOffset`.
     * The caller must dispose the geometry afterward.
     */
    appendMeshGeometry(geometry: THREE.BufferGeometry, material: THREE.Material, worldOffset: THREE.Vector3, options: AcTrDirectAppendOptions): boolean;
    /**
     * Records a direct-append slot in `_entitiesMap` and applies visibility.
     */
    private registerDirectAppend;
    /**
     * Removes one entity from batch/unbatched containers.
     */
    removeEntity(objectId: string): boolean;
    /**
     * Return true if the object with the specified object id is intersected with the ray by using raycast.
     * @param objectId  Input object id of object to check for intersection with the ray.
     * @param raycaster Input raycaster to check intersection
     */
    isIntersectWith(objectId: string, raycaster: THREE.Raycaster): boolean;
    /**
     * Adds hover highlight for one entity id.
     *
     * @param objectId - Database object id to hover.
     */
    hover(objectId: string): void;
    /**
     * Removes hover highlight for one entity id.
     *
     * @param objectId - Database object id to unhover.
     */
    unhover(objectId: string): void;
    /**
     * Adds selection highlight for one entity id.
     *
     * @param objectId - Database object id to select.
     */
    select(objectId: string): void;
    /**
     * Removes selection highlight for one entity id.
     *
     * @param objectId - Database object id to unselect.
     */
    unselect(objectId: string): void;
    /**
     * Adds hover highlight for many entity ids with one mask flush pass.
     *
     * @param objectIds - Database object ids to hover.
     */
    hoverMany(objectIds: string[]): void;
    /**
     * Removes hover highlight for many entity ids with one mask flush pass.
     *
     * @param objectIds - Database object ids to unhover.
     */
    unhoverMany(objectIds: string[]): void;
    /**
     * Adds selection highlight for many entity ids with one mask flush pass.
     *
     * @param objectIds - Database object ids to select.
     */
    selectMany(objectIds: string[]): void;
    /**
     * Removes selection highlight for many entity ids with one mask flush pass.
     *
     * @param objectIds - Database object ids to unselect.
     */
    unselectMany(objectIds: string[]): void;
    /**
     * Applies or clears batched/unbatched highlight state for entity ids.
     *
     * @param objectIds - Database object ids whose highlight state should change.
     * @param kind - Whether to update selection or hover state.
     * @param enabled - `true` to highlight the entities, `false` to clear them.
     */
    private setEntityHighlight;
    /**
     * Applies the effective unbatched highlight material for one entity id.
     *
     * Selection takes precedence over hover, matching batched slot-mask behavior.
     *
     * @param object - Root of an unbatched drawable subtree.
     * @param objectId - Database object id owning the drawable subtree.
     */
    private refreshUnbatchedHighlight;
    /**
     * Recursively swaps unbatched drawables to shared highlight materials.
     *
     * @param object - Root of an unbatched drawable subtree.
     * @param kind - Whether to apply selection or hover tinting.
     */
    private applyUnbatchedHighlightMaterial;
    /**
     * Restores original materials on one unbatched drawable subtree.
     *
     * @param object - Root of an unbatched drawable subtree.
     */
    private unhighlightUnbatchedObject;
    /**
     * Returns one cached highlight material per source material and highlight kind.
     *
     * @param material - Source material or material array from an unbatched drawable.
     * @param kind - Whether to tint for selection or hover.
     * @returns Highlight material clone suitable for in-place tinting.
     */
    private getSharedHighlightMaterial;
    /**
     * Disposes cached highlight clones when a source unbatched material is disposed.
     *
     * @param source - Source material whose highlight clones should be released.
     */
    private static releaseSharedHighlightMaterials;
    /**
     * Builds a standalone preview subset for the specified entity ids.
     *
     * Extracts batched slots via {@link AcTrBatchedLine.getObjectAt} and clones
     * unbatched drawables without re-running entity conversion.
     *
     * @param entityIds - Database object ids to include in the preview subset.
     * @param options - Optional preview style and slot limits.
     * @returns A group containing preview drawables, or `null` when nothing matched.
     */
    createPreviewSubset(entityIds: string[], options?: AcTrPreviewSubsetOptions): THREE.Group | null;
    /**
     * Returns all batch maps managed by this group.
     */
    protected get groups(): AcTrOriginBatchMap<AcTrOriginBatch>[];
    /**
     * Removes batched slot-mask or unbatched material highlight for one entity id.
     *
     * @param objectId - Database object id whose highlight should be cleared.
     * @param containerGroup - Legacy overlay group that maps to select or hover state.
     */
    protected unhighlight(objectId: string, containerGroup: THREE.Group): void;
    /**
     * Appends batched or unbatched drawables for one entity into an overlay group.
     *
     * @param objectId - Database object id whose drawables should be extracted
     * @param containerGroup - Overlay group receiving cloned or extracted drawables
     * @param options - Slot limit, overlay mode, and optional preview style
     * @returns Number of drawables appended
     */
    private appendEntityOverlayDrawables;
    /**
     * Returns true when a batch container exposes per-slot object extraction.
     *
     * @param batchedObject - Batch container candidate for drawable extraction
     */
    private hasBatchObjectAt;
    /**
     * Clones materials for preview drawables without applying highlight tint.
     *
     * @param object - Drawable node or subtree root to receive cloned materials
     * @param _style - Reserved preview line style; dashed rendering is best-effort
     */
    private applyPreviewMaterial;
    /**
     * Recursively clones and recolors materials on a highlight object subtree.
     */
    private applyHighlightMaterial;
    /**
     * Copies highlight-related user-data flags from source to target object.
     */
    private copyHighlightMetadata;
    /**
     * Applies entity-level visibility to one batched geometry slot.
     *
     * Batched geometry defaults to visible; DXF group code 60 and AcDbEntity
     * visibility must be reflected per slot so invisible entities are not drawn.
     */
    private applyBatchSlotVisibility;
    /**
     * Returns visibility state for one batched geometry slot.
     */
    private getBatchItemVisible;
    /**
     * Adds one `THREE.LineSegments` object into matching line batch.
     */
    private addLine;
    /**
     * Adds one `LineSegments2` object into wide-line batch.
     */
    private addLine2;
    /**
     * Adds one `THREE.Mesh` object into matching mesh batch.
     *
     * When the mesh's world transform has a negative determinant (mirrored
     * block reference), the triangle winding is reversed and `FrontSide`
     * culling would discard the fill.  In that case we swap to a
     * `BackSide` variant of the same material — zero fillrate overhead,
     * and the mesh lands in a separate batch keyed by the variant's id.
     *
     * Lines and points are unaffected by face culling and do not need
     * this treatment.
     *
     * **Static-transform assumption:** this check runs once when the mesh
     * enters the batch.  If a future feature mutates transforms after
     * batching (live edit, animation), this check will not re-run.
     */
    private addMesh;
    /**
     * Adds one `THREE.Points` object into matching point batch.
     */
    private addPoint;
    /**
     * Resolves an existing batch container for one material and world offset, or
     * creates a new container when every existing origin is too far away.
     *
     * When multiple containers are eligible, picks the one whose established
     * origin is closest to `worldOffset` so rebased vertex magnitudes stay small.
     */
    private resolveOriginBatch;
    /**
     * Counts batch containers across all material keys in one batch map.
     */
    private countBatchContainers;
    /**
     * Estimates geometry memory size for all objects in one batch map.
     */
    private getBatchedGeometrySize;
    /**
     * Estimates mapping metadata memory size for all objects in one batch map.
     */
    private getBatchedGeometryMappingSize;
    /**
     * Resolves matching line batch map by geometry/index mode.
     */
    private getMatchedLineBatches;
    /**
     * Resolves matching mesh batch map by geometry/index mode.
     */
    private getMatchedMeshBatches;
    /**
     * Estimates geometry memory usage for one render object.
     */
    private getGeometrySize;
    /**
     * Computes summary stats for objects that were not batched.
     */
    private getUnbatchedStats;
    /**
     * Clones an unbatched object into world space for group ownership.
     *
     * Leaf drawables keep local geometry buffers and receive the source world
     * transform on the clone root. This preserves precision for entities that
     * rebase vertices around a local origin (lines, wide lines) instead of baking
     * large world coordinates into float32 attributes.
     */
    private cloneUnbatchedObject;
    /**
     * Applies line-specific setup so unbatched wide/basic lines render reliably
     * at large world coordinates (matches batched line frustum-culling behavior).
     */
    private finalizeUnbatchedLineClone;
    /**
     * Resolves drawable geometry from supported line/mesh/point object types.
     */
    private getDrawableGeometry;
    /**
     * Returns true when an unbatched source is a placement root with child drawables.
     */
    private shouldCloneUnbatchedSubtree;
    /**
     * Clones a no-batch placement root together with its render children. MTEXT
     * keeps merged glyph geometry in local space under one insertion transform.
     */
    private cloneUnbatchedSubtree;
    /**
     * Clones `LineSegments2` geometry and bakes non-translation transforms.
     */
    private cloneLineSegments2Geometry;
    /**
     * Recursively disposes one object subtree owned by this group.
     */
    private disposeObject;
    /**
     * Disposes all highlight children of one highlight container.
     */
    private clearHighlightGroup;
    /**
     * Disposes highlight object resources (cloned material and optional geometry).
     */
    private disposeHighlightObject;
    /**
     * Unions world-space bounds from one unbatched drawable or its geometry leaves.
     */
    private unionUnbatchedObjectBounds;
    /**
     * Ray-tests one unbatched drawable, honoring bbox-only pick metadata.
     */
    private isUnbatchedDrawableIntersecting;
    /**
     * Tests ray intersection against the world-space bounds of one unbatched drawable.
     */
    private isUnbatchedBboxIntersecting;
    /**
     * Type guard for objects that expose `material`.
     */
    private hasMaterial;
    /**
     * Type guard for objects that expose `geometry`.
     */
    private hasGeometry;
    /**
     * Returns typed array backing one geometry attribute.
     */
    private getAttributeArray;
    /**
     * Returns true when object should be counted as line-like for stats.
     */
    private isLineObject;
    /**
     * Gets deterministic material id from single/multi-material values.
     */
    private getMaterialId;
}
/**
 * Disposes one preview subset tree created by {@link AcTrBatchedGroup.createPreviewSubset}.
 *
 * Shared batch geometry buffers are never disposed; cloned materials and
 * Line2-owned geometry follow the same rules as highlight overlays.
 *
 * @param group - Preview subset root group to dispose
 */
export declare function disposePreviewSubset(group: THREE.Group): void;
export {};
//# sourceMappingURL=AcTrBatchedGroup.d.ts.map