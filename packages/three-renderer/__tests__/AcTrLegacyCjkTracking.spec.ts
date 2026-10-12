import type { MTextData, TextStyle } from '@mlightcad/mtext-renderer'
import {
  legacyCjkTrackingProbe,
  fitLegacyCjkTracking
} from '../src/util/AcTrLegacyCjkTracking'

const style = {
  font: 'FangSong_GB2312',
  widthFactor: 0.7,
  bigFont: ''
} as TextStyle
const data: MTextData = {
  text: '\\pxsm1.5;{\\W0.65;目视检查零件表面、锈蚀等缺陷。}',
  width: 67.68,
  height: 2.8,
  attachmentPoint: 4,
  position: { x: 12, y: -6.588, z: 0 },
  lineSpaceFactor: 1.5
}
const glyphs = (advance: number) =>
  [0.3, 0.3 + advance].map(x => ({ char: '口', box: { min: { x } } }))

describe('legacy CJK paragraph advance compatibility', () => {
  const mixed = { ...data, text: '{\\W0.66;倒角0.4±0.1×45°。}', height: 3 }
  const mixedGlyphs = (height = 3) => {
    const symbols = [...'口0.4±1×5°']
    return symbols.flatMap((char, i) =>
      [0, 1].map(n => ({
        char,
        box: {
          min: {
            x:
              i * 10 +
              n *
                height *
                0.66 *
                1.462857142857 *
                (/[0-9.]/.test(char) ? 0.5 : 1)
          }
        }
      }))
    )
  }
  it('measures each numeric/symbol advance using repeated glyphs', () => {
    expect(legacyCjkTrackingProbe(mixed, style)?.text).toBe(
      '{\\W0.66;口口00..44±±11××55°°}'
    )
  })
  it.each([3, 6])(
    'calibrates mixed angles at height %s without changing glyph size or frame',
    height => {
      const source = { ...mixed, height }
      const result = fitLegacyCjkTracking(source, style, mixedGlyphs(height))
      expect(result.text.replace(/\\T[^;]+;/g, '')).toBe(source.text)
      expect({ ...result, text: source.text }).toEqual(source)
      expect(source.text).not.toContain('\\T')
      const degreeTracking = Number(result.text.match(/\\T([^;]+);°/)![1])
      expect(degreeTracking * height * 0.66 * 1.462857142857).toBeCloseTo(
        (height * 0.66 * 8) / 21,
        8
      )
    }
  )
  it.each([
    '{\\W0.66;倒角45° English。}',
    '{\\W0.66;倒角45° 空格。}',
    '{\\W0.66;倒角45°\\P下一行。}',
    '{\\W0.66;\\T1;倒角45°。}',
    '{\\W0.66;倒角45%%D。}',
    '{\\W0.66;倒角45°\\fOther;。}',
    '{\\W0.66;45°。}',
    '{\\W0.66;尺寸0.4±0.1。}'
  ])('does not extend mixed calibration to unsupported text %s', text => {
    expect(legacyCjkTrackingProbe({ ...mixed, text }, style)).toBeUndefined()
  })
  it('rejects missing mixed glyphs or a different fallback advance', () => {
    expect(fitLegacyCjkTracking(mixed, style, [])).toBe(mixed)
    const measured = mixedGlyphs()
    measured[3].box.min.x += 0.1
    expect(fitLegacyCjkTracking(mixed, style, measured)).toBe(mixed)
  })
  it('measures repeated identical glyphs, independent of bearing and frame', () => {
    expect(legacyCjkTrackingProbe(data, style)).toEqual({
      ...data,
      text: '{\\W0.65;口口}',
      width: Infinity,
      attachmentPoint: 1,
      position: { x: 0, y: 0, z: 0 }
    })
  })
  it('preserves source data, glyph width, height, anchor and line spacing', () => {
    const original = JSON.parse(JSON.stringify(data))
    const result = fitLegacyCjkTracking(data, style, glyphs(2.6624))
    const ratio = Number(result.text.match(/\\T([^;]+);/)![1])
    expect(2.6624 * ratio).toBeCloseTo(2.602905027932962, 10)
    expect({ ...result, text: data.text }).toEqual(original)
    expect(data).toEqual(original)
    expect(result.text.replace(/\\T[^;]+;/, '')).toBe(data.text)
  })
  it.each([3, 5.6])(
    'scales with height %s rather than page coordinates',
    height => {
      const result = fitLegacyCjkTracking(
        { ...data, height },
        style,
        glyphs((2.6624 * height) / 2.8)
      )
      expect(Number(result.text.match(/\\T([^;]+);/)![1])).toBeCloseTo(
        0.977653631285,
        8
      )
    }
  )
  it.each([
    '{\\W0.65;中文 English。}',
    '{\\W0.65;中文 空格。}',
    '{\\W0.65;中文\\P第二行。}',
    '{\\W0.65;中文\\T0.8;间距。}',
    '{\\W0.65;中文\\fSimSun;字体。}',
    '{\\W0.65;中文\\S1^2;。}',
    '{\\W0.65x;相对字宽。}',
    '{\\W0;零字宽。}',
    '普通正文。'
  ])('leaves unsupported runs untouched: %s', text => {
    const value = { ...data, text }
    expect(legacyCjkTrackingProbe(value, style)).toBeUndefined()
    expect(fitLegacyCjkTracking(value, style, glyphs(2.6624))).toBe(value)
  })
  it.each([
    { font: 'FangSong' },
    { font: 'simfang.ttf' },
    { bigFont: 'hztxt' },
    { extendedFont: 'SimSun' }
  ])('does not calibrate other fonts %p', extra => {
    expect(legacyCjkTrackingProbe(data, { ...style, ...extra })).toBeUndefined()
  })
  it.each([
    { width: Infinity },
    { width: 0 },
    { height: NaN },
    { rotation: 1 },
    { attachmentPoint: 5 },
    { drawingDirection: 4 },
    { directionVector: { x: 0, y: 1, z: 0 } }
  ])('does not reinterpret unsupported geometry %p', extra => {
    expect(legacyCjkTrackingProbe({ ...data, ...extra }, style)).toBeUndefined()
  })
  it.each([0, -2, NaN, Infinity, 1, 4, 2.602905027932962])(
    'rejects invalid, large or unnecessary advance correction %s',
    advance => {
      expect(fitLegacyCjkTracking(data, style, glyphs(advance))).toBe(data)
    }
  )
  it('rejects missing or unrelated glyph measurements', () => {
    expect(fitLegacyCjkTracking(data, style, [])).toBe(data)
    expect(
      fitLegacyCjkTracking(data, style, [{ char: '口' }, { char: '口' }])
    ).toBe(data)
    expect(
      fitLegacyCjkTracking(data, style, [
        { char: '字', box: { min: { x: 0 } } },
        { char: '口', box: { min: { x: 2.6624 } } }
      ])
    ).toBe(data)
  })
})
