import { AcGiSubEntityTraits } from '@mlightcad/data-model';
import { AcTrRenderer } from '@mlightcad/three-renderer';
import * as THREE from 'three';
/**
 * Remaps layer metadata and material bindings when block contents inherit an INSERT layer.
 *
 * AutoCAD requires entities authored on layer "0" inside a block to inherit the INSERT's
 * layer for ByLayer traits. This mapper mutates drawable `userData.layerName` and rebinds
 * materials via the renderer style cache so subsequent layer-level style edits target the
 * correct material instances.
 */
export declare class AcTrInheritedLayerMaterialMapper {
    private readonly getLayerTraits;
    private readonly renderer;
    /**
     * @param getLayerTraits - Resolves live layer-table traits for an effective layer name.
     * @param renderer - Renderer used to rebind materials through the style cache.
     */
    constructor(getLayerTraits: (layerName: string) => Partial<AcGiSubEntityTraits> | undefined, renderer: AcTrRenderer);
    /**
     * Remaps materials for objects in a layer bucket after INSERT decomposition.
     *
     * @param objects - Root objects in the current layer bucket to traverse and remap.
     * @param sourceLayerName - Layer name found in the block definition before inheritance.
     * @param effectiveLayerName - Final layer name used by rendering and style updates.
     */
    remap(objects: THREE.Object3D[], sourceLayerName: string, effectiveLayerName: string): void;
    /**
     * Layer-0 block contents with ByLayer color resolve to ACI-7 foreground materials before
     * INSERT remapping. Those materials must still inherit the INSERT layer when their colour
     * is layer-bound, while explicit ACI-7 entities on layer 0 stay untouched.
     *
     * @param material - Candidate material to evaluate for INSERT-layer rebinding.
     * @param sourceLayerName - Layer name from the block definition before inheritance.
     * @returns True when the material should be rebound to the INSERT layer.
     */
    private shouldRemap;
}
//# sourceMappingURL=AcTrInheritedLayerMaterialMapper.d.ts.map