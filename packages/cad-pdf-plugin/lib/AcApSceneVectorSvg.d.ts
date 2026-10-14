import type { AcExLineBatch, AcExMeshBatch } from '@mlightcad/cad-html-plugin';
import { type ScenePdfColorProfile } from './AcApAciColorProfile';
/** Force black pen / keep near-white fills — Align AutoCAD Plot monochrome.ctb. */
export declare function forceMonochromeRgb(value: number): number;
/**
 * LineMaterial.linewidth is CAD hundredths-of-mm / 40.
 * *1.15: after portrait A4 fix, *0.95 + hairline floor collapsed CTB hierarchy
 * (outlines ≈ dims). Slightly reopen thick/thin gap vs COM mono.ctb.
 */
export declare function sceneStrokeWidthFromLineWidth(lineWidth: number | undefined, hairline: number): number;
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