import { AcDbObjectId, AcGeMatrix3d } from '@mlightcad/data-model';
import * as THREE from 'three';
import { AcTrRenderContext } from '../renderer/AcTrRenderContext';
import { AcTrEntity } from './AcTrEntity';
export interface AcTrEntityBox {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
    id: AcDbObjectId;
}
/**
 * One collection of graphic interface entities. Now it is used to render block reference,
 * table and viewport.
 */
export declare class AcTrGroup extends AcTrEntity {
    private _isOnTheSameLayer;
    private _wcsChildBoxes;
    /**
     * Shared template for lazy {@link wcsChildBoxes} materialization after
     * {@link fastDeepClone}. When set, {@link _wcsChildBoxes} is empty until
     * {@link materializeWcsChildBoxes} runs.
     */
    private _wcsChildBoxesTemplate;
    /**
     * Accumulated INSERT transform applied to {@link _wcsChildBoxesTemplate}
     * when the child-box list is still lazy.
     */
    private _wcsChildBoxesPendingMatrix;
    /**
     * True after {@link compactForInstancing} successfully compacted drawable
     * leaves and released the need to deep-clone {@link _sourceEntities}.
     */
    private _compacted;
    /** Per-source-entity INSERT chain from nested block references to this group's block. */
    private _sourceEntitySpatialMatrices;
    /**
     * Leaf {@link AcTrEntity} instances that contributed geometry to this group
     * before {@link flatten} hoisted render meshes and removed intermediate
     * containers from the scene graph.
     *
     * {@link AcTrGroup} construction follows this order:
     *
     * 1. Add each block-definition entity and call {@link registerSourceEntities}
     * 2. Snapshot initial bounds via {@link storeBoxes}
     * 3. Call {@link flatten}, which reparents drawable leaves directly under
     *    this group and detaches the original {@link AcTrEntity} wrappers
     *
     * After step 3, `group.children` no longer contains the source entities,
     * yet their `wcsBbox` values remain the authoritative block-local extents
     * once deferred drawing (MText/Shape `syncDraw`) completes.
     *
     * This list is also extended by {@link addChild} when
     * {@link AcDbRenderingCache.draw} appends block-reference attributes after
     * the INSERT transform is applied. Attributes are converted to block-local
     * space before {@link addChild}; the group's INSERT transform then places
     * them correctly in WCS for spatial indexing.
     *
     * Consumers such as {@link getSourceEntities},
     * {@link refreshWcsChildBoxesFromChildren}, and {@link syncDraw} rely on this
     * list because a post-flatten {@link THREE.Object3D.traverse} walk cannot recover the
     * detached entity containers.
     *
     * Entries are deep-cloned in {@link copy} unless {@link _compacted} is set,
     * in which case spatial indexing relies solely on {@link wcsChildBoxes}.
     */
    private _sourceEntities;
    constructor(entities: AcTrEntity[], context: AcTrRenderContext);
    get isOnTheSameLayer(): boolean;
    /**
     * Whether {@link compactForInstancing} has compacted drawable leaves and
     * released detached {@link _sourceEntities} shells.
     *
     * When `true`, {@link fastDeepClone} skips deep-cloning source entities and
     * relies on {@link wcsChildBoxes} for spatial indexing.
     */
    get isCompacted(): boolean;
    /**
     * Per-child WCS bounding boxes used by the spatial index.
     *
     * Materializes any lazy template (from {@link fastDeepClone}) before
     * returning the live array.
     */
    get wcsChildBoxes(): AcTrEntityBox[];
    /**
     * Merges same-material drawable leaves so block-template clones copy far
     * fewer geometries.
     *
     * When {@link FontManager.awaitFontsBeforeDraw} is off, finalizes deferred
     * MTEXT/SHAPE geometry first via {@link syncDraw}. When it is on, empty
     * glyph shells are left for later {@link asyncDraw} (fonts must be awaited
     * before bake).
     *
     * After {@link flatten}, source-entity shells are empty even when their
     * geometry was successfully produced — leaves live under {@link children}.
     * Deferred MTEXT/SHAPE wrappers that still need drawing also remain as
     * {@link AcTrEntity} children, so {@link _sourceEntities} is not required
     * for later clone/sync. Detached source shells are released after compaction
     * (their leaf buffers were already disposed or reparented) so a later
     * {@link dispose} cannot touch dangling geometry aliases. Spatial indexing
     * continues to use {@link wcsChildBoxes}.
     *
     * Must be called before the INSERT {@link applyMatrix} while this group is
     * still at identity.
     */
    compactForInstancing(): void;
    /**
     * Returns the entities captured in {@link _sourceEntities}.
     *
     * The returned array is the live backing store (not a defensive copy).
     * Treat it as read-only unless you are extending {@link AcTrGroup} itself.
     *
     * @returns Block-definition entities and post-construction attributes that
     *   remain addressable after {@link flatten}, in registration order.
     */
    getSourceEntities(): readonly AcTrEntity[];
    /**
     * Returns the accumulated nested-INSERT transform for one tracked source
     * entity, used when rebuilding {@link wcsChildBoxes}.
     */
    getSourceEntitySpatialMatrix(entityId: AcDbObjectId): THREE.Matrix4 | undefined;
    /**
     * Rebuilds {@link wcsChildBoxes} and the aggregate {@link wcsBbox} from
     * current entity geometry.
     *
     * Block-reference conversion through {@link AcDbRenderingCache.draw} may
     * call {@link applyMatrix} while MText/Shape bounds are still empty. An empty
     * {@link THREE.Box3} contains `±Infinity` corners; transforming those values
     * yields `NaN` and breaks spatial-index consistency checks in
     * `AcTrView2d.handleGroup`.
     *
     * This method is intended to run **after** deferred geometry is finished
     * (see {@link syncDraw}). It:
     *
     * 1. Clears {@link _wcsChildBoxes}
     * 2. Recomputes one WCS axis-aligned box per tracked source entity via
     *    {@link appendSourceEntityWcsChildBox}
     * 3. Adds boxes for any {@link AcTrEntity} children still present in the
     *    flattened tree (for example attributes not represented in
     *    {@link _sourceEntities}) via {@link appendTreeEntityWcsChildBox}
     * 4. Re-synchronizes the aggregate {@link wcsBbox} through
     *    {@link syncWcsBboxFromChildBoxes}
     *
     * Coordinate rules:
     *
     * - **Block-definition entities** and **attributes** tracked in
     *   {@link _sourceEntities}: `wcsBbbox` stays in block-local space and is
     *   transformed by this group's active INSERT `matrixWorld` (or the source
     *   entity's local `matrix` when the group is at identity).
     * - **Tree-resident entities** not listed in {@link _sourceEntities}: the
     *   full entity `matrixWorld` is applied to `wcsBbbox`.
     */
    refreshWcsChildBoxesFromChildren(): void;
    /**
     * Fills in child boxes for deferred geometry without recomputing boxes that
     * were already populated by {@link storeBoxes} and {@link applyMatrix}.
     */
    private reconcileDeferredChildBoxes;
    /**
     * Finishes deferred geometry for block-definition entities and attributes,
     * then refreshes spatial-index bounds.
     *
     * Block references may contain MTEXT/SHAPE children whose geometry is skipped
     * during construction. This method walks tracked source entities plus any
     * {@link AcTrEntity} children still present after {@link flatten}, and invokes
     * {@link syncDraw} on each entity that has not yet produced drawable children.
     */
    syncDraw(): void;
    /**
     * Like {@link syncDraw}, but uses {@link AcTrEntity.asyncDraw} so glyph
     * children can wait for fonts without using the sync fallback path.
     */
    asyncDraw(): Promise<void>;
    /**
     * Block-reference attributes are appended after {@link applyMatrix}
     * (see AcDbRenderingCache.draw). Register their bounds for spatial indexing.
     *
     * Materializes any lazy {@link wcsChildBoxes} template first so
     * {@link storeBoxes} appends onto the live list instead of being wiped by a
     * later materialization.
     *
     * @param entity - Attribute or other child entity to attach.
     */
    addChild(entity: AcTrEntity): void;
    /**
     * Applies an INSERT transform to this group and its spatial-index boxes.
     *
     * When child boxes are still lazy ({@link _wcsChildBoxesTemplate}), the
     * matrix is accumulated into {@link _wcsChildBoxesPendingMatrix} and applied
     * during the next materialization so copy+transform happens in one pass.
     *
     * @param matrix - INSERT transform in drawing coordinates.
     */
    applyMatrix(matrix: AcGeMatrix3d): void;
    /**
     * Copies group metadata for {@link fastDeepClone}.
     *
     * Snapshots child boxes into an immutable template so the next
     * {@link applyMatrix} can materialize copy+transform in one pass. When the
     * source is {@link isCompacted}, source-entity shells are not deep-cloned.
     *
     * @param object - Source group to copy from.
     * @param recursive - Forwarded to {@link THREE.Object3D.copy}; geometry is
     *   copied separately by {@link fastDeepClone}.
     * @returns This group.
     */
    copy(object: AcTrGroup, recursive?: boolean): this;
    /**
     * Returns a clone of this group and its direct drawable children.
     *
     * Geometry buffers are deep-cloned; materials are reused. When
     * {@link isCompacted} is true, detached source-entity shells are not cloned.
     *
     * @returns Independent group instance suitable for one INSERT.
     */
    fastDeepClone(): AcTrGroup;
    /**
     * Materializes {@link _wcsChildBoxes} from a shared template, applying any
     * pending INSERT transform in a single pass.
     *
     * Boxes already present in {@link _wcsChildBoxes} (for example attributes
     * appended while the template was still lazy) are preserved and appended
     * after the template entries.
     */
    private materializeWcsChildBoxes;
    /**
     * Drops detached {@link _sourceEntities} shells after compaction.
     *
     * Flattened source shells may still alias geometry buffers that compaction
     * disposed on the leaf drawables. Clearing those aliases (without disposing
     * shared materials) keeps a later {@link dispose} safe. Deferred MTEXT/SHAPE
     * wrappers that remain in {@link children} are left alone.
     */
    private releaseDetachedSourceShells;
    /**
     * Releases render resources owned by this group and its tracked source entities.
     *
     * {@link flatten} reparents drawable leaves onto {@link children} and detaches
     * the original {@link AcTrEntity} wrappers listed in {@link _sourceEntities}.
     * The base {@link AcTrEntity.dispose} walk only reaches `children`, so this
     * override first disposes detached source shells (without removing live
     * children) and then delegates to `super.dispose()` for the flattened mesh
     * tree.
     *
     * Entities still present in `children` (for example block-reference
     * attributes appended via {@link addChild}) are intentionally skipped here so
     * they are not released twice.
     */
    dispose(): void;
    /**
     * Recomputes the aggregate {@link wcsBbox} as the union of {@link _wcsChildBoxes}.
     *
     * {@link _wcsChildBoxes} is the source of truth for per-child spatial-index
     * bounds. The union taken during construction or via
     * {@link AcTrEntity.wcsBbox.union} can diverge slightly after rotated INSERT
     * transforms or when nested groups contribute mismatched metadata; this
     * method keeps the aggregate box aligned with the child-box list.
     *
     * No-op when {@link _wcsChildBoxes} is empty so an absent child list does
     * not overwrite an existing {@link wcsBbox}.
     *
     * Called from the constructor, {@link addChild}, {@link applyMatrix},
     * {@link refreshWcsChildBoxesFromChildren}, and whenever
     * {@link storeBoxes} ingests new entries.
     */
    private syncWcsBboxFromChildBoxes;
    /**
     * Snapshots one block child's axis-aligned bounds into {@link _wcsChildBoxes}.
     *
     * Invoked while assembling a group from block-definition entities (before
     * {@link flatten}) and again when {@link addChild} registers block-reference
     * attributes. Each stored entry pairs an {@link AcDbObjectId} with a 2D WCS
     * or block-local rectangle derived from the child's {@link wcsBbox}.
     *
     * Ingestion rules:
     *
     * - **Nested {@link AcTrGroup}**: copies the inner group's existing
     *   {@link _wcsChildBoxes} entries instead of re-walking geometry, because
     *   the inner list is already normalized to leaf entities.
     * - **Leaf {@link AcTrEntity}**: converted to WCS through
     *   {@link appendSourceEntityWcsChildBox} or
     *   {@link appendTreeEntityWcsChildBox}.
     * - **Empty or non-finite boxes**: skipped via {@link isFiniteEntityBox} so
     *   deferred MText/Shape geometry cannot seed `±Infinity` values that later
     *   become `NaN` during {@link applyMatrix}.
     *
     * @param object - Block-definition entity or nested group whose bounds
     *   should be recorded for spatial indexing.
     */
    private storeBoxes;
    /**
     * Records leaf entities from a newly added block child into
     * {@link _sourceEntities}.
     *
     * Called from the constructor (before {@link flatten}) and from
     * {@link addChild} when {@link AcDbRenderingCache.draw} attaches attributes.
     *
     * Nested {@link AcTrGroup} instances are flattened into their own
     * {@link _sourceEntities} at construction time; this method copies that
     * inner list rather than storing the nested group wrapper, so outer groups
     * always track drawable leaves only.
     *
     * @param object - Block-definition entity or nested group being registered.
     */
    private registerSourceEntities;
    /**
     * Appends one WCS child box derived from a {@link _sourceEntities} entry.
     *
     * Used for entities detached from the scene graph by {@link flatten}. Their
     * {@link wcsBbox} remains in block-local coordinates until an INSERT
     * transform is applied.
     *
     * Transform selection mirrors the block-reference pipeline:
     *
     * - Tracked source entities keep block-local `wcsBbbox` values even after
     *   {@link applyMatrix}; the active INSERT transform lives on this group's
     *   `matrixWorld`.
     * - When the group is at identity, each source entity's local `matrix` is
     *   applied instead.
     *
     * Entries with an empty or non-finite resulting box are skipped so
     * {@link _wcsChildBoxes} never receives `NaN` extents.
     *
     * @param entity - Tracked source entity whose `wcsBbox` should be converted
     *   to WCS.
     * @param scratch - Reusable {@link THREE.Box3} used to avoid per-entity
     *   allocations during refresh.
     */
    private appendSourceEntityWcsChildBox;
    private computeSourceEntityWcsChildBox;
    /**
     * Appends one WCS child box for an {@link AcTrEntity} still present in this
     * group's flattened `children` list.
     *
     * Block-reference **attributes** added through {@link addChild} are tracked
     * in {@link _sourceEntities} with block-local `wcsBbbox` and converted via
     * {@link appendSourceEntityWcsChildBox}. This path covers other
     * {@link AcTrEntity} children still present in the flattened tree.
     *
     * This path is only used when the child is **not** already listed in
     * {@link _sourceEntities}, preventing duplicate spatial-index entries.
     *
     * @param entity - Entity still attached under this group.
     * @param scratch - Reusable {@link THREE.Box3} used to avoid per-entity
     *   allocations during refresh.
     */
    private appendTreeEntityWcsChildBox;
    private computeTreeEntityWcsChildBox;
    /**
     * Tests whether a world matrix is effectively identity.
     *
     * {@link appendSourceEntityWcsChildBox} uses this helper to decide whether
     * to apply this group's `matrixWorld` (active INSERT transform) or each
     * source entity's local `matrix` when converting block-local bounds to WCS.
     *
     * Comparison uses a fixed epsilon (`1e-6`) on all 16 matrix elements.
     *
     * @param matrix - World matrix to test, typically `this.matrixWorld`.
     * @returns `true` when the matrix matches identity within tolerance.
     */
    private static isWorldMatrixIdentity;
    /**
     * Tests whether a spatial-index child box contains only finite coordinates.
     *
     * Empty or deferred geometry snapshots produce `±Infinity` corners in
     * {@link THREE.Box3}. {@link applyMatrix} and
     * {@link applyMatrixToEntityBox} must ignore those entries; otherwise
     * INSERT transforms propagate `NaN` into {@link _wcsChildBoxes} and the
     * aggregate {@link wcsBbox}.
     *
     * Also used by {@link storeBoxes} and {@link applyMatrix} to filter invalid
     * boxes at ingestion time.
     *
     * @param box - Axis-aligned 2D bounds candidate in WCS or block-local space.
     * @returns `true` when all four corners are finite numbers.
     */
    private static isFiniteEntityBox;
    /**
     * Transforms one {@link _wcsChildBoxes} entry by a 3×3 INSERT matrix and
     * writes back a new axis-aligned rectangle.
     *
     * Unlike {@link THREE.Box3.applyMatrix4}, which can expand an AABB after
     * rotation, this helper transforms all four XY corners explicitly and
     * recomputes the tight axis-aligned bounds — matching how block-reference
     * child boxes are expected to behave in the spatial index.
     *
     * The input box is mutated in place. Callers must guard with
     * {@link isFiniteEntityBox} before invoking so invalid snapshots are not
     * propagated.
     *
     * @param box - Child spatial-index rectangle to transform; updated in place.
     * @param matrix - INSERT transform as a {@link THREE.Matrix4}, typically
     *   derived from {@link AcGeMatrix3d} via {@link AcTrMatrixUtil.createMatrix4}.
     */
    private applyMatrixToEntityBox;
}
//# sourceMappingURL=AcTrGroup.d.ts.map