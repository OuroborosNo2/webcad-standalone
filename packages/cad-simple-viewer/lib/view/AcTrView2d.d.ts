import { AcDbDatabase, AcDbEntity, AcDbLayerTableRecord, AcDbLayerTableRecordAttrs, AcDbLayout, AcDbObjectId, AcGeBox2d, AcGeBox3d, AcGeMatrix3d, AcGePoint2d, AcGePoint2dLike } from '@mlightcad/data-model';
import { AcTrHtmlTransientManager, AcTrRenderer } from '@mlightcad/three-renderer';
import * as THREE from 'three';
import { AcEdBaseView, AcEdCalculateSizeCallback, AcEdGripManager, AcEdSpatialQueryResultItemEx, AcEdViewMode } from '../editor';
import type { AcTrSpatialSearchOptions } from '../spatialIndex/AcTrSpatialIndex';
import { AcTrLayout } from './AcTrLayout';
import { AcTrLayoutView } from './AcTrLayoutView';
import { AcTrScene } from './AcTrScene';
/**
 * Options to customize view
 */
export interface AcTrView2dOptions {
    /**
     * Container HTML element used by renderer
     */
    container?: HTMLElement;
    /**
     * Callback function used to calculate size of canvas when window resized
     */
    calculateSizeCallback?: AcEdCalculateSizeCallback;
    /**
     * Background color
     */
    background?: number;
}
/**
 * Default view option values
 */
export declare const DEFAULT_VIEW_2D_OPTIONS: AcTrView2dOptions;
/**
 * A 2D CAD viewer component that renders CAD drawings using Three.js.
 *
 * This class extends {@link AcEdBaseView} and provides functionality for:
 * - Rendering 2D CAD drawings with Three.js WebGL renderer
 * - Handling user interactions (pan, zoom, select)
 * - Managing layouts, layers, and entities
 * - Supporting various CAD file formats (DWG, DXF)
 *
 * @example
 * ```typescript
 * const viewer = new AcTrView2d({
 *   canvas: document.getElementById('canvas') as HTMLCanvasElement,
 *   background: 0x000000,
 *   calculateSizeCallback: () => ({
 *     width: window.innerWidth,
 *     height: window.innerHeight
 *   })
 * });
 * ```
 */
export declare class AcTrView2d extends AcEdBaseView {
    /** The Three.js renderer wrapper for CAD rendering */
    private _renderer;
    /**
     * ID of the currently scheduled requestAnimationFrame callback.
     *
     * This value is used to:
     * - Track whether the animation loop is currently running
     * - Prevent scheduling multiple animation loops
     * - Cancel the animation loop when the view is paused, hidden, or disposed
     *
     * A value of `null` indicates that no animation frame is currently scheduled.
     */
    private _rafId;
    /** Manager for layout views and viewport handling */
    private _layoutViewManager;
    /** The 3D scene containing all CAD entities organized by layouts and layers */
    private _scene;
    /** Flag indicating if the view needs to be re-rendered */
    private _isDirty;
    /** Flag indicating the camera moved and must redraw even when content is clean. */
    private _cameraDirty;
    /** Performance monitoring statistics display */
    private _stats;
    /** Map of missing raster images during rendering */
    private _missedImages;
    /** The number of entities waiting for processing */
    private _numOfEntitiesToProcess;
    /** CSS2D renderer for HTML transient overlays */
    private _css2dRenderer;
    /**
     * Block table record ids of layouts whose entities are currently being
     * batch-converted into the scene. Used by
     * {@link AcTrView2d.loadLayoutEntitiesIfNeeded} to guard against
     * re-entrant calls before the convert drain flips
     * `AcTrLayout.isLoaded` to `true`, which would otherwise duplicate
     * entities when the same layout tab is clicked twice in quick succession.
     */
    private _loadingLayouts;
    /**
     * Block table record ids of layouts that have already received an
     * initial zoom-to-fit. Used by the `layoutSwitched` handler to apply
     * the auto-zoom **only on the first user visit** to each layout, and
     * to preserve the camera state on subsequent visits (matches AutoCAD's
     * per-tab view persistence).
     *
     * Cannot be inferred from `_layoutViewManager.has(btrId)` because
     * `addLayout` pre-creates an `AcTrLayoutView` for every layout in the
     * DWG at document load time — by the time the user clicks a layout
     * tab the view already exists, so "first existence of view" is
     * always false. This set tracks the orthogonal question "has the user
     * actually focused on this layout before?".
     *
     * Marked from two entry points:
     *  - `onAfterOpenDocument` (via `markLayoutAsInitialized`): the
     *    document's startup layout is initialized externally, so we don't
     *    auto-zoom again when the user clicks back to it.
     *  - `layoutSwitched` handler: after the first user-driven switch
     *    completes its initial zoom-to-fit.
     */
    private _initializedLayouts;
    /**
     * Layouts already framed by `AcApDocManager.onAfterOpenDocument` before a
     * first-visit async zoom runs. Suppresses redundant `applyInitialZoom` /
     * `zoomToFitDrawing(..., layoutBtrId)` callbacks that would override the
     * application layer's initial camera when startup and layout-switch events
     * race during document open.
     */
    private _externallyFramedLayouts;
    /** Progressive camera framing while entities batch-convert at document open. */
    private readonly _progressiveOpenFit;
    /**
     * Monotonic token for the current async zoom-to-fit request. A DWG can
     * continue dispatching layers/entities after `onAfterOpenDocument` returns,
     * so an early empty-scene fit must remain pending until the active layout
     * actually has drawable bounds.
     */
    private _fitRequestId;
    /** Timer used to retry a fit while parser/layout events are still arriving. */
    private _fitRetryTimer;
    /** Entity display policy for layer-aware conversion skipping. */
    private readonly _entityDisplay;
    /** Layer appearance sync for style-table changes and text refresh. */
    private readonly _layerAppearance;
    /** INSERT layer-0 inheritance material remapping. */
    private readonly _inheritedLayerMaterialMapper;
    /**
     * Layer names with an in-flight {@link convertMissingEntitiesOnLayer} pass.
     *
     * {@link updateLayer} triggers that conversion fire-and-forget when a layer
     * becomes visible again. Rapid or repeated layer-on events for the same name
     * would otherwise start parallel {@link batchConvert} runs over the same
     * pending entities. `hasEntity` prevents duplicate scene entries, but not the
     * wasted conversion work — this set skips re-entry until the current pass ends.
     */
    private readonly _convertingLayers;
    /**
     * Entities can be streamed by the DWG converter before their layer-table
     * records reach the view. Keep those source entities until addLayer() has
     * created the corresponding scene layer instead of losing them after the
     * first failed conversion attempt.
     *
     * If the layer never arrives (DXF/DWG 缺层定义), {@link releaseOrphanPendingEntities}
     * synthesizes a default layer so INSERT/几何不会永久假缺失（P1.7 / G2）。
     */
    private readonly _pendingEntitiesByLayer;
    /**
     * True while a document open is in flight (onBefore→onAfter release).
     * During open, missing scene layers stay pending so late layerAppended can
     * flush with the real layer record; after open, orphans are materialized.
     */
    private _documentOpenActive;
    /**
     * When true, entity conversion during document open yields cooperatively so
     * geometry paints incrementally while the open overlay is still visible.
     */
    private _progressiveRendering;
    /**
     * Serial convert queue for progressive opens. Chunks from `entityAppended`
     * enqueue here and a single drain loop runs {@link batchConvert}, so scene
     * convert overlaps ENTITY flush instead of waiting for a post-open
     * `setTimeout` storm after the loading overlay hides.
     */
    private _convertQueue;
    /** In-flight progressive convert drain; shared so awaiters wait for the queue. */
    private _convertDrainPromise;
    /**
     * Serializes renderer-backed conversion passes. The renderer's direct
     * primitive capture is stateful, so concurrent batchConvert calls can make a
     * nested INSERT/table draw return an empty placeholder.
     */
    private _batchConvertChain;
    /**
     * Bumped by {@link clear} so an in-flight {@link batchConvert} abandons
     * scene writes and counter updates after the view has been reset for a new
     * document open.
     */
    private _convertEpoch;
    /** Last time progressive open marked the canvas dirty for paint. */
    private _lastProgressivePaintAt;
    /** Mid-open WebGL paints while progressive convert was still running. */
    private _progressivePaintCount;
    /** Cooperative yields taken inside progressive {@link batchConvert}. */
    private _progressiveYieldCount;
    /**
     * In-flight glyph/group geometry jobs that await fonts via asyncDraw.
     * Counted separately so linework convert can continue while text waits.
     */
    private _pendingGeometryJobs;
    /** Grip point display and drag editing (Write mode only). */
    private _gripManager;
    /** Global keyboard shortcuts for the view (undo/redo, erase, etc.). */
    private _keyHandler;
    /**
     * Wall-time between cooperative yields during progressive open (ms).
     * Kept relatively large so convert throughput stays close to the
     * non-progressive path; smaller budgets made open 2–3× slower.
     */
    private static readonly PROGRESSIVE_OPEN_YIELD_BUDGET_MS;
    /**
     * Minimum interval between progressive mid-open paints (ms).
     * Full-scene WebGL paints dominate open wall time on large drawings;
     * paint much less often than we yield.
     */
    private static readonly PROGRESSIVE_OPEN_PAINT_INTERVAL_MS;
    /**
     * Creates a new 2D CAD viewer instance.
     *
     * @param options - Configuration options for the viewer
     * @param options.container - Optional HTML container element. If not provided, a new container will be created
     * @param options.calculateSizeCallback - Optional callback function to calculate canvas size on window resize
     * @param options.background - Optional background color as hex number (default: 0x000000)
     */
    constructor(options?: AcTrView2dOptions);
    private getPointerSelectionAction;
    /**
     * Initializes the viewer after renderer and camera are created.
     *
     * This method sets up the initial cursor and can be overridden by child classes
     * to add custom initialization logic.
     *
     * @protected
     */
    initialize(): void;
    /**
     * Gets the current view mode (selection or pan).
     *
     * @returns The current view mode
     * @inheritdoc
     */
    get mode(): AcEdViewMode;
    /**
     * Sets the view mode (selection or pan).
     *
     * @param value - The view mode to set
     */
    set mode(value: AcEdViewMode);
    /**
     * Gets the Three.js renderer wrapper used for CAD rendering.
     *
     * @returns The renderer instance
     */
    get renderer(): AcTrRenderer;
    /** Grip point manager for the view (Write mode only). */
    get gripManager(): AcEdGripManager;
    /**
     * Gets whether the view needs to be re-rendered.
     *
     * @returns True if the view is dirty and needs re-rendering
     */
    get isDirty(): boolean;
    /**
     * True while batch conversion or deferred glyph/group geometry is still
     * running.
     *
     * Parsing can report 100% before this reaches zero; callers opening files
     * should wait on this (as {@link zoomToFitDrawing} does) before hiding
     * progress UI or assuming the canvas is ready.
     */
    get isProcessingEntities(): boolean;
    /**
     * Whether entity conversion during document open is deferred for progressive display.
     */
    get progressiveRendering(): boolean;
    set progressiveRendering(value: boolean);
    /**
     * Progressive-open counters for OPENPROF / palette (paints while converting,
     * cooperative yields). Reset when progressive mode is enabled for an open.
     */
    get progressiveOpenStats(): {
        paintCount: number;
        yieldCount: number;
    };
    private resetProgressiveOpenStats;
    /**
     * Enables progressive camera framing while entities are batch-converted at
     * document open. Pair with {@link zoomToFitDrawing} for the final accurate fit.
     */
    beginProgressiveOpenFit(): void;
    /**
     * Disables progressive open framing after the final zoom-to-fit runs.
     */
    endProgressiveOpenFit(): void;
    /**
     * Marks the start of a document open so missing-layer entities stay pending
     * until real layer-table records arrive (or open completes).
     */
    beginDocumentOpen(): void;
    /**
     * For layers that never reached the scene after open (or after interactive
     * edits), create a default layer record / scene bucket and flush pending
     * entities. Returns how many source entities were released for conversion.
     *
     * This is a pipeline capability fix (缺层假缺失), not a visual nudge.
     */
    releaseOrphanPendingEntities(): number;
    /**
     * Sets whether the view needs to be re-rendered.
     *
     * @param value - True to mark the view as needing re-rendering
     */
    set isDirty(value: boolean);
    /**
     * Gets information about missing data during rendering (fonts, images, xrefs).
     *
     * @returns Object containing maps of missing fonts/images and unresolved xrefs
     */
    get missedData(): {
        fonts: Record<string, number>;
        images: Map<string, string>;
        xrefs: {
            name: string;
            pathName: string;
            isOverlay: boolean;
        }[];
    };
    private collectUnresolvedXrefs;
    get center(): AcGePoint2d;
    set center(value: AcGePoint2d);
    /**
     * Gets the background color of the view.
     *
     * The color is represented as a 24-bit hexadecimal RGB number, e.g.,
     * `0x000000` for black.
     */
    get backgroundColor(): number;
    /**
     * Sets the background color of the view.
     *
     * @param value - The background color as a 24-bit hexadecimal RGB number
     */
    set backgroundColor(value: number);
    /**
     * Applies canvas background colour from layout background sysvars or explicit
     * API calls. Also refreshes ACI-7 foreground inversion via the style
     * manager. Does not touch `COLORTHEME` / UI chrome.
     */
    private applyCanvasBackground;
    /**
     * Rebuilds byLayer materials on ACI-7 (foreground) layers after a canvas
     * background change.
     *
     * The scene traversal above only reaches entity wrappers that still expose
     * `refreshTextMaterials` — but `AcTrBatchedGroup.addEntity` flattens glyph
     * entities into cloned drawable subtrees at add time, so for already-batched
     * layouts it matches nothing and ACI-7 byLayer text kept its build-time
     * colour (white text on a white canvas, #464). Entity-level ACI-7 materials
     * are foreground-tracked and repainted by the style manager, but byLayer
     * materials on an ACI-7 layer were created before the manager knew the
     * layer colour and are not. Re-running the live layer sync — the same path
     * a layer-table colour edit uses, which the #464 workaround exploited —
     * rebuilds them against the background set just above, with foreground
     * tracking attached for subsequent switches.
     */
    private resyncForegroundLayersForBackground;
    private isModelSpaceLayout;
    /**
     * Binds the active drawing database on the renderer draw context.
     *
     * Called before document read so layer-table traits are available while layers
     * are appended during open, and again after open to refresh display sysvars.
     */
    bindDrawDatabase(database: AcDbDatabase | undefined): void;
    /**
     * Re-reads layout background sysvars from the active database. Called after
     * a document is opened so DWG-stored values take effect.
     */
    syncDisplaySysVars(database: AcDbDatabase): void;
    /**
     * Converts and renders model-space entities from a standalone, independently
     * parsed database (an overlay/reference drawing) into a dedicated
     * {@link AcTrLayout} added directly to the THREE scene.
     *
     * The returned layout is intentionally **not** registered in
     * {@link AcTrScene}'s owner-id-keyed layout map, so it never participates in
     * layout-tab switching, the primary document's layer table/panel, undo
     * stack, or selection set. Toggle visibility via the returned layout's
     * `visible` property, and tear it down by removing `internalObject` from
     * `cadScene.internalScene` and calling `clear()`.
     *
     * Scope: draws top-level geometry, text, hatch, and block-reference
     * (INSERT) entities, including entities that expand to multi-layer groups
     * (dimensions, tables). A multi-layer group stays bucketed under its
     * INSERT's layer — overlay layers are display-only, so per-fragment layer
     * re-parenting (see `handleGroup`) is intentionally not replicated here.
     * Viewports are not supported for overlays and are skipped.
     *
     * @param overlayDb - Input a database parsed independently of the active
     * document (e.g. via `new AcDbDatabase().read(...)`).
     * @returns The layout containing the converted overlay entities.
     */
    addOverlayEntities(overlayDb: AcDbDatabase): Promise<AcTrLayout>;
    /**
     * Re-apply canvas background after a layout tab switch using the sysvar for
     * the newly active layout (model or paper space).
     */
    private refreshCanvasBackgroundForActiveLayout;
    /**
     * The block table record id of the model space
     */
    get modelSpaceBtrId(): AcDbObjectId;
    set modelSpaceBtrId(value: AcDbObjectId);
    /**
     * The block table record id associated with the active layout
     */
    get activeLayoutBtrId(): string;
    set activeLayoutBtrId(value: string);
    /**
     * The active layout view
     */
    get activeLayoutView(): AcTrLayoutView;
    /**
     * The statistics of the current scene
     */
    get stats(): import("./AcTrScene").AcTrSceneStats;
    /**
     * CAD scene graph used for rendering and HTML export.
     */
    get cadScene(): AcTrScene;
    /**
     * Converts every drawable entity into the scene before offline export.
     *
     * Interactive viewing skips off/frozen layers for performance; HTML snapshots
     * store layer visibility separately and need full geometry so the exported
     * layer panel can toggle layers on later.
     *
     * Converted geometry remains in the live scene after this call completes.
     */
    ensureEntitiesConvertedForExport(options?: {
        includeInvisibleLayers?: boolean;
    }): Promise<void>;
    /**
     * The internal THREE scene used by this view.
     */
    get internalScene(): THREE.Scene;
    /**
     * The HTML transient elements manager for placing overlays anchored to world coordinates.
     */
    get htmlTransientManager(): AcTrHtmlTransientManager;
    /**
     * The internal THREE camera used by current active layout.
     */
    get internalCamera(): THREE.OrthographicCamera;
    /**
     * Sets global ltscale
     */
    set ltscale(scale: number);
    /**
     * Sets global celtscale
     */
    set celtscale(scale: number);
    /**
     * @inheritdoc
     */
    screenToWorld(point: AcGePoint2dLike): AcGePoint2d;
    /**
     * @inheritdoc
     */
    worldToScreen(point: AcGePoint2dLike): AcGePoint2d;
    /**
     * @inheritdoc
     */
    zoomTo(box: AcGeBox2d, margin?: number): void;
    /**
     * Re-render points with latest point style settings
     * @param displayMode Input display mode of points
     */
    rerenderPoints(displayMode: number): void;
    /**
     * @inheritdoc
     */
    zoomToFitDrawing(timeout?: number, layoutBtrId?: AcDbObjectId): void;
    /**
     * @inheritdoc
     */
    zoomToFitLayer(layerName: string): boolean;
    /**
     * @inheritdoc
     */
    flyTo(point: AcGePoint2dLike, scale: number): void;
    private openPickedEntityEditor;
    /**
     * Resolves an attributed INSERT from a picked block reference or attribute.
     */
    private resolveAttributedBlockReference;
    private editMTextEntity;
    private cleanMTextContents;
    private resolveMTextEditorWidth;
    private resolveMTextEditorTextHeight;
    private pixelsToWorldY;
    private getMTextToolbarFontFamilies;
    /**
     * @inheritdoc
     *
     * In **paper space** layouts the selection pipeline supports
     * "drill-through": clicks inside a viewport rectangle resolve against
     * the model-space entities that are visually rendered through that
     * viewport, rather than picking the viewport's border. Clicks **near**
     * the border still pick the `AcDbViewport` entity itself so the user
     * can grip, move, lock or delete the viewport.
     *
     * This mirrors AutoCAD **web** behaviour (single-click selection of
     * model content through the viewport). The desktop ARX behaviour
     * (explicit MSPACE/PSPACE modes, CVPORT system variable, double-click
     * to enter mspace) is a separate, larger feature — tracked in
     * `.claude/plans/next_14_viewports_full.md` PR-γ Option A. We
     * intentionally do **not** implement it here.
     *
     * The border vs interior decision uses a tolerance derived from
     * `selectionBoxSize` (the same pixel-sized hit radius used elsewhere
     * in pick) converted to paper-space WCS via `pointToBox`. This keeps
     * the gesture consistent with how other entity edges behave — you
     * don't have to land pixel-perfect on the viewport line to grab it.
     */
    pick(point?: AcGePoint2dLike, hitRadius?: number, pickOneOnly?: boolean): AcEdSpatialQueryResultItemEx[];
    /**
     * Resolves hits against the model-space layout for each viewport the
     * click drills through. Appends the matches into `results` (caller
     * sorts/dedups). Kept private and separate from `pick` so the main
     * pick path stays a single straight read.
     *
     * Each viewport gets its own raycaster shot (using the viewport view's
     * own camera, which is zoomed to `viewport.viewBox` in model WCS), so
     * a click that lands in overlapping viewports correctly resolves
     * against each viewport's particular model framing.
     *
     * `pickThroughViewports` does NOT consult the active (paper) layout's
     * spatial index — that work is already done by the caller. It only
     * adds model-space results that would otherwise be invisible to the
     * paper-space pick.
     */
    private pickThroughViewports;
    /**
     * @inheritdoc
     */
    search(box: AcGeBox2d | AcGeBox3d, options?: AcTrSpatialSearchOptions): AcEdSpatialQueryResultItemEx[];
    /**
     * @inheritdoc
     */
    select(point?: AcGePoint2dLike): void;
    /**
     * @inheritdoc
     */
    selectByBox(box: AcGeBox2d): void;
    /**
     * @inheritdoc
     */
    addLayer(layer: AcDbLayerTableRecord): void;
    /**
     * @inheritdoc
     */
    updateLayer(layer: AcDbLayerTableRecord, changes: Partial<AcDbLayerTableRecordAttrs>): void;
    /**
     * Add the specified transient entity or entities into this view
     * @param entity Input one or multiple transient entities
     */
    addTransientEntity(entity: AcDbEntity | AcDbEntity[]): void;
    /**
     * Remove the specified transient entity from this view
     * @param objectId Input the object id of the transient entity to remove
     */
    removeTransientEntity(objectId: AcDbObjectId): void;
    /**
     * @inheritdoc
     */
    canCreateEntityPreview(entityIds: AcDbObjectId[]): boolean;
    /**
     * @inheritdoc
     */
    createEntityPreview(entityIds: AcDbObjectId[]): string | null;
    /**
     * @inheritdoc
     */
    updateEntityPreview(handleId: string, matrix: AcGeMatrix3d): void;
    /**
     * @inheritdoc
     */
    removeEntityPreview(handleId: string): void;
    /**
     * @inheritdoc
     */
    updateTransientPreviewTransforms(transforms: ReadonlyArray<{
        objectId: AcDbObjectId;
        matrix: AcGeMatrix3d;
    }>): void;
    /**
     * @inheritdoc
     */
    addEntity(entity: AcDbEntity | AcDbEntity[]): void;
    /**
     * @inheritdoc
     */
    removeEntity(entity: AcDbEntity | AcDbEntity[]): void;
    /**
     * @inheritdoc
     */
    hasEntity(objectId: AcDbObjectId): boolean;
    /**
     * @inheritdoc
     */
    getEntityVisible(objectId: AcDbObjectId): boolean | undefined;
    /**
     * Updates entity visibility without rebuilding batched geometry.
     */
    updateEntityVisibility(entity: AcDbEntity): boolean;
    /**
     * Updates scene visibility for one entity without changing the database.
     */
    setEntitySceneVisible(objectId: AcDbObjectId, visible: boolean): boolean;
    /**
     * Reapplies session-only hidden state after an entity enters the scene.
     */
    private applySessionHiddenObjectState;
    /**
     * Rebuilds scene geometry for entities whose shape or styling changed.
     *
     * Pure translations should use {@link translateEntity} instead.
     *
     * Attribute entities are drawn as part of their owning INSERT, so attribute
     * edits are remapped to the parent {@link AcDbBlockReference} before the
     * scene is updated.
     */
    updateEntity(entity: AcDbEntity | AcDbEntity[]): void;
    /**
     * Maps entities that are not independently drawn in the scene to the
     * drawable entity that must be rebuilt (for example ATTRIB → INSERT).
     */
    private resolveSceneUpdateEntities;
    /**
     * @inheritdoc
     */
    addLayout(layout: AcDbLayout): void;
    /**
     * Marks a layout as already framed by an external caller (typically
     * `AcApDocManager.onAfterOpenDocument`, which zooms the startup
     * layout right after parsing). Subsequent first-visit async zoom
     * callbacks (`applyInitialZoom`, `zoomToFitDrawing(..., layoutBtrId)`)
     * for this btrId are suppressed so they do not override the
     * application layer's initial camera.
     *
     * This is the public counterpart of the `_initializedLayouts` set —
     * exposed so the application layer can stay in sync with the view's
     * notion of "which layouts have been framed already" without
     * needing access to private state.
     */
    markLayoutAsInitialized(layoutBtrId: AcDbObjectId): void;
    /**
     * Resolves the 2D box to frame for the active layout once entities are
     * converted. Uses {@link AcTrScene.box}, which is derived from batch geometry.
     */
    private resolveLayoutFitBox;
    /**
     * Applies the initial zoom-to-fit for a layout the user just switched
     * into for the first time. Picks the best available "what should the
     * camera frame?" signal in this order:
     *
     * 1. **`AcDbLayout.limits`** (LIMMIN/LIMMAX) — only when it actually
     *    contains the layout's viewports. Many real DWGs ship with garbage
     *    limits (e.g. `(0,0)-(12,9)` from a legacy template setup) that
     *    don't reflect the actual paper sheet. We reject those by
     *    checking containment against `viewportsBoundingBox`.
     *
     * 2. **`AcTrLayoutView.viewportsBoundingBox`** — bounding box of all
     *    real user viewports in the layout. In production sheets viewports
     *    typically span 70-90% of the paper, so this is a great proxy for
     *    the printable area and (crucially) ignores outliers like title
     *    blocks authored in a different unit/scale.
     *
     * 3. **`AcDbLayout.extents`** — the layout's own EXTMIN/EXTMAX, if
     *    populated. Many parsers leave this empty (we've seen `(0,0)-(0,0)`),
     *    so it sits below the viewport-based heuristic.
     *
     * 4. **`resolveLayoutFitBox`** (entity extents from batch geometry) —
     *    last-resort fallback for layouts with no viewports and no
     *    sensible limits/extents (e.g. a freshly created empty paper).
     *    Vulnerable to scale-mismatch outliers, but better than no zoom.
     *
     * **Critically, this runs through `AcEdConditionWaiter`**: at the
     * moment `layoutSwitched` fires, the layout's entities (including its
     * `AcDbViewport`s) have not yet been batch-converted into the scene
     * — `loadLayoutEntitiesIfNeeded` chunked-converts via the progressive
     * convert queue (or direct `batchConvert`).
     * Without the waiter, `viewportsBoundingBox` returns undefined and
     * the strategy degrades into (1) zooming to garbage `limits`, or
     * (4) zooming to an empty scene box. The waiter polls
     * {@link isProcessingEntities} (convert queue + deferred glyph jobs)
     * and only fires the heuristic once conversion and text geometry finish.
     */
    private applyInitialZoom;
    /**
     * @inheritdoc
     */
    clear(): void;
    /**
     * Cancels a fit belonging to a previous document/open request.
     *
     * The token is checked by the retry callback, so clearing a view cannot
     * allow a late timer from the previous DWG to move the new document camera.
     */
    private cancelPendingFit;
    /**
     * Drains the progressive convert queue on a single serial worker so ENTITY
     * flush chunks can enqueue while conversion overlaps the loading overlay.
     *
     * Concurrent callers share the same promise; if more entities are queued
     * after a drain finishes, a follow-up drain is started.
     */
    private drainConvertQueue;
    /**
     * Marks the canvas dirty for progressive open, throttled to avoid painting
     * on every entity (which dominated total open time).
     */
    private markProgressiveDirty;
    /**
     * @inheritdoc
     */
    highlight(ids: AcDbObjectId[]): void;
    /**
     * @inheritdoc
     */
    unhighlight(ids: AcDbObjectId[]): void;
    stopAnimationLoop(): void;
    /**
     * @inheritdoc
     */
    onHover(id: AcDbObjectId): void;
    /**
     * @inheritdoc
     */
    onUnhover(id: AcDbObjectId): void;
    protected createScene(): AcTrScene;
    private createStats;
    protected onWindowResize(): void;
    private animate;
    private startAnimationLoop;
    /**
     * Create the layout view with the specified block table record id.
     * @param layoutBtrId Input the block table record id associated with the layout view.
     */
    private createLayoutViewIfNeeded;
    /**
     * Load entities from the specified layout if they haven't been loaded yet.
     * This ensures that when switching to a layout, all its entities are available for rendering.
     *
     * Two non-obvious invariants are enforced here:
     *
     * 1. The layout is looked up by `layoutBtrId` (the argument), not by
     *    `this._scene.activeLayout`. The active layout reference happens to
     *    match in the current `layoutSwitched` handler call site, but relying
     *    on it would silently miss layouts that are pre-loaded ahead of
     *    becoming active (e.g. background prefetch).
     * 2. The `_loadingLayouts` guard prevents re-entrance while the
     *    convert drain is still in flight. Without it,
     *    clicking the same layout tab twice in quick succession (or
     *    `layoutSwitched` firing twice during the async window) would iterate
     *    the block table record again and duplicate every entity in the
     *    layout — visible as ghosted overdraw and double the spatial-index
     *    weight.
     *
     * @param layoutBtrId Input the block table record id of the layout
     */
    private loadLayoutEntitiesIfNeeded;
    /**
     * Show or hide stats component
     * @param show If it is true, show stats component. Otherwise, hide stats component.
     * Default value is false.
     */
    private toggleStatsVisibility;
    private toLayerInfo;
    private resolveLayerInfo;
    /**
     * Converts entities on the given layer that were skipped while the layer was
     * off/frozen and therefore are not yet present in the scene.
     */
    private convertMissingEntitiesOnLayer;
    private drawEntity;
    /**
     * ODA's ACAD2010 DXF output can contain the same cell value twice in the
     * ACAD_TABLE payload while the table's anonymous *T block contains the
     * authored MTEXT only once. The regular table renderer uses the payload,
     * so labels such as "型号" are displayed as "型号型号".
     *
     * Only collapse an exact repeated half when that half is independently
     * present in the anonymous block. This keeps legitimate repeated text
     * untouched and makes the repair specific to the ODA representation.
     */
    private normalizeWebCadOdaDuplicateTableCellText;
    private webcadPlainEntityText;
    private webcadNormalizeText;
    /**
     * Finishes geometry for a converted entity.
     *
     * Glyph entities and block groups use {@link AcTrEntity.asyncDraw} so
     * {@link FontManager.awaitFontsBeforeDraw} can wait for fonts without
     * relying on a full-scene regen. Other entities keep the sync finalize path.
     */
    private finishEntityGeometry;
    private needsDeferredFontGeometry;
    private groupHasPendingGlyphGeometry;
    /**
     * Runs glyph/group geometry finalize off the main convert loop so other
     * entities keep converting while fonts download.
     */
    private enqueueDeferredGeometry;
    /**
     * Waits until side-pool glyph/group jobs for the current convert epoch finish.
     * Used by entity updates that must highlight after text is in the scene.
     */
    private waitUntilDeferredGeometryIdle;
    /**
     * Walks the given block table record once and creates one
     * `AcTrViewportView` for every real `AcDbViewport` entity it finds
     * (skipping the default paper-space viewport that is filtered
     * everywhere else by `AcTrViewportView.isDefaultPaperSpaceViewport`).
     *
     * This is the recovery pass for paper-space layouts whose viewport
     * entities reached `batchConvert` before the `AcTrLayoutView` was
     * created — those entities were drawn and added to the scene, but
     * the viewport-view creation step silently no-oped (lookup returned
     * undefined). Without this recovery, paper-space viewports would not
     * get scissors and the layout would render incorrectly. See the
     * call site in `loadLayoutEntitiesIfNeeded` for the full context.
     *
     * Cheap operation: only AcDbViewport entities are inspected; for a
     * typical sheet that's a handful of entities even on 5000-entity
     * paper layouts.
     */
    private ensureViewportViews;
    /**
     * Converts the specified database entities to three entities
     * @param entities - The database entities
     * @returns The converted three entities
     */
    private enqueueBatchConvert;
    private batchConvert;
    private entityLayerName;
    private queuePendingEntity;
    private flushPendingEntitiesForLayer;
    private resolveDrawDatabase;
    /**
     * Ensures a scene layer exists for an orphan pending bucket, then flushes.
     * Prefer syncing an existing DB record; otherwise synthesize a default layer
     * (ACI-7 / Continuous) so conversion can proceed.
     */
    private materializeOrphanLayer;
    /**
     * Rebuilds block-reference child boxes and aligns aggregate {@link AcTrGroup.wcsBbox}
     * with their union before spatial-index registration.
     */
    private syncGroupSpatialBoundsForIndexing;
    private handleGroup;
    private decreaseNumOfEntitiesToProcess;
}
//# sourceMappingURL=AcTrView2d.d.ts.map