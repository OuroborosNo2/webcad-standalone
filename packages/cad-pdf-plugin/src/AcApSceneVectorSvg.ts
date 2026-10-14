import type { AcExLineBatch, AcExMeshBatch } from '@mlightcad/cad-html-plugin'
import {
  applyAutocadPaperColor,
  type ScenePdfColorProfile
} from './AcApAciColorProfile'

const color = (value: number) => `#${value.toString(16).padStart(6, '0')}`
const n = (value: number) => {
  if (!Number.isFinite(value))
    throw new Error('Non-finite vector PDF coordinate')
  return Number(value.toFixed(6))
}

/** Force black pen / keep near-white fills — Align AutoCAD Plot monochrome.ctb. */
export function forceMonochromeRgb(value: number): number {
  const r = (value >> 16) & 0xff
  const g = (value >> 8) & 0xff
  const b = value & 0xff
  if (r >= 240 && g >= 240 && b >= 240) return 0xffffff
  return 0x000000
}

/**
 * LineMaterial.linewidth is CAD hundredths-of-mm / 40.
 * *1.15: after portrait A4 fix, *0.95 + hairline floor collapsed CTB hierarchy
 * (outlines ≈ dims). Slightly reopen thick/thin gap vs COM mono.ctb.
 */
export function sceneStrokeWidthFromLineWidth(
  lineWidth: number | undefined,
  hairline: number
): number {
  if (lineWidth == null || !(lineWidth > 0) || !Number.isFinite(lineWidth)) {
    return hairline
  }
  return Math.max(hairline, Number((lineWidth * 1.15).toFixed(4)))
}

export interface SceneBatchesToSvgOptions {
  /** Force black pen on white paper (near-white fills kept). */
  monochrome?: boolean
  /**
   * Colour profile when monochrome is off (W16).
   * - `autocad` (default): ACI palette snap + paper ACI-7 (near-white→black)
   * - `raw`: pass batch RGB through unchanged
   */
  colorProfile?: ScenePdfColorProfile
  /**
   * Use batch.lineWidth for LWDISPLAY / Plot-like hierarchy.
   * When false, all strokes use hairline (+ non-scaling).
   */
  showLineWeight?: boolean
  /** Override hairline when lineWidth is absent / unused. */
  strokeWidth?: number
}

/** Pure vector output from the same glyph geometry that was rendered on screen.
 * Text is deliberately outlined: no embedded-font relayout, whitespace loss,
 * or fallback-font substitution can move it during PDF conversion.
 */
export function sceneBatchesToSvg(
  lines: AcExLineBatch[],
  meshes: AcExMeshBatch[],
  options: SceneBatchesToSvgOptions = {}
): string {
  const profile: ScenePdfColorProfile = options.colorProfile ?? 'autocad'
  const paint = (value: number) => {
    if (options.monochrome) return forceMonochromeRgb(value)
    if (profile === 'autocad') return applyAutocadPaperColor(value)
    return value
  }
  // Monochrome hairline floor for missing lineWidth; keep below outline mapping
  // so thin dims do not match thick contours (0.45 collapsed hierarchy).
  const hairline = options.strokeWidth ?? (options.monochrome ? 0.35 : 0.12)
  const showLineWeight = !!options.showLineWeight
  const strokeFor = (lineWidth?: number) =>
    showLineWeight
      ? sceneStrokeWidthFromLineWidth(lineWidth, hairline)
      : hairline
  // Without lineWeight, keep non-scaling stroke so zoom/viewBox does not thin pens.
  const strokeAttrs = (width: number) =>
    showLineWeight
      ? `stroke-width="${width}"`
      : `stroke-width="${width}" vector-effect="non-scaling-stroke"`
  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity
  const point = (batch: AcExLineBatch | AcExMeshBatch, index: number) => {
    const x = n(batch.positions[index * 3] + batch.offset[0])
    const y = n(-(batch.positions[index * 3 + 1] + batch.offset[1]))
    minX = Math.min(minX, x)
    maxX = Math.max(maxX, x)
    minY = Math.min(minY, y)
    maxY = Math.max(maxY, y)
    return [x, y]
  }
  const parts: string[] = []
  for (const batch of meshes) {
    if (batch.gradientFill)
      throw new Error('Gradient fill is not supported by scene vector PDF')
    const ids =
      batch.indices ??
      Array.from({ length: batch.positions.length / 3 }, (_, i) => i)
    if (batch.points) {
      for (const i of ids) {
        const [x, y] = point(batch, i)
        parts.push(
          `<circle cx="${x}" cy="${y}" r="0.08" fill="${color(paint(batch.color))}"/>`
        )
      }
      continue
    }
    let d = ''
    for (let i = 0; i + 2 < ids.length; i += 3) {
      d += `M${point(batch, ids[i]).join(' ')}L${point(batch, ids[i + 1]).join(' ')}L${point(batch, ids[i + 2]).join(' ')}Z`
    }
    if (d && batch.hatchPattern) {
      // Clip repeated vector strokes to the actual triangulated hatch boundary,
      // including holes. Never turn a shader pattern into a solid black mesh.
      const id = `hatch-${parts.length}`
      const strokes: string[] = []
      const points = Array.from(ids, i => point(batch, i))
      const rotation = batch.hatchPattern.patternAngle
      for (const line of batch.hatchPattern.patternLines) {
        const angle = line.angle + rotation
        const dx = Math.cos(angle),
          dy = Math.sin(angle)
        const bx =
          line.base[0] * Math.cos(rotation) -
          line.base[1] * Math.sin(rotation) +
          batch.offset[0]
        const by =
          line.base[0] * Math.sin(rotation) +
          line.base[1] * Math.cos(rotation) +
          batch.offset[1]
        const local = points.map(([x, y]) => [
          (x - bx) * dx + (-y - by) * dy,
          -(x - bx) * dy + (-y - by) * dx
        ])
        const xs = local.map(p => p[0]),
          ys = local.map(p => p[1])
        const xmin = Math.min(...xs),
          xmax = Math.max(...xs)
        const dashed = line.patternLength > 0 && line.dashLengths.length > 0
        const spacing = dashed
          ? Math.abs(line.offset[1])
          : Math.hypot(...line.offset)
        if (!(spacing > 1e-8)) throw new Error('Invalid hatch spacing')
        const first = Math.floor(Math.min(...ys) / spacing),
          last = Math.ceil(Math.max(...ys) / spacing)
        if (last - first > 10000) throw new Error('Excessive hatch complexity')
        const world = (x: number, y: number) =>
          `${n(bx + x * dx - y * dy)} ${n(-(by + x * dy + y * dx))}`
        for (let k = first; k <= last; k++) {
          const y = k * spacing
          if (!dashed) {
            strokes.push(`M${world(xmin, y)}L${world(xmax, y)}`)
            continue
          }
          const shift = (y * line.offset[0]) / line.offset[1]
          const start = Math.floor((xmin - shift) / line.patternLength)
          const end = Math.ceil((xmax - shift) / line.patternLength)
          if (end - start > 10000)
            throw new Error('Excessive hatch dash complexity')
          for (let j = start; j <= end; j++) {
            let x = shift + j * line.patternLength
            for (const dash of line.dashLengths) {
              if (dash >= 0) {
                const a = Math.max(xmin, x),
                  b = Math.min(xmax, x + Math.max(dash, 0.08))
                if (b > a) strokes.push(`M${world(a, y)}L${world(b, y)}`)
              }
              x += Math.abs(dash)
            }
          }
        }
      }
      // HATCH: slight thicken vs hairline; 2.2 made 精车剖面过重吞内部细节。
      const hatchWidth = showLineWeight
        ? Math.max(hairline, Number((hairline * 1.5).toFixed(4)))
        : hairline
      parts.push(
        `<defs><clipPath id="${id}" clipPathUnits="userSpaceOnUse"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})"><path fill="none" stroke="${color(paint(batch.color))}" ${strokeAttrs(hatchWidth)} d="${strokes.join('')}"/></g>`
      )
    } else if (d)
      parts.push(`<path fill="${color(paint(batch.color))}" d="${d}"/>`)
  }
  for (const batch of lines) {
    const ids =
      batch.indices ??
      Array.from({ length: batch.positions.length / 3 }, (_, i) => i)
    let d = ''
    for (let i = 0; i + 1 < ids.length; i += 2) {
      const a = point(batch, ids[i]),
        b = point(batch, ids[i + 1])
      const pattern = batch.linePattern?.pattern.map(
        v => v * batch.linePattern!.viewportScale
      )
      if (!pattern?.length || !pattern.some(v => v < 0)) {
        d += `M${a.join(' ')}L${b.join(' ')}`
        continue
      }
      const length = Math.hypot(b[0] - a[0], b[1] - a[1])
      const period = pattern.reduce((sum, v) => sum + Math.abs(v), 0)
      if (period <= 0 || length <= 0) continue
      let phase = (batch.lineDistances?.[ids[i]] ?? 0) % period
      let k = 0
      while (k < pattern.length - 1 && phase >= Math.abs(pattern[k]))
        phase -= Math.abs(pattern[k++])
      let t = 0,
        guard = 0
      while (t < length && guard++ < 100000) {
        const end = Math.min(length, t + Math.abs(pattern[k]) - phase)
        if (pattern[k] > 0 && end > t) {
          const p = (v: number) =>
            `${n(a[0] + ((b[0] - a[0]) * v) / length)} ${n(a[1] + ((b[1] - a[1]) * v) / length)}`
          d += `M${p(t)}L${p(end)}`
        }
        t = end
        phase = 0
        k = (k + 1) % pattern.length
      }
      if (guard >= 100000) throw new Error('Excessive line pattern complexity')
    }
    if (d) {
      const width = strokeFor(batch.lineWidth)
      parts.push(
        `<path fill="none" stroke="${color(paint(batch.color))}" ${strokeAttrs(width)} d="${d}"/>`
      )
    }
  }
  if (!parts.length)
    throw new Error('Empty rendered scene cannot be exported as PDF')
  const margin = Math.max(maxX - minX, maxY - minY) * 0.01
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n(minX - margin)} ${n(minY - margin)} ${n(maxX - minX + 2 * margin)} ${n(maxY - minY + 2 * margin)}">${parts.join('')}</svg>`
}
