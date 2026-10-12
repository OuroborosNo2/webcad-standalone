import { AcGiSubEntityTraits } from '@mlightcad/data-model';
import * as THREE from 'three';
import { AcTrMaterialManager } from './AcTrMaterialManager';
export interface AcTrLineMaterialOptions {
    basicMaterialOnly?: boolean;
}
/**
 * Material manager responsible for creating and caching all line materials.
 *
 * This class supports:
 * - Simple non-patterned lines (THREE.LineBasicMaterial)
 * - Patterned/dashed lines (custom shader materials)
 *
 * Materials are cached by computed keys. Each material also remembers:
 * - The CAD layer it belongs to
 * - Whether its certain property value (for example color or linetype) is ByLayer
 *
 * Layer updates then locate materials using these userData flags instead of
 * maintaining a separate layer → key mapping.
 */
export declare class AcTrLineMaterialManager extends AcTrMaterialManager<AcTrLineMaterialOptions> {
    /**
     * Builds a stable material key from traits.
     * Every key includes the effective layer so layer-scoped updates stay precise.
     */
    protected buildKey(traits: AcGiSubEntityTraits, options: AcTrLineMaterialOptions): string;
    /** Returns true if a shader material is required. */
    private isShaderMaterial;
    private getMaterialMode;
    protected createMaterialImpl(traits: AcGiSubEntityTraits, options?: AcTrLineMaterialOptions, layerColorRgb?: number): THREE.Material;
    protected hasByLayerKeyTraits(traits: AcGiSubEntityTraits): boolean;
    private resolveLineWidth;
    private resolveLineWeight;
    updateResolution(): void;
    private getLineTypeScales;
}
//# sourceMappingURL=AcTrLineMaterialManager.d.ts.map