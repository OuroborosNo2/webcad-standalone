import type { TextStyle } from '@mlightcad/mtext-renderer'

/** An exported filename alias is not a different typeface. Resolve only the
 * audited alias when the STYLE's embedded family confirms its identity.
 * Return a display copy; do not rewrite STYLE records in the saved drawing.
 */
export function resolveCadFontAlias(style: TextStyle): TextStyle {
  if (
    /^simfang_0(?:\.ttf)?$/i.test(style.font) &&
    /^fangsong_gb2312$/i.test(style.extendedFont ?? '') &&
    !style.bigFont
  ) {
    return { ...style, font: style.extendedFont! }
  }
  return style
}
