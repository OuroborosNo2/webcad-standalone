import type { MTextData, TextStyle } from '@mlightcad/mtext-renderer'
import type { Line, Object3D } from 'three'

/** Works on both worker-reconstructed and main-thread SHX glyph trees. */
export function hasStrokeGlyphs(rendered: Object3D): boolean {
  let hasStrokes = false
  rendered.traverse(object => {
    if ((object as Line).isLine) hasStrokes = true
  })
  return hasStrokes
}

/** Keep spaced Chinese field labels in one bigfont metric system. */
export function chineseLabelDisplayStyle(
  data: MTextData,
  style: TextStyle
): TextStyle {
  const bigFont = style.bigFont?.trim()
  // Restrict this compatibility path to plain, horizontal Chinese labels.
  // Mixed dimensions, paragraphs, inline font commands and Latin text retain
  // their primary-font spacing. No source text, style or coordinates change.
  if (
    !bigFont ||
    !/\.shx$/i.test(bigFont) ||
    data.rotation ||
    !/^[\u3400-\u9fff]+(?: +[\u3400-\u9fff]+)+$/.test(data.text)
  )
    return style
  return { ...style, font: bigFont.replace(/\.shx$/i, '') }
}

/** SHX uses a stroke baseline; only mesh fonts need the legacy half-cell shift. */
export function nativeTextBaselineOffset(
  data: MTextData,
  isShx: boolean
): number {
  // BOTTOM_TO_TOP=4 is the native TEXT adapter, attachment 10..12 is baseline.
  const baseline = data.attachmentPoint
  return !isShx &&
    data.drawingDirection === 4 &&
    (baseline === 10 || baseline === 11 || baseline === 12)
    ? data.height * 0.5
    : 0
}

/**
 * Mesh Top* MTEXT hangs from the attachment with a tight TT glyph box, so
 * table rows (加工要求 `\pxql`) read higher than COM Plot's SHX/Plot face.
 * Nudge the display root downward by a fraction of height. Does not apply to
 * native TEXT (drawingDirection=4) or SHX strokes. Factor is display-only.
 */
export const MESH_MTEXT_TOP_ATTACHMENT_NUDGE = 0.18

export function meshMTextTopAttachmentOffset(
  data: MTextData,
  isShx: boolean
): number {
  const ap = data.attachmentPoint ?? 1
  if (
    isShx ||
    !(data.height > 0) ||
    !Number.isFinite(data.height) ||
    (data.rotation ?? 0) !== 0 ||
    ![1, 2, 3].includes(ap) ||
    data.drawingDirection === 4 ||
    (data.drawingDirection != null && ![1, 5].includes(data.drawingDirection))
  )
    return 0
  return data.height * MESH_MTEXT_TOP_ATTACHMENT_NUDGE
}
