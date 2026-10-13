import { AcCmEventManager, AcGeArea2d, AcGeCircArc3d, AcGeEllipseArc3d, AcGePoint3d, AcGePoint3dLike, AcGiFontMapping, AcGiImageStyle, AcGiMTextData, AcGiPointStyle, AcGiRenderer, AcGiShapeData, AcGiSubEntityTraits, AcGiTextStyle } from '@mlightcad/data-model';
import * as THREE from 'three';
import type { AcTrBatchDrawPolicy } from '../draw/AcTrBatchDrawPolicy';
import { AcTrEntity, AcTrGroup, AcTrImage, AcTrLineSegments, AcTrMText, AcTrObject, AcTrPoint, AcTrPolygon, AcTrShape } from '../object';
import { AcTrCamera } from '../viewport/AcTrCamera';
import { type AcTrEntityPreviewOptions, type AcTrEntityPreviewResult } from './AcTrEntityPreview';
import { AcTrRenderContext } from './AcTrRenderContext';
/** Event payload when a mapped font cannot be resolved during rendering. */
export interface AcTrFontNotFoundEventArgs {
    /** Name of the font that could not be found. */
    fontName: string;
    /** Number of characters using this font; set when the font is missing. */
    count?: number;
}
/**
 * Lifecycle state for the direct-batch draw-call capture session.
 *
 * - `'off'`: capture is inactive; draw methods build full entity geometry.
 * - `'capturing'`: waiting for the first matching primitive draw call.
 * - `'captured'`: exactly one compatible draw call was recorded.
 * - `'missed'`: a second call, an incompatible call, or an empty primitive
 *   aborted the session (caller should fall back to the legacy path).
 *
 * @see {@link AcTrRenderer.beginDirectCapture}
 * @see {@link AcTrRenderer.takeDirectCapture}
 */
export type AcTrDirectCaptureState = 'off' | 'capturing' | 'captured' | 'missed';
/**
 * Primitive payload captured from a single `worldDraw` draw call for the
 * direct-batch fast path (skip temporary drawable allocate → clone → dispose).
 *
 * Discriminated by `kind`:
 * - `'lineStrip'`: connected polyline vertices from {@link AcTrRenderer.lines}
 *   (and other paths that funnel through private `linePoints`).
 * - `'point'`: a single point plus its display style.
 * - `'area'`: a filled/hatched 2-D area.
 * - `'lineSegments'`: raw interleaved segment buffer (positions + indices).
 */
export type AcTrDirectCapturePayload = {
    /** Connected polyline captured from a line-strip draw. */
    kind: 'lineStrip';
    /** World-space vertices along the strip (at least two when captured). */
    points: AcGePoint3dLike[];
} | {
    /** Single point primitive captured from {@link AcTrRenderer.point}. */
    kind: 'point';
    /** World-space point location. */
    point: AcGePoint3d;
    /** Point display style (size, shape, etc.). */
    style: AcGiPointStyle;
} | {
    /** Filled/hatched area captured from {@link AcTrRenderer.area}. */
    kind: 'area';
    /** Area geometry in drawing coordinates. */
    area: AcGeArea2d;
} | {
    /** Indexed line segments captured from {@link AcTrRenderer.lineSegments}. */
    kind: 'lineSegments';
    /** Interleaved position (or other) attribute data. */
    array: Float32Array;
    /** Components per vertex in `array`. */
    itemSize: number;
    /** Index buffer pairing vertices into segments. */
    indices: Uint16Array;
};
export declare class AcTrRenderer implements AcGiRenderer<AcTrEntity> {
    private _context;
    private _renderer;
    private _subEntityTraits;
    /**
     * Current direct-batch capture session state.
     *
     * When not `'off'`, the first matching draw call stores a payload instead of
     * building full entity geometry. A second draw call or incompatible call
     * marks the capture `'missed'`.
     */
    private _directCapture;
    /**
     * Payload stored while `_directCapture` is `'captured'`; cleared on miss,
     * cancel, or {@link takeDirectCapture}.
     */
    private _capturedDirectPayload;
    readonly events: {
        fontNotFound: AcCmEventManager<AcTrFontNotFoundEventArgs>;
        fontLoaded: AcCmEventManager<AcTrFontNotFoundEventArgs>;
    };
    constructor(renderer: THREE.WebGLRenderer);
    /**
     * Starts capturing the next direct-batch draw call from
     * `AcDbEntity.worldDraw` without building full entity geometry.
     *
     * Resets any previous payload and sets the session to `'capturing'`.
     * Call {@link takeDirectCapture} or {@link cancelDirectCapture} to end it.
     */
    beginDirectCapture(): void;
    /**
     * Ends the capture session and returns the stored payload when the draw path
     * was a single matching call (`'captured'`).
     *
     * Always clears the session back to `'off'`, including on miss.
     *
     * @returns The captured primitive payload, or `null` when capture missed or
     *   was never started successfully.
     */
    takeDirectCapture(): AcTrDirectCapturePayload | null;
    /**
     * Aborts an in-flight direct capture without returning a payload.
     *
     * Clears both the session state and any stored payload. Prefer this when the
     * caller abandons the fast path before `worldDraw` finishes.
     */
    cancelDirectCapture(): void;
    /**
     * Marks the current capture session as `'missed'` and drops any stored
     * payload.
     *
     * No-op when capture is already `'off'`. Used when a second draw call,
     * unsupported primitive, or empty geometry makes the entity ineligible for
     * direct batching.
     */
    private missDirectCapture;
    /**
     * Attempts to store `payload` as the sole captured primitive for this
     * session.
     *
     * Succeeds only while the session is `'capturing'` and no payload has been
     * stored yet. Otherwise marks the session as missed via
     * {@link missDirectCapture}.
     *
     * @param payload - Primitive data from the matching draw method.
     * @returns `true` when the payload was stored and the state became
     *   `'captured'`; `false` when the capture was marked missed.
     */
    private tryCaptureDirectPayload;
    /**
     * @inheritdoc
     */
    get subEntityTraits(): AcGiSubEntityTraits;
    /**
     * Draw-time context for resolving semantic trait colours (for example ACI 7
     * foreground) into pixel RGB values.
     *
     * Derived from {@link currentBackgroundColor} on each read — no separate
     * sync is required when the canvas background changes.
     */
    get context(): AcTrRenderContext;
    /**
     * Strategy that decides whether converted entities should batch or stay unbatched.
     */
    get batchDrawPolicy(): AcTrBatchDrawPolicy;
    set batchDrawPolicy(policy: AcTrBatchDrawPolicy);
    get autoClear(): boolean;
    set autoClear(value: boolean);
    get domElement(): HTMLCanvasElement;
    setSize(width: number, height: number): void;
    /**
     * Updates wide-line shader resolution without resizing the canvas.
     */
    updateLineResolution(width: number, height: number): void;
    /**
     * Syncs shader uniforms that depend on the active camera zoom.
     */
    syncCameraZoom(zoom: number): void;
    getViewport(target: THREE.Vector4): THREE.Vector4;
    setViewport(x: number, y: number, width: number, height: number): void;
    clear(): void;
    clearDepth(): void;
    render(scene: THREE.Object3D, camera: AcTrCamera): boolean;
    /**
     * Repaints materials explicitly registered as background-follow fills.
     *
     * The current fill manager keeps solid hatches on the foreground path, so
     * this is mostly an extension point for future fill styles.
     *
     * @param color - New background color (typically the canvas bg).
     */
    changeBackground(color: number): void;
    /**
     * The canvas background colour tracked by the style manager.
     *
     * Reading returns the value last written here (or the default
     * `0x000000`).  Writing both stores the colour on the style manager
     * options (so material managers know the current theme) and repaints
     * every background-follow material already in the cache.
     */
    get currentBackgroundColor(): number;
    set currentBackgroundColor(value: number);
    /** Shared style/material cache used by entity conversion and layer updates. */
    get styleManager(): import("..").AcTrStyleManager;
    /**
     * Sets the clear color used when clearing the canvas.
     *
     * @param color - Background color as 24-bit hexadecimal RGB number
     * @param alpha - Optional alpha value (0.0 - 1.0)
     */
    setClearColor(color: number, alpha?: number): void;
    /**
     * Gets the current clear color as a 24-bit hexadecimal RGB number.
     */
    getClearColor(): number;
    /**
     * Sets the clear alpha used when clearing the canvas.
     *
     * @param alpha - Alpha value (0.0 - 1.0)
     */
    set clearAlpha(alpha: number);
    /**
     * Gets the current clear alpha value.
     */
    get clearAlpha(): number;
    /**
     * The internal THREE.js webgl renderer
     */
    get internalRenderer(): THREE.WebGLRenderer;
    /**
     * @inheritdoc
     */
    setFontMapping(mapping: AcGiFontMapping): void;
    /**
     * Sets global ltscale
     */
    set ltscale(scale: number);
    /**
     * Sets global celtscale
     */
    set celtscale(scale: number);
    /**
     * Fonts list which can't be found
     */
    get missedFonts(): Record<string, number>;
    /**
     * Gets whether entity lineweights are displayed.
     */
    get showLineWeight(): boolean;
    /**
     * Sets whether entity lineweights are displayed.
     *
     * When disabled, line entities are rendered with basic 1px materials.
     */
    set showLineWeight(value: boolean);
    updateLayerMaterial(layerName: string, newTraits: Partial<AcGiSubEntityTraits>): Record<number, THREE.Material>;
    /**
     * Returns one cached material bound to an effective layer while preserving symbolic traits.
     *
     * This is used for block contents that inherit the layer of the INSERT they belong to.
     */
    getLayerBoundMaterial(material: THREE.Material, layerName: string, layerTraits?: Partial<AcGiSubEntityTraits>): THREE.Material;
    /**
     * Create one empty drawable object
     */
    createObject(): AcTrObject;
    /**
     * Create one empty entity
     */
    createEntity(): AcTrEntity;
    /**
     * @inheritdoc
     */
    group(entities: AcTrEntity[]): AcTrGroup;
    /**
     * @inheritdoc
     */
    point(point: AcGePoint3d, style: AcGiPointStyle): AcTrPoint;
    /**
     * @inheritdoc
     */
    circularArc(arc: AcGeCircArc3d): AcTrEntity;
    /**
     * @inheritdoc
     */
    ellipticalArc(ellipseArc: AcGeEllipseArc3d): AcTrEntity;
    /**
     * @inheritdoc
     */
    lines(points: AcGePoint3dLike[]): AcTrEntity;
    /**
     * @inheritdoc
     */
    lineSegments(array: Float32Array, itemSize: number, indices: Uint16Array): AcTrLineSegments;
    /**
     * @inheritdoc
     */
    area(area: AcGeArea2d): AcTrPolygon;
    /**
     * @inheritdoc
     *
     * Compat for `@mlightcad/data-model` ≥1.15 (`AcGiRenderer.offsetRing`).
     * Builds an area with outer + inner loops so wide closed polylines still draw
     * when linked against the OuroborosNo2/realdwg-web fork.
     */
    offsetRing(outer: AcGePoint3dLike[], inner: AcGePoint3dLike[]): AcTrPolygon;
    /**
     * @inheritdoc
     */
    mtext(mtext: AcGiMTextData, style: AcGiTextStyle, delay?: boolean): AcTrMText;
    /**
     * @inheritdoc
     */
    shape(shape: AcGiShapeData, style?: AcGiTextStyle, delay?: boolean): AcTrShape;
    /**
     * @inheritdoc
     */
    image(blob: Blob, style: AcGiImageStyle): AcTrImage;
    /**
     * Renders one or more entities (or a block preview root) to an offscreen canvas.
     *
     * Pass a detached preview root such as the group returned by
     * {@link AcTrBatchedGroup.createPreviewSubset} or an {@link AcTrGroup} built
     * for a block definition. When the object is already attached to a scene, a
     * deep clone is rendered internally.
     *
     * @param object - Drawable root to preview
     * @param options - Output size and optional framing overrides
     * @returns Preview canvas and framing bounds, or `null` when bounds cannot be resolved
     *
     * @example
     * ```ts
     * const subset = batchGroup.createPreviewSubset(['line-1', 'arc-2'])
     * if (subset) {
     *   const preview = renderer.renderEntityPreview(subset, { width: 128, height: 128 })
     *   disposePreviewSubset(subset)
     * }
     * ```
     */
    renderEntityPreview(object: THREE.Object3D, options: AcTrEntityPreviewOptions): AcTrEntityPreviewResult | null;
    /**
     * Clears all cached materials and releases its memory
     */
    dispose(): void;
    private linePoints;
    /**
     * Updates camera zoom value for shader materials
     */
    private updateCameraZoomUniform;
}
//# sourceMappingURL=AcTrRenderer.d.ts.map