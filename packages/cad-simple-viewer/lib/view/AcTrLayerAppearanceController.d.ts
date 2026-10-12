import { AcDbLayerTableRecord, AcDbLayerTableRecordAttrs, AcGiSubEntityTraits } from '@mlightcad/data-model';
import { AcTrRenderer } from '@mlightcad/three-renderer';
import * as THREE from 'three';
import { AcTrScene } from './AcTrScene';
/**
 * Synchronizes scene drawable materials with live layer-table style changes.
 *
 * The host view ({@link AcTrView2d}) delegates layer add/update and background
 * refresh entry points here so material cache updates, scene fan-out, and text
 * rematerialization stay out of the view class.
 */
export declare class AcTrLayerAppearanceController {
    private readonly scene;
    private readonly renderer;
    private readonly getLayerTraits?;
    /**
     * @param scene - Scene whose layout layer groups receive appearance updates.
     * @param renderer - Renderer whose draw context supplies the active database.
     * @param getLayerTraits - Optional override for resolving live layer-table traits.
     */
    constructor(scene: AcTrScene, renderer: AcTrRenderer, getLayerTraits?: ((layerName: string) => Partial<AcGiSubEntityTraits> | undefined) | undefined);
    /**
     * Returns true when a layer-table edit may require material refresh.
     *
     * @param changes - Partial layer record attributes from the edit event.
     * @returns True when color, linetype, lineweight, or transparency changed.
     */
    layerStyleMayHaveChanged(changes: Partial<AcDbLayerTableRecordAttrs>): boolean;
    /**
     * Refreshes cached layer materials from the live layer-table record and
     * propagates the result to batched drawables and text hierarchies.
     *
     * @param layer - Live layer-table record whose traits should drive the refresh.
     */
    syncFromLiveRecord(layer: AcDbLayerTableRecord, colorOnly?: boolean): void;
    /**
     * Rebinds text materials after INSERT groups are split/reparented or when the
     * canvas background changes (ACI-7 foreground inversion).
     *
     * @param root - Object subtree to traverse for text refresh hooks.
     * @param layerTraits - Optional resolved traits passed through to text wrappers.
     */
    refreshTextMaterialsInObjectTree(root: THREE.Object3D, layerTraits?: Partial<AcGiSubEntityTraits>): void;
    /**
     * Builds resolved layer traits used when syncing appearance or remapping INSERT layers.
     *
     * Reads the active draw database from {@link AcTrRenderer.context} unless a custom
     * resolver was supplied to the constructor.
     *
     * @param layerName - Name of the layer to resolve from the active database.
     * @returns Resolved sub-entity traits, or undefined when the layer is missing.
     */
    getEffectiveLayerTraits(layerName: string): Partial<AcGiSubEntityTraits> | undefined;
}
//# sourceMappingURL=AcTrLayerAppearanceController.d.ts.map