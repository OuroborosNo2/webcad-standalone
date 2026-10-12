import type { TextStyle } from '@mlightcad/mtext-renderer';
/** An exported filename alias is not a different typeface. Resolve only the
 * audited alias when the STYLE's embedded family confirms its identity.
 * Return a display copy; do not rewrite STYLE records in the saved drawing.
 */
export declare function resolveCadFontAlias(style: TextStyle): TextStyle;
//# sourceMappingURL=AcTrCadFontAlias.d.ts.map