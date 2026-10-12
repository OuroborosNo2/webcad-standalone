var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
import { log } from '@mlightcad/data-model';
import * as THREE from 'three';
import { createGradientHatchShaderMaterial, normalizeGradientBounds } from './AcTrGradientHatchShaders';
import { createHatchPatternShaderMaterial } from './AcTrHatchPatternShaders';
import { AcTrMaterialManager } from './AcTrMaterialManager';
import { getMaterialMetadata, setMaterialMetadata } from './AcTrMaterialMetadata';
/**
 * Material manager for hatch and solid fill entities.
 *
 * Responsibilities:
 * - Returns THREE.MeshBasicMaterial for solid fills or empty/unsupported hatches.
 * - Returns custom shader materials for patterned and gradient hatches.
 * - Caches MeshBasicMaterials and hatch shader materials.
 * - Provides `clear()` method to dispose of all cached materials.
 */
var AcTrFillMaterialManager = /** @class */ (function (_super) {
    __extends(AcTrFillMaterialManager, _super);
    function AcTrFillMaterialManager() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    /**
     * Returns a `BackSide` variant of the given fill material.
     *
     * The variant is cached under a separate key so that mirrored and
     * non-mirrored fills land in different batches (same draw-call cost
     * per fragment, no `DoubleSide` overhead).
     */
    AcTrFillMaterialManager.prototype.getBackSideVariant = function (material) {
        var metadata = getMaterialMetadata(material);
        var key = metadata.materialKey;
        if (!key)
            return material;
        // Already a back-side material — return as-is (idempotent).
        if (metadata.side === 'back')
            return material;
        var traits = this.keyToTraits[key];
        if (!traits)
            return material;
        // `keyToTraits` stores the full options alongside traits, so we
        // preserve the original draw-order tier and only override `side`.
        return this.getMaterial(traits, __assign(__assign({}, traits), { side: 'back' }));
    };
    /**
     * Fill meshes at the linework tier (`drawOrder >= 0`) follow
     * layout-background ACI-7 inversion so content stays legible. This covers
     * MText glyphs and wide polylines — meshes that are rasterized as
     * fill but represent linework.
     *
     * Hatch-tier fills (`drawOrder < 0`, including solid and patterned
     * hatches) also invert with the theme so ACI 7 stays visible against
     * both light and dark canvases, matching AutoCAD model-space behaviour.
     */
    AcTrFillMaterialManager.prototype.shouldTrackForeground = function (traits, _options) {
        var _a, _b, _c;
        var style = traits.fillType;
        var isVisibleHatch = ((_a = traits.drawOrder) !== null && _a !== void 0 ? _a : 0) < 0 &&
            !style.gradient &&
            (style.solidFill || !!((_b = style.definitionLines) === null || _b === void 0 ? void 0 : _b.length));
        return (traits.color.isForeground &&
            (((_c = traits.drawOrder) !== null && _c !== void 0 ? _c : 0) >= 0 || isVisibleHatch));
    };
    /**
     * Create either MeshBasicMaterial or hatch shader material
     */
    AcTrFillMaterialManager.prototype.createMaterialImpl = function (traits, options, layerColorRgb) {
        var _this = this;
        var _a;
        var style = traits.fillType;
        var side = (_a = options.side) !== null && _a !== void 0 ? _a : 'front';
        var threeSide = side === 'back' ? THREE.BackSide : THREE.FrontSide;
        var rgb = this.resolveMaterialRgb(traits, layerColorRgb);
        var material;
        if (style.gradient) {
            material = this.createGradientShaderMaterial(traits, rgb, options, threeSide);
        }
        else if (!style.definitionLines || style.definitionLines.length < 1) {
            material = this.createMeshBasicMaterial(rgb, threeSide);
        }
        else if (style.definitionLines.some(function (line) { return !_this.isValidDefinitionLine(line); })) {
            log.warn('Invalid hatch pattern definition line, fallback to solid fill', style);
            material = this.createMeshBasicMaterial(rgb, threeSide);
        }
        else {
            material = this.createHatchShaderMaterial(traits, rgb, options, threeSide);
        }
        // Store side in userData so getBackSideVariant can check idempotency.
        // Draw-order metadata is stamped by the base material manager from
        // `traits.drawOrder`.
        setMaterialMetadata(material, {
            side: side
        });
        return material;
    };
    AcTrFillMaterialManager.prototype.createGradientShaderMaterial = function (traits, rgb, options, threeSide) {
        return createGradientHatchShaderMaterial(traits.fillType.gradient, normalizeGradientBounds(options.gradientBounds), new THREE.Color(rgb), threeSide);
    };
    /**
     * Create a hatch shader material and cache it
     */
    AcTrFillMaterialManager.prototype.createHatchShaderMaterial = function (traits, rgb, options, threeSide) {
        var e_1, _a;
        var style = traits.fillType;
        var RATIO_FOR_NONDOT_PATTERN = 0.005;
        var RATIO_FOR_DOT_PATTERN = 0.05;
        // Get a max size to be used for all patternLines, this value will be used during
        // glsl compile time, and it cannot be 0 (compile error) and cannot be 1 (run time warning).
        var maxPatternSegmentCount = 2;
        style.definitionLines.forEach(function (definitionLine) {
            maxPatternSegmentCount = Math.max(definitionLine.dashLengths.length, maxPatternSegmentCount);
        });
        var currentUniformCount = 0;
        var patternLines = [];
        var tempCenter = new THREE.Vector2();
        try {
            for (var _b = __values(style.definitionLines), _c = _b.next(); !_c.done; _c = _b.next()) {
                var hatchPatternLine = _c.value;
                var base = new THREE.Vector2(hatchPatternLine.base.x, hatchPatternLine.base.y).sub(options.rebaseOffset);
                var offset = new THREE.Vector2(hatchPatternLine.offset.x, hatchPatternLine.offset.y).rotateAround(tempCenter, -hatchPatternLine.angle);
                if (offset.y === 0) {
                    log.warn('offset.y is zero, skipping pattern line');
                    continue;
                }
                var numberOfDashes = hatchPatternLine.dashLengths.length;
                // Indicates the dot pattern when the dashPatterns contain only 0 and negative numbers
                var bDotPattern = true;
                // calculates the total length of the pattern
                var length_1 = 0;
                for (var i = 0; i < numberOfDashes; ++i) {
                    var value = hatchPatternLine.dashLengths[i];
                    if (value > 0) {
                        bDotPattern = false;
                    }
                    length_1 += Math.abs(value);
                }
                // TODO: because we cannot (or, it's kind of hard to) draw a dot, let's draw a short dash.
                var ratio = bDotPattern
                    ? RATIO_FOR_DOT_PATTERN
                    : RATIO_FOR_NONDOT_PATTERN;
                var dashLengths = [];
                var patternLength = 0;
                for (var i = 0; i < numberOfDashes; ++i) {
                    dashLengths[i] = hatchPatternLine.dashLengths[i];
                    if (dashLengths[i] === 0) {
                        dashLengths[i] = ratio * length_1;
                    }
                    patternLength += Math.abs(dashLengths[i]);
                }
                // fill 0 for extra pattern segments in case a pattern doesn't have maxPatternSegmentCount segments
                for (var i = numberOfDashes; i < maxPatternSegmentCount; ++i) {
                    dashLengths[i] = 0;
                }
                var angle = hatchPatternLine.angle;
                var patternLine = {
                    angle: angle,
                    base: base,
                    offset: offset,
                    dashLengths: dashLengths,
                    patternLength: patternLength
                };
                currentUniformCount += 4; // angle, base, offset, patternLength
                currentUniformCount += maxPatternSegmentCount; // dashLengths, consistent with HatchPatternShader
                currentUniformCount += 4; // patternLength
                if (currentUniformCount > this.options.maxFragmentUniforms) {
                    log.warn('There will be warning in fragment shader when number of uniforms exceeds 1024, so extra hatch line patterns are ignored here!');
                    break;
                }
                patternLines.push(patternLine);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
        var material = createHatchPatternShaderMaterial(patternLines, style.patternAngle, AcTrMaterialManager.CameraZoomUniform, new THREE.Color(rgb), 0, threeSide);
        material.defines = {
            MAX_PATTERN_SEGMENT_COUNT: maxPatternSegmentCount
        };
        return material;
    };
    AcTrFillMaterialManager.prototype.createMeshBasicMaterial = function (rgb, side) {
        return new THREE.MeshBasicMaterial({ color: rgb, side: side });
    };
    /**
     * Build a deterministic caching key based on traits and options.
     *
     * Three partitioning dimensions beyond colour/layer/pattern:
     *
     * - `side`: `'back'` variant goes in a separate key so mirrored
     *   fills don't steal the front-side material of the common path.
     * - `drawOrder`: hatch fills must not share a material instance with
     *   line-like fill meshes (wide polylines, text glyphs) because the
     *   batcher groups by material id and applies one `renderOrder` tier
     *   per batch.
     *
     * All suffixes are appended only when they differ from the default,
     * keeping existing keys stable and avoiding unnecessary cache
     * fragmentation on the common path.
     */
    AcTrFillMaterialManager.prototype.buildKey = function (traits, options) {
        var _this = this;
        var _a, _b, _c, _d, _e;
        var style = traits.fillType;
        var sideSuffix = options.side === 'back' ? '_back' : '';
        var drawOrderSuffix = this.buildDrawOrderSuffix(traits);
        var colorKey = this.buildKeyColorSegment(traits);
        // Use colour semantics + layer + rebaseOffset + pattern info for key
        if (style.gradient) {
            var gradient = style.gradient;
            var bounds = normalizeGradientBounds(options.gradientBounds);
            return [
                'gradient',
                traits.layer,
                colorKey,
                gradient.name || 'LINEAR',
                (_a = gradient.angle) !== null && _a !== void 0 ? _a : 0,
                (_b = gradient.shift) !== null && _b !== void 0 ? _b : 0,
                gradient.oneColorMode ? 1 : 0,
                (_c = gradient.shadeTintValue) !== null && _c !== void 0 ? _c : 0,
                (_d = gradient.startColor) !== null && _d !== void 0 ? _d : '',
                (_e = gradient.endColor) !== null && _e !== void 0 ? _e : '',
                bounds.minX,
                bounds.minY,
                bounds.maxX,
                bounds.maxY,
                sideSuffix,
                drawOrderSuffix
            ].join('_');
        }
        var isSolid = !style.definitionLines || style.definitionLines.length === 0;
        if (isSolid) {
            return "solid_".concat(traits.layer, "_").concat(colorKey).concat(sideSuffix).concat(drawOrderSuffix);
        }
        var patternHash = style.definitionLines
            .map(function (pl) {
            if (!_this.isValidDefinitionLine(pl)) {
                return 'invalid';
            }
            var dash = pl.dashLengths.join(',');
            var angle = Number.isFinite(pl.angle) ? pl.angle : 0;
            var baseX = pl.base.x;
            var baseY = pl.base.y;
            var offsetX = pl.offset.x;
            var offsetY = pl.offset.y;
            return "".concat(dash, "@").concat(angle, ",").concat(baseX, ",").concat(baseY, ",").concat(offsetX, ",").concat(offsetY);
        })
            .join('|');
        return [
            'hatch',
            traits.layer,
            colorKey,
            style.patternAngle,
            options.rebaseOffset.x,
            options.rebaseOffset.y,
            patternHash,
            sideSuffix,
            drawOrderSuffix
        ].join('_');
    };
    /**
     * Normalizes one hatch pattern definition line in-place and validates it.
     *
     * DXF payloads occasionally contain partial pattern-line records. To keep
     * hatch rendering resilient, this method applies fallback defaults:
     * - `base` missing  -> `{ x: 0, y: 0 }`
     * - `offset` missing -> `{ x: 0, y: 0 }`
     * - `angle` missing  -> `0`
     *
     * `dashLengths` must still be an array; when absent or malformed, the line is
     * considered invalid and the caller can fall back to solid fill rendering.
     *
     * @param line Candidate value read from hatch pattern data.
     * @returns `true` when the line is usable for hatch shader generation.
     */
    AcTrFillMaterialManager.prototype.isValidDefinitionLine = function (line) {
        var _this = this;
        var _a, _b, _c, _d;
        if (!line || typeof line !== 'object')
            return false;
        var mutable = line;
        if (!Array.isArray(mutable.dashLengths))
            return false;
        mutable.base = {
            x: this.toFiniteNumber((_a = mutable.base) === null || _a === void 0 ? void 0 : _a.x, 0),
            y: this.toFiniteNumber((_b = mutable.base) === null || _b === void 0 ? void 0 : _b.y, 0)
        };
        mutable.offset = {
            x: this.toFiniteNumber((_c = mutable.offset) === null || _c === void 0 ? void 0 : _c.x, 0),
            y: this.toFiniteNumber((_d = mutable.offset) === null || _d === void 0 ? void 0 : _d.y, 0)
        };
        mutable.angle = this.toFiniteNumber(mutable.angle, 0);
        mutable.dashLengths = mutable.dashLengths.map(function (item) {
            return _this.toFiniteNumber(item, 0);
        });
        return true;
    };
    AcTrFillMaterialManager.prototype.toFiniteNumber = function (value, fallback) {
        if (fallback === void 0) { fallback = 0; }
        return Number.isFinite(value) ? value : fallback;
    };
    return AcTrFillMaterialManager;
}(AcTrMaterialManager));
export { AcTrFillMaterialManager };
//# sourceMappingURL=AcTrFillMaterialManager.js.map