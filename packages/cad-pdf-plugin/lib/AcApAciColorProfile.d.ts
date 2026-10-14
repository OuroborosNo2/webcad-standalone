/**
 * AutoCAD Color Index (ACI) → RGB table (indices 0–256), matching
 * `@mlightcad/common` AcCmColorUtil / DWG standard palette.
 * Index 0 = ByBlock, 256 = ByLayer sentinel (kept for table shape).
 */
export declare const AUTO_CAD_COLOR_INDEX: readonly number[];
/** Scene PDF colour profile for W16 (ACI ↔ AutoCAD/ODA paper). */
export type ScenePdfColorProfile = 'raw' | 'autocad';
export declare function isNearWhiteRgb(value: number): boolean;
/** Exact ACI index for an RGB, or undefined if not a palette entry. */
export declare function aciIndexForRgb(rgb: number): number | undefined;
/** Nearest ACI palette RGB (indices 1–255) by squared Euclidean distance. */
export declare function snapRgbToAutocadAci(rgb: number): number;
/**
 * Map a scene batch colour for white-paper PDF under `colorProfile=autocad`.
 *
 * - Paper rule (AutoCAD ACI 7 / white): near-white linework → black.
 * - Exact ACI palette entries stay unchanged (same table as AcCmColorUtil).
 * - Other RGB (truecolor / black) kept as-is — do not crush 0x000000 onto
 *   the nearest grey ACI entry.
 * - Optional near-miss snap (±3/channel) repairs viewer float/gamma drift
 *   toward the documented ACI→RGB table without rewriting truecolors.
 */
export declare function applyAutocadPaperColor(value: number): number;
//# sourceMappingURL=AcApAciColorProfile.d.ts.map