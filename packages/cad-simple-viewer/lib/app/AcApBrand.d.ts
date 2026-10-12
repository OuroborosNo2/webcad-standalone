/**
 * Shared mlightcad brand assets and metadata for progress overlays and About UI.
 */
/** Cloud + "ML" mark matching the product logo (`currentColor`). */
export declare const MLIGHTCAD_ICON_SVG: string;
/** Public-facing brand / product name. */
export declare const MLIGHTCAD_BRAND_NAME = "mlightcad";
/** Marketing / demo site. */
export declare const MLIGHTCAD_WEBSITE_URL = "https://mlightcad.github.io/cad-viewer/";
/** API documentation site. */
export declare const MLIGHTCAD_DOCS_URL = "https://mlightcad.github.io/cad-viewer/docs/";
/** Source repository. */
export declare const MLIGHTCAD_REPO_URL = "https://github.com/mlightcad/cad-viewer";
/**
 * Creates the mlightcad logo icon element (no wordmark).
 *
 * @param options.className - Optional CSS class on the icon wrapper
 * @param options.size - CSS size for the icon (default `40px`)
 * @returns Detached icon element
 */
export declare function acapCreateMlightcadIcon(options?: {
    className?: string;
    size?: string;
}): HTMLElement;
/**
 * Creates a brand mark row: logo icon + wordmark text.
 *
 * @param options.className - Optional CSS class on the root element
 * @param options.iconSize - CSS size for the icon (default `40px`)
 * @returns Detached brand mark element
 */
export declare function acapCreateMlightcadBrandMark(options?: {
    className?: string;
    iconSize?: string;
}): HTMLElement;
//# sourceMappingURL=AcApBrand.d.ts.map