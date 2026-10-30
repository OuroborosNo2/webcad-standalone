import type { MTextData } from '@mlightcad/mtext-renderer'

/**
 * Display-only: keep single-line CJK MTEXT ink inside the authored DXF width.
 *
 * Jingche title-block「第六一八研究所」is TopLeft + width≈28.77 with style
 * Standard→simfang.ttf. TT advance is wider than the COM SHX/Plot face, so
 * left-aligned glyphs spill past the cell divider. Compress tracking (`\T`)
 * on a display copy when measured ink exceeds the frame — never rewrite the
 * drawing, never fake weight with hairline stroke, never touch Hub bubbles.
 */

const CJK_OR_PUNCT =
  /[\u3400-\u9fff\u3000-\u303f\uff00-\uffef\u2014\u2018\u2019\u201c\u201d]/

function stripLayoutPrefix(text: string): {
  prefix: string
  body: string
} {
  const m = text.match(/^(\\px(?:sm[\d.]+(?:,q[lcrj])?|q[lcrj]);)/)
  if (!m) return { prefix: '', body: text }
  return { prefix: m[1], body: text.slice(m[1].length) }
}

/** Plain or single-font-scoped CJK run; reject stacks / multi-line / tracking. */
export function plainCjkFrameBody(text: string): string | undefined {
  const { body } = stripLayoutPrefix(text)
  if (!body || /\\[PpTNXtn]|[\r\n]/.test(body)) return undefined
  const scoped = body.match(/^\{(\\f[^;]+;)([^\\{}]+)\}$/)
  const plain = scoped ? scoped[2] : body
  if (!plain || /[\\{}]/.test(plain)) return undefined
  if (![...plain].some(c => CJK_OR_PUNCT.test(c))) return undefined
  // Allow mixed digits/latin sparse marks inside CJK titles, but require CJK majority.
  const cjk = [...plain].filter(c => CJK_OR_PUNCT.test(c)).length
  if (cjk < plain.length * 0.5) return undefined
  return plain
}

export function canFitPlainCjkToAuthoredWidth(data: MTextData): boolean {
  if (
    !(data.width > 0) ||
    !Number.isFinite(data.width) ||
    !(data.height > 0) ||
    !Number.isFinite(data.height) ||
    (data.rotation ?? 0) !== 0 ||
    ![1, 2, 4, 5, 7, 8].includes(data.attachmentPoint ?? 1) ||
    (data.drawingDirection != null &&
      ![1, 5].includes(data.drawingDirection)) ||
    (data.directionVector != null &&
      (data.directionVector.x <= 0 ||
        data.directionVector.y !== 0 ||
        data.directionVector.z !== 0))
  )
    return false
  return plainCjkFrameBody(data.text) != null
}

/** Infinite-width probe so ink advance is measurable. */
export function plainCjkFrameFitProbe(data: MTextData): MTextData | undefined {
  if (!canFitPlainCjkToAuthoredWidth(data)) return undefined
  return {
    ...data,
    width: Infinity,
    attachmentPoint: 1,
    position: { x: 0, y: 0, z: 0 }
  }
}

function injectTracking(text: string, ratio: number): string {
  const tag = `\\T${Number(ratio.toFixed(6))};`
  const { prefix, body } = stripLayoutPrefix(text)
  const scoped = body.match(/^\{(\\f[^;]+;)([^\\{}]+)\}$/)
  if (scoped) return `${prefix}{${scoped[1]}${tag}${scoped[2]}}`
  return `${prefix}${tag}${body}`
}

/**
 * When measured ink is wider than the authored frame, scale tracking so the
 * display copy fits. No-op when already fitting or measurement is unusable.
 */
export function fitPlainCjkToAuthoredWidth(
  data: MTextData,
  chars: ReadonlyArray<{
    char: string
    box?: { min: { x: number }; max: { x: number } }
  }>
): MTextData {
  if (!canFitPlainCjkToAuthoredWidth(data) || !chars.length) return data
  const expected = plainCjkFrameBody(data.text)
  if (!expected) return data
  const visible = chars.filter(c => c.char.trim())
  if (visible.map(c => c.char).join('') !== expected) return data
  if (
    visible.some(
      c =>
        !c.box ||
        !Number.isFinite(c.box.min.x) ||
        !Number.isFinite(c.box.max.x)
    )
  )
    return data
  const left = Math.min(...visible.map(c => c.box!.min.x))
  const right = Math.max(...visible.map(c => c.box!.max.x))
  const ink = right - left
  if (!(ink > data.width * 1.005)) return data
  const ratio = data.width / ink
  // Keep a narrow band: extreme compression usually means wrong font face.
  if (!(ratio >= 0.55 && ratio < 0.999)) return data
  return { ...data, text: injectTracking(data.text, ratio) }
}
