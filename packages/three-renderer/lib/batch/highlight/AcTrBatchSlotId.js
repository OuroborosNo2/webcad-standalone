import * as THREE from 'three';
/** Buffer attribute name storing the packed geometry slot id per vertex/instance. */
export var BATCH_SLOT_ID_ATTRIBUTE = 'slotId';
/**
 * Ensures the batch geometry owns a `slotId` float attribute with at least
 * `capacity` entries.
 *
 * @param geometry - Combined batch geometry receiving slot id attributes.
 * @param capacity - Minimum number of vertex or instance entries required.
 * @returns The existing or newly allocated `slotId` buffer attribute.
 */
export function ensureSlotIdAttribute(geometry, capacity) {
    var existing = geometry.getAttribute(BATCH_SLOT_ID_ATTRIBUTE);
    if (existing) {
        if (existing.count >= capacity) {
            return existing;
        }
        var next = new THREE.Float32BufferAttribute(capacity, 1);
        next.array.set(existing.array.subarray(0, existing.count));
        geometry.setAttribute(BATCH_SLOT_ID_ATTRIBUTE, next);
        return next;
    }
    var attribute = new THREE.Float32BufferAttribute(capacity, 1);
    geometry.setAttribute(BATCH_SLOT_ID_ATTRIBUTE, attribute);
    return attribute;
}
/**
 * Writes one slot id across a contiguous vertex/instance range.
 *
 * @param geometry - Combined batch geometry whose `slotId` attribute is updated.
 * @param start - First vertex or instance index in the range.
 * @param count - Number of consecutive entries to write.
 * @param slotId - Packed geometry slot id stored in each entry.
 */
export function writeSlotIdRange(geometry, start, count, slotId) {
    if (count <= 0) {
        return;
    }
    var attribute = ensureSlotIdAttribute(geometry, start + count);
    var array = attribute.array;
    array.fill(slotId, start, start + count);
    attribute.addUpdateRange(start, count);
    attribute.needsUpdate = true;
}
//# sourceMappingURL=AcTrBatchSlotId.js.map