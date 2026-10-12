import { AcGeMatrix3d } from '@mlightcad/data-model';
import { createRotationMatrix } from '../util/AcApGeTransform';
import { acapRunServiceEdit, ENTITY_EDIT_LABEL } from './AcApServiceEdit';
/**
 * Centralizes entity mutations for modify commands and non-command callers.
 *
 * Provides geometric transforms, cloning, erasure, layer reassignment,
 * and undo-wrapped edit helpers against a single {@link AcDbDatabase}.
 */
var AcApEntityService = /** @class */ (function () {
    /**
     * Creates an entity service bound to a database.
     *
     * @param db - Database whose entities will be mutated.
     */
    function AcApEntityService(db) {
        this.db = db;
    }
    /**
     * Returns entity instances for the given object ids.
     *
     * @param ids - Entity object ids to look up.
     * @returns Entities that exist in the block table.
     */
    AcApEntityService.prototype.getEntitiesByIds = function (ids) {
        var _this = this;
        return ids
            .map(function (id) { return _this.db.tables.blockTable.getEntityById(id); })
            .filter(function (entity) { return !!entity; });
    };
    /**
     * Applies a transform matrix to entities opened for write.
     *
     * @param entities - Entities to transform.
     * @param matrix - Transform to apply via {@link AcDbEntity.transformBy}.
     * @returns Number of entities successfully transformed.
     */
    AcApEntityService.prototype.transformEntities = function (entities, matrix) {
        var _this = this;
        var count = 0;
        entities.forEach(function (entity) {
            var opened = _this.db.openEntityForWrite(entity);
            if (!opened)
                return;
            opened.transformBy(matrix);
            count++;
        });
        return count;
    };
    /**
     * Translates entities by a displacement vector.
     *
     * @param entities - Entities to move.
     * @param displacement - Translation vector in WCS.
     * @returns Number of entities successfully translated.
     */
    AcApEntityService.prototype.translateEntities = function (entities, displacement) {
        var matrix = new AcGeMatrix3d().makeTranslation(displacement.x, displacement.y, displacement.z);
        return this.transformEntities(entities, matrix);
    };
    /**
     * Rotates entities around a base point.
     *
     * @param entities - Entities to rotate.
     * @param basePoint - Rotation origin in WCS.
     * @param angleRad - Rotation angle in radians.
     * @returns Number of entities successfully rotated.
     */
    AcApEntityService.prototype.rotateEntities = function (entities, basePoint, angleRad) {
        var matrix = createRotationMatrix(basePoint, angleRad);
        return this.transformEntities(entities, matrix);
    };
    /**
     * Clones entities, transforms them, and optionally appends to model space.
     *
     * @param sourceEntities - Entities to clone.
     * @param matrix - Transform applied to each clone.
     * @param options - Append behavior.
     * @returns Transformed clone instances.
     */
    AcApEntityService.prototype.cloneAndTransform = function (sourceEntities, matrix, options) {
        var _a;
        if (options === void 0) { options = {}; }
        var append = (_a = options.append) !== null && _a !== void 0 ? _a : true;
        var clones = sourceEntities
            .map(function (entity) { return entity.clone(); })
            .filter(function (entity) { return !!entity; });
        clones.forEach(function (entity) { return entity.transformBy(matrix); });
        if (append && clones.length > 0) {
            this.db.tables.blockTable.modelSpace.appendEntity(clones);
        }
        return clones;
    };
    /**
     * Erases entities by object id.
     *
     * @param objectIds - Entity ids to erase.
     * @returns Number of entities successfully erased.
     */
    AcApEntityService.prototype.eraseEntities = function (objectIds) {
        var _this = this;
        var count = 0;
        objectIds.forEach(function (objectId) {
            var entity = _this.db.openEntityForWrite(objectId);
            if (!entity)
                return;
            entity.erase();
            count++;
        });
        return count;
    };
    /**
     * Moves entities to the current layer (`CLAYER`).
     *
     * @param objectIds - Entity ids to reassign.
     * @returns Counts of changed, skipped, and missing entities.
     */
    AcApEntityService.prototype.moveEntitiesToCurrentLayer = function (objectIds) {
        var _this = this;
        var _a;
        var currentLayerName = (_a = this.db.clayer) === null || _a === void 0 ? void 0 : _a.trim();
        var currentLayer = currentLayerName
            ? this.db.tables.layerTable.getAt(currentLayerName)
            : undefined;
        if (!currentLayer) {
            return {
                changedCount: 0,
                alreadyCurrent: 0,
                missing: 0,
                currentLayerMissing: true
            };
        }
        var changedCount = 0;
        var alreadyCurrent = 0;
        var missing = 0;
        new Set(objectIds).forEach(function (objectId) {
            var entity = _this.db.tables.blockTable.getEntityById(objectId);
            if (!entity) {
                missing++;
                return;
            }
            if (entity.layer === currentLayer.name) {
                alreadyCurrent++;
                return;
            }
            var opened = _this.db.openEntityForWrite(objectId);
            if (!opened) {
                missing++;
                return;
            }
            opened.layer = currentLayer.name;
            changedCount++;
        });
        return { changedCount: changedCount, alreadyCurrent: alreadyCurrent, missing: missing, currentLayerMissing: false };
    };
    /**
     * Copies display traits from one entity to another.
     *
     * Copies layer, color, linetype, line weight, linetype scale, transparency,
     * and visibility.
     *
     * @param source - Entity to copy traits from.
     * @param target - Entity to receive traits.
     */
    AcApEntityService.copyDisplayTraits = function (source, target) {
        target.layer = source.layer;
        target.color = source.color.clone();
        target.lineType = source.lineType;
        target.lineWeight = source.lineWeight;
        target.linetypeScale = source.linetypeScale;
        target.transparency = source.transparency;
        target.visibility = source.visibility;
    };
    /**
     * Runs an entity edit with undo when outside a command transaction.
     *
     * @param label - Undo group label.
     * @param fn - Mutation callback.
     */
    AcApEntityService.prototype.runEdit = function (label, fn) {
        acapRunServiceEdit(this.db, label, fn);
    };
    /**
     * Runs an entity edit with the default entity undo label.
     *
     * @param fn - Mutation callback.
     */
    AcApEntityService.prototype.runEntityEdit = function (fn) {
        acapRunServiceEdit(this.db, ENTITY_EDIT_LABEL, fn);
    };
    return AcApEntityService;
}());
export { AcApEntityService };
//# sourceMappingURL=AcApEntityService.js.map