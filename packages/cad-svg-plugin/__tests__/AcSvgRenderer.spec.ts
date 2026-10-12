import { AcGePoint3d } from '@mlightcad/data-model'

import { AcSvgRenderer } from '../src/AcSvgRenderer'

describe('AcSvgRenderer', () => {
  it('excludes numeric outlier geometry from the exported viewBox', () => {
    const renderer = new AcSvgRenderer()
    renderer.lines([new AcGePoint3d(0, 0, 0), new AcGePoint3d(200, 100, 0)])
    renderer.lines([new AcGePoint3d(-1.3e9, 0, 0), new AcGePoint3d(0, 2.4e8, 0)])
    renderer.lines([new AcGePoint3d(1e24, 1e24, 0), new AcGePoint3d(2e24, 2e24, 0)])

    const svg = renderer.export()

    expect(svg).not.toContain('e+24')
    expect(svg).not.toContain('-1300000000')
    expect(svg).toContain('viewBox="-4 -104 208 108"')
  })
})
