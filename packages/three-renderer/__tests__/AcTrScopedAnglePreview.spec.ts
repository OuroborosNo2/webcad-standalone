import { scopedAngularText, cadInlineMetrics } from '../src/util/AcTrMTextInlineMetrics'

describe('scoped numeric degree compatibility', () => {
  it.each([
    [String.raw`{\H0.9375x;\W0.7;45%%D%%P1%%D}`, String.raw`{\H0.9375x;\W0.7;45°±1°}`],
    [String.raw`\A1;{\H0.9375x;\W0.7;45%%D%%P1%%D}`, String.raw`\A1;{\H0.9375x;\W0.7;45°±1°}`],
    [String.raw`{\H0.5x;30%%d%%p5%%d}`, String.raw`{\H0.5x;30°±5°}`],
    [String.raw`{\W.7;45%%d±30'}`, String.raw`{\W.7;45°±30'}`]
  ])('changes only encoded angular glyphs: %s', (raw, expected) => {
    expect(scopedAngularText(raw)).toBe(expected)
  })
  it.each([
    String.raw`{\fCustom;45%%d}`, String.raw`{\H0x;45%%d}`,
    String.raw`{\H-1x;45%%d}`, String.raw`{\H1x;倒角45%%d}`,
    String.raw`{\H1x;45%%d\P下一行}`, String.raw`{\H1x;45%%d\S1^0;}`,
    String.raw`{\H1x;45%%d%%126}`, String.raw`{\H1x;{45%%d}}`,
    String.raw`\A3;{\H1x;45%%d}`, String.raw`\A1;\A1;{\H1x;45%%d}`,
    String.raw`{\\H1x;45%%d}`, String.raw`{\H1x;30}`
  ])('rejects unsupported scopes: %s', raw => expect(scopedAngularText(raw)).toBeUndefined())
  it('does not mutate source or treat native TEXT as MTEXT', () => {
    const raw = String.raw`{\H.5x;45%%d}`
    const data = { text: raw, width: 10, height: 3, position: { x: 0, y: 0, z: 0 }, drawingDirection: 4 }
    expect(cadInlineMetrics(data)).toBe(data)
    expect(data.text).toBe(raw)
  })
  it('normalizes the numeric angle-gauge identifier without touching its numbers', () => {
    const data = { text: '0129/45%%D', width: 10, height: 3, position: { x: 0, y: 0, z: 0 } }
    expect(cadInlineMetrics(data)).toEqual({ ...data, text: '0129/45°' })
    for (const raw of ['0129/45%%D%%126', '0129/45~', '0129/45', 'ABC/45%%D']) {
      const original = { ...data, text: raw }
      expect(cadInlineMetrics(original)).toBe(original)
    }
  })
})
