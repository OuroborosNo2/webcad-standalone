import type { AcExLineBatch, AcExMeshBatch } from '@mlightcad/cad-html-plugin';
import { type ScenePdfColorProfile } from './AcApAciColorProfile';
/** Force black pen / keep near-white fills — Align AutoCAD Plot monochrome.ctb. */
export declare function forceMonochromeRgb(value: number): number;
/**
 * Approximate monochrome.ctb **pen** scale from source RGB (before mono paint).
 *
 * CAXA/精车等图实体线宽多为 Default/ByLayer（-3/-1）→ LineMaterial.linewidth
 * 塌成同一档；COM Plot 仍靠 CTB「颜色→笔宽」拉开轮廓与尺寸细线。
 * 此处仅作用于 stroke 层级，**禁止**用来冒充字重（P1.4）。
 */
export declare function ctbLikePenScale(rgb: number): number;
/**
 * LineMaterial.linewidth is CAD hundredths-of-mm / 40.
 *
 * When DXF lineweights collapse to Default, pass `color` so {@link ctbLikePenScale}
 * reopens thick/thin gap vs COM mono.ctb (P1.1). Base *1.10 替代 P1.1 的 *1.25，
 * 减轻整体「糊墨」同时保留色→笔层级（G9 逼近；非字重）。
 */
export declare function sceneStrokeWidthFromLineWidth(lineWidth: number | undefined, hairline: number, colorRgb?: number): number;
export interface SceneBatchesToSvgOptions {
    /** Force black pen on white paper (near-white fills kept). */
    monochrome?: boolean;
    /**
     * Colour profile when monochrome is off (W16).
     * - `autocad` (default): ACI palette snap + paper ACI-7 (near-white→black)
     * - `raw`: pass batch RGB through unchanged
     */
    colorProfile?: ScenePdfColorProfile;
    /**
     * Use batch.lineWidth for LWDISPLAY / Plot-like hierarchy.
     * When false, all strokes use hairline (+ non-scaling).
     */
    showLineWeight?: boolean;
    /** Override hairline when lineWidth is absent / unused. */
    strokeWidth?: number;
}
/** Pure vector output from the same glyph geometry that was rendered on screen.
 * Text is deliberately outlined: no embedded-font relayout, whitespace loss,
 * or fallback-font substitution can move it during PDF conversion.
 */
export declare function sceneBatchesToSvg(lines: AcExLineBatch[], meshes: AcExMeshBatch[], options?: SceneBatchesToSvgOptions): string;
//# sourceMappingURL=AcApSceneVectorSvg.d.ts.map