import type { MTextData, TextStyle } from '@mlightcad/mtext-renderer';
import type { Object3D } from 'three';
/** Works on both worker-reconstructed and main-thread SHX glyph trees. */
export declare function hasStrokeGlyphs(rendered: Object3D): boolean;
/** Keep spaced Chinese field labels in one bigfont metric system. */
export declare function chineseLabelDisplayStyle(data: MTextData, style: TextStyle): TextStyle;
/** SHX uses a stroke baseline; only mesh fonts need the legacy half-cell shift. */
export declare function nativeTextBaselineOffset(data: MTextData, isShx: boolean): number;
//# sourceMappingURL=AcTrTextBaseline.d.ts.map