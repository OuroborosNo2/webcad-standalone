import type { MTextData } from '@mlightcad/mtext-renderer'
import { cadInlineMetrics } from '../src/util/AcTrMTextInlineMetrics'

const data: MTextData = {
  text: '',
  width: 69,
  height: 2.8,
  position: { x: 12, y: -6.588, z: 0 },
  attachmentPoint: 4,
  lineSpaceFactor: 1
}
const convert = (text: string) => cadInlineMetrics({ ...data, text })

describe('CAD inline metrics compatibility with mtext-renderer 0.12.4', () => {
  it.each([
    ["45%%D±30'", "45°±30'"],
    ['15%%d%%p5%%d', '15°±5°'],
    ['\\pxqr;60%%d', '\\pxqr;60°']
  ])('uses Unicode degree glyphs for the plain angle %s', (text, expected) => {
    const original = { ...data, text }
    const result = cadInlineMetrics(original)
    expect(result).toEqual({ ...original, text: expected })
    expect(original.text).toBe(text)
  })
  it.each([
    "45%%d\\P±30'",
    '{\\fExample;45%%d}',
    '\\\\45%%d',
    '%%126',
    '45%%d\\S+30^-10;'
  ])('does not reinterpret symbol codes inside %s', text => {
    const original = { ...data, text }
    expect(cadInlineMetrics(original)).toBe(original)
  })
  it.each([
    ['车刀80%%d', '车刀80°'],
    [
      '\\pxsm1.25,ql;倒度，孔口两端倒度0.2%%P0.1×45%%D。',
      '\\pxsm1.25,ql;倒度，孔口两端倒度0.2±0.1×45°。'
    ],
    ['\\pxqr;倒角45%%d。', '\\pxqr;倒角45°。']
  ])(
    'normalizes numeric angles in a simple prose paragraph %s',
    (text, expected) => {
      const original = { ...data, text }
      expect(cadInlineMetrics(original)).toEqual({
        ...original,
        text: expected
      })
      expect(original.text).toBe(text)
    }
  )
  it('composes symbol normalization with existing paragraph spacing', () => {
    expect(convert('\\pxsm1.25;倒角45%%d。')).toEqual({
      ...data,
      text: '\\pxsm1.25;倒角45°。',
      lineSpaceFactor: 1.25
    })
  })
  it.each([
    '{\\fExample;倒角45%%d。}',
    '倒角\\S45%%d^30;',
    '倒角45%%d\\P正文',
    '\\\\倒角45%%d',
    '倒角45%%d\n正文',
    '倒角45%%d%%126',
    '孔%%c3，倒角45%%d',
    '说明%%D',
    '公差0.2%%P0.1',
    '\\pxunknown;倒角45%%d',
    '{倒角45%%d}',
    '倒角45%%d\\H2x;正文'
  ])('preserves unsupported prose formatting or symbol sequences %s', text => {
    const original = { ...data, text }
    expect(cadInlineMetrics(original)).toBe(original)
  })
  it('does not normalize native TEXT prose', () => {
    const original = { ...data, text: '倒角45%%d', drawingDirection: 4 }
    expect(cadInlineMetrics(original)).toBe(original)
  })
  it('leaves native TEXT degree handling alone', () => {
    const original = { ...data, text: '45%%d', drawingDirection: 4 }
    expect(cadInlineMetrics(original)).toBe(original)
  })
  it('restores paragraph spacing without editing source text or width', () => {
    const original = { ...data, text: '\\pxsm1.5;{\\W0.65;目视检查。}' }
    const result = cadInlineMetrics(original)
    expect(result.text).toBe(original.text)
    expect(result.lineSpaceFactor).toBe(1.5)
    expect(result.width).toBe(original.width)
    expect(result.height).toBe(original.height)
    expect(result.position).toEqual(original.position)
    expect(original.text).toBe('\\pxsm1.5;{\\W0.65;目视检查。}')
    expect(original.lineSpaceFactor).toBe(1)
  })
  it('leaves plain text and style-level width alone', () => {
    expect(cadInlineMetrics(data)).toBe(data)
    expect(convert('发  往：12C\\P\\P共 2 份').text).toBe(
      '发  往：12C\\P\\P共 2 份'
    )
  })
  it('preserves font switches, relative widths, escaped literals and nested scopes', () => {
    const raw = '\\\\W0.65;{\\fExample W0.5|b0;\\W0.5x;A}{\\W.65;中}'
    expect(convert(raw).text).toBe(raw)
  })
  it.each(['0', '-1', 'NaN', 'Infinity', 'junk'])(
    'does not reinterpret invalid width %s',
    value => {
      const raw = `\\W${value};文`
      expect(convert(raw).text).toBe(raw)
    }
  )
  it('uses paragraph multiple instead of multiplying entity spacing twice', () => {
    expect(
      cadInlineMetrics({
        ...data,
        lineSpaceFactor: 1.5,
        text: '\\pxsm1.2;正文'
      }).lineSpaceFactor
    ).toBe(1.2)
  })
  it.each([
    '\\pxsm1.5;一\\P二',
    '\\pxsm1.5;一\\pxsm1.2;二',
    '\\pxsm0;正文',
    '\\pxsm5;正文',
    '{\\pxsm1.5;正文}'
  ])('does not flatten unsupported paragraph layout %s', raw => {
    expect(convert(raw).lineSpaceFactor).toBe(1)
  })
})
