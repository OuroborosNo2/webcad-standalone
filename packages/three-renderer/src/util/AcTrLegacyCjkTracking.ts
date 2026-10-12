import type { MTextData, TextStyle } from '@mlightcad/mtext-renderer'

// Unresolved legacy FangSong_GB2312 in the AutoCAD reference environment.
// Repeated 口/件/、 probes at multiple heights and absolute widths all give
// advance / height / width = 256/179. This is NOT a modern FangSong font metric.
const LEGACY_CJK_ADVANCE_EM = 256 / 179
const plainRun =
  /^(?:\\pxsm[\d.]+;)?\{\\W(\d+(?:\.\d+)?);([\u3400-\u9fff\u3001\u3002\uff0c\uff1a\uff1b\uff01\uff1f]+)\}$/
// Calibrated in the same temporary AutoCAD document at two heights/widths.
// Only simple width-formatted CJK prose with numeric angles is admitted.
const mixedRun =
  /^\{\\W(\d+(?:\.\d+)?);([\u3400-\u9fff\u3001\u3002\uff0c\uff1a\uff1b\uff01\uff1f0-9.±×°]+)\}$/
const isCjk = (char: string) =>
  /[\u3400-\u9fff\u3001\u3002\uff0c\uff1a\uff1b\uff01\uff1f]/.test(char)
function probeSymbols(body: string): string[] {
  return ['口', ...new Set([...body].filter(c => !isCjk(c)))]
}
function advanceEm(char: string): number {
  if (/\d/.test(char)) return (char === '1' ? 16 : 20) / 21
  if (char === '.') return 10 / 21
  if (char === '±') return 26 / 21
  if (char === '°') return 8 / 21
  return LEGACY_CJK_ADVANCE_EM
}

function eligible(data: MTextData, style: TextStyle) {
  if (
    !/^fangsong_gb2312$/i.test(style.font) ||
    style.bigFont ||
    (style.extendedFont && !/^fangsong_gb2312$/i.test(style.extendedFont)) ||
    !(data.height > 0) ||
    !Number.isFinite(data.height) ||
    !(data.width > 0) ||
    !Number.isFinite(data.width) ||
    (data.rotation ?? 0) !== 0 ||
    ![1, 4, 7].includes(data.attachmentPoint ?? 1) ||
    (data.drawingDirection != null &&
      ![1, 5].includes(data.drawingDirection)) ||
    (data.directionVector &&
      (data.directionVector.x <= 0 ||
        data.directionVector.y !== 0 ||
        data.directionVector.z !== 0))
  )
    return undefined
  const mixed = data.text.match(mixedRun)
  const match =
    data.text.match(plainRun) ??
    (mixed && /[\u3400-\u9fff]/.test(mixed[2]) && /\d°/.test(mixed[2])
      ? mixed
      : null)
  return match && Number(match[1]) > 0 && Number.isFinite(Number(match[1]))
    ? match
    : undefined
}

/** Measure actual fallback-font advance without hardcoding a replacement font. */
export function legacyCjkTrackingProbe(
  data: MTextData,
  style: TextStyle
): MTextData | undefined {
  const match = eligible(data, style)
  if (!match) return undefined
  return {
    ...data,
    text: `{\\W${match[1]};${probeSymbols(match[2])
      .map(c => c.repeat(2))
      .join('')}}`,
    width: Infinity,
    attachmentPoint: 1,
    position: { x: 0, y: 0, z: 0 }
  }
}

/** Adjust only character advance in the display copy; glyph size/frame stay intact. */
export function fitLegacyCjkTracking(
  data: MTextData,
  style: TextStyle,
  chars: ReadonlyArray<{ char: string; box?: { min: { x: number } } }>
): MTextData {
  const match = eligible(data, style)
  if (match && !plainRun.test(data.text)) {
    const symbols = probeSymbols(match[2])
    if (chars.length !== symbols.length * 2) return data
    const ratios = new Map<string, number>()
    let cjkAdvance = 0
    for (let i = 0; i < symbols.length; i++) {
      const char = symbols[i],
        a = chars[i * 2],
        b = chars[i * 2 + 1]
      if (a.char !== char || b.char !== char || !a.box || !b.box) return data
      const advance = b.box.min.x - a.box.min.x
      const ratio = (data.height * Number(match[1]) * advanceEm(char)) / advance
      if (!Number.isFinite(ratio) || ratio < 0.2 || ratio > 1.5) return data
      if (i === 0) {
        if (ratio < 0.95 || ratio > 1.05) return data
        cjkAdvance = advance
      } else {
        // This correction is specific to the measured fallback metrics:
        // digits/dot are half-em, symbols are full-em. Reject other faces.
        const expected = cjkAdvance * (/[0-9.]/.test(char) ? 0.5 : 1)
        if (Math.abs(advance / expected - 1) > 0.01) return data
      }
      ratios.set(char, ratio)
    }
    let text = '',
      lastRatio = NaN
    for (const char of match[2]) {
      const ratio = ratios.get(isCjk(char) ? '口' : char)!
      if (ratio !== lastRatio) text += `\\T${ratio};`
      text += char
      lastRatio = ratio
    }
    return { ...data, text: `{\\W${match[1]};${text}}` }
  }
  if (
    !match ||
    chars.length !== 2 ||
    chars.some(c => c.char !== '口' || !c.box)
  )
    return data
  const advance = chars[1].box!.min.x - chars[0].box!.min.x
  const ratio =
    (data.height * Number(match[1]) * LEGACY_CJK_ADVANCE_EM) / advance
  // Do not force unrelated fallback fonts into this small legacy correction.
  if (
    !Number.isFinite(ratio) ||
    ratio < 0.95 ||
    ratio > 1.05 ||
    Math.abs(ratio - 1) < 1e-6
  )
    return data
  return { ...data, text: data.text.replace(/(\\W[\d.]+;)/, `$1\\T${ratio};`) }
}
