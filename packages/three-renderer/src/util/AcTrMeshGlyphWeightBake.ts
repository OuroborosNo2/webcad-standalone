import type { BufferGeometry, Object3D } from 'three'
import { Mesh } from 'three'

/** Geometry flag: outline dilation already applied (shared caches stay idempotent). */
const BAKED_FLAG = 'meshGlyphWeightBaked'

/** Default inflate as a fraction of the glyph's local AABB height (em-ish).
 * 精车 A‖B：0.07 相对改前已加肉，相对 COM 表头/加工要求仍偏瘦；
 * 0.10 再逼近 Plot 墨量（非 stroke 冒充）。过大易糊窄笔画（如 440C）。 */
export const DEFAULT_MESH_GLYPH_INFLATE_EM = 0.1

export interface MeshGlyphWeightBakeOptions {
  /**
   * Outward dilation distance relative to local glyph AABB height.
   * ~0.06–0.08 adds Plot-like “meat” on thin TTF fills (simfang) without
   * turning glyphs into a fake bold face. Not a stroke/lineWidth hack.
   */
  inflateEm?: number
}

/**
 * True when this object is a filled mesh glyph leaf (not SHX LineSegments).
 */
export function isFilledGlyphMesh(object: Object3D): object is Mesh {
  return (object as Mesh).isMesh === true && !!(object as Mesh).geometry
}

/**
 * Dilates filled mesh glyph outlines in the XY plane by offsetting boundary
 * vertices along averaged outward edge normals.
 *
 * Why: Bridge maps Standard/CJK styles to `simfang.ttf` mesh fills; triangulated
 * outlines read thinner than AutoCAD SHX/bigfont Plot ink. Thickening the
 * **filled contour** (bake) is the allowed G6 path — not hairline stroke width.
 *
 * Display-only: does not rewrite DXF, STYLE, advances, or Hub layout.
 * SHX stroke glyphs (`Line` / `LineSegments`) are left untouched.
 */
export function bakeMeshGlyphWeight(
  root: Object3D,
  options: MeshGlyphWeightBakeOptions = {}
): void {
  const inflateEm = options.inflateEm ?? DEFAULT_MESH_GLYPH_INFLATE_EM
  if (!(inflateEm > 0) || !Number.isFinite(inflateEm)) return

  root.traverse(object => {
    if (!isFilledGlyphMesh(object)) return
    const source = object.geometry
    if (source.userData?.[BAKED_FLAG]) return

    const dilated = dilateFilledGlyphGeometry(source, inflateEm)
    if (!dilated) return

    // Clone so mtext-renderer geometry caches stay pristine for other sizes /
    // callers; mark the clone so a second attach does not double-inflate.
    dilated.userData = { ...dilated.userData, [BAKED_FLAG]: true }
    object.geometry = dilated
  })
}

/**
 * Returns a new geometry with boundary vertices pushed outward, or `null`
 * when the mesh has no usable triangles / zero height.
 */
export function dilateFilledGlyphGeometry(
  geometry: BufferGeometry,
  inflateEm: number
): BufferGeometry | null {
  const pos = geometry.getAttribute('position')
  if (!pos || pos.itemSize < 2 || pos.count < 3) return null

  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    if (x < minX) minX = x
    if (y < minY) minY = y
    if (x > maxX) maxX = x
    if (y > maxY) maxY = y
  }
  const height = maxY - minY
  if (!(height > 1e-12) || !Number.isFinite(height)) return null
  const radius = inflateEm * height
  if (!(radius > 0)) return null

  const index = geometry.getIndex()
  const triCount = index ? index.count / 3 : pos.count / 3
  if (!(triCount >= 1) || !Number.isFinite(triCount)) return null

  /** Undirected edge key → how many triangles use it. */
  const edgeUse = new Map<string, number>()
  /** Boundary edge list as vertex index pairs (oriented loosely). */
  const edges: Array<[number, number]> = []

  const addEdge = (a: number, b: number) => {
    const lo = a < b ? a : b
    const hi = a < b ? b : a
    const key = `${lo}|${hi}`
    edgeUse.set(key, (edgeUse.get(key) ?? 0) + 1)
  }

  const corner = (tri: number, cornerIndex: number): number => {
    if (index) return index.getX(tri * 3 + cornerIndex)
    return tri * 3 + cornerIndex
  }

  for (let t = 0; t < triCount; t++) {
    const i0 = corner(t, 0)
    const i1 = corner(t, 1)
    const i2 = corner(t, 2)
    addEdge(i0, i1)
    addEdge(i1, i2)
    addEdge(i2, i0)
  }

  for (const [key, use] of edgeUse) {
    if (use !== 1) continue
    const [a, b] = key.split('|').map(Number) as [number, number]
    edges.push([a, b])
  }
  if (edges.length === 0) return null

  // Accumulated outward normals per boundary vertex.
  const nx = new Float64Array(pos.count)
  const ny = new Float64Array(pos.count)
  const hit = new Uint8Array(pos.count)

  const cx = (minX + maxX) * 0.5
  const cy = (minY + maxY) * 0.5

  for (const [a, b] of edges) {
    const ax = pos.getX(a)
    const ay = pos.getY(a)
    const bx = pos.getX(b)
    const by = pos.getY(b)
    const ex = bx - ax
    const ey = by - ay
    const len = Math.hypot(ex, ey)
    if (!(len > 1e-14)) continue
    // Two perpendiculars; pick the one pointing away from glyph centroid.
    let px = -ey / len
    let py = ex / len
    const mx = (ax + bx) * 0.5
    const my = (ay + by) * 0.5
    if (px * (mx - cx) + py * (my - cy) < 0) {
      px = -px
      py = -py
    }
    nx[a] += px
    ny[a] += py
    hit[a] = 1
    nx[b] += px
    ny[b] += py
    hit[b] = 1
  }

  const out = geometry.clone()
  const outPos = out.getAttribute('position')
  for (let i = 0; i < outPos.count; i++) {
    if (!hit[i]) continue
    const len = Math.hypot(nx[i], ny[i])
    if (!(len > 1e-14)) continue
    outPos.setX(i, outPos.getX(i) + (nx[i] / len) * radius)
    outPos.setY(i, outPos.getY(i) + (ny[i] / len) * radius)
  }
  outPos.needsUpdate = true
  out.computeBoundingBox()
  out.computeBoundingSphere()
  return out
}
