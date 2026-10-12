import { AcGiSubEntityTraits } from '@mlightcad/data-model';
import * as THREE from 'three';
import { AcTrGradientBounds } from './AcTrGradientHatchShaders';
import { AcTrMaterialManager, AcTrMaterialSide } from './AcTrMaterialManager';
export interface AcTrFillMaterialOptions {
    rebaseOffset: THREE.Vector2;
    gradientBounds?: AcTrGradientBounds;
    /**
     * Which face the rasteriser keeps.  Defaults to `'front'`.
     *
     * Mirrored block references (negative-determinant transforms) reverse
     * triangle winding, causing `FrontSide` fills to be culled.  The
     * batching layer requests `'back'` for those meshes so the culler
     * keeps the (now CW-wound) triangles — with zero fillrate overhead.
     */
    side?: AcTrMaterialSide;
}
/**
 * Material manager for hatch and solid fill entities.
 *
 * Responsibilities:
 * - Returns THREE.MeshBasicMaterial for solid fills or empty/unsupported hatches.
 * - Returns custom shader materials for patterned and gradient hatches.
 * - Caches MeshBasicMaterials and hatch shader materials.
 * - Provides `clear()` method to dispose of all cached materials.
 */
export declare class AcTrFillMaterialManager extends AcTrMaterialManager<AcTrFillMaterialOptions> {
    /**
     * Returns a `BackSide` variant of the given fill material.
     *
     * The variant is cached under a separate key so that mirrored and
     * non-mirrored fills land in different batches (same draw-call cost
     * per fragment, no `DoubleSide` overhead).
     */
    getBackSideVariant(material: THREE.Material): THREE.Material;
    /**
     * Fill meshes at the linework tier (`drawOrder >= 0`) follow
     * layout-background ACI-7 inversion so content stays legible. This covers
     * MText glyphs and wide polylines — meshes that are rasterized as
     * fill but represent linework.
     *
     * Hatch-tier fills (`drawOrder < 0`, including solid and patterned
     * hatches) also invert with the theme so ACI 7 stays visible against
     * both light and dark canvases, matching AutoCAD model-space behaviour.
     */
    protected shouldTrackForeground(traits: AcGiSubEntityTraits, _options: AcTrFillMaterialOptions): boolean;
    /**
     * Create either MeshBasicMaterial or hatch shader material
     */
    protected createMaterialImpl(traits: AcGiSubEntityTraits, options: AcTrFillMaterialOptions, layerColorRgb?: number): THREE.Material;
    private createGradientShaderMaterial;
    /**
     * Create a hatch shader material and cache it
     */
    private createHatchShaderMaterial;
    private createMeshBasicMaterial;
    /**
     * Build a deterministic caching key based on traits and options.
     *
     * Three partitioning dimensions beyond colour/layer/pattern:
     *
     * - `side`: `'back'` variant goes in a separate key so mirrored
     *   fills don't steal the front-side material of the common path.
     * - `drawOrder`: hatch fills must not share a material instance with
     *   line-like fill meshes (wide polylines, text glyphs) because the
     *   batcher groups by material id and applies one `renderOrder` tier
     *   per batch.
     *
     * All suffixes are appended only when they differ from the default,
     * keeping existing keys stable and avoiding unnecessary cache
     * fragmentation on the common path.
     */
    protected buildKey(traits: AcGiSubEntityTraits, options: AcTrFillMaterialOptions): string;
    /**
     * Normalizes one hatch pattern definition line in-place and validates it.
     *
     * DXF payloads occasionally contain partial pattern-line records. To keep
     * hatch rendering resilient, this method applies fallback defaults:
     * - `base` missing  -> `{ x: 0, y: 0 }`
     * - `offset` missing -> `{ x: 0, y: 0 }`
     * - `angle` missing  -> `0`
     *
     * `dashLengths` must still be an array; when absent or malformed, the line is
     * considered invalid and the caller can fall back to solid fill rendering.
     *
     * @param line Candidate value read from hatch pattern data.
     * @returns `true` when the line is usable for hatch shader generation.
     */
    private isValidDefinitionLine;
    private toFiniteNumber;
}
//# sourceMappingURL=AcTrFillMaterialManager.d.ts.map