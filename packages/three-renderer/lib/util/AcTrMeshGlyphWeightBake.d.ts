import type { BufferGeometry, Object3D } from 'three';
import { Mesh } from 'three';
/** Default inflate as a fraction of the glyph's local AABB height (em-ish).
 * 精车 A‖B：0.07 相对改前已加肉，相对 COM 表头/加工要求仍偏瘦；
 * 0.10 再逼近 Plot 墨量（非 stroke 冒充）。过大易糊窄笔画（如 440C）。 */
export declare const DEFAULT_MESH_GLYPH_INFLATE_EM = 0.1;
export interface MeshGlyphWeightBakeOptions {
    /**
     * Outward dilation distance relative to local glyph AABB height.
     * ~0.06–0.08 adds Plot-like “meat” on thin TTF fills (simfang) without
     * turning glyphs into a fake bold face. Not a stroke/lineWidth hack.
     */
    inflateEm?: number;
}
/**
 * True when this object is a filled mesh glyph leaf (not SHX LineSegments).
 */
export declare function isFilledGlyphMesh(object: Object3D): object is Mesh;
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
export declare function bakeMeshGlyphWeight(root: Object3D, options?: MeshGlyphWeightBakeOptions): void;
/**
 * Returns a new geometry with boundary vertices pushed outward, or `null`
 * when the mesh has no usable triangles / zero height.
 */
export declare function dilateFilledGlyphGeometry(geometry: BufferGeometry, inflateEm: number): BufferGeometry | null;
//# sourceMappingURL=AcTrMeshGlyphWeightBake.d.ts.map