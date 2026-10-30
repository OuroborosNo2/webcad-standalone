import type { MTextData, TextStyle } from '@mlightcad/mtext-renderer'
import { Group, LineSegments, Mesh } from 'three'
import {
  chineseLabelDisplayStyle,
  hasStrokeGlyphs,
  MESH_MTEXT_TOP_ATTACHMENT_NUDGE,
  meshMTextTopAttachmentOffset,
  nativeTextBaselineOffset
} from '../src/util/AcTrTextBaseline'

const data = (attachmentPoint: number, drawingDirection = 4) =>
  ({
    text: '原 用 图 号',
    height: 4.5,
    position: { x: 0, y: 0, z: 0 },
    attachmentPoint,
    drawingDirection
  }) as MTextData

const textStyle = (overrides: Partial<TextStyle>): TextStyle => ({
  name: 'test',
  standardFlag: 0,
  fixedTextHeight: 0,
  widthFactor: 0.7,
  obliqueAngle: 0,
  textGenerationFlag: 0,
  lastHeight: 4.5,
  font: 'romans',
  bigFont: '',
  ...overrides
})

describe('font-aware native TEXT baseline', () => {
  test.each(['原 用 图 号', '代 替 图 号', '第   页', '共   页'])(
    'uses bigfont space metrics for Chinese field %s',
    text => {
      const source = { ...data(10), text }
      const style = textStyle({ bigFont: 'hztxt.shx' })
      expect(chineseLabelDisplayStyle(source, style).font).toBe('hztxt')
      expect(style.font).toBe('romans')
      expect(source.text).toBe(text)
    }
  )
  test.each([
    'R 0.5',
    '第1页',
    '中文\\P段落',
    '\\fSimSun;第   页',
    'HRC 35~41'
  ])('does not override mixed or formatted text %s', text => {
    const style = textStyle({ bigFont: 'hztxt.shx' })
    expect(chineseLabelDisplayStyle({ ...data(10), text }, style)).toBe(style)
  })
  test('leaves non-bigfont and rotated styles unchanged', () => {
    const style = textStyle({ font: 'simsun' })
    expect(chineseLabelDisplayStyle(data(10), style)).toBe(style)
    const shx = textStyle({ bigFont: 'hztxt.shx' })
    expect(
      chineseLabelDisplayStyle({ ...data(10), rotation: Math.PI / 2 }, shx)
    ).toBe(shx)
  })
  test('recognizes nested SHX glyphs without a loaded font cache', () => {
    const root = new Group()
    const glyphs = new Group()
    glyphs.add(new LineSegments())
    root.add(glyphs)
    expect(hasStrokeGlyphs(root)).toBe(true)
    expect(nativeTextBaselineOffset(data(10), hasStrokeGlyphs(root))).toBe(0)
  })
  test('retains mesh-only baseline correction', () => {
    const root = new Group()
    root.add(new Mesh())
    expect(hasStrokeGlyphs(root)).toBe(false)
    expect(nativeTextBaselineOffset(data(10), hasStrokeGlyphs(root))).toBe(2.25)
  })
  test.each([10, 11, 12])('preserves SHX baseline %s', attachment => {
    expect(nativeTextBaselineOffset(data(attachment), true)).toBe(0)
  })
  test.each([10, 11, 12])('retains mesh compensation for %s', attachment => {
    expect(nativeTextBaselineOffset(data(attachment), false)).toBe(2.25)
  })
  test.each([1, 5, 9])('does not move MTEXT attachment %s', attachment => {
    expect(nativeTextBaselineOffset(data(attachment, 5), false)).toBe(0)
    expect(nativeTextBaselineOffset(data(attachment, 5), true)).toBe(0)
  })
})

describe('mesh MTEXT Top* table-row nudge', () => {
  test.each([1, 2, 3])('nudges Top attachment %s for mesh glyphs', ap => {
    expect(meshMTextTopAttachmentOffset(data(ap, 5), false)).toBeCloseTo(
      4.5 * MESH_MTEXT_TOP_ATTACHMENT_NUDGE
    )
  })
  test.each([4, 5, 7, 9])('skips non-Top attachment %s', ap => {
    expect(meshMTextTopAttachmentOffset(data(ap, 5), false)).toBe(0)
  })
  test('skips SHX strokes and native TEXT', () => {
    expect(meshMTextTopAttachmentOffset(data(1, 5), true)).toBe(0)
    expect(meshMTextTopAttachmentOffset(data(1, 4), false)).toBe(0)
  })
})
