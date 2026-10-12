import type { MTextData } from '@mlightcad/mtext-renderer'
import { isCadAngularMeasurement } from './AcTrMTextWordLayout'

/** One authored numeric-angle scope; preserve its original height/width. */
export function scopedAngularText(text: string): string | undefined {
  const match = text.match(/^((?:\\A[012];)?\{((?:\\[HW](?:\d+(?:\.\d+)?|\.\d+)x?;)+))([^{}\\]+)(\})$/)
  if (!match || !isCadAngularMeasurement(match[3])) return undefined
  const numbers = [...match[2].matchAll(/\\[HW]([\d.]+)x?;/g)]
  if (numbers.some(part => !(Number(part[1]) > 0))) return undefined
  return match[1] + match[3].replace(/%%d/gi, '°').replace(/%%p/gi, '±') + match[4]
}

// Only an unscoped, single-line prose paragraph with an optional known layout
// prefix. Never scan font commands, stacks or escaped literals as visible text.
function proseAngleText(text: string): string | undefined {
  const prefix =
    text.match(/^\\px(?:sm\d+(?:\.\d+)?(?:,q[lcrj])?|q[lcrj]);/)?.[0] ?? ''
  const body = text.slice(prefix.length)
  if (
    !/[\u3400-\u9fff]/.test(body) ||
    /[\\{}\r\n]/.test(body) ||
    !/\d%%d/i.test(body)
  )
    return undefined
  const normalized = body
    .replace(/(\d)%%d/gi, '$1°')
    .replace(/(\d)%%p(?=[+-]?\d)/gi, '$1±')
  // Unknown percent codes may be custom SHX symbols; leave that paragraph alone.
  return normalized.includes('%%') ? undefined : prefix + normalized
}

/** Display-only compatibility for mtext-renderer 0.12.4.
 * Its paragraph parser ignores the `sm` line-spacing multiple. Preserve metrics
 * without changing the drawing, text frame, anchor or font height.
 * Recheck this adapter when upgrading the dependency.
 */
export function cadInlineMetrics(data: MTextData): MTextData {
  // The dependency tries legacy SHX code 126 for %%d before Unicode. In its
  // default simplex symbol font that is a tilde, not a degree. Use the current
  // text face's Unicode symbols for plain angular MTEXT and simple numeric
  // angles in prose. Do not reinterpret font scopes, arbitrary SHX codes or TEXT.
  if (
    (data.drawingDirection == null || [1, 5].includes(data.drawingDirection)) &&
    /%%[dDpP]/.test(data.text)
  ) {
    const text = isCadAngularMeasurement(data.text)
      ? data.text.replace(/%%d/gi, '°').replace(/%%p/gi, '±')
      : /^\d+\/\d+(?:\.\d+)?%%d$/i.test(data.text)
        ? data.text.replace(/%%d/gi, '°')
        : scopedAngularText(data.text) ?? proseAngleText(data.text)
    if (text != null) data = { ...data, text }
  }
  // Only a single paragraph with one leading spacing directive is supported.
  // Mixed paragraph spacing must not be flattened into one global factor.
  const spacing = data.text.match(/^\\pxsm((?:\d+(?:\.\d*)?|\.\d+));/)
  if (spacing && !/\\[pPNX]|[\r\n]/.test(data.text.slice(spacing[0].length))) {
    const factor = Number(spacing[1])
    if (Number.isFinite(factor) && factor >= 0.25 && factor <= 4) {
      return factor === data.lineSpaceFactor
        ? data
        : { ...data, lineSpaceFactor: factor }
    }
  }
  return data
}
