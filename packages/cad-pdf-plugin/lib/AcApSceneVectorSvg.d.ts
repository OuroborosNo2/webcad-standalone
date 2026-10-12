import type { AcExLineBatch, AcExMeshBatch } from '@mlightcad/cad-html-plugin';
/** Pure vector output from the same glyph geometry that was rendered on screen.
 * Text is deliberately outlined: no embedded-font relayout, whitespace loss,
 * or fallback-font substitution can move it during PDF conversion.
 */
export declare function sceneBatchesToSvg(lines: AcExLineBatch[], meshes: AcExMeshBatch[]): string;
//# sourceMappingURL=AcApSceneVectorSvg.d.ts.map