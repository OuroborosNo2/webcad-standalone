import { AcDbProgressdEventArgs } from '@mlightcad/data-model';
/**
 * Manages the open-file progress overlay and normalized progress events.
 *
 * Listens to database open progress callbacks (wired by {@link AcApDocManager}),
 * normalizes monotonic percentages, updates the canvas overlay, and emits
 * `open-file-progress` on the global event bus.
 *
 * Overlay DOM updates are deduplicated: `show()` runs once per open, and
 * `setMessage` only when the localized stage text changes. Progress events
 * still emit on every callback so listeners see fine-grained percentages.
 *
 * When progressive scene convert is still draining after CONVERSION `END`,
 * the overlay stays up (see-through) until {@link setSceneBusyGate} reports
 * idle so geometry can appear under the spinner.
 */
export declare class AcApOpenFileProgressController {
    private readonly _progress;
    private _peak;
    private _stage?;
    private _overlayVisible;
    private _lastMessage;
    private _seeThrough;
    private _sceneBusyGate?;
    private _holdPollId?;
    private static readonly OVERLAY_DEFAULT;
    private static readonly OVERLAY_SEE_THROUGH;
    /**
     * @param host - Canvas container that receives the progress overlay
     */
    constructor(host: HTMLElement);
    /**
     * When true, uses a lighter overlay so progressive geometry is visible
     * under the spinner during open.
     */
    setSeeThroughOverlay(enabled: boolean): void;
    /**
     * Gate that returns true while the view still has entities to convert.
     * Used to keep the overlay until progressive scene convert finishes.
     */
    setSceneBusyGate(gate: (() => boolean) | undefined): void;
    /**
     * Resets tracked progress for a new open operation.
     */
    reset(): void;
    /**
     * Shows the open-file overlay immediately and yields so it can paint before
     * main-thread DXF parse work blocks the UI (native converter path).
     */
    beginOpen(database: AcDbProgressdEventArgs['database']): Promise<void>;
    /**
     * Normalizes progress, emits `open-file-progress`, and updates the overlay.
     *
     * @returns Normalized progress payload (monotonic percentage)
     */
    handle(data: AcDbProgressdEventArgs): AcDbProgressdEventArgs;
    /**
     * Returns monotonic open-file progress for UI display.
     *
     * Entity conversion reports 0–100% within the ENTITY sub-stage while the
     * pipeline accumulator is still ~33%; sub-stage END callbacks can therefore
     * briefly report a lower percentage after IN-PROGRESS already reached 100%.
     */
    private normalize;
    private resolveMessage;
    private updateOverlay;
    private holdUntilSceneIdle;
    private hideAndReset;
    private clearHoldPoll;
}
//# sourceMappingURL=AcApOpenFileProgressController.d.ts.map