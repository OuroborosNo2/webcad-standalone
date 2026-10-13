import type { AcApContext } from '@mlightcad/cad-simple-viewer';
export interface AcApPdfExportOptions {
    /** Export the displayed glyph outlines, without a second text-layout pass. */
    renderedScene?: boolean;
    pageWidthMm?: number;
    pageHeightMm?: number;
    frameBBox?: [number, number, number, number];
    fitMargin?: number;
    backgroundColor?: number;
    showLineWeight?: boolean;
    hairlineWidthMm?: number;
    /** 强制黑笔白底（近白保留）；对齐 AutoCAD monochrome.ctb 出图可读性。 */
    monochrome?: boolean;
    fontUrl?: string;
    fontFamily?: string;
    /** Song-style TTF used by source text styles such as SimSun/STSong. */
    songFontUrl?: string;
    songFontFamily?: string;
}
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