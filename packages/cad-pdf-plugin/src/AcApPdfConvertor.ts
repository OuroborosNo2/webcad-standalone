import type { AcApContext, AcTrView2d } from '@mlightcad/cad-simple-viewer'
import {
  AcApSettingManager,
  resolveExportDownloadName
} from '@mlightcad/cad-simple-viewer'
import { AcSvgRenderer } from '@mlightcad/cad-svg-plugin'
import { jsPDF } from 'jspdf'
import { svg2pdf } from 'svg2pdf.js'
import { collectBatchesFromObject3D } from '@mlightcad/cad-html-plugin'
import { sceneBatchesToSvg } from './AcApSceneVectorSvg'
import { waitForPdfSceneReady } from './AcApSceneReady'

import {
resolveWebCadEmbeddedFont
} from './AcApPdfFontResolver'

export interface AcApPdfExportOptions {
  /** Export the displayed glyph outlines, without a second text-layout pass. */
  renderedScene?: boolean
  /** Explicit page size in mm. When both set, overrides auto paper. */
  pageWidthMm?: number
  pageHeightMm?: number
  frameBBox?: [number, number, number, number]
  fitMargin?: number
  backgroundColor?: number
  showLineWeight?: boolean
  hairlineWidthMm?: number
  /** 强制黑笔白底（近白保留）；对齐 AutoCAD monochrome.ctb 出图可读性。 */
  monochrome?: boolean
  /**
   * 非 monochrome 时的 ACI 调色（W16）。默认 `autocad`：标准 ACI 色板 + 纸面 ACI7。
   * `raw` 保留场景 batch RGB。
   */
  colorProfile?: 'raw' | 'autocad'
  fontUrl?: string
  fontFamily?: string
  /** Song-style TTF used by source text styles such as SimSun/STSong. */
  songFontUrl?: string
  songFontFamily?: string
}

/**
 * Pick PDF page size: explicit override, else ISO paper matching viewBox aspect.
 * Portrait A4 (210×297) when tall; landscape A4/A3 when wide — never force landscape.
 */
export function resolvePdfPageSizeMm(
  pageWidthMm: number | undefined,
  pageHeightMm: number | undefined,
  vbWidth: number,
  vbHeight: number
): { pageWidth: number; pageHeight: number } {
  if (
    typeof pageWidthMm === 'number' &&
    typeof pageHeightMm === 'number' &&
    pageWidthMm > 0 &&
    pageHeightMm > 0 &&
    Number.isFinite(pageWidthMm) &&
    Number.isFinite(pageHeightMm)
  ) {
    return { pageWidth: pageWidthMm, pageHeight: pageHeightMm }
  }
  const w = Math.abs(vbWidth) || 210
  const h = Math.abs(vbHeight) || 297
  const landscape = w >= h
  const longSide = Math.max(w, h)
  // Process-card DXF units ≈ mm; long side >350 → A3.
  if (longSide > 350) {
    return landscape
      ? { pageWidth: 420, pageHeight: 297 }
      : { pageWidth: 297, pageHeight: 420 }
  }
  return landscape
    ? { pageWidth: 297, pageHeight: 210 }
    : { pageWidth: 210, pageHeight: 297 }
}

/**
 * Utility class for converting CAD drawings to PDF format.
 *
 * Reuses the SVG renderer pipeline and converts the resulting SVG to a
 * vector PDF using jsPDF + svg2pdf.js.
 */
export class AcApPdfConvertor {
  /**
   * Renders the current drawing to PDF and triggers a browser download.
   */
  async convert(context: AcApContext, options: AcApPdfExportOptions = {}) {
    const svgString = await this.buildSvg(context, options)
    const downloadName = resolveExportDownloadName(
      context.doc.fileName || context.doc.docTitle,
      'pdf'
    )
    await this.downloadAsPdf(svgString, downloadName, options)
  }

  async buildSvg(
    context: AcApContext,
    options: AcApPdfExportOptions = {}
  ): Promise<string> {
    if (options.renderedScene) {
      const view = context.view as AcTrView2d
      const showLineWeight = options.showLineWeight !== false
      // 场景 batch 只有在 LineMaterial 路径下才带 lineWidth；失败只警告不崩。
      await this.tryEnableSceneLineWeight(view, context, showLineWeight)
      await waitForPdfSceneReady(view)
      const scene = view.cadScene
      const layout = scene.activeLayout
      if (!layout) throw new Error('No rendered layout available for vector PDF')
      const lines = []
      const meshes = []
      for (const [, layer] of layout.layers) {
        const state = scene.layers.get(layer.name)
        if (state?.isOff || state?.isFrozen) continue
        const batches = collectBatchesFromObject3D(layer.internalObject)
        lines.push(...batches.lineBatches)
        meshes.push(...batches.meshBatches)
      }
      return sceneBatchesToSvg(lines, meshes, {
        monochrome: !!options.monochrome,
        colorProfile: options.colorProfile ?? 'autocad',
        showLineWeight
      })
    }
    AcSvgRenderer.prepareExport()

    const entities =
      context.doc.database.tables.blockTable.modelSpace.newIterator()
    const renderer = new AcSvgRenderer()
    this.configureRenderer(
      renderer,
      context,
      options.backgroundColor,
      options.showLineWeight
    )

    for (const entity of entities) {
      entity.worldDraw(renderer)
    }
    return renderer.exportAsync()
  }

  private configureRenderer(
    renderer: AcSvgRenderer,
    context: AcApContext,
    backgroundColor?: number,
    showLineWeight?: boolean
  ) {
    const db = context.doc.database
    renderer.ltscale = db.ltscale
    renderer.celtscale = db.celtscale
    renderer.showLineWeight = showLineWeight ?? !!db.lwdisplay
    renderer.setFontMapping(AcApSettingManager.instance.fontMapping)

    const view = context.view as { backgroundColor?: number } | undefined
    const bg = backgroundColor ?? view?.backgroundColor ?? 0xffffff
    renderer.currentBackgroundColor = bg
    renderer.changeForeground(bg === 0 ? 0xffffff : 0x000000)
  }

  /**
   * 场景 PDF 需要 LineMaterial.linewidth 才能分层级；尽量打开 LWDISPLAY。
   * 保护性：任何失败只 console.warn，不抛崩导出。
   */
  private async tryEnableSceneLineWeight(
    view: AcTrView2d,
    context: AcApContext,
    showLineWeight: boolean
  ): Promise<void> {
    if (!showLineWeight) return
    try {
      const renderer = view.renderer as { showLineWeight?: boolean }
      if (renderer.showLineWeight) return
      // 直接改 renderer + regen；不写 lwdisplay，避免 sysVar 监听重复 clear。
      renderer.showLineWeight = true
      const db = context.doc.database as { regen?: () => void }
      if (typeof view.clear === 'function') view.clear()
      if (typeof db.regen === 'function') db.regen()
      await waitForPdfSceneReady(view)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.warn(
        '[cad-pdf-plugin] 场景线宽开启失败，将回退等宽描边:',
        message
      )
    }
  }

  private async downloadAsPdf(
    svgString: string,
    downloadName: string,
    options: AcApPdfExportOptions
  ) {
    const parser = new DOMParser()
    const svgDoc = parser.parseFromString(svgString, 'image/svg+xml')
    const svgEl = svgDoc.documentElement as unknown as SVGSVGElement

    if (options.frameBBox) {
      const [minX, minY, maxX, maxY] = options.frameBBox
      const width = Math.max(maxX - minX, 1e-6)
      const height = Math.max(maxY - minY, 1e-6)
      const margin = Math.max(options.fitMargin ?? 1.02, 1)
      const paddedWidth = width * margin
      const paddedHeight = height * margin
      svgEl.setAttribute(
        'viewBox',
        `${(minX + maxX - paddedWidth) / 2} ${-(minY + maxY + paddedHeight) / 2} ${paddedWidth} ${paddedHeight}`
      )
    }

    const vb = svgEl.getAttribute('viewBox')?.trim().split(/\s+/).map(Number)
    // Fallback portrait A4 — never default landscape (was squashing 精车竖版卡).
    const vbWidth = vb && vb.length === 4 ? Math.abs(vb[2]) : 210
    const vbHeight = vb && vb.length === 4 ? Math.abs(vb[3]) : 297
    const { pageWidth, pageHeight } = resolvePdfPageSizeMm(
      options.pageWidthMm,
      options.pageHeightMm,
      vbWidth,
      vbHeight
    )
    const scale = Math.min(pageWidth / vbWidth, pageHeight / vbHeight)
    const drawWidth = vbWidth * scale
    const drawHeight = vbHeight * scale
    const offsetX = (pageWidth - drawWidth) / 2
    const offsetY = (pageHeight - drawHeight) / 2

    // 线宽层级开启时禁止 hairline 一刀切（会抹平粗细）。
    if (options.hairlineWidthMm && options.showLineWeight === false) {
      const svgStrokeWidth = options.hairlineWidthMm / scale
      svgEl.querySelectorAll('[vector-effect="non-scaling-stroke"]').forEach(element => {
        element.setAttribute('stroke-width', String(svgStrokeWidth))
        element.removeAttribute('vector-effect')
      })
    }

    const orientation = pageWidth >= pageHeight ? 'landscape' : 'portrait'

    const pdf = new jsPDF({
      orientation,
      unit: 'mm',
      format: [pageWidth, pageHeight],
      compress: true,
      floatPrecision: 6
    })

    if (options.fontUrl && !options.renderedScene) {
      const fontFamily = options.fontFamily || 'WEBCADFangSong'
      await this.registerEmbeddedFont(pdf, options.fontUrl, fontFamily, 'webcad-fangsong.ttf')
      const songFontFamily = options.songFontUrl
        ? options.songFontFamily || 'WEBCADSong'
        : undefined
      if (options.songFontUrl && songFontFamily) {
        await this.registerEmbeddedFont(pdf, options.songFontUrl, songFontFamily, 'webcad-song.ttf')
      }
      svgEl.querySelectorAll('text').forEach(text => {
        const family = this.resolveEmbeddedTextFont(text, fontFamily, songFontFamily)
        text.setAttribute('font-family', family)
        text.querySelectorAll('tspan').forEach(span => span.setAttribute('font-family', family))
      })
    }

    await svg2pdf(svgEl, pdf, {
      x: offsetX,
      y: offsetY,
      width: drawWidth,
      height: drawHeight
    })

    pdf.save(downloadName)
  }

  private async registerEmbeddedFont(
    pdf: jsPDF,
    fontUrl: string,
    fontFamily: string,
    fileName: string
  ): Promise<void> {
    const response = await fetch(fontUrl)
    if (!response.ok) {
      throw new Error(`PDF font request failed (${fontFamily}): ${response.status}`)
    }
    const bytes = new Uint8Array(await response.arrayBuffer())
    let binary = ''
    const chunkSize = 0x8000
    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize))
    }
    pdf.addFileToVFS(fileName, btoa(binary))
    for (const style of ['normal', 'bold', 'italic', 'bolditalic']) {
      pdf.addFont(fileName, fontFamily, style)
    }
  }

  private resolveEmbeddedTextFont(
    text: SVGTextElement,
    fallbackFontFamily: string,
    songFontFamily?: string
  ): string {
    if (!songFontFamily) return fallbackFontFamily
    const declaredFamilies = [
      text.getAttribute('font-family') || '',
      text.getAttribute('style') || '',
      ...Array.from(text.querySelectorAll(':scope > tspan')).flatMap(span => [
        span.getAttribute('font-family') || '',
        span.getAttribute('style') || ''
      ])
    ].join(' ')
    return resolveWebCadEmbeddedFont(
      declaredFamilies,
      fallbackFontFamily,
      songFontFamily
    )
  }
}
