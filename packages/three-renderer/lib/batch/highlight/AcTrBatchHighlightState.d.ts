import * as THREE from 'three';
/** Highlight interaction kind bound to one packed geometry slot. */
export type AcTrBatchHighlightKind = 'select' | 'hover';
/**
 * Per-batch CPU/GPU highlight mask for packed geometry slots.
 *
 * Selection and hover each occupy one channel in an RGBA `DataTexture`.
 * Large batches use a 2D texture layout so width stays within GPU limits.
 */
export declare class AcTrBatchHighlightState {
    /** CPU-side selection flags indexed by geometry slot id. */
    selectedMask: Uint8Array<ArrayBuffer>;
    /** CPU-side hover flags indexed by geometry slot id. */
    hoveredMask: Uint8Array<ArrayBuffer>;
    /** GPU mask texture uploaded from {@link selectedMask} and {@link hoveredMask}. */
    maskTexture: THREE.DataTexture | null;
    /** Current width of {@link maskTexture} in pixels. */
    maskTextureWidth: number;
    /** Current height of {@link maskTexture} in pixels. */
    maskTextureHeight: number;
    /** Whether CPU mask data changed since the last texture upload. */
    dirty: boolean;
    /**
     * Highest slot index that may appear in vertex `slotId` attributes for this
     * batch, regardless of whether that slot is currently highlighted.
     */
    addressableSlotCount: number;
    /**
     * Returns the number of slots the mask texture must cover for correct UV
     * lookups from any packed geometry in the batch.
     */
    getTextureSlotCount(): number;
    /**
     * Grows CPU mask arrays when the batch needs to address more geometry slots.
     *
     * @param slotCount - Minimum number of slots that must be addressable.
     */
    ensureCapacity(slotCount: number): void;
    /**
     * Records how many geometry slots may appear in packed vertex attributes.
     *
     * Ensures the uploaded mask texture is large enough that unhighlighted slots
     * sample zero rather than clamping to a highlighted edge texel.
     *
     * @param slotCount - One plus the highest geometry slot id in the batch.
     */
    setAddressableSlotCount(slotCount: number): void;
    /**
     * Sets or clears one highlight flag for a geometry slot.
     *
     * @param slotId - Packed geometry slot index within the batch.
     * @param kind - Whether to update selection or hover state.
     * @param enabled - `true` to highlight the slot, `false` to clear it.
     * @returns `true` when the mask value changed.
     */
    setHighlight(slotId: number, kind: AcTrBatchHighlightKind, enabled: boolean): boolean;
    /**
     * Clears both selection and hover flags for one geometry slot.
     *
     * @param slotId - Packed geometry slot index within the batch.
     * @returns `true` when either mask channel changed.
     */
    clearSlot(slotId: number): boolean;
    /**
     * Clears all selection and hover flags owned by this batch.
     *
     * @returns `true` when any mask data existed before clearing.
     */
    clearAll(): boolean;
    /**
     * Returns whether any geometry slot is currently selected or hovered.
     *
     * @returns `true` when at least one slot has a non-zero mask value.
     */
    hasAnyHighlight(): boolean;
    /**
     * Uploads CPU mask arrays into {@link maskTexture}, reallocating when layout
     * dimensions change.
     *
     * @param force - When `true`, rebuilds the texture even if {@link dirty} is false.
     * @returns The mask texture bound by batch highlight shaders.
     */
    uploadMaskTexture(force?: boolean): THREE.DataTexture;
    /**
     * Returns the pixel dimensions of the current highlight mask texture.
     *
     * @returns Width and height, each at least `1`.
     */
    getMaskTextureDimensions(): {
        width: number;
        height: number;
    };
}
//# sourceMappingURL=AcTrBatchHighlightState.d.ts.map