import * as THREE from 'three';
import { AcTrBatchHighlightState } from './AcTrBatchHighlightState';
/** Uniform bag injected into batch highlight shader programs. */
export type AcTrBatchHighlightUniforms = {
    /** RGBA mask texture: R = selected, G = hovered. */
    u_highlightMask: {
        value: THREE.Texture;
    };
    /** Mask texture width and height in pixels. */
    u_highlightMaskSize: {
        value: THREE.Vector2;
    };
    /** Fragment color applied when the slot is selected. */
    u_highlightSelectColor: {
        value: THREE.Color;
    };
    /** Fragment color applied when the slot is hovered. */
    u_highlightHoverColor: {
        value: THREE.Color;
    };
};
type BatchDrawable = THREE.Object3D & {
    material: THREE.Material | THREE.Material[];
};
/** Release only our highlight variants, never the shared style material. */
export declare function releaseBatchHighlightMaterial(object: BatchDrawable): void;
/**
 * Slot numbers are local to a batch. A mask must never be attached to a shared
 * style material: another batch (or an unbatched title-table line) could sample
 * the same slots. Keep the shader and its uniforms private while highlighted,
 * then restore the untouched source material when selection/hover ends.
 */
export declare function syncBatchHighlightMaterial(object: BatchDrawable, state: AcTrBatchHighlightState): void;
/**
 * Patches one material so batched draw calls can tint highlighted slots via
 * a per-batch mask texture bound in {@link bindBatchHighlightUniforms}.
 *
 * @param material - Drawable material compiled for batched geometry rendering.
 */
export declare function patchMaterialForBatchHighlight(material: THREE.Material): void;
/**
 * Binds one batch highlight mask to the compiled material uniforms.
 *
 * @param material - One material or material array used by the batch drawable.
 * @param state - CPU/GPU highlight mask owned by the batch container.
 */
export declare function bindBatchHighlightUniforms(material: THREE.Material | THREE.Material[], state: AcTrBatchHighlightState): void;
/**
 * Installs an `onBeforeRender` hook that uploads the batch highlight mask
 * before each draw call sharing the batch material.
 *
 * @param object - Batch drawable whose draw calls should refresh highlight uniforms.
 * @param state - CPU/GPU highlight mask owned by the batch container.
 */
export declare function installBatchHighlightRenderer(object: THREE.Object3D, state: AcTrBatchHighlightState): void;
export {};
//# sourceMappingURL=AcTrBatchHighlightShaders.d.ts.map