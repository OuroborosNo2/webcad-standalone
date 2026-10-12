import type { AcTrView2d } from '@mlightcad/cad-simple-viewer';
import type { AcExInitialViewMode, AcExViewerMode, AcExViewState } from './AcExSnapshotTypes';
/**
 * User-configurable options for HTML export (`-chtml`, dialog, and CLI).
 */
export interface AcApHtmlExportOptions {
    /**
     * When `true`, off/frozen layers are converted and written into the snapshot.
     * Defaults to `true` for backward compatibility with pre-option HTML export.
     */
    exportInvisibleLayers?: boolean;
    /**
     * Initial framing when the exported HTML is opened. Defaults to `'fit'`.
     */
    initialView?: AcExInitialViewMode;
    /**
     * Offline viewer capability profile. `'view'` omits OSNAP data and measurement
     * UI for a smaller, faster HTML file. Defaults to `'measure'`.
     */
    viewerMode?: AcExViewerMode;
}
/**
 * Resolves export options with package defaults.
 */
export declare function resolveAcApHtmlExportOptions(options?: AcApHtmlExportOptions): Required<AcApHtmlExportOptions>;
/**
 * Captures the active 2D view as camera state understood by the offline viewer.
 */
export declare function captureAcApHtmlViewState(view: AcTrView2d): AcExViewState;
//# sourceMappingURL=AcApHtmlExportOptions.d.ts.map