/**
 * Casts a THREE material into the CAD typed-material view.
 *
 * This does not mutate the material; it only narrows TypeScript types so
 * all metadata access goes through one shared contract.
 */
export function asAcTrMaterial(material) {
    return material;
}
/**
 * Returns typed material metadata stored in `material.userData`.
 */
export function getMaterialMetadata(material) {
    return asAcTrMaterial(material).userData;
}
/**
 * Merges metadata fields into `material.userData` with strong typing.
 */
export function setMaterialMetadata(material, patch) {
    Object.assign(getMaterialMetadata(material), patch);
}
/**
 * Returns whether metadata indicates at least one ByLayer-bound trait.
 */
export function hasByLayerBinding(metadata) {
    return (metadata.isByLayerColor === true ||
        metadata.isByLayerLineType === true ||
        metadata.isByLayerLineWeight === true ||
        metadata.isByLayerTransparency === true);
}
/** Other ByLayer traits do not grant permission to overwrite entity colour. */
export function followsLayerColor(material) {
    return getMaterialMetadata(material).isByLayerColor === true;
}
/**
 * Returns whether a drawable material should follow live layer-table style updates.
 *
 * When {@link objectLayerName} is supplied, drawables remapped to another layer
 * (for example layer-0 INSERT inheritance) still participate in layer sync even
 * if cached metadata still references the source layer name.
 *
 * @param material - Drawable material whose metadata drives the decision.
 * @param layerName - Layer name targeted by the current sync pass.
 * @param objectLayerName - Optional runtime layer name on the drawable after INSERT remapping.
 * @returns True when the material should receive live layer-table style updates.
 */
export function followsLayerStyle(material, layerName, objectLayerName) {
    var metadata = getMaterialMetadata(material);
    if (metadata.layer !== layerName && objectLayerName !== layerName) {
        return false;
    }
    if (metadata.isByLayerColor === true) {
        return true;
    }
    if (metadata.isForeground === true) {
        return false;
    }
    return hasByLayerBinding(metadata);
}
//# sourceMappingURL=AcTrMaterialMetadata.js.map