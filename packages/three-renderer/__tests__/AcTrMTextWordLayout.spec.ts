import type { MTextData, TextStyle } from '@mlightcad/mtext-renderer'
import {
  cadFormattedPaddingProbe,
  fitCadFormattedPadding,
  hasLeadingCadNumberWhitespace,
  fitLeadingCadNumberWhitespace,
  canFitTrailingCadPunctuation,
  fitTrailingCadPunctuation,
  fitUnbrokenCadIdentifier,
  isUnbrokenCadIdentifier
} from '../src/util/AcTrMTextWordLayout'

describe('leading whitespace across inline font/height runs', () => {
  const data: MTextData = {
    text: '   {\\H0.75x;   数控铣床}',
    width: 45,
    height: 4,
    attachmentPoint: 1,
    position: { x: 100, y: 20, z: 0 }
  }
  const char = (char: string, min: number, max: number) => ({
    char,
    box: { min: { x: min }, max: { x: max } }
  })
  const measurements = [
    [char('M', 0, 2), char('数', 12, 15), char('控', 15, 18)],
    [char('M', 0, 2), char('数', 3, 6), char('控', 6, 9)]
  ]
  it('strips only prefix spaces for measurement, preserving format commands', () => {
    const probes = cadFormattedPaddingProbe(data)!
    expect(probes[0].text).toBe('M' + data.text)
    expect(probes[1].text).toBe('M{\\H0.75x;数控铣床}')
    expect(probes[0].width).toBe(Infinity)
    expect(probes[0].attachmentPoint).toBe(1)
    expect(data.text).toBe('   {\\H0.75x;   数控铣床}')
  })
  it('restores measured padding without changing source text, font size or width', () => {
    const result = fitCadFormattedPadding(data, measurements)
    expect(result.position).toEqual({ x: 109, y: 20, z: 0 })
    expect(result.text).toBe(data.text)
    expect(result.height).toBe(data.height)
    expect(result.width).toBe(data.width)
    expect(data.position.x).toBe(100)
  })
  it('restores half of padding for a centered frame', () => {
    expect(
      fitCadFormattedPadding({ ...data, attachmentPoint: 5 }, measurements)
        .position.x
    ).toBe(104.5)
  })
  it('accepts title font switches while preserving every inline command', () => {
    const title = {
      ...data,
      text: '{\\fSimSun|b0|i0|c134|p2;\\H0.8x;   \\fSimSun|b1|i0|c134|p2;\\H1.25x;技术条件图表}'
    }
    expect(cadFormattedPaddingProbe(title)![1].text).toBe(
      'M' + title.text.replace('   ', '')
    )
  })
  it.each([
    '{\\H0.75x;文字}',
    '   {\\H0.75x;}',
    '   {\\H0.75x;文本\\P第二行}',
    '   {\\H0.75x;\\pxqc;文本}',
    '   {\\H0.75x;\\S1/2;}'
  ])('does not intercept unsupported text %s', text => {
    expect(cadFormattedPaddingProbe({ ...data, text })).toBeUndefined()
  })
  it.each([
    { rotation: 1 },
    { attachmentPoint: 3 },
    { drawingDirection: 4 },
    { directionVector: { x: 0, y: 1, z: 0 } },
    { width: Infinity }
  ])('does not intercept unsupported placement %o', extra => {
    expect(cadFormattedPaddingProbe({ ...data, ...extra })).toBeUndefined()
  })
  it('does not move overflowing or unmeasurable content', () => {
    expect(
      fitCadFormattedPadding({ ...data, width: 10 }, measurements).position
    ).toBe(data.position)
    expect(fitCadFormattedPadding(data, [])).toBe(data)
    expect(
      fitCadFormattedPadding(data, [measurements[0], [{ char: 'M' }]])
    ).toBe(data)
    expect(
      fitCadFormattedPadding(data, [
        measurements[0],
        [char('M', 0, 2), char('字', 3, 6)]
      ])
    ).toBe(data)
  })
})

describe('plain padded table units', () => {
  const data: MTextData = {
    text: ' '.repeat(21) + 'kg',
    height: 3,
    width: 50,
    attachmentPoint: 4,
    position: { x: -100, y: 20, z: 0 }
  }
  const char = (char: string, x: number) => ({
    char,
    box: { min: { x }, max: { x: x + 1 } }
  })
  const measured = [
    [char('M', 0), char('k', 32), char('g', 34)],
    [char('M', 0), char('k', 2), char('g', 4)]
  ]
  it.each(['kg', '件', '条', '％', '%', 'mm'])(
    'measures authored spaces for %s without hardcoded unit coordinates',
    word => {
      const original = { ...data, text: ' '.repeat(21) + word }
      const probes = cadFormattedPaddingProbe(original)!
      expect(probes[0].text).toBe('M' + original.text)
      expect(probes[1].text).toBe('M' + word)
    }
  )
  it('restores only measured horizontal padding on a display copy', () => {
    const result = fitCadFormattedPadding(data, measured)
    expect(result.position).toEqual({ x: -70, y: 20, z: 0 })
    expect(result.text).toBe(data.text)
    expect(result.width).toBe(50)
    expect(result.height).toBe(3)
    expect(data.position.x).toBe(-100)
  })
  const legacyStyle = { font: 'FangSong_GB2312', widthFactor: 0.7 } as TextStyle
  it.each([
    ['kg', 39.9],
    ['件', 31.535195530726],
    ['条', 31.535195530726],
    ['％', 31.535195530726],
    ['%', 39.9]
  ] as const)(
    'matches same-script AutoCAD padding for %s',
    (unit, expected) => {
      const original = { ...data, text: ' '.repeat(21) + unit }
      const result = fitCadFormattedPadding(original, measured, legacyStyle)
      expect(result.position.x - original.position.x).toBeCloseTo(expected)
      expect(result.position.y).toBe(original.position.y)
      expect(result.text).toBe(original.text)
      expect(original.position.x).toBe(-100)
    }
  )
  it.each([' 54', ' 3 '])(
    'restores numeric padding for %s without changing row or size',
    text => {
      const original = {
        ...data,
        text,
        height: 4,
        width: 24.17966696291876,
        attachmentPoint: 1
      }
      expect(cadFormattedPaddingProbe(original)).toBeDefined()
      const result = fitCadFormattedPadding(original, measured, legacyStyle)
      expect(result.position.x - original.position.x).toBeCloseTo(
        2.533333333333
      )
      expect(result.position.y).toBe(original.position.y)
      expect(result.height).toBe(4)
      expect(result.text).toBe(text)
    }
  )
  it.each([
    [2, 3, 3.003351955307],
    [10, 3, 15.016759776536],
    [21, 6, 63.070391061452]
  ])(
    'scales CJK padding independently of Latin padding',
    (count, height, expected) => {
      const original = {
        ...data,
        text: ' '.repeat(count) + '件',
        height,
        width: 100
      }
      expect(
        fitCadFormattedPadding(original, measured, legacyStyle).position.x -
          original.position.x
      ).toBeCloseTo(expected)
    }
  )
  it('keeps CJK/fullwidth units in a separate column from kg', () => {
    const x = (unit: string) =>
      fitCadFormattedPadding(
        { ...data, text: ' '.repeat(21) + unit },
        measured,
        legacyStyle
      ).position.x
    expect(x('件')).toBeCloseTo(x('条'))
    expect(x('件')).toBeCloseTo(x('％'))
    expect(x('kg') - x('件')).toBeCloseTo(8.364804469274)
  })
  it.each([
    [2, 3, 0.7, 3.8],
    [10, 3, 0.7, 19],
    [21, 6, 0.7, 79.8],
    [21, 3, 1, 57]
  ])(
    'scales the legacy font metric with spaces, height and width factor',
    (count, height, factor, expected) => {
      const original = {
        ...data,
        text: ' '.repeat(count) + 'kg',
        height,
        width: 100
      }
      const result = fitCadFormattedPadding(original, measured, {
        ...legacyStyle,
        widthFactor: factor
      })
      expect(result.position.x - original.position.x).toBeCloseTo(expected)
    }
  )
  it.each(['simfang.ttf', 'FangSong', 'simplex', 'SimSun'])(
    'does not override %s metrics',
    font => {
      expect(
        fitCadFormattedPadding(data, measured, { ...legacyStyle, font })
          .position.x
      ).toBe(-70)
    }
  )
  it('keeps explicit font runs, other words and alternate font bindings on measured spacing', () => {
    for (const extra of [{ bigFont: 'hztxt' }, { extendedFont: 'FangSong' }]) {
      expect(
        fitCadFormattedPadding(data, measured, { ...legacyStyle, ...extra })
          .position.x
      ).toBe(-70)
    }
    expect(
      fitCadFormattedPadding(
        { ...data, text: '   identifier' },
        measured,
        legacyStyle
      ).position.x
    ).toBe(-70)
    expect(
      fitCadFormattedPadding(
        { ...data, text: '   {\\H1x;kg}' },
        measured,
        legacyStyle
      ).position.x
    ).toBe(-70)
  })
  it('refuses a legacy font padding that cannot fit in the original frame', () => {
    const narrow = { ...data, width: 35 }
    expect(fitCadFormattedPadding(narrow, measured, legacyStyle)).toBe(narrow)
  })
  it.each([' kg', '  ', '  kg per part', '  kg\\Pnext', '  {kg}', '  kg\t'])(
    'does not intercept unrelated or unsupported text %s',
    text => {
      expect(cadFormattedPaddingProbe({ ...data, text })).toBeUndefined()
    }
  )
  it.each([
    { width: 3, text: '  15' },
    { attachmentPoint: 5 },
    { attachmentPoint: 6 },
    { rotation: 1 },
    { drawingDirection: 4 }
  ])('keeps unsupported placement unchanged: %o', extra => {
    expect(cadFormattedPaddingProbe({ ...data, ...extra })).toBeUndefined()
  })
  it('does not shift overflowing, negative or invalid measurements', () => {
    expect(
      fitCadFormattedPadding({ ...data, width: 20 }, measured).position
    ).toBe(data.position)
    expect(fitCadFormattedPadding(data, [...measured].reverse())).toBe(data)
    expect(fitCadFormattedPadding(data, [])).toBe(data)
    expect(fitCadFormattedPadding(data, [[char('M', NaN)], measured[1]])).toBe(
      data
    )
  })
})

describe('authored leading whitespace in narrow numeric MTEXT', () => {
  const data: MTextData = {
    text: ' 15',
    height: 3.5,
    width: 3.420730428559494,
    attachmentPoint: 1,
    position: { x: -4980.9165, y: 33.9936317578744, z: 0 }
  }
  const chars = [
    { char: ' ', box: { min: { x: 0 }, max: { x: 1.225 } } },
    { char: '1', box: { min: { x: 1.617 }, max: { x: 2.639 } } },
    { char: '5', box: { min: { x: 3.213 }, max: { x: 4.571 } } }
  ]
  it('preserves a whitespace-only wrapped first line without changing source', () => {
    const result = fitLeadingCadNumberWhitespace(data, chars)
    expect(result.text).toBe('15')
    expect(result.position.y).toBeCloseTo(28.160298424541)
    expect(result.position.x).toBe(data.position.x)
    expect(result.height).toBe(data.height)
    expect(data.text).toBe(' 15')
    expect(data.position.y).toBe(33.9936317578744)
  })
  it('uses authored line spacing', () => {
    expect(
      fitLeadingCadNumberWhitespace({ ...data, lineSpaceFactor: 1.5 }, chars)
        .position.y
    ).toBeCloseTo(data.position.y - 8.75)
  })
  it.each(['15', ' label', ' 1.5', ' 15\\P16', '\\H2; 15'])(
    'leaves unrelated text %s alone',
    text => {
      expect(hasLeadingCadNumberWhitespace({ ...data, text })).toBe(false)
    }
  )
  it('preserves horizontal padding when the number fits on the original line', () => {
    const source = { ...data, text: ' 2' }
    const result = fitLeadingCadNumberWhitespace(source, [
      chars[0],
      { char: '2', box: { min: { x: 1.393 }, max: { x: 2.779 } } }
    ])
    expect(result.text).toBe('2')
    expect(result.position.x).toBeCloseTo(data.position.x + 1.393)
    expect(result.position.y).toBe(data.position.y)
    expect(source.text).toBe(' 2')
    expect(source.position).toBe(data.position)
  })
  it('keeps a fitting two-digit number on the same line', () => {
    expect(
      fitLeadingCadNumberWhitespace({ ...data, width: 5 }, chars).position.y
    ).toBe(data.position.y)
    expect(
      fitLeadingCadNumberWhitespace({ ...data, width: 5 }, chars).position.x
    ).toBeCloseTo(data.position.x + 1.617)
  })
  it('does not move text when measurement is absent or the word overflows', () => {
    expect(fitLeadingCadNumberWhitespace(data, [])).toBe(data)
    expect(
      fitLeadingCadNumberWhitespace(
        data,
        chars.map(c => ({ char: c.char }))
      )
    ).toBe(data)
    expect(
      fitLeadingCadNumberWhitespace({ ...data, width: 2 }, chars).position
    ).toBe(data.position)
  })
  it.each([
    { rotation: 1 },
    { attachmentPoint: 4 },
    { drawingDirection: 4 },
    { directionVector: { x: 0, y: 1, z: 0 } },
    { width: 0 }
  ])('leaves unsupported placement %o alone', extra => {
    expect(hasLeadingCadNumberWhitespace({ ...data, ...extra })).toBe(false)
  })
})

describe('trailing CAD punctuation', () => {
  const data = {
    text: '{\\C256;按尺寸80×50打印标签\\T0.95;。}',
    width: 68.88,
    height: 3,
    position: { x: -4991, y: 82, z: 0 },
    attachmentPoint: 4,
    drawingDirection: 5
  }
  it('allows pen advance but keeps all ink inside the original left-anchored frame', () => {
    const chars = [{ box: { min: { x: -4991 }, max: { x: -4922.5 } } }]
    const result = fitTrailingCadPunctuation(data, chars)
    expect(result.width).toBeCloseTo(74.88)
    expect(result.position).toEqual(data.position)
    expect(result.text).toBe(data.text)
    expect(result.height).toBe(3)
    expect(data.width).toBe(68.88)
  })
  it.each([
    '正常换行\\P下一行。',
    '\\pxqc;居中。',
    '12\\S+0.2^-0.1;。',
    '段落\n换行。',
    '没有末尾标点'
  ])('does not override %s', text => {
    expect(canFitTrailingCadPunctuation({ ...data, text })).toBe(false)
  })
  it('does not widen genuinely overflowing or unmeasurable paragraphs', () => {
    expect(
      fitTrailingCadPunctuation(data, [
        { box: { min: { x: -4991 }, max: { x: -4920 } } }
      ])
    ).toBe(data)
    expect(fitTrailingCadPunctuation(data, [])).toBe(data)
    expect(fitTrailingCadPunctuation(data, [{}])).toBe(data)
  })
  it('leaves center/right/rotated/native TEXT placement alone', () => {
    for (const extra of [
      { attachmentPoint: 5 },
      { attachmentPoint: 6 },
      { rotation: 1 },
      { drawingDirection: 4 }
    ]) {
      expect(canFitTrailingCadPunctuation({ ...data, ...extra })).toBe(false)
    }
  })
})

const sample = (text = 'GJB2294A-2014'): MTextData => ({
  text,
  width: 30,
  height: 5,
  position: { x: 100, y: 200, z: 0 },
  attachmentPoint: 5
})

describe('unbroken CAD identifier display layout', () => {
  test.each([
    'GJB2294A-2014',
    '\\pxqr;13Cr11Ni2W2MoV',
    'S18.93.9800',
    'R0.5±0.2',
    'R0.5%%p0.2',
    '2.925±0.075',
    "45%%D±30'",
    '45°±30′',
    '15%%d%%p5%%d',
    '\\pxqr;60°',
    '12.5°±0.5°'
  ])('keeps %s as a word', text =>
    expect(isUnbrokenCadIdentifier(sample(text))).toBe(true)
  )
  test.each([
    'normal wrapping text',
    '第一行\\P第二行',
    '12\\S+0.2^-0.1;',
    '中文技术要求',
    ' 80°车刀R0.4',
    '45°\\P±30′',
    '45°±30',
    '45°\\S+30^-10;',
    '车刀45°'
  ])('preserves normal paragraph/stack wrapping for %s', text =>
    expect(isUnbrokenCadIdentifier(sample(text))).toBe(false)
  )
  it('does not change short identifiers or source data', () => {
    const data = sample()
    expect(fitUnbrokenCadIdentifier(data, 20)).toBe(data)
    const expanded = fitUnbrokenCadIdentifier(data, 35)
    expect(expanded.width).toBe(40)
    expect(expanded.position).toEqual(data.position)
    expect(data.width).toBe(30)
  })
  it('does not fit native TEXT, unbounded frames or explicit angle paragraphs', () => {
    expect(
      isUnbrokenCadIdentifier({ ...sample('45°±30′'), drawingDirection: 4 })
    ).toBe(false)
    expect(
      isUnbrokenCadIdentifier({ ...sample('45°±30′'), width: Infinity })
    ).toBe(false)
    expect(isUnbrokenCadIdentifier({ ...sample('45°±30′'), width: 0 })).toBe(
      false
    )
  })
  it('preserves the right paragraph edge, including rotated labels', () => {
    const data = sample('\\pxqr;13Cr11Ni2W2MoV')
    const expanded = fitUnbrokenCadIdentifier(data, 35)
    expect(expanded.position.x + expanded.width / 2).toBe(
      data.position.x + data.width / 2
    )
    const rotated = fitUnbrokenCadIdentifier(
      { ...data, rotation: Math.PI / 2 },
      35
    )
    expect(rotated.position.x).toBeCloseTo(100)
    expect(rotated.position.y).toBeCloseTo(195)
  })
})
