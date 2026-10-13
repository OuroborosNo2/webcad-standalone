import type { AcExLineBatch, AcExMeshBatch } from '@mlightcad/cad-html-plugin';
/** 强制单色：近白保留（白底不涂黑），其余笔色改黑（对齐 Plot monochrome.ctb）。 */
export declare function forceMonochromeRgb(value: number): number;
export interface SceneBatchesToSvgOptions {
    /** 场景 PDF 强制黑笔（白底可读）；默认 false 保持层色。 */
    monochrome?: boolean;
    /** 矢量描边宽度（场景单位）；单色默认略加粗便于对照。 */
    strokeWidth?: number;
}
/** Pure vector output from the same glyph geometry that was rendered on screen.
 * Text is deliberately outlined: no embedded-font relayout, whitespace loss,
 * or fallback-font substitution can move it during PDF conversion.
 */
export declare function sceneBatchesToSvg(lines: AcExLineBatch[], meshes: AcExMeshBatch[], options?: SceneBatchesToSvgOptions): string;
//# sourceMappingURL=AcApSceneVectorSvg.d.ts.map