import type { MTextData, TextStyle } from '@mlightcad/mtext-renderer'

// Compatibility metric for the legacy, unresolved FangSong_GB2312 face in
// these CAD templates (not modern FangSong/simfang.ttf). AutoCAD 2010 read-only
// probes MUST use a same-script sentinel: a Latin sentinel changes the fallback
// used by spaces before CJK/fullwidth units. At height 3 and width .7, 21 spaces
// advance 39.9 before kg, but 31.535195530726 before 条/件/％. Both scale with
// height and space count. These are font metrics, not sheet coordinates.
// Restrict them to plain padded units/integers, never paragraphs or titles.
const LEGACY_FANGSONG_LATIN_SPACE_EM = 19 / 21
const LEGACY_FANGSONG_CJK_SPACE_EM = 31.535195530726 / (21 * 3 * 0.7)

/** Prepare paired measurements for authored leading-space padding.
 * A visible sentinel keeps whitespace-only style runs in the measurement;
 * it is never included in the final drawing or the database.
 */
export function cadFormattedPaddingProbe(
  data: MTextData
): MTextData[] | undefined {
  if (
    !Number.isFinite(data.width) ||
    data.width <= 0 ||
    !Number.isFinite(data.height) ||
    data.height <= 0 ||
    (data.rotation ?? 0) !== 0 ||
    ![1, 2, 4, 5, 7, 8].includes(data.attachmentPoint ?? 1) ||
    (data.drawingDirection != null &&
      ![1, 5].includes(data.drawingDirection)) ||
    (data.directionVector != null &&
      (data.directionVector.x <= 0 ||
        data.directionVector.y !== 0 ||
        data.directionVector.z !== 0)) ||
    /\\[PpSX]|[\r\n\t]/.test(data.text)
  )
    return undefined
  let end = 0,
    spaces = 0,
    formatted = false,
    prefix = ''
  while (end < data.text.length) {
    const c = data.text[end]
    if (c === ' ') {
      spaces++
      end++
      continue
    }
    if (c === '{' || c === '}') {
      prefix += c
      end++
      continue
    }
    const command = data.text
      .slice(end)
      .match(/^\\(?:[fF][^;]+|[HW][-+\d.eEx]+);/)
    if (command) {
      prefix += command[0]
      end += command[0].length
      formatted = true
      continue
    }
    break
  }
  // Plain, left-anchored single words (such as table units) also lose their
  // leading spaces when the renderer aligns visible ink. Keep narrow numeric
  // boxes on their existing wrapped-line path and do not alter paragraphs.
  const plainPaddedWord =
    /^(?: {2,}[^\\{}\s]+| +\d+ *)$/.test(data.text) &&
    data.width >= 1.5 * data.height &&
    [1, 4, 7].includes(data.attachmentPoint ?? 1)
  if (
    !spaces ||
    (!formatted && !plainPaddedWord) ||
    end === data.text.length ||
    data.text[end] === '\\'
  )
    return undefined
  const probe = {
    ...data,
    width: Infinity,
    attachmentPoint: 1,
    position: { x: 0, y: 0, z: 0 }
  }
  return [
    { ...probe, text: 'M' + data.text },
    { ...probe, text: 'M' + prefix + data.text.slice(end) }
  ]
}

export function fitCadFormattedPadding(
  data: MTextData,
  measured: ReadonlyArray<
    ReadonlyArray<{
      char: string
      box?: { min: { x: number }; max: { x: number } }
    }>
  >,
  style?: TextStyle
): MTextData {
  if (!cadFormattedPaddingProbe(data) || measured.length !== 2) return data
  const visible = measured.map(chars => chars.filter(c => c.char.trim()))
  if (
    visible.some(
      chars =>
        chars.length < 2 ||
        chars[0].char !== 'M' ||
        chars.some(
          c =>
            !c.box ||
            !Number.isFinite(c.box.min.x) ||
            !Number.isFinite(c.box.max.x)
        )
    )
  )
    return data
  if (
    visible[0].map(c => c.char).join('') !==
    visible[1].map(c => c.char).join('')
  )
    return data
  let padding = visible[0][1].box!.min.x - visible[1][1].box!.min.x
  if (!(padding > 0)) return data
  const unitPadding = data.text.match(/^( +)(kg|件|条|％|%|\d+) *$/)
  if (
    unitPadding &&
    style &&
    /^fangsong_gb2312$/i.test(style.font) &&
    !style.bigFont &&
    (!style.extendedFont || /^fangsong_gb2312$/i.test(style.extendedFont))
  ) {
    const factor = data.widthFactor || style.widthFactor || 1
    if (!Number.isFinite(factor) || factor <= 0) return data
    const spaceEm = /^[件条％]$/.test(unitPadding[2])
      ? LEGACY_FANGSONG_CJK_SPACE_EM
      : LEGACY_FANGSONG_LATIN_SPACE_EM
    padding = unitPadding[1].length * data.height * factor * spaceEm
  }
  const inkWidth =
    Math.max(...visible[0].slice(1).map(c => c.box!.max.x)) -
    visible[0][1].box!.min.x
  if (!(padding > 0) || inkWidth + padding > data.width) return data
  const centered = [2, 5, 8].includes(data.attachmentPoint ?? 1)
  return {
    ...data,
    position: {
      ...data.position,
      x: data.position.x + padding * (centered ? 0.5 : 1)
    }
  }
}

/** Narrow numeric MTEXT uses authored padding, sometimes as a wrapped line. */
export function hasLeadingCadNumberWhitespace(data: MTextData): boolean {
  return (
    /^ +\d+$/.test(data.text) &&
    Number.isFinite(data.width) &&
    data.width > 0 &&
    Number.isFinite(data.height) &&
    data.height > 0 &&
    data.width < 1.5 * data.height &&
    (data.attachmentPoint ?? 1) === 1 &&
    (data.rotation ?? 0) === 0 &&
    (data.drawingDirection == null || [1, 5].includes(data.drawingDirection)) &&
    (data.directionVector == null ||
      (data.directionVector.x > 0 &&
        data.directionVector.y === 0 &&
        data.directionVector.z === 0))
  )
}

/**
 * The renderer widens boxes narrower than 1.5 heights and anchors to visible
 * ink, losing an authored whitespace-only first line. Restore that line only
 * when measured ink proves padding + number cannot fit, but each separately
 * fits. When both fit on one line, restore the padding removed by ink-based
 * left alignment. This changes a display copy, never source bubble numbering.
 */
export function fitLeadingCadNumberWhitespace(
  data: MTextData,
  chars: ReadonlyArray<{
    char: string
    box?: { min: { x: number }; max: { x: number } }
  }>
): MTextData {
  if (
    !hasLeadingCadNumberWhitespace(data) ||
    chars.map(c => c.char).join('') !== data.text
  )
    return data
  if (
    chars.some(
      c =>
        !c.box || !Number.isFinite(c.box.min.x) || !Number.isFinite(c.box.max.x)
    )
  )
    return data
  const spaces = chars.filter(c => c.char === ' ')
  const digits = chars.filter(c => c.char !== ' ')
  const left = Math.min(...spaces.map(c => c.box!.min.x))
  const spaceRight = Math.max(...spaces.map(c => c.box!.max.x))
  const wordLeft = Math.min(...digits.map(c => c.box!.min.x))
  const right = Math.max(...digits.map(c => c.box!.max.x))
  const factor = data.lineSpaceFactor ?? 1
  if (
    !Number.isFinite(factor) ||
    factor <= 0 ||
    spaceRight - left > data.width ||
    right - wordLeft > data.width ||
    wordLeft < spaceRight ||
    right < wordLeft
  )
    return data
  if (right - left <= data.width) {
    return {
      ...data,
      text: data.text.trimStart(),
      position: { ...data.position, x: data.position.x + wordLeft - left }
    }
  }
  return {
    ...data,
    text: data.text.trimStart(),
    position: {
      ...data.position,
      y: data.position.y - data.height * (5 / 3) * factor
    }
  }
}

/** Restrict hanging-punctuation compatibility to left-anchored single paragraphs. */
export function canFitTrailingCadPunctuation(data: MTextData): boolean {
  return (
    data.width > 0 &&
    Number.isFinite(data.width) &&
    data.height > 0 &&
    (data.rotation ?? 0) === 0 &&
    [1, 4, 7].includes(data.attachmentPoint ?? 1) &&
    (data.drawingDirection == null || [1, 5].includes(data.drawingDirection)) &&
    !/\\[PpSX]|[\r\n]/.test(data.text) &&
    /[\u3400-\u9fff]/.test(data.text) &&
    /[。，；：！？、）】》」』][}\s]*$/.test(data.text)
  )
}

/**
 * A full-width final punctuation glyph can fit even though its pen advance does
 * not. Permit that advance only when ALL unwrapped ink still fits the authored
 * frame. Never shrink text or widen genuinely overflowing paragraphs.
 */
export function fitTrailingCadPunctuation(
  data: MTextData,
  chars: ReadonlyArray<{ box?: { min: { x: number }; max: { x: number } } }>
): MTextData {
  if (!canFitTrailingCadPunctuation(data) || !chars.length) return data
  const boxes = chars.map(c => c.box)
  if (
    boxes.some(
      box => !box || !Number.isFinite(box.min.x) || !Number.isFinite(box.max.x)
    )
  )
    return data
  const min = Math.min(...boxes.map(box => box!.min.x))
  const max = Math.max(...boxes.map(box => box!.max.x))
  if (min < data.position.x - 1e-6 || max > data.position.x + data.width + 1e-6)
    return data
  return { ...data, width: data.width + 2 * data.height }
}

/** A single angular measurement; excludes prose, stacks and explicit breaks. */
export function isCadAngularMeasurement(text: string): boolean {
  return /^(?:\\pxq[clr];)?[0-9]+(?:\.[0-9]+)?(?:°|%%[dD])(?:(?:±|%%[pP])[0-9]+(?:\.[0-9]+)?(?:°|%%[dD]|['′]))?$/.test(
    text
  )
}

/** Compact CAD identifiers are words, not character-wrapped paragraphs. */
export function isUnbrokenCadIdentifier(data: MTextData): boolean {
  // A simple tolerance is one measurement, not two lines after the decimal
  // point. Keep explicit paragraphs and stacked tolerances on their own path.
  const simpleTolerance =
    /^(?:\\pxq[clr];)?[RrØ⌀Φφ]?[0-9]+(?:\.[0-9]+)?(?:±|%%[pP])[0-9]+(?:\.[0-9]+)?$/.test(
      data.text
    )
  return (
    data.width > 0 &&
    Number.isFinite(data.width) &&
    // Only horizontal MTEXT; native TEXT uses BOTTOM_TO_TOP (4).
    (data.drawingDirection == null ||
      data.drawingDirection === 1 ||
      data.drawingDirection === 5) &&
    (simpleTolerance ||
      isCadChamferMeasurement(data.text) ||
      isCadAngularMeasurement(data.text) ||
      /^(?:\\pxq[clr];)?[A-Za-z0-9][A-Za-z0-9._/\-]+$/.test(data.text))
  )
}

/** A single chamfer value, with only authored positive height/width runs.
 * Keep its degree suffix on the same line without changing text or font sizes.
 * Stacks, explicit breaks, font switches and prose stay on the normal path.
 */
export function isCadChamferMeasurement(text: string): boolean {
  let plain = text.replace(/^\\A[012];/, '')
  let depth = 0
  for (const c of plain) {
    if (c === '{') { if (++depth > 1) return false }
    if (c === '}') { if (--depth < 0) return false }
  }
  if (depth !== 0) return false
  const metrics = [...plain.matchAll(/\\[HW](\d+(?:\.\d+)?|\.\d+)x?;/g)]
  if (metrics.some(m => !(Number(m[1]) > 0))) return false
  plain = plain.replace(/\\[HW](\d+(?:\.\d+)?|\.\d+)x?;/g, '').replace(/[{}]/g, '')
  return /^\d+(?:\.\d+)?(?:±\d+(?:\.\d+)?)?×\d+(?:\.\d+)?°$/.test(plain)
}

/** Expand only the display frame; preserve its paragraph anchor in world space. */
export function fitUnbrokenCadIdentifier(
  data: MTextData,
  measuredWidth: number
): MTextData {
  if (!Number.isFinite(measuredWidth) || measuredWidth <= data.width)
    return data
  const width = measuredWidth + data.height // room for trailing SHX pen advance
  const attachment = data.attachmentPoint ?? 1
  const anchor = ((attachment - 1) % 3) / 2
  const alignment = data.text.match(/^\\pxq([clr]);/)?.[1]
  const paragraph =
    alignment === 'r'
      ? 1
      : alignment === 'l'
        ? 0
        : alignment === 'c'
          ? 0.5
          : anchor
  const offset = (anchor - paragraph) * (width - data.width)
  const rotation = data.rotation ?? 0
  return {
    ...data,
    width,
    position: {
      ...data.position,
      x: data.position.x + Math.cos(rotation) * offset,
      y: data.position.y + Math.sin(rotation) * offset
    }
  }
}
