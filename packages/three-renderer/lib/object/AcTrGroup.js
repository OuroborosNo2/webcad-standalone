var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
import { FontManager } from '@mlightcad/mtext-renderer';
import * as THREE from 'three';
import { AcTrMatrixUtil, effectiveLayer } from '../util';
import { AcTrEntity } from './AcTrEntity';
import { AcTrGroupCompactor } from './AcTrGroupCompactor';
/**
 * One collection of graphic interface entities. Now it is used to render block reference,
 * table and viewport.
 */
var AcTrGroup = /** @class */ (function (_super) {
    __extends(AcTrGroup, _super);
    function AcTrGroup(entities, context) {
        var _this = _super.call(this, context) || this;
        _this._wcsChildBoxes = [];
        /**
         * Shared template for lazy {@link wcsChildBoxes} materialization after
         * {@link fastDeepClone}. When set, {@link _wcsChildBoxes} is empty until
         * {@link materializeWcsChildBoxes} runs.
         */
        _this._wcsChildBoxesTemplate = null;
        /**
         * Accumulated INSERT transform applied to {@link _wcsChildBoxesTemplate}
         * when the child-box list is still lazy.
         */
        _this._wcsChildBoxesPendingMatrix = null;
        /**
         * True after {@link compactForInstancing} successfully compacted drawable
         * leaves and released the need to deep-clone {@link _sourceEntities}.
         */
        _this._compacted = false;
        /** Per-source-entity INSERT chain from nested block references to this group's block. */
        _this._sourceEntitySpatialMatrices = new Map();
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
        _this._sourceEntities = [];
        entities.forEach(function (entity) {
            // FIXME: It looks like that code within 'Array.isArray(entity)' condition is useless.
            if (Array.isArray(entity)) {
                var subGroup = new AcTrEntity(context);
                _this.add(subGroup);
            }
            else {
                _this.add(entity);
                _this.registerSourceEntities(entity);
            }
            _this.storeBoxes(entity);
        });
        _this.flatten();
        // AutoCAD handles block references (INSERTs), their own layer, and the
        // layers of entities inside the block as follows.
        //
        // Assuming block B contains:
        // - E1 on layer 0
        // - E2 on layer L2
        // - E3 on layer L3
        //
        // You insert block B onto layer L2 (the block reference layer).
        //
        // Case 1: Freeze layer L2
        // - The block reference itself is on L2.
        // - Freezing L2 hides the entire block reference, regardless of what
        //   layers its contents are on.
        //
        // Case 1b: Turn off (not freeze) layer L2
        // - Geometry whose effective layer is L2 is hidden (including E1 on 0,
        //   which inherits L2).
        // - Contents on other layers (E3 on L3) remain visible.
        //
        // Case 2: Turn off or freeze layer L3
        // - The block reference is still on L2, which remains on.
        // - Inside the block:
        //   - E1 (on 0) → inherits from the block’s layer (L2), so it is still visible.
        //   - E2 (on L2) → visible (since L2 is still on).
        //   - E3 (on L3) → hidden (since L3 is turned off / frozen).
        // - Result is that the block reference will still be visible, but E3 inside it will not.
        //
        // If all of entities are on layer '0', we can merge them together so that it looks
        // like one non-composite entity. This approach can improve rendering performance and
        // make it easier to process entities in group. Actually most of blocks follow this pattern.
        //
        // So 'isMerged' flag is used to handle the above situation.
        //
        var hasEntityInNonZeroLayer = false;
        var children = _this.children;
        for (var index = 0; index < children.length; ++index) {
            var entity = children[index];
            if (entity.userData.layerName != null &&
                entity.userData.layerName !== '0') {
                hasEntityInNonZeroLayer = true;
                break;
            }
        }
        _this._isOnTheSameLayer = !hasEntityInNonZeroLayer;
        // Drawable leaves may later be compacted via compactForInstancing for
        // block-template caching. Hover / spatial indexing still uses
        // wcsChildBoxes (one box per source entity), not the merged leaf list.
        // wcsChildBoxes is the source of truth for spatial indexing. The aggregate
        // wcsBbox union taken during construction (or Box3.applyMatrix4 after INSERT)
        // can be slightly larger than the union of per-child boxes when transforms
        // include rotation or when nested groups carry mismatched metadata.
        _this.syncWcsBboxFromChildBoxes();
        return _this;
    }
    Object.defineProperty(AcTrGroup.prototype, "isOnTheSameLayer", {
        get: function () {
            return this._isOnTheSameLayer;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrGroup.prototype, "isCompacted", {
        /**
         * Whether {@link compactForInstancing} has compacted drawable leaves and
         * released detached {@link _sourceEntities} shells.
         *
         * When `true`, {@link fastDeepClone} skips deep-cloning source entities and
         * relies on {@link wcsChildBoxes} for spatial indexing.
         */
        get: function () {
            return this._compacted;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcTrGroup.prototype, "wcsChildBoxes", {
        /**
         * Per-child WCS bounding boxes used by the spatial index.
         *
         * Materializes any lazy template (from {@link fastDeepClone}) before
         * returning the live array.
         */
        get: function () {
            this.materializeWcsChildBoxes();
            return this._wcsChildBoxes;
        },
        enumerable: false,
        configurable: true
    });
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
    AcTrGroup.prototype.compactForInstancing = function () {
        // When awaitFontsBeforeDraw is on, skip syncDraw so empty glyph shells
        // remain for AcTrView2d's asyncDraw path (which awaits fonts). Sync
        // finalize here would bake fallback glyphs into the INSERT template.
        if (!FontManager.instance.awaitFontsBeforeDraw) {
            this.syncDraw();
        }
        AcTrGroupCompactor.compact(this);
        this.releaseDetachedSourceShells();
        this._compacted = true;
    };
    /**
     * Returns the entities captured in {@link _sourceEntities}.
     *
     * The returned array is the live backing store (not a defensive copy).
     * Treat it as read-only unless you are extending {@link AcTrGroup} itself.
     *
     * @returns Block-definition entities and post-construction attributes that
     *   remain addressable after {@link flatten}, in registration order.
     */
    AcTrGroup.prototype.getSourceEntities = function () {
        return this._sourceEntities;
    };
    /**
     * Returns the accumulated nested-INSERT transform for one tracked source
     * entity, used when rebuilding {@link wcsChildBoxes}.
     */
    AcTrGroup.prototype.getSourceEntitySpatialMatrix = function (entityId) {
        return this._sourceEntitySpatialMatrices.get(entityId);
    };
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
    AcTrGroup.prototype.refreshWcsChildBoxesFromChildren = function () {
        var e_1, _a;
        var _this = this;
        this.materializeWcsChildBoxes();
        if (this._wcsChildBoxes.length > 0) {
            this.reconcileDeferredChildBoxes();
            return;
        }
        var previous = this._wcsChildBoxes.map(function (box) { return (__assign({}, box)); });
        this._wcsChildBoxes.length = 0;
        this.updateMatrixWorld(true);
        var scratch = new THREE.Box3();
        try {
            for (var _b = __values(this._sourceEntities), _c = _b.next(); !_c.done; _c = _b.next()) {
                var entity = _c.value;
                this.appendSourceEntityWcsChildBox(entity, scratch);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
        this.children.forEach(function (child) {
            if (child instanceof AcTrEntity &&
                !_this._sourceEntities.includes(child)) {
                _this.appendTreeEntityWcsChildBox(child, scratch);
            }
        });
        if (this._wcsChildBoxes.length === 0 && previous.length > 0) {
            previous.forEach(function (box) { return _this._wcsChildBoxes.push(__assign({}, box)); });
        }
        this.syncWcsBboxFromChildBoxes();
    };
    /**
     * Fills in child boxes for deferred geometry without recomputing boxes that
     * were already populated by {@link storeBoxes} and {@link applyMatrix}.
     */
    AcTrGroup.prototype.reconcileDeferredChildBoxes = function () {
        var e_2, _a;
        var _this = this;
        this.updateMatrixWorld(true);
        var scratch = new THREE.Box3();
        var boxById = new Map(this._wcsChildBoxes.map(function (box) { return [box.id, box]; }));
        try {
            for (var _b = __values(this._sourceEntities), _c = _b.next(); !_c.done; _c = _b.next()) {
                var entity = _c.value;
                var existing = boxById.get(entity.objectId);
                if (existing && AcTrGroup.isFiniteEntityBox(existing)) {
                    continue;
                }
                var computed = this.computeSourceEntityWcsChildBox(entity, scratch);
                if (!computed) {
                    continue;
                }
                if (existing) {
                    Object.assign(existing, computed);
                }
                else {
                    this._wcsChildBoxes.push(computed);
                    boxById.set(entity.objectId, computed);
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
        this.children.forEach(function (child) {
            if (!(child instanceof AcTrEntity)) {
                return;
            }
            if (_this._sourceEntities.includes(child)) {
                return;
            }
            var existing = boxById.get(child.objectId);
            if (existing && AcTrGroup.isFiniteEntityBox(existing)) {
                return;
            }
            var computed = _this.computeTreeEntityWcsChildBox(child, scratch);
            if (!computed) {
                return;
            }
            if (existing) {
                Object.assign(existing, computed);
            }
            else {
                _this._wcsChildBoxes.push(computed);
            }
        });
        this.syncWcsBboxFromChildBoxes();
    };
    /**
     * Finishes deferred geometry for block-definition entities and attributes,
     * then refreshes spatial-index bounds.
     *
     * Block references may contain MTEXT/SHAPE children whose geometry is skipped
     * during construction. This method walks tracked source entities plus any
     * {@link AcTrEntity} children still present after {@link flatten}, and invokes
     * {@link syncDraw} on each entity that has not yet produced drawable children.
     */
    AcTrGroup.prototype.syncDraw = function () {
        var _this = this;
        var finalizeDeferredEntity = function (child) {
            if (child.hasDrawableGeometry()) {
                return;
            }
            child.syncDraw();
        };
        this.getSourceEntities().forEach(finalizeDeferredEntity);
        this.traverse(function (child) {
            if (child === _this) {
                return;
            }
            if (!(child instanceof AcTrEntity)) {
                return;
            }
            if (_this.getSourceEntities().includes(child)) {
                return;
            }
            finalizeDeferredEntity(child);
        });
        this.refreshWcsChildBoxesFromChildren();
    };
    /**
     * Like {@link syncDraw}, but uses {@link AcTrEntity.asyncDraw} so glyph
     * children can wait for fonts without using the sync fallback path.
     */
    AcTrGroup.prototype.asyncDraw = function () {
        return __awaiter(this, void 0, void 0, function () {
            var tasks, finalizeDeferredEntity;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        tasks = [];
                        finalizeDeferredEntity = function (child) {
                            if (child.hasDrawableGeometry()) {
                                return;
                            }
                            tasks.push(child.asyncDraw());
                        };
                        this.getSourceEntities().forEach(finalizeDeferredEntity);
                        this.traverse(function (child) {
                            if (child === _this) {
                                return;
                            }
                            if (!(child instanceof AcTrEntity)) {
                                return;
                            }
                            if (_this.getSourceEntities().includes(child)) {
                                return;
                            }
                            finalizeDeferredEntity(child);
                        });
                        if (!(tasks.length > 0)) return [3 /*break*/, 2];
                        return [4 /*yield*/, Promise.all(tasks)];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        this.refreshWcsChildBoxesFromChildren();
                        return [2 /*return*/];
                }
            });
        });
    };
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
    AcTrGroup.prototype.addChild = function (entity) {
        _super.prototype.addChild.call(this, entity);
        if (entity.userData.layerName != null &&
            entity.userData.layerName !== '0') {
            // Block-reference attributes are appended after the group is constructed
            // (see AcDbRenderingCache.draw). Without this update, isOnTheSameLayer
            // stays true and INSERT layer-0 inheritance is applied to every child,
            // including attributes on their own layers such as title-block CARTOUCHE.
            this._isOnTheSameLayer = false;
        }
        // Materialize before storeBoxes so appended attribute boxes are not lost.
        this.materializeWcsChildBoxes();
        this.registerSourceEntities(entity);
        this.storeBoxes(entity);
        this.syncWcsBboxFromChildBoxes();
    };
    /**
     * Applies an INSERT transform to this group and its spatial-index boxes.
     *
     * When child boxes are still lazy ({@link _wcsChildBoxesTemplate}), the
     * matrix is accumulated into {@link _wcsChildBoxesPendingMatrix} and applied
     * during the next materialization so copy+transform happens in one pass.
     *
     * @param matrix - INSERT transform in drawing coordinates.
     */
    AcTrGroup.prototype.applyMatrix = function (matrix) {
        var _this = this;
        var threeMatrix = AcTrMatrixUtil.createMatrix4(matrix);
        if (this._wcsChildBoxesTemplate) {
            if (!this._wcsChildBoxesPendingMatrix) {
                this._wcsChildBoxesPendingMatrix = threeMatrix.clone();
            }
            else {
                this._wcsChildBoxesPendingMatrix.premultiply(threeMatrix);
            }
        }
        else {
            this._wcsChildBoxes.forEach(function (box) {
                if (AcTrGroup.isFiniteEntityBox(box)) {
                    _this.applyMatrixToEntityBox(box, threeMatrix);
                }
            });
        }
        this.applyMatrix4(threeMatrix);
        this.updateMatrixWorld(true);
        this.syncWcsBboxFromChildBoxes();
    };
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
    AcTrGroup.prototype.copy = function (object, recursive) {
        var _this = this;
        this._isOnTheSameLayer = object._isOnTheSameLayer;
        this._compacted = object._compacted;
        // Snapshot child boxes into an immutable template. applyMatrix accumulates
        // a pending matrix and materializeWcsChildBoxes performs copy+transform in
        // one pass. Struct copies are cheap compared to geometry / source-entity
        // clones; the snapshot also prevents later in-place transforms on the
        // source group from corrupting cached templates.
        object.materializeWcsChildBoxes();
        this._wcsChildBoxes = [];
        this._wcsChildBoxesTemplate = object._wcsChildBoxes.map(function (box) { return (__assign({}, box)); });
        this._wcsChildBoxesPendingMatrix = null;
        if (object._compacted) {
            this._sourceEntitySpatialMatrices = new Map();
            this._sourceEntities = [];
        }
        else {
            this._sourceEntitySpatialMatrices = new Map();
            object._sourceEntitySpatialMatrices.forEach(function (matrix, entityId) {
                _this._sourceEntitySpatialMatrices.set(entityId, matrix.clone());
            });
            this._sourceEntities = object._sourceEntities.map(function (entity) { return entity.fastDeepClone(); });
        }
        return _super.prototype.copy.call(this, object, recursive);
    };
    /**
     * Returns a clone of this group and its direct drawable children.
     *
     * Geometry buffers are deep-cloned; materials are reused. When
     * {@link isCompacted} is true, detached source-entity shells are not cloned.
     *
     * @returns Independent group instance suitable for one INSERT.
     */
    AcTrGroup.prototype.fastDeepClone = function () {
        var cloned = new AcTrGroup([], this.renderContext);
        cloned.copy(this, false);
        this.copyGeometry(this, cloned);
        return cloned;
    };
    /**
     * Materializes {@link _wcsChildBoxes} from a shared template, applying any
     * pending INSERT transform in a single pass.
     *
     * Boxes already present in {@link _wcsChildBoxes} (for example attributes
     * appended while the template was still lazy) are preserved and appended
     * after the template entries.
     */
    AcTrGroup.prototype.materializeWcsChildBoxes = function () {
        if (!this._wcsChildBoxesTemplate) {
            return;
        }
        var template = this._wcsChildBoxesTemplate;
        var pending = this._wcsChildBoxesPendingMatrix;
        var appended = this._wcsChildBoxes;
        this._wcsChildBoxes = [];
        for (var i = 0; i < template.length; i++) {
            var source = template[i];
            var box = __assign({}, source);
            if (pending && AcTrGroup.isFiniteEntityBox(box)) {
                this.applyMatrixToEntityBox(box, pending);
            }
            this._wcsChildBoxes.push(box);
        }
        for (var i = 0; i < appended.length; i++) {
            this._wcsChildBoxes.push(appended[i]);
        }
        this._wcsChildBoxesTemplate = null;
        this._wcsChildBoxesPendingMatrix = null;
    };
    /**
     * Drops detached {@link _sourceEntities} shells after compaction.
     *
     * Flattened source shells may still alias geometry buffers that compaction
     * disposed on the leaf drawables. Clearing those aliases (without disposing
     * shared materials) keeps a later {@link dispose} safe. Deferred MTEXT/SHAPE
     * wrappers that remain in {@link children} are left alone.
     */
    AcTrGroup.prototype.releaseDetachedSourceShells = function () {
        var e_3, _a;
        var liveChildren = new Set(this.children);
        try {
            for (var _b = __values(this._sourceEntities), _c = _b.next(); !_c.done; _c = _b.next()) {
                var entity = _c.value;
                if (liveChildren.has(entity)) {
                    continue;
                }
                // Null geometry aliases that may already have been disposed via the leaf.
                // Do not dispose materials — they are shared with the style cache / merged
                // leaves that still render.
                if ('geometry' in entity) {
                    ;
                    entity.geometry = null;
                }
                entity.children = [];
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_3) throw e_3.error; }
        }
        this._sourceEntities.length = 0;
        this._sourceEntitySpatialMatrices.clear();
    };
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
    AcTrGroup.prototype.dispose = function () {
        var e_4, _a;
        var liveChildren = new Set(this.children);
        try {
            for (var _b = __values(this._sourceEntities), _c = _b.next(); !_c.done; _c = _b.next()) {
                var entity = _c.value;
                if (!liveChildren.has(entity)) {
                    AcTrEntity.disposeObject(entity, false);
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
        this._sourceEntities.length = 0;
        _super.prototype.dispose.call(this);
    };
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
    AcTrGroup.prototype.syncWcsBboxFromChildBoxes = function () {
        var e_5, _a;
        this.materializeWcsChildBoxes();
        if (this._wcsChildBoxes.length === 0) {
            return;
        }
        var union = new THREE.Box3();
        try {
            for (var _b = __values(this._wcsChildBoxes), _c = _b.next(); !_c.done; _c = _b.next()) {
                var box = _c.value;
                if (!AcTrGroup.isFiniteEntityBox(box)) {
                    continue;
                }
                union.union(new THREE.Box3(new THREE.Vector3(box.minX, box.minY, 0), new THREE.Vector3(box.maxX, box.maxY, 0)));
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_5) throw e_5.error; }
        }
        this.wcsBbox = union;
    };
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
    AcTrGroup.prototype.storeBoxes = function (object) {
        var _this = this;
        if (object instanceof AcTrGroup) {
            // Use the public getter so a still-lazy nested group materializes first.
            object.wcsChildBoxes.forEach(function (box) {
                if (AcTrGroup.isFiniteEntityBox(box)) {
                    _this._wcsChildBoxes.push(__assign({}, box));
                }
            });
            return;
        }
        if (!(object instanceof AcTrEntity)) {
            return;
        }
        var scratch = new THREE.Box3();
        if (this._sourceEntities.includes(object)) {
            this.appendSourceEntityWcsChildBox(object, scratch);
            return;
        }
        this.appendTreeEntityWcsChildBox(object, scratch);
    };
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
    AcTrGroup.prototype.registerSourceEntities = function (object) {
        var e_6, _a;
        var _this = this;
        if (object instanceof AcTrGroup) {
            // Nested INSERT layer is attached before this outer group is built
            // (AcDbRenderingCache.attachEntityInfo). Resolve layer-0 on tracked
            // source entities so metadata matches flattened leaf layerNames.
            var insertLayer = object.layerName;
            if (insertLayer) {
                try {
                    for (var _b = __values(object.getSourceEntities()), _c = _b.next(); !_c.done; _c = _b.next()) {
                        var entity = _c.value;
                        var current = entity.layerName;
                        if (current == null)
                            continue;
                        var resolved = effectiveLayer(current, insertLayer);
                        if (resolved !== current) {
                            if (current === '0') {
                                entity.userData.authoredLayerName = '0';
                            }
                            entity.layerName = resolved;
                        }
                    }
                }
                catch (e_6_1) { e_6 = { error: e_6_1 }; }
                finally {
                    try {
                        if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                    }
                    finally { if (e_6) throw e_6.error; }
                }
            }
            var innerMatrix_1 = object.matrix.clone();
            var identity_1 = new THREE.Matrix4();
            object.getSourceEntities().forEach(function (entity) {
                var _a;
                var parentNested = (_a = object.getSourceEntitySpatialMatrix(entity.objectId)) !== null && _a !== void 0 ? _a : _this._sourceEntitySpatialMatrices.get(entity.objectId);
                var composed = innerMatrix_1.clone().multiply(parentNested !== null && parentNested !== void 0 ? parentNested : identity_1);
                _this._sourceEntitySpatialMatrices.set(entity.objectId, composed);
                _this._sourceEntities.push(entity);
            });
            return;
        }
        if (object instanceof AcTrEntity) {
            this._sourceEntities.push(object);
        }
    };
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
    AcTrGroup.prototype.appendSourceEntityWcsChildBox = function (entity, scratch) {
        var computed = this.computeSourceEntityWcsChildBox(entity, scratch);
        if (computed) {
            this._wcsChildBoxes.push(computed);
        }
    };
    AcTrGroup.prototype.computeSourceEntityWcsChildBox = function (entity, scratch) {
        if (entity.wcsBbox.isEmpty()) {
            return undefined;
        }
        scratch.copy(entity.wcsBbox);
        entity.updateMatrixWorld(true);
        var nestedInsertMatrix = this._sourceEntitySpatialMatrices.get(entity.objectId);
        if (nestedInsertMatrix &&
            !AcTrGroup.isWorldMatrixIdentity(nestedInsertMatrix)) {
            scratch.applyMatrix4(nestedInsertMatrix);
        }
        else if (AcTrGroup.isWorldMatrixIdentity(this.matrixWorld) &&
            !AcTrGroup.isWorldMatrixIdentity(entity.matrix)) {
            scratch.applyMatrix4(entity.matrix);
        }
        if (!AcTrGroup.isWorldMatrixIdentity(this.matrixWorld)) {
            scratch.applyMatrix4(this.matrixWorld);
        }
        if (!Number.isFinite(scratch.min.x) || !Number.isFinite(scratch.max.x)) {
            return undefined;
        }
        return {
            minX: scratch.min.x,
            minY: scratch.min.y,
            maxX: scratch.max.x,
            maxY: scratch.max.y,
            id: entity.objectId
        };
    };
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
    AcTrGroup.prototype.appendTreeEntityWcsChildBox = function (entity, scratch) {
        var computed = this.computeTreeEntityWcsChildBox(entity, scratch);
        if (computed) {
            this._wcsChildBoxes.push(computed);
        }
    };
    AcTrGroup.prototype.computeTreeEntityWcsChildBox = function (entity, scratch) {
        if (entity.wcsBbox.isEmpty()) {
            return undefined;
        }
        entity.updateMatrixWorld(true);
        scratch.copy(entity.wcsBbox);
        scratch.applyMatrix4(entity.matrixWorld);
        if (!Number.isFinite(scratch.min.x) || !Number.isFinite(scratch.max.x)) {
            return undefined;
        }
        return {
            minX: scratch.min.x,
            minY: scratch.min.y,
            maxX: scratch.max.x,
            maxY: scratch.max.y,
            id: entity.objectId
        };
    };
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
    AcTrGroup.isWorldMatrixIdentity = function (matrix) {
        var identity = new THREE.Matrix4();
        for (var i = 0; i < 16; ++i) {
            if (Math.abs(matrix.elements[i] - identity.elements[i]) > 1e-6) {
                return false;
            }
        }
        return true;
    };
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
    AcTrGroup.isFiniteEntityBox = function (box) {
        return (Number.isFinite(box.minX) &&
            Number.isFinite(box.minY) &&
            Number.isFinite(box.maxX) &&
            Number.isFinite(box.maxY));
    };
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
    AcTrGroup.prototype.applyMatrixToEntityBox = function (box, matrix) {
        var e_7, _a, e_8, _b;
        var points = [
            new THREE.Vector3(box.minX, box.minY, 0),
            new THREE.Vector3(box.maxX, box.minY, 0),
            new THREE.Vector3(box.maxX, box.maxY, 0),
            new THREE.Vector3(box.minX, box.maxY, 0)
        ];
        try {
            // Apply matrix to all corners
            for (var points_1 = __values(points), points_1_1 = points_1.next(); !points_1_1.done; points_1_1 = points_1.next()) {
                var p = points_1_1.value;
                p.applyMatrix4(matrix);
            }
        }
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (points_1_1 && !points_1_1.done && (_a = points_1.return)) _a.call(points_1);
            }
            finally { if (e_7) throw e_7.error; }
        }
        // Recompute AABB
        var minX = Infinity, minY = Infinity;
        var maxX = -Infinity, maxY = -Infinity;
        try {
            for (var points_2 = __values(points), points_2_1 = points_2.next(); !points_2_1.done; points_2_1 = points_2.next()) {
                var p = points_2_1.value;
                minX = Math.min(minX, p.x);
                minY = Math.min(minY, p.y);
                maxX = Math.max(maxX, p.x);
                maxY = Math.max(maxY, p.y);
            }
        }
        catch (e_8_1) { e_8 = { error: e_8_1 }; }
        finally {
            try {
                if (points_2_1 && !points_2_1.done && (_b = points_2.return)) _b.call(points_2);
            }
            finally { if (e_8) throw e_8.error; }
        }
        box.minX = minX;
        box.minY = minY;
        box.maxX = maxX;
        box.maxY = maxY;
    };
    return AcTrGroup;
}(AcTrEntity));
export { AcTrGroup };
//# sourceMappingURL=AcTrGroup.js.map