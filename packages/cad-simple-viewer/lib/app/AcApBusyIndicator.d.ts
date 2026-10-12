/**
 * Reference-counted busy overlay for long-running application operations.
 *
 * Used by commands and plugins during blocking work such as export or conversion.
 * Emits {@link eventBus} `busy-indicator` events so host UI can stay in sync.
 */
export declare class AcApBusyIndicator {
    private readonly _progress;
    private _refCount;
    private _message;
    /**
     * @param host - Element that receives the overlay (typically canvas or viewer shell)
     */
    constructor(host: HTMLElement);
    /**
     * Shows the busy overlay, optionally with a message.
     *
     * Nested calls increment an internal reference count; the overlay stays visible
     * until the outermost matching {@link hide} runs.
     */
    show(message?: string): void;
    /**
     * Hides the busy overlay started by {@link show}.
     *
     * No-op when the reference count is already zero.
     */
    hide(): void;
    /**
     * Updates the message on the active busy overlay.
     */
    setMessage(message: string): void;
    /**
     * Runs {@link work} while the busy overlay is visible.
     *
     * Yields to the browser after {@link show} so the overlay can paint before
     * synchronous work blocks the main thread.
     */
    withBusyIndicator<T>(work: () => T | Promise<T>, message?: string): Promise<T>;
    private emitEvent;
}
//# sourceMappingURL=AcApBusyIndicator.d.ts.map