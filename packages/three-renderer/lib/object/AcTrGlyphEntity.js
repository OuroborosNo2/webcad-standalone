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
import { log } from '@mlightcad/data-model';
import * as THREE from 'three';
import { AcTrMTextRenderer } from '../renderer/AcTrMTextRenderer';
import { AcTrMTextColorUtil, AcTrSubEntityTraitsUtil } from '../util';
import { AcTrBufferGeometryUtil } from '../util/AcTrBufferGeometryUtil';
import { bakeMeshGlyphWeight } from '../util/AcTrMeshGlyphWeightBake';
import { getSceneDrawableUserData, resolveMTextRenderRoot } from '../util/AcTrObjectUserData';
import { AcTrEntity } from './AcTrEntity';
/** Scratch box reused by {@link AcTrGlyphEntity.raycast} during bbox fallback. */
var _raycastBox = /*@__PURE__*/ new THREE.Box3();
/** Scratch point reused by {@link AcTrGlyphEntity.raycast} during bbox fallback. */
var _raycastPoint = /*@__PURE__*/ new THREE.Vector3();
/**
 * Base display object for CAD entities rendered through the shared mtext-renderer
 * pipeline, including MTEXT and SHAPE.
 *
 * Subclasses supply glyph-specific renderer input and API calls. This class owns
 * the shared integration concerns: trait/color snapshots, batch/unbatch placement,
 * selection-box construction, raycast fallback, and invalid-geometry cleanup.
 */
var AcTrGlyphEntity = /** @class */ (function (_super) {
    __extends(AcTrGlyphEntity, _super);
    /**
     * Creates a glyph entity with shared trait and color state.
     *
     * Subclasses must assign entity-specific fields before calling {@link syncDraw}.
     * The base constructor intentionally does not draw so subclass fields are
     * available to {@link renderSync} and {@link describeRenderFailure}.
     *
     * @param context Active renderer context that owns style and batching policy.
     * @param traits CAD sub-entity traits used to resolve color and layer behavior.
     * @param style Resolved text style for the mtext-renderer.
     */
    function AcTrGlyphEntity(context, traits, style) {
        var _this = _super.call(this, context) || this;
        _this._style = style;
        _this._entityTraits = AcTrMTextColorUtil.snapshotEntityTraits(traits);
        _this._colorSettings = AcTrMTextColorUtil.buildColorSettingsFromTraits(traits, context.styleManager.currentBackgroundColor);
        return _this;
    }
    /**
     * Reapplies CAD text materials from the stored entity traits snapshot.
     *
     * Called when layer color or background changes so glyph drawables pick up the
     * latest resolved display color without rebuilding geometry.
     *
     * @param layerTraits Optional layer-level trait overrides, typically the owning
     *   layer color when the entity color is BYLAYER.
     */
    AcTrGlyphEntity.prototype.refreshTextMaterials = function (layerTraits) {
        this._colorSettings = AcTrMTextColorUtil.buildColorSettingsFromTraits(__assign(__assign({}, AcTrSubEntityTraitsUtil.createDefaultTraits()), { color: this._entityTraits.color, layer: this._entityTraits.layer }), this.renderContext.styleManager.currentBackgroundColor);
        if ((layerTraits === null || layerTraits === void 0 ? void 0 : layerTraits.color) && this._entityTraits.color.isByLayer) {
            var rgb = layerTraits.color.RGB;
            if (typeof rgb === 'number') {
                this._colorSettings.byLayerColor = rgb;
            }
        }
        AcTrMTextColorUtil.rematerializeTextHierarchy(this, this._entityTraits, this.renderContext.styleManager);
    };
    /**
     * Builds glyph geometry synchronously and attaches it to this entity.
     *
     * No-op when the mtext-renderer has not been initialized yet.
     */
    AcTrGlyphEntity.prototype.syncDraw = function () {
        var mtextRenderer = AcTrMTextRenderer.getInstance();
        if (!mtextRenderer)
            return;
        try {
            this._rendered = this.renderSync(mtextRenderer);
            this.attachRendered(this._rendered);
        }
        catch (error) {
            log.info("Failed to render ".concat(this.describeRenderFailure(), " with the following error:\n"), error);
        }
    };
    /**
     * Builds glyph geometry asynchronously and attaches it to this entity.
     *
     * No-op when the mtext-renderer has not been initialized yet.
     */
    AcTrGlyphEntity.prototype.asyncDraw = function () {
        return __awaiter(this, void 0, void 0, function () {
            var mtextRenderer, _a, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        mtextRenderer = AcTrMTextRenderer.getInstance();
                        if (!mtextRenderer)
                            return [2 /*return*/];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        _a = this;
                        return [4 /*yield*/, this.renderAsync(mtextRenderer)];
                    case 2:
                        _a._rendered = _b.sent();
                        this.attachRendered(this._rendered);
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _b.sent();
                        log.info("Failed to render ".concat(this.describeRenderFailure(), " with the following error:\n"), error_1);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Traits snapshot suitable for reconstructing this glyph via its constructor.
     */
    AcTrGlyphEntity.prototype.traitsForClone = function () {
        return __assign(__assign({}, AcTrSubEntityTraitsUtil.createDefaultTraits()), { color: this._entityTraits.color, layer: this._entityTraits.layer });
    };
    /**
     * Copies shared glyph state after a subclass constructs a typed clone shell.
     */
    AcTrGlyphEntity.prototype.copyGlyphIdentity = function (source) {
        this.copy(source, false);
        this._style = __assign({}, source._style);
        this._entityTraits = __assign({}, source._entityTraits);
        this._colorSettings = __assign({}, source._colorSettings);
    };
    /**
     * Gets intersections between a casted ray and this glyph entity.
     *
     * The mtext renderer provides a logical hit-test when its cached layout is
     * still available. After this entity is flattened for batching, that logical
     * hierarchy may no longer report a hit. In that case we fall back to the
     * entity selection box, which is rebuilt from rendered child geometry in
     * {@link updateSelectionBox}.
     *
     * @param raycaster Raycaster configured by the active view.
     * @param intersects Output array populated with any detected intersections.
     */
    AcTrGlyphEntity.prototype.raycast = function (raycaster, intersects) {
        var _a;
        var previousLength = intersects.length;
        (_a = this._rendered) === null || _a === void 0 ? void 0 : _a.raycast(raycaster, intersects);
        if (intersects.length > previousLength || this.wcsBbox.isEmpty())
            return;
        _raycastBox.copy(this.wcsBbox);
        if (raycaster.ray.intersectBox(_raycastBox, _raycastPoint)) {
            intersects.push({
                distance: raycaster.ray.origin.distanceTo(_raycastPoint),
                point: _raycastPoint.clone(),
                object: this,
                face: null,
                faceIndex: undefined,
                uv: undefined
            });
        }
    };
    /**
     * Resolves whether this glyph entity should batch with other drawables.
     *
     * Delegates to {@link AcTrBatchDrawPolicy} using the subclass insertion point.
     *
     * @returns `'batch'` when the entity can share batched geometry, otherwise
     *   `'unbatch'`.
     */
    AcTrGlyphEntity.prototype.resolveDrawMode = function () {
        return this.batchDrawPolicy.resolveDrawMode({
            position: this.getDrawPosition()
        });
    };
    /**
     * Attaches rendered glyph output and prepares it for batching and selection.
     *
     * The mtext renderer can return a nested hierarchy of meshes and line objects.
     * Batched entities flatten that hierarchy so each renderable leaf becomes a
     * direct child of this entity. Unbatched entities keep the renderer root intact
     * and store trait metadata on the drawable for per-object material updates.
     * Every leaf is marked for bounding-box-based intersection because glyph
     * outlines are often too thin for pleasant CAD-style point selection.
     *
     * @param rendered Rendered glyph object returned by the shared mtext-renderer.
     */
    AcTrGlyphEntity.prototype.attachRendered = function (rendered) {
        this.add(rendered);
        var renderRoot = resolveMTextRenderRoot(rendered);
        // G6: dilate filled TTF/OTF glyph meshes so Plot ink matches SHX/bigfont
        // weight. Must run before flatten/batch so scene+PDF share the bake.
        // SHX stroke leaves are skipped inside bakeMeshGlyphWeight.
        bakeMeshGlyphWeight(renderRoot);
        if (this.resolveDrawMode() === 'unbatch') {
            this.markDrawableUnbatched(renderRoot);
            AcTrMTextColorUtil.storeTextEntityTraitsOnDrawable(renderRoot, this._entityTraits);
        }
        else {
            this.flatten();
        }
        // Worker reconstruct can leave entity ACI-7 glyphs as absolute white.
        // Rematerialize now (before batching consumes the wrapper) so materials
        // gain `isForeground` and survive later switchbg repaints.
        AcTrMTextColorUtil.rematerializeTextHierarchy(this, this._entityTraits, this.renderContext.styleManager);
        this.removeInvalidGeometryLeaves();
        this.traverse(function (object) {
            getSceneDrawableUserData(object).bboxIntersectionCheck = true;
        });
        this.updateSelectionBox(rendered);
    };
    /**
     * Rebuilds the entity selection box used by the scene spatial index.
     *
     * The box exposed by the mtext renderer describes its logical layout, including
     * vertical space above baseline-drawn glyphs. The box computed from rendered
     * children tracks visible geometry more closely. Use child geometry as the
     * anchor for selection, then merge the renderer box only when it overlaps the
     * geometry so legitimate spacing is preserved while displaced renderer boxes
     * are ignored.
     *
     * @param rendered Rendered glyph object whose logical box is used as fallback.
     */
    AcTrGlyphEntity.prototype.updateSelectionBox = function (rendered) {
        var geometryBox = this.computeGeometryBox();
        if (geometryBox.isEmpty()) {
            this.wcsBbox = rendered.box;
            return;
        }
        if (!rendered.box.isEmpty() && rendered.box.intersectsBox(geometryBox)) {
            this.wcsBbox = geometryBox.clone().union(rendered.box);
            return;
        }
        this.wcsBbox = geometryBox;
    };
    /**
     * Computes a bounding box from all renderable child geometry.
     *
     * Each child geometry owns a local bounding box. After flattening, child
     * transforms carry placement that used to live in intermediate groups, so
     * each child box is transformed by the child's matrix before being unioned
     * into the result.
     *
     * @returns Bounding box containing all child meshes, lines, and points.
     */
    AcTrGlyphEntity.prototype.computeGeometryBox = function () {
        var _this = this;
        var box = new THREE.Box3();
        var childBox = new THREE.Box3();
        this.updateMatrixWorld(true);
        this.traverse(function (object) {
            if (!_this.hasGeometry(object))
                return;
            var geometry = object.geometry;
            var boundingBox = AcTrBufferGeometryUtil.safeComputeBoundingBox(geometry);
            if (boundingBox == null)
                return;
            object.updateMatrixWorld(true);
            childBox.copy(boundingBox).applyMatrix4(object.matrixWorld);
            box.union(childBox);
        });
        return box;
    };
    /**
     * Drops render leaves whose buffer positions contain NaN or Infinity.
     *
     * Degenerate glyph meshes would poison bounding-box aggregation and flood the
     * console with THREE.js warnings during batching.
     */
    AcTrGlyphEntity.prototype.removeInvalidGeometryLeaves = function () {
        var e_1, _a;
        var _this = this;
        var _b;
        var invalidObjects = [];
        this.traverse(function (object) {
            if (!_this.hasGeometry(object))
                return;
            if (AcTrBufferGeometryUtil.hasFinitePositions(object.geometry))
                return;
            invalidObjects.push(object);
        });
        try {
            for (var invalidObjects_1 = __values(invalidObjects), invalidObjects_1_1 = invalidObjects_1.next(); !invalidObjects_1_1.done; invalidObjects_1_1 = invalidObjects_1.next()) {
                var object = invalidObjects_1_1.value;
                (_b = object.parent) === null || _b === void 0 ? void 0 : _b.remove(object);
                if (this.hasGeometry(object)) {
                    object.geometry.dispose();
                }
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (invalidObjects_1_1 && !invalidObjects_1_1.done && (_a = invalidObjects_1.return)) _a.call(invalidObjects_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
    };
    /**
     * Type guard for Three.js objects that expose buffer geometry.
     *
     * Glyph render trees may contain plain grouping nodes as well as renderable
     * leaves. This guard keeps bounding-box collection focused on leaves that can
     * contribute visible geometry.
     *
     * @param object Object in the glyph render subtree.
     * @returns `true` when the object is a mesh, line, or point-like render leaf.
     */
    AcTrGlyphEntity.prototype.hasGeometry = function (object) {
        return ('geometry' in object && object.geometry instanceof THREE.BufferGeometry);
    };
    return AcTrGlyphEntity;
}(AcTrEntity));
export { AcTrGlyphEntity };
//# sourceMappingURL=AcTrGlyphEntity.js.map