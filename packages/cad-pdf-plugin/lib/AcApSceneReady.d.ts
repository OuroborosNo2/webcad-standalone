/** Scene-outline export must wait for deferred glyph jobs, not a fixed delay. */
export declare function waitForPdfSceneReady(view: {
    isProcessingEntities: boolean;
    cadScene: {
        activeLayout: unknown;
    };
}, timeoutMs?: number, pollMs?: number): Promise<void>;
//# sourceMappingURL=AcApSceneReady.d.ts.map