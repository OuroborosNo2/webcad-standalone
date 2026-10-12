var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
import { acgiForegroundColorForBackground, AcGiLineWeight, acgiResolveSubEntityTraitsRgbFromBackground, deepClone } from '@mlightcad/data-model';
import * as THREE from 'three';
import { AcTrCommonUtil, AcTrMaterialUtil } from '../util';
import { getMaterialMetadata, hasByLayerBinding, setMaterialMetadata } from './AcTrMaterialMetadata';
/**
 * Base class for all material managers (line, fill, point).
 *
 * This class implements:
 * - caching
 * - key → traits storage
 * - getMaterial()
 * - updateLayerMaterial()
 * - dispose()
 *
 * Subclasses must implement:
 * - buildKey()
 * - createMaterialImpl()
 */
var AcTrMaterialManager = /** @class */ (function () {
    function AcTrMaterialManager(options) {
        /** Material cache indexed by key. */
        this.cache = {};
        /** Original cloned traits for each key (needed for layer updates). */
        this.keyToTraits = {};
        this.options = options;
    }
    /**
     * Returns cache cardinality and a sampled memory estimate for diagnostics.
     */
    AcTrMaterialManager.prototype.getStats = function () {
        var keys = Object.keys(this.cache);
        var count = keys.length;
        if (count === 0) {
            return { count: 0, estimatedBytes: 0 };
        }
        var sampleKey = keys[0];
        var sampleBytes = AcTrCommonUtil.estimateObjectSize(this.cache[sampleKey]);
        var traitsBytes = AcTrCommonUtil.estimateObjectSize(this.keyToTraits[sampleKey]);
        return {
            count: count,
            estimatedBytes: (sampleBytes + traitsBytes) * count
        };
    };
    /**
     * Returns (or creates) a material matching traits.
     * Subclasses provide buildKey() and createMaterialImpl().
     */
    AcTrMaterialManager.prototype.getMaterial = function (traits, options) {
        var key = this.buildKey(traits, options);
        // cache original traits
        if (!this.keyToTraits[key]) {
            this.keyToTraits[key] = this.cloneTraits(__assign(__assign({}, traits), options));
        }
        // hit cache
        if (this.cache[key]) {
            return this.cache[key];
        }
        // otherwise create
        return this.createMaterial(key, traits, options);
    };
    /**
     * Updates all materials belonging to a given layer and whose style is
     * partially or fully ByLayer.
     *
     * A material qualifies for replacement if:
     *   metadata.layer === layerName &&
     *   one of {isByLayerColor,isByLayerLineType,isByLayerLineWeight,isByLayerTransparency} is true
     *
     * For each qualifying material:
     * 1. Rebuild merged traits (old traits + new layer-level traits)
     * 2. Compute a NEW material key
     * 3. When the key is unchanged (typical for ByLayer colour-only updates),
     *    refresh the cached material colour in place and keep the same id
     * 4. Otherwise dispose the old material, create a new one, and remap ids
     * 5. Update cache/keyToTraits
     * 6. Return mapping { oldMaterialId → newMaterial }
     */
    AcTrMaterialManager.prototype.updateLayerMaterial = function (layerName, newTraits) {
        var e_1, _a;
        var _b;
        var idMap = {};
        try {
            // iterate all cached materials and check userData
            for (var _c = __values(Object.keys(this.cache)), _d = _c.next(); !_d.done; _d = _c.next()) {
                var oldKey = _d.value;
                var oldMaterial = this.cache[oldKey];
                var metadata = getMaterialMetadata(oldMaterial);
                var oldTraits = this.keyToTraits[oldKey];
                if (!oldTraits)
                    continue;
                var byLayerBindings = this.resolveByLayerBindings(oldTraits, oldMaterial);
                var isTarget = metadata.layer === layerName &&
                    (hasByLayerBinding(metadata) ||
                        hasByLayerBinding(byLayerBindings) ||
                        this.shouldInheritLayerColor(oldTraits, byLayerBindings, oldMaterial));
                if (!isTarget)
                    continue;
                // Step 1: merged traits (only mutate traits that are actually ByLayer)
                var mergedTraits = this.cloneTraits(oldTraits);
                this.applyInheritedLayerTraits(mergedTraits, newTraits, byLayerBindings, oldMaterial);
                if (newTraits.layer != null) {
                    mergedTraits.layer = newTraits.layer;
                }
                // Step 2: build new key
                var newKey = this.buildKey(mergedTraits, mergedTraits);
                var oldMaterialId = oldMaterial.id;
                if (newKey === oldKey) {
                    if (byLayerBindings.isByLayerColor && newTraits.color) {
                        this.refreshMaterialResolvedColor(oldMaterial, newTraits);
                    }
                    this.keyToTraits[oldKey] = mergedTraits;
                    idMap[oldMaterialId] = oldMaterial;
                    continue;
                }
                // Step 3: dispose old
                oldMaterial.dispose();
                delete this.cache[oldKey];
                delete this.keyToTraits[oldKey];
                // Step 4: create new material
                var layerRgb = (_b = newTraits.color) === null || _b === void 0 ? void 0 : _b.RGB;
                var newMaterial = this.createMaterial(newKey, mergedTraits, mergedTraits, byLayerBindings, typeof layerRgb === 'number' ? layerRgb : undefined, newTraits.color);
                // Step 5: store merged traits
                this.keyToTraits[newKey] = mergedTraits;
                // Step 6: id mapping
                idMap[oldMaterialId] = newMaterial;
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_1) throw e_1.error; }
        }
        return idMap;
    };
    /**
     * Changes material color to the specified color if its userData 'isForeground' is true.
     * Generally this function is used to change rendering color of entities whose color is
     * ACI 7.
     * @param color - New rendering color.
     */
    AcTrMaterialManager.prototype.changeForeground = function (color) {
        var e_2, _a;
        try {
            // iterate all cached materials and check userData
            for (var _b = __values(Object.keys(this.cache)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var oldKey = _c.value;
                var oldMaterial = this.cache[oldKey];
                var metadata = getMaterialMetadata(oldMaterial);
                var isTarget = metadata.isForeground === true;
                if (!isTarget)
                    continue;
                var oldTraits = this.keyToTraits[oldKey];
                if (!oldTraits)
                    continue;
                AcTrMaterialUtil.setMaterialColor(oldMaterial, new THREE.Color(color));
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_2) throw e_2.error; }
        }
    };
    /**
     * Changes material color to the specified color if its userData
     * 'isBackgroundFill' is true — i.e. fills that should fuse with the
     * canvas background instead of carrying an absolute RGB.
     *
     * This path is reserved for fill styles that should track the canvas
     * colour itself rather than the foreground colour. Managers opt in via
     * `shouldTrackBackground`; the default is a no-op.
     *
     * @param color - New rendering color (typically the canvas background).
     */
    AcTrMaterialManager.prototype.changeBackground = function (color) {
        var e_3, _a;
        try {
            for (var _b = __values(Object.keys(this.cache)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var oldKey = _c.value;
                var oldMaterial = this.cache[oldKey];
                var metadata = getMaterialMetadata(oldMaterial);
                var isTarget = metadata.isBackgroundFill === true;
                if (!isTarget)
                    continue;
                var oldTraits = this.keyToTraits[oldKey];
                if (!oldTraits)
                    continue;
                AcTrMaterialUtil.setMaterialColor(oldMaterial, new THREE.Color(color));
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_3) throw e_3.error; }
        }
    };
    /**
     * Clears all cached materials.
     */
    AcTrMaterialManager.prototype.dispose = function () {
        Object.values(this.cache).forEach(function (m) { return m.dispose(); });
        this.cache = {};
        this.keyToTraits = {};
    };
    /**
     * Returns a `BackSide` variant of the given material.
     *
     * The default implementation returns the material unchanged — only
     * subclasses whose primitives are affected by face culling (i.e.
     * meshes / fills) override this to produce a cached `BackSide` clone.
     *
     * @param material - A material previously obtained from this manager.
     */
    AcTrMaterialManager.prototype.getBackSideVariant = function (material) {
        return material;
    };
    /**
     * Returns a cached material bound to the specified effective layer.
     *
     * This is primarily used for block contents that are authored on layer `0` but inherit the
     * layer of the INSERT that owns them. The returned material preserves visual traits and
     * cache semantics, but future layer updates will target the effective layer instead of the
     * original source layer.
     *
     * @param material - Existing cached material to bind.
     * @param layerName - Effective layer name that should own the returned material.
     * @returns The layer-bound cached material, or `undefined` when the input material is not owned
     * by this manager.
     */
    AcTrMaterialManager.prototype.getLayerBoundMaterial = function (material, layerName, layerTraits) {
        var _a;
        var metadata = getMaterialMetadata(material);
        var key = metadata.materialKey;
        if (!key)
            return undefined;
        var traits = this.keyToTraits[key];
        if (!traits)
            return undefined;
        if (traits.layer === layerName && !layerTraits) {
            return material;
        }
        var remappedTraits = __assign(__assign({}, this.cloneTraits(traits)), { layer: layerName });
        var byLayerBindings = this.resolveByLayerBindings(traits, material);
        this.applyInheritedLayerTraits(remappedTraits, layerTraits, byLayerBindings, material);
        var remappedKey = this.buildKey(remappedTraits, remappedTraits);
        if (this.cache[remappedKey]) {
            var cached = this.cache[remappedKey];
            if (remappedTraits.color.isByLayer &&
                (layerTraits === null || layerTraits === void 0 ? void 0 : layerTraits.color) &&
                getMaterialMetadata(cached).isByLayerColor) {
                this.refreshMaterialResolvedColor(cached, layerTraits);
            }
            return cached;
        }
        this.keyToTraits[remappedKey] = remappedTraits;
        var layerRgb = (_a = layerTraits === null || layerTraits === void 0 ? void 0 : layerTraits.color) === null || _a === void 0 ? void 0 : _a.RGB;
        return this.createMaterial(remappedKey, remappedTraits, remappedTraits, byLayerBindings, typeof layerRgb === 'number' ? layerRgb : undefined, layerTraits === null || layerTraits === void 0 ? void 0 : layerTraits.color);
    };
    /**
     * Clones render traits while preserving class-based color/transparency values.
     *
     * {@link deepClone} only copies enumerable fields, so `AcCmColor` /
     * `AcCmTransparency` instances would degrade into plain objects and later
     * resolve to white during material rebuilds.
     */
    AcTrMaterialManager.prototype.cloneTraits = function (traits) {
        var _a, _b;
        var cloned = deepClone(traits);
        if ((_a = traits.color) === null || _a === void 0 ? void 0 : _a.clone) {
            cloned.color = traits.color.clone();
        }
        if ((_b = traits.transparency) === null || _b === void 0 ? void 0 : _b.clone) {
            cloned.transparency = traits.transparency.clone();
        }
        return cloned;
    };
    /**
     * Applies target-layer traits only to attributes that are actually ByLayer on this entity.
     *
     * This preserves explicit per-entity settings while resolving inherited values during
     * block layer-0 remapping.
     */
    AcTrMaterialManager.prototype.applyInheritedLayerTraits = function (traits, layerTraits, byLayerBindings, material) {
        if (!layerTraits)
            return;
        var isByLayerLineType = (byLayerBindings === null || byLayerBindings === void 0 ? void 0 : byLayerBindings.isByLayerLineType) === true;
        var isByLayerLineWeight = (byLayerBindings === null || byLayerBindings === void 0 ? void 0 : byLayerBindings.isByLayerLineWeight) === true;
        var isByLayerTransparency = (byLayerBindings === null || byLayerBindings === void 0 ? void 0 : byLayerBindings.isByLayerTransparency) === true;
        if (this.shouldInheritLayerColor(traits, byLayerBindings, material) &&
            layerTraits.color &&
            !traits.color.isByLayer) {
            traits.color = layerTraits.color.clone();
        }
        if (isByLayerLineType && layerTraits.lineType) {
            traits.lineType = deepClone(layerTraits.lineType);
        }
        if (isByLayerLineWeight && layerTraits.lineWeight != null) {
            traits.lineWeight = layerTraits.lineWeight;
        }
        if (isByLayerTransparency && layerTraits.transparency) {
            traits.transparency = deepClone(layerTraits.transparency);
        }
    };
    /**
     * Returns whether a cached material should follow live layer colour updates.
     */
    AcTrMaterialManager.prototype.shouldInheritLayerColor = function (traits, byLayerBindings, material) {
        var _a, _b;
        var metadata = material ? getMaterialMetadata(material) : undefined;
        if ((byLayerBindings === null || byLayerBindings === void 0 ? void 0 : byLayerBindings.isByLayerColor) === true) {
            return true;
        }
        if (((_a = traits.color) === null || _a === void 0 ? void 0 : _a.isByLayer) === true) {
            return true;
        }
        if ((metadata === null || metadata === void 0 ? void 0 : metadata.isByLayerColor) === true) {
            return true;
        }
        if ((metadata === null || metadata === void 0 ? void 0 : metadata.isByLayerColor) === false) {
            return !!((_b = traits.color) === null || _b === void 0 ? void 0 : _b.isByLayer);
        }
        if ((metadata === null || metadata === void 0 ? void 0 : metadata.isForeground) === true) {
            return false;
        }
        // Cache partitioning can depend on lineweight or linetype independently.
        // Missing colour metadata is not evidence that colour is layer-bound.
        return false;
    };
    /**
     * Resolves ByLayer binding flags from explicit metadata first, then falls back
     * to symbolic traits when metadata is unavailable.
     */
    AcTrMaterialManager.prototype.resolveByLayerBindings = function (traits, material) {
        var _a, _b, _c, _d;
        var metadata = material ? getMaterialMetadata(material) : undefined;
        var inferredTransparencyByLayer = ((_a = traits.transparency) === null || _a === void 0 ? void 0 : _a.isByLayer) ===
            true;
        return {
            isByLayerColor: (metadata === null || metadata === void 0 ? void 0 : metadata.isByLayerColor) === true ||
                (traits.color.isByLayer === true && (metadata === null || metadata === void 0 ? void 0 : metadata.isForeground) !== true),
            isByLayerLineType: (_b = metadata === null || metadata === void 0 ? void 0 : metadata.isByLayerLineType) !== null && _b !== void 0 ? _b : traits.lineType.type === 'ByLayer',
            isByLayerLineWeight: (_c = metadata === null || metadata === void 0 ? void 0 : metadata.isByLayerLineWeight) !== null && _c !== void 0 ? _c : traits.lineWeight === AcGiLineWeight.ByLayer,
            isByLayerTransparency: (_d = metadata === null || metadata === void 0 ? void 0 : metadata.isByLayerTransparency) !== null && _d !== void 0 ? _d : inferredTransparencyByLayer
        };
    };
    /**
     * Creates a THREE.js material and stores metadata in userData:
     *   - layer
     *   - isByLayerColor/isByLayerLineType/isByLayerLineWeight/isByLayerTransparency
     *   - isForeground      (inverts with layout background when tracked)
     *   - isBackgroundFill  (follows canvas bg when tracked by manager)
     *   - drawOrder         (batch/render-order tier for same-plane meshes)
     *   - materialKey (cache key, used by getBackSideVariant for reverse lookup)
     *
     * `isForeground` and `isBackgroundFill` are mutually exclusive in
     * practice: the former flips a material to the colour *opposite* the
     * canvas bg (so ACI 7 text stays legible), whereas the latter paints
     * the material with the canvas bg itself. Subclasses enforce the split via
     * `shouldTrackForeground` and `shouldTrackBackground`.
     */
    AcTrMaterialManager.prototype.createMaterial = function (key, traits, options, byLayerBindings, layerColorRgb, layerColor) {
        var _a;
        var material = this.createMaterialImpl(traits, options, layerColorRgb);
        // A ByLayer material on an ACI-7 layer must follow the foreground too:
        // its resolved layer RGB is the theme-dependent white/black, not an
        // absolute colour (#464). Re-consult shouldTrackForeground with the
        // layer colour substituted so ByLayer-on-ACI-7 obeys the same
        // subclass rules (e.g. gradient/empty-fill exclusions) as explicit
        // ACI-7.
        var isForeground = this.shouldTrackForeground(traits, options) ||
            (traits.color.isByLayer &&
                (layerColor === null || layerColor === void 0 ? void 0 : layerColor.isForeground) === true &&
                this.shouldTrackForeground(__assign(__assign({}, traits), { color: layerColor }), options));
        var isBackgroundFill = this.shouldTrackBackground(traits, options);
        // Foreground-follow materials (typically ACI 7 lines/text) must be
        // initialized from the current layout background, not from trait RGB,
        // otherwise they can be created with stale white before the first
        // background-driven repaint occurs.
        if (isForeground) {
            AcTrMaterialUtil.setMaterialColor(material, new THREE.Color(acgiForegroundColorForBackground(this.options.currentBackgroundColor)));
        }
        var resolvedByLayerBindings = byLayerBindings !== null && byLayerBindings !== void 0 ? byLayerBindings : this.resolveByLayerBindings(traits);
        // Attach metadata required for layer updates and side-variant lookups
        setMaterialMetadata(material, {
            layer: traits.layer,
            isByLayerColor: resolvedByLayerBindings.isByLayerColor,
            isByLayerLineType: resolvedByLayerBindings.isByLayerLineType,
            isByLayerLineWeight: resolvedByLayerBindings.isByLayerLineWeight,
            isByLayerTransparency: resolvedByLayerBindings.isByLayerTransparency,
            isForeground: isForeground,
            isBackgroundFill: isBackgroundFill,
            drawOrder: (_a = traits.drawOrder) !== null && _a !== void 0 ? _a : 0,
            materialKey: key
        });
        this.cache[key] = material;
        return material;
    };
    /**
     * Returns whether traits should be cached as layer-scoped instead of entity-scoped.
     *
     * This flag is used for material-key partitioning only; userData stores granular
     * ByLayer flags per trait.
     */
    AcTrMaterialManager.prototype.hasByLayerKeyTraits = function (traits) {
        return traits.color.isByLayer || traits.lineType.type === 'ByLayer';
    };
    /**
     * Whether materials from this manager should follow layout-background
     * ACI-7 inversion (i.e. be flipped by `changeForeground`).
     *
     * The default implementation delegates to `AcCmColor.isForeground`,
     * so lines, points and text glyph fills keep inverting ACI 7 with
     * the theme to preserve legibility (dark stroke on light background
     * / light stroke on dark background).
     *
     * Subclasses can override this to opt a primitive type out of the
     * inversion. `AcTrFillMaterialManager` overrides this and uses
     * `traits.drawOrder` to distinguish text / line-like fills
     * (invert) from hatch fills when needed.
     */
    AcTrMaterialManager.prototype.shouldTrackForeground = function (traits, _options) {
        // WebCAD templates contain many ByBlock table/text entities that are not
        // overridden by an INSERT color. AutoCAD displays those with the canvas
        // foreground; keep them legible when switching between black and white bg.
        return traits.color.isForeground || traits.color.isByBlock;
    };
    /**
     * Whether materials from this manager should follow the canvas
     * background colour — i.e. be repainted by `changeBackground` when
     * the theme flips.
     *
     * Default is `false`: lines, points and text glyph fills never fuse
     * with the background — they need to stay visible against it.
     *
     * Managers can override this to opt specific fill styles into
     * background-follow behaviour.
     */
    AcTrMaterialManager.prototype.shouldTrackBackground = function (_traits, _options) {
        return false;
    };
    /**
     * Cache-key suffix used to keep different render tiers from sharing
     * the same material instance.
     *
     * This matters for mesh primitives because batching groups by
     * material id. If two entities need different `renderOrder` values,
     * they must not collapse onto the same cached material.
     */
    AcTrMaterialManager.prototype.buildDrawOrderSuffix = function (traits) {
        var _a;
        return traits.drawOrder === 0 ? '' : "_draw_".concat((_a = traits.drawOrder) !== null && _a !== void 0 ? _a : 0);
    };
    /** Resolves trait colour to pixel RGB using the current canvas background. */
    AcTrMaterialManager.prototype.resolveTraitsRgb = function (traits) {
        return acgiResolveSubEntityTraitsRgbFromBackground(traits, this.options.currentBackgroundColor);
    };
    /**
     * Resolves the RGB written into a Three.js material.
     *
     * Cache keys stay symbolic (`color.toString()`), but materials still carry
     * the current layer-table swatch when it is available.
     */
    AcTrMaterialManager.prototype.resolveMaterialRgb = function (traits, layerColorRgb) {
        if (traits.color.isByLayer && typeof layerColorRgb === 'number') {
            return layerColorRgb;
        }
        return this.resolveTraitsRgb(traits);
    };
    /**
     * Builds the colour portion of a material cache key from symbolic CAD colour.
     */
    AcTrMaterialManager.prototype.buildKeyColorSegment = function (traits) {
        return traits.color.toString();
    };
    /**
     * Repaints one cached material from resolved layer-table colour.
     *
     * An ACI-7 (foreground) layer colour must not be applied as its raw RGB —
     * that bakes white onto a light canvas (#464). Resolve it against the
     * current background instead, and keep `isForeground` metadata in sync so
     * `changeForeground` flips the material on subsequent background switches.
     */
    AcTrMaterialManager.prototype.refreshMaterialResolvedColor = function (material, layerTraits) {
        var color = layerTraits.color;
        if (!color) {
            return;
        }
        if (color.isForeground) {
            setMaterialMetadata(material, { isForeground: true });
            AcTrMaterialUtil.setMaterialColor(material, new THREE.Color(acgiForegroundColorForBackground(this.options.currentBackgroundColor)));
            return;
        }
        var rgb = color.RGB;
        if (typeof rgb !== 'number') {
            return;
        }
        if (getMaterialMetadata(material).isForeground === true) {
            setMaterialMetadata(material, { isForeground: false });
        }
        AcTrMaterialUtil.setMaterialColor(material, new THREE.Color(rgb));
    };
    /** Materials share this uniform */
    AcTrMaterialManager.CameraZoomUniform = { value: 1.0 };
    return AcTrMaterialManager;
}());
export { AcTrMaterialManager };
//# sourceMappingURL=AcTrMaterialManager.js.map