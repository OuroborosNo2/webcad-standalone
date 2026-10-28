import {
  ctbLikePenScale,
  sceneBatchesToSvg,
  sceneStrokeWidthFromLineWidth
} from '../src/AcApSceneVectorSvg'
import type { AcExLineBatch, AcExMeshBatch } from '@mlightcad/cad-html-plugin'

const line = (overrides: Partial<AcExLineBatch> = {}): AcExLineBatch => ({
  layer: '0',
  color: 0xff0000,
  offset: [10, 20, 0],
  positions: new Float32Array([0, 0, 0, 10, 0, 0]),
  ...overrides
})
const mesh = (overrides: Partial<AcExMeshBatch> = {}): AcExMeshBatch => ({
  layer: '0',
  color: 0,
  offset: [0, 0, 0],
  positions: new Float32Array([0, 0, 0, 10, 0, 0, 0, 10, 0]),
  indices: new Uint32Array([0, 1, 2]),
  ...overrides
})

test('preserves world offsets, CAD Y orientation, color and outline-only text', () => {
  const svg = sceneBatchesToSvg([line()], [mesh()])
  expect(svg).toContain('M10 -20L20 -20')
  expect(svg).toContain('stroke="#ff0000"')
  expect(svg).toContain('M0 0L10 0L0 -10Z')
  expect(svg).not.toMatch(/<(text|image)\b/)
})

test('monochrome forces coloured strokes to black and keeps near-white', () => {
  const svg = sceneBatchesToSvg([line()], [mesh({ color: 0xffffff })], {
    monochrome: true
  })
  expect(svg).toContain('stroke="#000000"')
  expect(svg).not.toContain('stroke="#ff0000"')
  expect(svg).toContain('fill="#ffffff"')
  // default mono hairline floor (no showLineWeight)
  expect(svg).toContain('stroke-width="0.32"')
  expect(svg).toContain('vector-effect="non-scaling-stroke"')
})

test('autocad colorProfile maps paper ACI-7 near-white strokes to black', () => {
  // ACI 30 orange stays; near-white (viewer ACI 7 on dark bg) → black on paper.
  const svg = sceneBatchesToSvg(
    [line({ color: 0xff7f00 }), line({ color: 0xfefefe, offset: [0, 1, 0] })],
    [],
    { colorProfile: 'autocad' }
  )
  expect(svg).toContain('stroke="#ff7f00"')
  expect(svg).toContain('stroke="#000000"')
  expect(svg).not.toContain('stroke="#fefefe"')
})

test('raw colorProfile keeps near-white strokes unchanged', () => {
  const svg = sceneBatchesToSvg([line({ color: 0xfefefe })], [], {
    colorProfile: 'raw'
  })
  expect(svg).toContain('stroke="#fefefe"')
})

test('showLineWeight maps batch.lineWidth to distinct scalable strokes', () => {
  const svg = sceneBatchesToSvg(
    [
      // neutral gray → pen≈1.05; 1 * 1.25 * 1.05
      line({ lineWidth: 1, color: 0x808080 }),
      line({
        color: 0x808080,
        offset: [0, 5, 0],
        lineWidth: 3.1
      })
    ],
    [],
    { showLineWeight: true, monochrome: true }
  )
  expect(svg).toContain('stroke-width="1.3125"')
  expect(svg).toContain('stroke-width="4.0688"')
  expect(svg).not.toContain('vector-effect="non-scaling-stroke"')
})

test('ctbLikePenScale thins yellow dims and thickens ACI30 orange outlines', () => {
  expect(ctbLikePenScale(0xffff00)).toBeLessThan(0.7)
  expect(ctbLikePenScale(0xff7f00)).toBeGreaterThan(1.3)
  const hair = 0.32
  const dim = sceneStrokeWidthFromLineWidth(1, hair, 0xffff00)
  const outline = sceneStrokeWidthFromLineWidth(1, hair, 0xff7f00)
  expect(outline / dim).toBeGreaterThan(2)
})

test('keeps centerline gaps instead of converting them to continuous lines', () => {
  const svg = sceneBatchesToSvg(
    [
      line({
        linePattern: { pattern: [2, -2], patternLength: 4, viewportScale: 1 }
      })
    ],
    []
  )
  expect(svg).toContain('M10 -20L12 -20M14 -20L16 -20M18 -20L20 -20')
})

test('materializes a hatch as clipped vector strokes, never solid fill', () => {
  const svg = sceneBatchesToSvg(
    [],
    [
      mesh({
        hatchPattern: {
          patternAngle: 0,
          patternLines: [
            {
              angle: 0,
              base: [0, 0],
              offset: [0, 2],
              dashLengths: [],
              patternLength: 0
            }
          ]
        }
      })
    ]
  )
  expect(svg).toContain('<clipPath')
  expect(svg).toContain('clip-path="url(#hatch-0)"')
  expect(svg).toContain('M0 -2L10 -2')
  expect(svg).not.toContain('<path fill="#000000"')
})

test('showLineWeight keeps hatch below outline pens', () => {
  const svg = sceneBatchesToSvg(
    [],
    [
      mesh({
        hatchPattern: {
          patternAngle: 0,
          patternLines: [
            {
              angle: 0,
              base: [0, 0],
              offset: [0, 2],
              dashLengths: [],
              patternLength: 0
            }
          ]
        }
      })
    ],
    { showLineWeight: true, monochrome: true }
  )
  // spacing=2 → min(hairline*0.18, 2*0.022)=min(0.0576,0.044)=0.045 floor (P1.2)
  expect(svg).toContain('stroke-width="0.045"')
  expect(svg).toContain('clip-path="url(#hatch-0)"')
  expect(svg).not.toContain('vector-effect="non-scaling-stroke"')
})

test('rejects unsupported gradients, invalid coordinates and empty scenes', () => {
  expect(() => sceneBatchesToSvg([], [])).toThrow('Empty')
  expect(() => sceneBatchesToSvg([line({ offset: [NaN, 0, 0] })], [])).toThrow(
    'Non-finite'
  )
  expect(() =>
    sceneBatchesToSvg(
      [],
      [
        mesh({
          gradientFill: {
            startColor: 0,
            endColor: 1,
            angle: 0,
            shift: 0,
            gradientType: 0
          }
        })
      ]
    )
  ).toThrow('Gradient')
})

test('bounds include binding text outside the drawing frame', () => {
  const svg = sceneBatchesToSvg([line({ offset: [-25, 0, 0] })], [mesh()])
  expect(svg).toContain('viewBox="-25.35 -10.35 35.7 10.7"')
})
