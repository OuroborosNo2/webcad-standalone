var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
import { getMaterialMetadata, getSceneDrawableUserData, syncStyleMaterialIdFromMaterials } from '@mlightcad/three-renderer';
/**
 * Remaps layer metadata and material bindings when block contents inherit an INSERT layer.
 *
 * AutoCAD requires entities authored on layer "0" inside a block to inherit the INSERT's
 * layer for ByLayer traits. This mapper mutates drawable `userData.layerName` and rebinds
 * materials via the renderer style cache so subsequent layer-level style edits target the
 * correct material instances.
 */
var AcTrInheritedLayerMaterialMapper = /** @class */ (function () {
    /**
     * @param getLayerTraits - Resolves live layer-table traits for an effective layer name.
     * @param renderer - Renderer used to rebind materials through the style cache.
     */
    function AcTrInheritedLayerMaterialMapper(getLayerTraits, renderer) {
        this.getLayerTraits = getLayerTraits;
        this.renderer = renderer;
    }
    /**
     * Remaps materials for objects in a layer bucket after INSERT decomposition.
     *
     * @param objects - Root objects in the current layer bucket to traverse and remap.
     * @param sourceLayerName - Layer name found in the block definition before inheritance.
     * @param effectiveLayerName - Final layer name used by rendering and style updates.
     */
    AcTrInheritedLayerMaterialMapper.prototype.remap = function (objects, sourceLayerName, effectiveLayerName) {
        var e_1, _a;
        var _this = this;
        if (sourceLayerName === effectiveLayerName) {
            return;
        }
        var layerTraits = this.getLayerTraits(effectiveLayerName);
        try {
            for (var objects_1 = __values(objects), objects_1_1 = objects_1.next(); !objects_1_1.done; objects_1_1 = objects_1.next()) {
                var object = objects_1_1.value;
                object.traverse(function (child) {
                    var inheritsInsertLayer = child.userData.layerName === sourceLayerName;
                    if (inheritsInsertLayer) {
                        child.userData.layerName = effectiveLayerName;
                    }
                    if (!('material' in child)) {
                        return;
                    }
                    // Only layer-"0" (or the current source bucket) inherits INSERT traits.
                    // Attributes/text on other layers must keep their own layer materials.
                    if (!inheritsInsertLayer) {
                        return;
                    }
                    var material = child.material;
                    if (Array.isArray(material)) {
                        var materials = material;
                        child.material = materials.map(function (entry) {
                            var _a;
                            if (!_this.shouldRemap(entry, sourceLayerName)) {
                                return entry;
                            }
                            return ((_a = _this.renderer.getLayerBoundMaterial(entry, effectiveLayerName, layerTraits)) !== null && _a !== void 0 ? _a : entry);
                        });
                        syncStyleMaterialIdFromMaterials(getSceneDrawableUserData(child), child.material);
                        return;
                    }
                    if (!_this.shouldRemap(material, sourceLayerName)) {
                        return;
                    }
                    var remappedMaterial = _this.renderer.getLayerBoundMaterial(material, effectiveLayerName, layerTraits);
                    if (!remappedMaterial) {
                        return;
                    }
                    child.material = remappedMaterial;
                    syncStyleMaterialIdFromMaterials(getSceneDrawableUserData(child), remappedMaterial);
                });
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (objects_1_1 && !objects_1_1.done && (_a = objects_1.return)) _a.call(objects_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
    };
    /**
     * Layer-0 block contents with ByLayer color resolve to ACI-7 foreground materials before
     * INSERT remapping. Those materials must still inherit the INSERT layer when their colour
     * is layer-bound, while explicit ACI-7 entities on layer 0 stay untouched.
     *
     * @param material - Candidate material to evaluate for INSERT-layer rebinding.
     * @param sourceLayerName - Layer name from the block definition before inheritance.
     * @returns True when the material should be rebound to the INSERT layer.
     */
    AcTrInheritedLayerMaterialMapper.prototype.shouldRemap = function (material, sourceLayerName) {
        var metadata = getMaterialMetadata(material);
        if (metadata.isForeground !== true) {
            return true;
        }
        if (sourceLayerName !== '0') {
            return false;
        }
        if (metadata.isByLayerColor === true) {
            return true;
        }
        return (sourceLayerName === '0' &&
            (metadata.isByLayerLineType === true ||
                metadata.isByLayerLineWeight === true ||
                metadata.isByLayerTransparency === true));
    };
    return AcTrInheritedLayerMaterialMapper;
}());
export { AcTrInheritedLayerMaterialMapper };
//# sourceMappingURL=AcTrInheritedLayerMaterialMapper.js.map