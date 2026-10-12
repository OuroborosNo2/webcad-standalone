import type { TextStyle } from '@mlightcad/mtext-renderer'
import { resolveCadFontAlias } from './AcTrCadFontAlias'

describe('CAD font filename alias', () => {
  const style = {
    font: 'simfang_0',
    extendedFont: 'FangSong_GB2312',
    widthFactor: 0.7
  } as TextStyle
  it('uses the embedded family without changing the saved style or metrics', () => {
    expect(resolveCadFontAlias(style)).toEqual({
      ...style,
      font: 'FangSong_GB2312'
    })
    expect(style.font).toBe('simfang_0')
  })
  it('accepts the explicit filename case-insensitively', () => {
    expect(resolveCadFontAlias({ ...style, font: 'SIMFANG_0.TTF' }).font).toBe(
      'FangSong_GB2312'
    )
  })
  it('does not reinterpret modern fonts, unknown files or conflicting families', () => {
    for (const other of [
      { ...style, font: 'simfang.ttf' },
      { ...style, font: 'simfang_1' },
      { ...style, extendedFont: 'SimSun' },
      { ...style, extendedFont: '' },
      { ...style, bigFont: 'hztxt' }
    ])
      expect(resolveCadFontAlias(other)).toBe(other)
  })
})
