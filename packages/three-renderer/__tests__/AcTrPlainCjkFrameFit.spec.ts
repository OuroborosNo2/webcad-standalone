import type { MTextData } from '@mlightcad/mtext-renderer'
import {
  canFitPlainCjkToAuthoredWidth,
  fitPlainCjkToAuthoredWidth,
  plainCjkFrameBody,
  plainCjkFrameFitProbe
} from '../src/util/AcTrPlainCjkFrameFit'

const company: MTextData = {
  text: '第六一八研究所',
  width: 28.767,
  height: 3.6,
  attachmentPoint: 1,
  position: { x: -65.6165, y: 135.5, z: 0 }
}

const char = (c: string, min: number, max: number) => ({
  char: c,
  box: { min: { x: min }, max: { x: max } }
})

describe('plain CJK authored-width frame fit', () => {
  it('recognizes jingche company title and fangsong-scoped runs', () => {
    expect(plainCjkFrameBody(company.text)).toBe('第六一八研究所')
    expect(
      plainCjkFrameBody('\\pxql;{\\f仿宋|b0|i0|c134|p2;加工完成后用气枪吹干净孔内杂物。}')
    ).toBe('加工完成后用气枪吹干净孔内杂物。')
    expect(canFitPlainCjkToAuthoredWidth(company)).toBe(true)
    expect(plainCjkFrameFitProbe(company)?.width).toBe(Infinity)
  })

  it('compresses tracking when ink overflows the authored frame', () => {
    // 7 glyphs × ~4.5 > 28.767
    const chars = [...'第六一八研究所'].map((c, i) =>
      char(c, i * 4.5, i * 4.5 + 4.2)
    )
    const fitted = fitPlainCjkToAuthoredWidth(company, chars)
    expect(fitted.text).toMatch(/^\\T0\.9/)
    expect(fitted.text).toContain('第六一八研究所')
    expect(fitted.width).toBe(company.width)
    expect(company.text).toBe('第六一八研究所')
  })

  it('injects tracking inside an inline font scope', () => {
    const data: MTextData = {
      ...company,
      text: '{\\f仿宋|b0|i0|c134|p2;第六一八研究所}',
      width: 20
    }
    const chars = [...'第六一八研究所'].map((c, i) =>
      char(c, i * 4, i * 4 + 3.8)
    )
    expect(fitPlainCjkToAuthoredWidth(data, chars).text).toMatch(
      /^\{\\f仿宋\|b0\|i0\|c134\|p2;\\T/
    )
  })

  it('leaves fitting or unmeasurable content alone', () => {
    const tight = [...'第六一八研究所'].map((c, i) =>
      char(c, i * 3, i * 3 + 2.8)
    )
    expect(fitPlainCjkToAuthoredWidth(company, tight)).toBe(company)
    expect(fitPlainCjkToAuthoredWidth(company, [])).toBe(company)
  })

  it.each([
    { text: '440C' },
    { text: '第六\\P一八' },
    { text: '\\T0.9;第六一八研究所' },
    { width: 0 },
    { attachmentPoint: 3 },
    { rotation: 1 }
  ])('rejects unsupported %o', extra => {
    expect(canFitPlainCjkToAuthoredWidth({ ...company, ...extra })).toBe(false)
  })
})
