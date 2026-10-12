import type { FontInfo } from '@mlightcad/mtext-renderer';
/** Font metadata from the mtext-renderer font repository. */
export type AcApFontInfo = FontInfo;
/** Per-load font breakdown for OPENPROF / diagnostics. */
export interface AcApFontLoadStats {
    fontCount: number;
    criticalFonts: string[];
    deferredFonts: string[];
    metaMs: number;
    criticalLoadMs: number;
    /**
     * Mesh/deferred load duration. `null` while a fire-and-forget deferred mesh
     * load is still in flight (see {@link AcApFontLoader.deferMeshFonts}); later
     * {@link getLastFontLoadStats} calls see the filled-in value.
     */
    deferredLoadMs: number | null;
    deferred: boolean;
    totalMs: number;
}
/** Returns timing from the most recent {@link AcApFontLoader.load} call. */
export declare function getLastFontLoadStats(): AcApFontLoadStats | null;
/**
 * Viewer-side font loader for explicit loads (default fonts, missing-font UI).
 *
 * Drawing open no longer collects or awaits fonts in data-model. Text entities
 * load faces on demand via {@link FontManager.lazyFontLoading}. This class is
 * still used for {@link AcApDocManager.loadFonts} /
 * {@link AcApDocManager.loadDefaultFonts}.
 *
 * Mesh/TTF/WOFF fonts (e.g. `simsun.woff`) are expensive to re-parse from
 * IndexedDB. When {@link deferMeshFonts} is true and a load mixes SHX with
 * mesh fonts, SHX is awaited first and mesh continues in the background.
 * Mesh-only loads always await so callers like
 * {@link AcApFontUtil.ensureDrawingFontLoaded} see a ready face.
 *
 * @example
 * ```typescript
 * const fontLoader = new AcApFontLoader();
 * await fontLoader.load(['Arial', 'SimSun']);
 * ```
 */
export declare class AcApFontLoader {
    /** Font loader in mtext-renderer */
    private _loader;
    /**
     * When true (default), mixed SHX+mesh {@link load} calls await only SHX;
     * mesh fonts continue in the background. Mesh-only loads still await.
     */
    deferMeshFonts: boolean;
    /** Serialize overlapping loads (init defaults vs UI loads) to avoid double-parse. */
    private _loadChain;
    /**
     * Creates a new font loader instance.
     */
    constructor();
    /**
     * Base URL to load fonts
     */
    get baseUrl(): string;
    set baseUrl(value: string);
    /**
     * Available fonts already fetched into the underlying loader cache.
     */
    get avaiableFonts(): AcApFontInfo[];
    /**
     * Fetches available font metadata from the font repository.
     */
    getAvaiableFonts(): Promise<AcApFontInfo[]>;
    /**
     * Loads the given font names. With {@link deferMeshFonts}, mixed SHX+mesh
     * loads await SHX first; mesh-only loads always await.
     */
    load(fontNames: string[]): Promise<void>;
    private loadInternal;
    private emitPartialFailures;
}
//# sourceMappingURL=AcApFontLoader.d.ts.map