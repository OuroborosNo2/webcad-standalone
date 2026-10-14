import type { AcApContext } from '@mlightcad/cad-simple-viewer';
export interface AcApPdfExportOptions {
    /** Export the displayed glyph outlines, without a second text-layout pass. */
    renderedScene?: boolean;
    /** Explicit page size in mm. When both set, overrides auto paper. */
    pageWidthMm?: number;
    pageHeightMm?: number;
    frameBBox?: [number, number, number, number];
    fitMargin?: number;
    backgroundColor?: number;
    showLineWeight?: boolean;
    hairlineWidthMm?: number;
    /** 强制黑笔白底（近白保留）；对齐 AutoCAD monochrome.ctb 出图可读性。 */
    monochrome?: boolean;
    /**
     * 非 monochrome 时的 ACI 调色（W16）。默认 `autocad`：标准 ACI 色板 + 纸面 ACI7。
     * `raw` 保留场景 batch RGB。
     */
    colorProfile?: 'raw' | 'autocad';
    fontUrl?: string;
    fontFamily?: string;
    /** Song-style TTF used by source text styles such as SimSun/STSong. */
    songFontUrl?: string;
    songFontFamily?: string;
}
/**
 * Pick PDF page size: explicit override, else ISO paper matching viewBox aspect.
 * Portrait A4 (210×297) when tall; landscape A4/A3 when wide — never force landscape.
 */
export declare function resolvePdfPageSizeMm(pageWidthMm: number | undefined, pageHeightMm: number | undefined, vbWidth: number, vbHeight: number): {
    pageWidth: number;
    pageHeight: number;
};
/**
 * Utility class for converting CAD drawings to PDF format.
 *
 * Reuses the SVG renderer pipeline and converts the resulting SVG to a
 * vector PDF using jsPDF + svg2pdf.js.
 */
export declare class AcApPdfConvertor {
    /**
     * Renders the current drawing to PDF and triggers a browser download.
     */
    convert(context: AcApContext, options?: AcApPdfExportOptions): Promise<void>;
    buildSvg(context: AcApContext, options?: AcApPdfExportOptions): Promise<string>;
    private configureRenderer;
    /**
     * 场景 PDF 需要 LineMaterial.linewidth 才能分层级；尽量打开 LWDISPLAY。
     * 保护性：任何失败只 console.warn，不抛崩导出。
     */
    private tryEnableSceneLineWeight;
    private downloadAsPdf;
    private registerEmbeddedFont;
    private resolveEmbeddedTextFont;
}
//# sourceMappingURL=AcApPdfConvertor.d.ts.map