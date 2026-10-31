import * as THREE from 'three'

import {
  bakeMeshGlyphWeight,
  dilateFilledGlyphGeometry,
  DEFAULT_MESH_GLYPH_INFLATE_EM
} from '../src/util/AcTrMeshGlyphWeightBake'

function unitSquareMesh(): THREE.Mesh {
  // Two triangles forming axis-aligned unit square [0,1]x[0,1].
  const geo = new THREE.BufferGeometry()
  const positions = new Float32Array([
    0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0
  ])
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial())
}

describe('AcTrMeshGlyphWeightBake', () => {
  it('exports a positive default inflate fraction', () => {
    expect(DEFAULT_MESH_GLYPH_INFLATE_EM).toBeGreaterThan(0.01)
    expect(DEFAULT_MESH_GLYPH_INFLATE_EM).toBeLessThan(0.2)
  })

  it('dilates boundary vertices so AABB grows (filled meat, not stroke)', () => {
    const mesh = unitSquareMesh()
    const before = mesh.geometry.computeBoundingBox()
    void before
    mesh.geometry.computeBoundingBox()
    const box0 = mesh.geometry.boundingBox!.clone()

    const dilated = dilateFilledGlyphGeometry(mesh.geometry, 0.1)
    expect(dilated).not.toBeNull()
    dilated!.computeBoundingBox()
    const box1 = dilated!.boundingBox!

    // Height was 1; inflateEm 0.1 → radius 0.1; boundary should expand past [0,1].
    expect(box1.min.x).toBeLessThan(box0.min.x - 1e-6)
    expect(box1.max.x).toBeGreaterThan(box0.max.x + 1e-6)
    expect(box1.min.y).toBeLessThan(box0.min.y - 1e-6)
    expect(box1.max.y).toBeGreaterThan(box0.max.y + 1e-6)
  })

  it('skips SHX stroke LineSegments and is idempotent on meshes', () => {
    const root = new THREE.Group()
    const mesh = unitSquareMesh()
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0]), 3)
    )
    const line = new THREE.LineSegments(
      lineGeo,
      new THREE.LineBasicMaterial()
    )
    root.add(mesh)
    root.add(line)

    const linePosBefore = Array.from(lineGeo.getAttribute('position').array)

    bakeMeshGlyphWeight(root, { inflateEm: 0.1 })
    const firstGeo = mesh.geometry
    expect(firstGeo.userData.meshGlyphWeightBaked).toBe(true)
    firstGeo.computeBoundingBox()
    const mid = firstGeo.boundingBox!.clone()

    bakeMeshGlyphWeight(root, { inflateEm: 0.1 })
    expect(mesh.geometry).toBe(firstGeo)
    firstGeo.computeBoundingBox()
    expect(firstGeo.boundingBox!.max.x).toBeCloseTo(mid.max.x, 6)

    const linePosAfter = Array.from(
      (line.geometry as THREE.BufferGeometry).getAttribute('position').array
    )
    expect(linePosAfter).toEqual(linePosBefore)
  })

  it('returns null for empty / degenerate geometry', () => {
    const empty = new THREE.BufferGeometry()
    expect(dilateFilledGlyphGeometry(empty, 0.1)).toBeNull()

    const flat = new THREE.BufferGeometry()
    flat.setAttribute(
      'position',
      new THREE.BufferAttribute(
        new Float32Array([0, 0, 0, 1, 0, 0, 0.5, 0, 0]),
        3
      )
    )
    expect(dilateFilledGlyphGeometry(flat, 0.1)).toBeNull()
  })
})
