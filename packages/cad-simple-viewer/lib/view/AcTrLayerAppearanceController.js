import { AcApLayerService } from '../service/AcApLayerService';
/**
 * Synchronizes scene drawable materials with live layer-table style changes.
 *
 * The host view ({@link AcTrView2d}) delegates layer add/update and background
 * refresh entry points here so material cache updates, scene fan-out, and text
 * rematerialization stay out of the view class.
 */
var AcTrLayerAppearanceController = /** @class */ (function () {
    /**
     * @param scene - Scene whose layout layer groups receive appearance updates.
     * @param renderer - Renderer whose draw context supplies the active database.
     * @param getLayerTraits - Optional override for resolving live layer-table traits.
     */
    function AcTrLayerAppearanceController(scene, renderer, getLayerTraits) {
        this.scene = scene;
        this.renderer = renderer;
        this.getLayerTraits = getLayerTraits;
    }
    /**
     * Returns true when a layer-table edit may require material refresh.
     *
     * @param changes - Partial layer record attributes from the edit event.
     * @returns True when color, linetype, lineweight, or transparency changed.
     */
    AcTrLayerAppearanceController.prototype.layerStyleMayHaveChanged = function (changes) {
        return (changes.color != null ||
            changes.linetype != null ||
            changes.lineWeight !== undefined ||
            changes.transparency != null);
    };
    /**
     * Refreshes cached layer materials from the live layer-table record and
     * propagates the result to batched drawables and text hierarchies.
     *
     * @param layer - Live layer-table record whose traits should drive the refresh.
     */
    AcTrLayerAppearanceController.prototype.syncFromLiveRecord = function (layer, colorOnly) {
        var _this = this;
        if (colorOnly === void 0) { colorOnly = false; }
        var resolvedTraits = this.getEffectiveLayerTraits(layer.name);
        // A theme change must not rebind thin-line geometry to a wide-line shader.
        // Lineweight/linetype changes require geometry rebuilding, not recoloring.
        var layerTraits = colorOnly && resolvedTraits
            ? { color: resolvedTraits.color }
            : resolvedTraits;
        if (!layerTraits) {
            return;
        }
        var materials = this.renderer.updateLayerMaterial(layer.name, layerTraits);
        this.scene.forEachSceneLayer(layer.name, function (sceneLayer) {
            return sceneLayer.syncAppearanceFromRecord(layer.name, layerTraits, materials, _this.renderer);
        });
    };
    /**
     * Rebinds text materials after INSERT groups are split/reparented or when the
     * canvas background changes (ACI-7 foreground inversion).
     *
     * @param root - Object subtree to traverse for text refresh hooks.
     * @param layerTraits - Optional resolved traits passed through to text wrappers.
     */
    AcTrLayerAppearanceController.prototype.refreshTextMaterialsInObjectTree = function (root, layerTraits) {
        root.traverse(function (child) {
            var refresh = child.refreshTextMaterials;
            if (typeof refresh === 'function') {
                refresh.call(child, layerTraits);
            }
        });
    };
    /**
     * Builds resolved layer traits used when syncing appearance or remapping INSERT layers.
     *
     * Reads the active draw database from {@link AcTrRenderer.context} unless a custom
     * resolver was supplied to the constructor.
     *
     * @param layerName - Name of the layer to resolve from the active database.
     * @returns Resolved sub-entity traits, or undefined when the layer is missing.
     */
    AcTrLayerAppearanceController.prototype.getEffectiveLayerTraits = function (layerName) {
        if (this.getLayerTraits) {
            return this.getLayerTraits(layerName);
        }
        var database = this.renderer.context.database;
        if (!database) {
            return undefined;
        }
        return AcApLayerService.resolveLayerTraits(database, layerName);
    };
    return AcTrLayerAppearanceController;
}());
export { AcTrLayerAppearanceController };
//# sourceMappingURL=AcTrLayerAppearanceController.js.map