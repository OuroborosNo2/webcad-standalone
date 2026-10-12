import { AcGePoint3dLike, AcGiSubEntityTraits, AcGiTextStyle } from '@mlightcad/data-model';
import { ColorSettings, MTextObject } from '@mlightcad/mtext-renderer';
import * as THREE from 'three';
import type { AcTrDrawMode } from '../draw/AcTrDrawMode';
import { AcTrMTextRenderer } from '../renderer/AcTrMTextRenderer';
import { AcTrRenderContext } from '../renderer/AcTrRenderContext';
import { type AcTrMTextEntityTraits } from '../util';
import { AcTrEntity } from './AcTrEntity';
/**
 * Base display object for CAD entities rendered through the shared mtext-renderer
 * pipeline, including MTEXT and SHAPE.
 *
 * Subclasses supply glyph-specific renderer input and API calls. This class owns
 * the shared integration concerns: trait/color snapshots, batch/unbatch placement,
 * selection-box construction, raycast fallback, and invalid-geometry cleanup.
 */
export declare abstract class AcTrGlyphEntity extends AcTrEntity {
    /** Latest rendered output returned by the mtext-renderer, when available. */
    protected _rendered?: MTextObject;
    /** Resolved CAD text style passed to the mtext-renderer. */
    protected _style: AcGiTextStyle;
    /** Color resolution settings derived from entity traits and background color. */
    protected _colorSettings: ColorSettings;
    /** Snapshot of color/layer traits used for rematerialization and unbatched drawables. */
    protected _entityTraits: AcTrMTextEntityTraits;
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
    protected constructor(context: AcTrRenderContext, traits: AcGiSubEntityTraits, style: AcGiTextStyle);
    /**
     * Reapplies CAD text materials from the stored entity traits snapshot.
     *
     * Called when layer color or background changes so glyph drawables pick up the
     * latest resolved display color without rebuilding geometry.
     *
     * @param layerTraits Optional layer-level trait overrides, typically the owning
     *   layer color when the entity color is BYLAYER.
     */
    refreshTextMaterials(layerTraits?: Partial<AcGiSubEntityTraits>): void;
    /**
     * Returns the insertion point used to resolve batch versus unbatch placement.
     *
     * @returns World-space insertion point for this glyph entity.
     */
    protected abstract getDrawPosition(): AcGePoint3dLike;
    /**
     * Renders this entity synchronously through the shared mtext-renderer.
     *
     * @param renderer Initialized mtext-renderer facade.
     * @returns Rendered glyph object tree from the mtext-renderer.
     */
    protected abstract renderSync(renderer: AcTrMTextRenderer): MTextObject;
    /**
     * Renders this entity asynchronously through the shared mtext-renderer.
     *
     * @param renderer Initialized mtext-renderer facade.
     * @returns Promise that resolves to the rendered glyph object tree.
     */
    protected abstract renderAsync(renderer: AcTrMTextRenderer): Promise<MTextObject>;
    /**
     * Builds a short human-readable label for render-failure logging.
     *
     * @returns Description fragment appended to the shared failure log message.
     */
    protected abstract describeRenderFailure(): string;
    /**
     * Builds glyph geometry synchronously and attaches it to this entity.
     *
     * No-op when the mtext-renderer has not been initialized yet.
     */
    syncDraw(): void;
    /**
     * Builds glyph geometry asynchronously and attaches it to this entity.
     *
     * No-op when the mtext-renderer has not been initialized yet.
     */
    asyncDraw(): Promise<void>;
    /**
     * Traits snapshot suitable for reconstructing this glyph via its constructor.
     */
    protected traitsForClone(): AcGiSubEntityTraits;
    /**
     * Copies shared glyph state after a subclass constructs a typed clone shell.
     */
    protected copyGlyphIdentity(source: AcTrGlyphEntity): void;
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
    raycast(raycaster: THREE.Raycaster, intersects: THREE.Intersection[]): void;
    /**
     * Resolves whether this glyph entity should batch with other drawables.
     *
     * Delegates to {@link AcTrBatchDrawPolicy} using the subclass insertion point.
     *
     * @returns `'batch'` when the entity can share batched geometry, otherwise
     *   `'unbatch'`.
     */
    resolveDrawMode(): AcTrDrawMode;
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
    protected attachRendered(rendered: MTextObject): void;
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
    protected updateSelectionBox(rendered: MTextObject): void;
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
    protected computeGeometryBox(): THREE.Box3;
    /**
     * Drops render leaves whose buffer positions contain NaN or Infinity.
     *
     * Degenerate glyph meshes would poison bounding-box aggregation and flood the
     * console with THREE.js warnings during batching.
     */
    protected removeInvalidGeometryLeaves(): void;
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
    protected hasGeometry(object: THREE.Object3D): object is THREE.Mesh | THREE.Line | THREE.Points;
}
//# sourceMappingURL=AcTrGlyphEntity.d.ts.map