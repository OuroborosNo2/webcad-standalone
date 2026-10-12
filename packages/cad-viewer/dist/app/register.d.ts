export declare const registerCmds: () => void;
export declare const registerDialogs: () => void;
export declare const registerMTextColorPicker: () => void;
/**
 * Registers lazy plugins that load on first use of their trigger commands.
 *
 * Currently registers the PDF plugin (`cpdf`, `ipdf`), the HTML export
 * plugin (`-chtml`), the SVG export plugin (`csvg`), and optionally the CAD
 * Agent plugin (`agent`) when `@mlightcad/cad-agent-plugin` is installed.
 * Safe to call multiple times; registration is checked against the current
 * plugin manager so recreated viewers still receive lazy plugin triggers.
 */
export declare const registerLazyPlugins: () => void;
//# sourceMappingURL=register.d.ts.map