export type AcEdUiTheme = 'light' | 'dark';
export declare function applyUiTheme(theme: AcEdUiTheme, target?: HTMLElement): void;
/**
 * Resolves the active UI theme from a host element or the document.
 *
 * Lookup order:
 * 1. Nearest ancestor with `data-ml-ui-theme`
 * 2. `document.documentElement` attribute
 * 3. `html.dark` class (Element Plus / cad-viewer)
 * 4. Defaults to `'light'`
 *
 * @param from - Optional element to start ancestor walk from
 */
export declare function resolveUiTheme(from?: HTMLElement | null): AcEdUiTheme;
//# sourceMappingURL=AcEdUiTheme.d.ts.map