import { AcGiSubEntityTraits } from '@mlightcad/data-model'
import {
  AcTrRenderer,
  getMaterialMetadata,
  getSceneDrawableUserData,
  syncStyleMaterialIdFromMaterials
} from '@mlightcad/three-renderer'
import * as THREE from 'three'

/**
 * Remaps layer metadata and material bindings when block contents inherit an INSERT layer.
 *
 * AutoCAD requires entities authored on layer "0" inside a block to inherit the INSERT's
 * layer for ByLayer traits. This mapper mutates drawable `userData.layerName` and rebinds
 * materials via the renderer style cache so subsequent layer-level style edits target the
 * correct material instances.
 */
export class AcTrInheritedLayerMaterialMapper {
  /**
   * @param getLayerTraits - Resolves live layer-table traits for an effective layer name.
   * @param renderer - Renderer used to rebind materials through the style cache.
   */
  constructor(
    private readonly getLayerTraits: (
      layerName: string
    ) => Partial<AcGiSubEntityTraits> | undefined,
    private readonly renderer: AcTrRenderer
  ) {}

  /**
   * Remaps materials for objects in a layer bucket after INSERT decomposition.
   *
   * @param objects - Root objects in the current layer bucket to traverse and remap.
   * @param sourceLayerName - Layer name found in the block definition before inheritance.
   * @param effectiveLayerName - Final layer name used by rendering and style updates.
   */
  remap(
    objects: THREE.Object3D[],
    sourceLayerName: string,
    effectiveLayerName: string
  ): void {
    if (sourceLayerName === effectiveLayerName) {
      return
    }

    const layerTraits = this.getLayerTraits(effectiveLayerName)
    for (const object of objects) {
      object.traverse(child => {
        const inheritsInsertLayer = child.userData.layerName === sourceLayerName
        if (inheritsInsertLayer) {
          child.userData.layerName = effectiveLayerName
        }

        if (!('material' in child)) {
          return
        }
        // Only layer-"0" (or the current source bucket) inherits INSERT traits.
        // Attributes/text on other layers must keep their own layer materials.
        if (!inheritsInsertLayer) {
          return
        }

        const material = child.material
        if (Array.isArray(material)) {
          const materials = material as THREE.Material[]
          child.material = materials.map(entry => {
            if (!this.shouldRemap(entry, sourceLayerName)) {
              return entry
            }
            return (
              this.renderer.getLayerBoundMaterial(
                entry,
                effectiveLayerName,
                layerTraits
              ) ?? entry
            )
          })
          syncStyleMaterialIdFromMaterials(
            getSceneDrawableUserData(child),
            child.material as THREE.Material[]
          )
          return
        }

        if (!this.shouldRemap(material as THREE.Material, sourceLayerName)) {
          return
        }

        const remappedMaterial = this.renderer.getLayerBoundMaterial(
          material as THREE.Material,
          effectiveLayerName,
          layerTraits
        )
        if (!remappedMaterial) {
          return
        }
        child.material = remappedMaterial
        syncStyleMaterialIdFromMaterials(
          getSceneDrawableUserData(child),
          remappedMaterial
        )
      })
    }
  }

  /**
   * Layer-0 block contents with ByLayer color resolve to ACI-7 foreground materials before
   * INSERT remapping. Those materials must still inherit the INSERT layer when their colour
   * is layer-bound, while explicit ACI-7 entities on layer 0 stay untouched.
   *
   * @param material - Candidate material to evaluate for INSERT-layer rebinding.
   * @param sourceLayerName - Layer name from the block definition before inheritance.
   * @returns True when the material should be rebound to the INSERT layer.
   */
  private shouldRemap(
    material: THREE.Material,
    sourceLayerName: string
  ): boolean {
    const metadata = getMaterialMetadata(material)
    if (metadata.isForeground !== true) {
      return true
    }
    if (sourceLayerName !== '0') {
      return false
    }
    if (metadata.isByLayerColor === true) {
      return true
    }
    return (
      sourceLayerName === '0' &&
      (metadata.isByLayerLineType === true ||
        metadata.isByLayerLineWeight === true ||
        metadata.isByLayerTransparency === true)
    )
  }
}
