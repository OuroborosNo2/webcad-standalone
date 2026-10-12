import { AcDbDatabase, AcDbEntity, AcDbObjectId, AcGeMatrix3d, AcGePoint3dLike } from '@mlightcad/data-model';
/**
 * Options for {@link AcApEntityService.cloneAndTransform}.
 */
export interface AcApCloneAndTransformOptions {
    /** Append clones to model space. Default `true`. */
    append?: boolean;
}
/**
 * Result of moving entities to the current layer (`LAYMCUR` semantics).
 */
export interface AcApMoveToCurrentLayerResult {
    /** Number of entities whose layer was changed. */
    changedCount: number;
    /** Number of entities already on the current layer. */
    alreadyCurrent: number;
    /** Number of entity ids that could not be resolved or opened. */
    missing: number;
    /** `true` when the current layer does not exist in the layer table. */
    currentLayerMissing: boolean;
}
/**
 * Centralizes entity mutations for modify commands and non-command callers.
 *
 * Provides geometric transforms, cloning, erasure, layer reassignment,
 * and undo-wrapped edit helpers against a single {@link AcDbDatabase}.
 */
export declare class AcApEntityService {
    private readonly db;
    /**
     * Creates an entity service bound to a database.
     *
     * @param db - Database whose entities will be mutated.
     */
    constructor(db: AcDbDatabase);
    /**
     * Returns entity instances for the given object ids.
     *
     * @param ids - Entity object ids to look up.
     * @returns Entities that exist in the block table.
     */
    getEntitiesByIds(ids: AcDbObjectId[]): AcDbEntity[];
    /**
     * Applies a transform matrix to entities opened for write.
     *
     * @param entities - Entities to transform.
     * @param matrix - Transform to apply via {@link AcDbEntity.transformBy}.
     * @returns Number of entities successfully transformed.
     */
    transformEntities(entities: AcDbEntity[], matrix: AcGeMatrix3d): number;
    /**
     * Translates entities by a displacement vector.
     *
     * @param entities - Entities to move.
     * @param displacement - Translation vector in WCS.
     * @returns Number of entities successfully translated.
     */
    translateEntities(entities: AcDbEntity[], displacement: AcGePoint3dLike): number;
    /**
     * Rotates entities around a base point.
     *
     * @param entities - Entities to rotate.
     * @param basePoint - Rotation origin in WCS.
     * @param angleRad - Rotation angle in radians.
     * @returns Number of entities successfully rotated.
     */
    rotateEntities(entities: AcDbEntity[], basePoint: AcGePoint3dLike, angleRad: number): number;
    /**
     * Clones entities, transforms them, and optionally appends to model space.
     *
     * @param sourceEntities - Entities to clone.
     * @param matrix - Transform applied to each clone.
     * @param options - Append behavior.
     * @returns Transformed clone instances.
     */
    cloneAndTransform(sourceEntities: AcDbEntity[], matrix: AcGeMatrix3d, options?: AcApCloneAndTransformOptions): AcDbEntity[];
    /**
     * Erases entities by object id.
     *
     * @param objectIds - Entity ids to erase.
     * @returns Number of entities successfully erased.
     */
    eraseEntities(objectIds: AcDbObjectId[]): number;
    /**
     * Moves entities to the current layer (`CLAYER`).
     *
     * @param objectIds - Entity ids to reassign.
     * @returns Counts of changed, skipped, and missing entities.
     */
    moveEntitiesToCurrentLayer(objectIds: AcDbObjectId[]): AcApMoveToCurrentLayerResult;
    /**
     * Copies display traits from one entity to another.
     *
     * Copies layer, color, linetype, line weight, linetype scale, transparency,
     * and visibility.
     *
     * @param source - Entity to copy traits from.
     * @param target - Entity to receive traits.
     */
    static copyDisplayTraits(source: AcDbEntity, target: AcDbEntity): void;
    /**
     * Runs an entity edit with undo when outside a command transaction.
     *
     * @param label - Undo group label.
     * @param fn - Mutation callback.
     */
    runEdit(label: string, fn: () => void): void;
    /**
     * Runs an entity edit with the default entity undo label.
     *
     * @param fn - Mutation callback.
     */
    runEntityEdit(fn: () => void): void;
}
//# sourceMappingURL=AcApEntityService.d.ts.map