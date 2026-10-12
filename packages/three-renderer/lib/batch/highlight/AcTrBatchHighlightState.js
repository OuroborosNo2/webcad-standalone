import * as THREE from 'three';
/** Safe upper bound for one highlight mask texture dimension. */
var MAX_MASK_TEXTURE_DIMENSION = 4096;
/**
 * Computes a 2D mask texture layout that fits `slotCount` slots within GPU
 * dimension limits.
 *
 * @param slotCount - Number of geometry slots to encode in the mask texture.
 * @returns Pixel width and height of the highlight mask texture.
 * @throws {Error} When the slot count exceeds the maximum mask texture capacity.
 */
function computeMaskTextureLayout(slotCount) {
    var count = Math.max(slotCount, 1);
    if (count <= MAX_MASK_TEXTURE_DIMENSION) {
        return { width: count, height: 1 };
    }
    var width = MAX_MASK_TEXTURE_DIMENSION;
    var height = Math.ceil(count / width);
    if (height > MAX_MASK_TEXTURE_DIMENSION) {
        throw new Error("AcTrBatchHighlightState: slot count ".concat(count, " exceeds highlight mask capacity."));
    }
    return { width: width, height: height };
}
/**
 * Per-batch CPU/GPU highlight mask for packed geometry slots.
 *
 * Selection and hover each occupy one channel in an RGBA `DataTexture`.
 * Large batches use a 2D texture layout so width stays within GPU limits.
 */
var AcTrBatchHighlightState = /** @class */ (function () {
    function AcTrBatchHighlightState() {
        /** CPU-side selection flags indexed by geometry slot id. */
        this.selectedMask = new Uint8Array(0);
        /** CPU-side hover flags indexed by geometry slot id. */
        this.hoveredMask = new Uint8Array(0);
        /** GPU mask texture uploaded from {@link selectedMask} and {@link hoveredMask}. */
        this.maskTexture = null;
        /** Current width of {@link maskTexture} in pixels. */
        this.maskTextureWidth = 0;
        /** Current height of {@link maskTexture} in pixels. */
        this.maskTextureHeight = 0;
        /** Whether CPU mask data changed since the last texture upload. */
        this.dirty = false;
        /**
         * Highest slot index that may appear in vertex `slotId` attributes for this
         * batch, regardless of whether that slot is currently highlighted.
         */
        this.addressableSlotCount = 0;
    }
    /**
     * Returns the number of slots the mask texture must cover for correct UV
     * lookups from any packed geometry in the batch.
     */
    AcTrBatchHighlightState.prototype.getTextureSlotCount = function () {
        return Math.max(this.selectedMask.length, this.hoveredMask.length, this.addressableSlotCount, 1);
    };
    /**
     * Grows CPU mask arrays when the batch needs to address more geometry slots.
     *
     * @param slotCount - Minimum number of slots that must be addressable.
     */
    AcTrBatchHighlightState.prototype.ensureCapacity = function (slotCount) {
        if (slotCount <= this.selectedMask.length) {
            return;
        }
        var newSize = Math.max(slotCount, this.selectedMask.length * 2, 16);
        var selectedMask = new Uint8Array(newSize);
        var hoveredMask = new Uint8Array(newSize);
        selectedMask.set(this.selectedMask);
        hoveredMask.set(this.hoveredMask);
        this.selectedMask = selectedMask;
        this.hoveredMask = hoveredMask;
    };
    /**
     * Records how many geometry slots may appear in packed vertex attributes.
     *
     * Ensures the uploaded mask texture is large enough that unhighlighted slots
     * sample zero rather than clamping to a highlighted edge texel.
     *
     * @param slotCount - One plus the highest geometry slot id in the batch.
     */
    AcTrBatchHighlightState.prototype.setAddressableSlotCount = function (slotCount) {
        if (slotCount <= this.addressableSlotCount) {
            return;
        }
        var previousLayout = computeMaskTextureLayout(this.getTextureSlotCount());
        this.addressableSlotCount = slotCount;
        this.ensureCapacity(slotCount);
        var nextLayout = computeMaskTextureLayout(this.getTextureSlotCount());
        if (this.maskTexture != null &&
            (previousLayout.width !== nextLayout.width ||
                previousLayout.height !== nextLayout.height)) {
            this.dirty = true;
        }
    };
    /**
     * Sets or clears one highlight flag for a geometry slot.
     *
     * @param slotId - Packed geometry slot index within the batch.
     * @param kind - Whether to update selection or hover state.
     * @param enabled - `true` to highlight the slot, `false` to clear it.
     * @returns `true` when the mask value changed.
     */
    AcTrBatchHighlightState.prototype.setHighlight = function (slotId, kind, enabled) {
        this.ensureCapacity(slotId + 1);
        var mask = kind === 'select' ? this.selectedMask : this.hoveredMask;
        var next = enabled ? 1 : 0;
        if (mask[slotId] === next) {
            return false;
        }
        mask[slotId] = next;
        this.dirty = true;
        return true;
    };
    /**
     * Clears both selection and hover flags for one geometry slot.
     *
     * @param slotId - Packed geometry slot index within the batch.
     * @returns `true` when either mask channel changed.
     */
    AcTrBatchHighlightState.prototype.clearSlot = function (slotId) {
        var changed = false;
        if (this.selectedMask[slotId]) {
            this.selectedMask[slotId] = 0;
            changed = true;
        }
        if (this.hoveredMask[slotId]) {
            this.hoveredMask[slotId] = 0;
            changed = true;
        }
        if (changed) {
            this.dirty = true;
        }
        return changed;
    };
    /**
     * Clears all selection and hover flags owned by this batch.
     *
     * @returns `true` when any mask data existed before clearing.
     */
    AcTrBatchHighlightState.prototype.clearAll = function () {
        if (!this.hasAnyHighlight()) {
            return false;
        }
        this.selectedMask.fill(0);
        this.hoveredMask.fill(0);
        this.dirty = true;
        return true;
    };
    /**
     * Returns whether any geometry slot is currently selected or hovered.
     *
     * @returns `true` when at least one slot has a non-zero mask value.
     */
    AcTrBatchHighlightState.prototype.hasAnyHighlight = function () {
        for (var i = 0; i < this.selectedMask.length; i++) {
            if (this.selectedMask[i] || this.hoveredMask[i]) {
                return true;
            }
        }
        return false;
    };
    /**
     * Uploads CPU mask arrays into {@link maskTexture}, reallocating when layout
     * dimensions change.
     *
     * @param force - When `true`, rebuilds the texture even if {@link dirty} is false.
     * @returns The mask texture bound by batch highlight shaders.
     */
    AcTrBatchHighlightState.prototype.uploadMaskTexture = function (force) {
        var _a;
        if (force === void 0) { force = false; }
        if (!force && !this.dirty && this.maskTexture != null) {
            return this.maskTexture;
        }
        var slotCount = this.getTextureSlotCount();
        var _b = computeMaskTextureLayout(slotCount), width = _b.width, height = _b.height;
        var data = new Uint8Array(width * height * 4);
        for (var slotId = 0; slotId < slotCount; slotId++) {
            var x = slotId % width;
            var y = Math.floor(slotId / width);
            var offset = (y * width + x) * 4;
            data[offset] = this.selectedMask[slotId] ? 255 : 0;
            data[offset + 1] = this.hoveredMask[slotId] ? 255 : 0;
        }
        if (this.maskTexture == null ||
            this.maskTextureWidth !== width ||
            this.maskTextureHeight !== height) {
            (_a = this.maskTexture) === null || _a === void 0 ? void 0 : _a.dispose();
            this.maskTexture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
            this.maskTexture.minFilter = THREE.NearestFilter;
            this.maskTexture.magFilter = THREE.NearestFilter;
            this.maskTexture.needsUpdate = true;
            this.maskTextureWidth = width;
            this.maskTextureHeight = height;
        }
        else {
            this.maskTexture.image.data = data;
            this.maskTexture.needsUpdate = true;
        }
        this.dirty = false;
        return this.maskTexture;
    };
    /**
     * Returns the pixel dimensions of the current highlight mask texture.
     *
     * @returns Width and height, each at least `1`.
     */
    AcTrBatchHighlightState.prototype.getMaskTextureDimensions = function () {
        return {
            width: Math.max(this.maskTextureWidth, 1),
            height: Math.max(this.maskTextureHeight, 1)
        };
    };
    return AcTrBatchHighlightState;
}());
export { AcTrBatchHighlightState };
//# sourceMappingURL=AcTrBatchHighlightState.js.map