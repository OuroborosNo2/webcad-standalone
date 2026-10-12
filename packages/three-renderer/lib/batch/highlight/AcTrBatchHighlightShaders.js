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
import * as THREE from 'three';
import { HIGHLIGHT_HOVER_COLOR, HIGHLIGHT_SELECT_COLOR } from '../../util/AcTrMaterialUtil';
import { getMaterialRuntimeUserData } from '../../util/AcTrObjectUserData';
var HIGHLIGHT_FRAGMENT_DECL = /* glsl */ "\nuniform sampler2D u_highlightMask;\nuniform vec2 u_highlightMaskSize;\nuniform vec3 u_highlightSelectColor;\nuniform vec3 u_highlightHoverColor;\nvarying float vBatchSlotId;\n\nvec3 applyBatchHighlight(vec3 color) {\n  if (u_highlightMaskSize.x <= 0.0 || u_highlightMaskSize.y <= 0.0) {\n    return color;\n  }\n  vec2 maskUv = vec2(\n    (mod(vBatchSlotId, u_highlightMaskSize.x) + 0.5) / u_highlightMaskSize.x,\n    (floor(vBatchSlotId / u_highlightMaskSize.x) + 0.5) / u_highlightMaskSize.y\n  );\n  vec4 mask = texture2D(u_highlightMask, maskUv);\n  if (mask.r > 0.5) {\n    return u_highlightSelectColor;\n  }\n  if (mask.g > 0.5) {\n    return u_highlightHoverColor;\n  }\n  return color;\n}\n";
var EMPTY_HIGHLIGHT_MASK = /*@__PURE__*/ (function () {
    var texture = new THREE.DataTexture(new Uint8Array(4), 1, 1, THREE.RGBAFormat);
    texture.minFilter = THREE.NearestFilter;
    texture.magFilter = THREE.NearestFilter;
    texture.needsUpdate = true;
    return texture;
})();
var warnedUnpatchedMaterials = new Set();
var ownedHighlightMaterials = new WeakMap();
/** Release only our highlight variants, never the shared style material. */
export function releaseBatchHighlightMaterial(object) {
    var owned = ownedHighlightMaterials.get(object);
    if (!owned)
        return;
    if (object.material === owned.isolated)
        object.material = owned.source;
    var materials = Array.isArray(owned.isolated) ? owned.isolated : [owned.isolated];
    materials.forEach(function (material) { return material.dispose(); });
    ownedHighlightMaterials.delete(object);
}
/**
 * Slot numbers are local to a batch. A mask must never be attached to a shared
 * style material: another batch (or an unbatched title-table line) could sample
 * the same slots. Keep the shader and its uniforms private while highlighted,
 * then restore the untouched source material when selection/hover ends.
 */
export function syncBatchHighlightMaterial(object, state) {
    var owned = ownedHighlightMaterials.get(object);
    if (owned && object.material !== owned.isolated) {
        releaseBatchHighlightMaterial(object);
        owned = undefined;
    }
    if (!state.hasAnyHighlight()) {
        releaseBatchHighlightMaterial(object);
        return;
    }
    if (!owned) {
        var source = object.material;
        var clone = function (material) {
            var isolated = material.clone();
            // Three.js clone does not copy shader callbacks.
            isolated.onBeforeCompile = material.onBeforeCompile;
            isolated.customProgramCacheKey = material.customProgramCacheKey;
            delete isolated.userData.batchHighlightUniforms;
            delete isolated.userData.batchHighlightPatched;
            return isolated;
        };
        var isolated = Array.isArray(source) ? source.map(clone) : clone(source);
        owned = { source: source, isolated: isolated };
        ownedHighlightMaterials.set(object, owned);
        object.material = isolated;
    }
    bindBatchHighlightUniforms(owned.isolated, state);
}
/**
 * Creates default highlight uniform values backed by a 1×1 empty mask texture.
 *
 * @returns Fresh uniform bag for one material instance.
 */
function createHighlightUniforms() {
    return {
        u_highlightMask: { value: EMPTY_HIGHLIGHT_MASK },
        u_highlightMaskSize: { value: new THREE.Vector2(1, 1) },
        u_highlightSelectColor: { value: HIGHLIGHT_SELECT_COLOR.clone() },
        u_highlightHoverColor: { value: HIGHLIGHT_HOVER_COLOR.clone() }
    };
}
/**
 * Returns persistent highlight uniforms stored on material runtime userData.
 *
 * @param material - Material whose compiled program receives highlight uniforms.
 * @returns Shared uniform bag for the material.
 */
function getOrCreateHighlightUniforms(material) {
    var runtime = getMaterialRuntimeUserData(material);
    if (!runtime.batchHighlightUniforms) {
        runtime.batchHighlightUniforms = createHighlightUniforms();
    }
    return runtime.batchHighlightUniforms;
}
/**
 * Injects the `slotId` attribute and `vBatchSlotId` varying into a vertex shader.
 *
 * @param source - Original vertex shader source.
 * @returns Patched vertex shader that forwards the batch slot id to the fragment stage.
 */
function injectVertexSlotId(source) {
    if (source.includes('vBatchSlotId')) {
        return source;
    }
    var vertexShader = source;
    if (vertexShader.includes('#include <common>')) {
        vertexShader = vertexShader.replace('#include <common>', "#include <common>\nattribute float slotId;\nvarying float vBatchSlotId;");
    }
    else {
        vertexShader = "attribute float slotId;\nvarying float vBatchSlotId;\n".concat(vertexShader);
    }
    if (vertexShader.includes('#include <begin_vertex>')) {
        return vertexShader.replace('#include <begin_vertex>', "#include <begin_vertex>\nvBatchSlotId = slotId;");
    }
    if (vertexShader.includes('void main() {')) {
        return vertexShader.replace('void main() {', "void main() {\nvBatchSlotId = slotId;");
    }
    return vertexShader;
}
/**
 * Injects highlight sampling helpers and applies tinting before final color output.
 *
 * @param source - Original fragment shader source.
 * @returns Patched fragment shader and whether highlight application was wired in.
 */
function injectFragmentHighlight(source) {
    if (source.includes('applyBatchHighlight(gl_FragColor.rgb)') ||
        source.includes('applyBatchHighlight(diffuseColor.rgb)')) {
        return { source: source, injected: true };
    }
    var fragmentShader = source.includes('applyBatchHighlight')
        ? source
        : HIGHLIGHT_FRAGMENT_DECL + source;
    var applySnippet = 'gl_FragColor.rgb = applyBatchHighlight(gl_FragColor.rgb);';
    if (fragmentShader.includes('#include <dithering_fragment>')) {
        return {
            source: fragmentShader.replace('#include <dithering_fragment>', "".concat(applySnippet, "\n#include <dithering_fragment>")),
            injected: true
        };
    }
    if (fragmentShader.includes('#include <colorspace_fragment>')) {
        return {
            source: fragmentShader.split('#include <colorspace_fragment>').join("".concat(applySnippet, "\n#include <colorspace_fragment>")),
            injected: true
        };
    }
    if (fragmentShader.includes('#include <tonemapping_fragment>')) {
        return {
            source: fragmentShader.replace('#include <tonemapping_fragment>', "".concat(applySnippet, "\n#include <tonemapping_fragment>")),
            injected: true
        };
    }
    if (fragmentShader.includes('gl_FragColor = vec4( diffuseColor.rgb, alpha );')) {
        return {
            source: fragmentShader.replace('gl_FragColor = vec4( diffuseColor.rgb, alpha );', 'gl_FragColor = vec4( applyBatchHighlight(diffuseColor.rgb), alpha );'),
            injected: true
        };
    }
    if (fragmentShader.includes('gl_FragColor = vec4( diffuseColor.rgb, opacity );')) {
        return {
            source: fragmentShader.replace('gl_FragColor = vec4( diffuseColor.rgb, opacity );', 'gl_FragColor = vec4( applyBatchHighlight(diffuseColor.rgb), opacity );'),
            injected: true
        };
    }
    return { source: source, injected: false };
}
/**
 * Logs a one-time development warning when highlight injection fails.
 *
 * @param material - Material whose fragment shader could not be patched.
 */
function warnUnpatchedHighlightMaterial(material) {
    var _a;
    if (typeof process !== 'undefined' &&
        ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) === 'production') {
        return;
    }
    var key = material.type;
    if (warnedUnpatchedMaterials.has(key)) {
        return;
    }
    warnedUnpatchedMaterials.add(key);
    console.warn("[AcTrBatchHighlight] Could not inject highlight shader for material type \"".concat(key, "\". Highlight tinting may be skipped."));
}
/**
 * Merges persistent highlight uniforms into one compiled shader parameter bag.
 *
 * @param shader - Shader parameters produced by Three.js compilation.
 * @param uniforms - Highlight uniform bag owned by the source material.
 */
function mergeShaderUniforms(shader, uniforms) {
    shader.uniforms.u_highlightMask = uniforms.u_highlightMask;
    shader.uniforms.u_highlightMaskSize = uniforms.u_highlightMaskSize;
    shader.uniforms.u_highlightSelectColor = uniforms.u_highlightSelectColor;
    shader.uniforms.u_highlightHoverColor = uniforms.u_highlightHoverColor;
}
/**
 * Copies highlight uniforms onto a {@link THREE.ShaderMaterial} instance.
 *
 * @param material - Shader material receiving direct uniform references.
 * @param uniforms - Highlight uniform bag to bind.
 */
function attachHighlightUniforms(material, uniforms) {
    if (material instanceof THREE.ShaderMaterial) {
        material.uniforms.u_highlightMask = uniforms.u_highlightMask;
        material.uniforms.u_highlightMaskSize = uniforms.u_highlightMaskSize;
        material.uniforms.u_highlightSelectColor = uniforms.u_highlightSelectColor;
        material.uniforms.u_highlightHoverColor = uniforms.u_highlightHoverColor;
    }
}
/**
 * Forces Three.js to recompile or refresh uniforms for a patched material.
 *
 * @param material - Material whose GPU program must be rebuilt or updated.
 */
function markMaterialProgramDirty(material) {
    material.needsUpdate = true;
    if (material instanceof THREE.ShaderMaterial) {
        material.uniformsNeedUpdate = true;
    }
}
/**
 * Patches one material so batched draw calls can tint highlighted slots via
 * a per-batch mask texture bound in {@link bindBatchHighlightUniforms}.
 *
 * @param material - Drawable material compiled for batched geometry rendering.
 */
export function patchMaterialForBatchHighlight(material) {
    var runtime = getMaterialRuntimeUserData(material);
    var uniforms = getOrCreateHighlightUniforms(material);
    if (!runtime.batchHighlightPatched) {
        runtime.batchHighlightPatched = true;
        if (material instanceof THREE.ShaderMaterial) {
            material.vertexShader = injectVertexSlotId(material.vertexShader);
            var fragmentPatch = injectFragmentHighlight(material.fragmentShader);
            material.fragmentShader = fragmentPatch.source;
            if (!fragmentPatch.injected) {
                warnUnpatchedHighlightMaterial(material);
            }
        }
        else {
            var previousOnBeforeCompile_1 = material.onBeforeCompile;
            material.onBeforeCompile = function (shader, renderer) {
                previousOnBeforeCompile_1 === null || previousOnBeforeCompile_1 === void 0 ? void 0 : previousOnBeforeCompile_1.call(material, shader, renderer);
                mergeShaderUniforms(shader, uniforms);
                shader.vertexShader = injectVertexSlotId(shader.vertexShader);
                var fragmentPatch = injectFragmentHighlight(shader.fragmentShader);
                shader.fragmentShader = fragmentPatch.source;
                if (!fragmentPatch.injected) {
                    warnUnpatchedHighlightMaterial(material);
                }
            };
            var previousCacheKey_1 = material.customProgramCacheKey;
            material.customProgramCacheKey = function () {
                return "".concat(previousCacheKey_1.call(material), "|batchHighlight");
            };
        }
        attachHighlightUniforms(material, uniforms);
        markMaterialProgramDirty(material);
        return;
    }
    attachHighlightUniforms(material, uniforms);
}
/**
 * Binds one batch highlight mask to the compiled material uniforms.
 *
 * @param material - One material or material array used by the batch drawable.
 * @param state - CPU/GPU highlight mask owned by the batch container.
 */
export function bindBatchHighlightUniforms(material, state) {
    var e_1, _a;
    var materials = Array.isArray(material) ? material : [material];
    var texture = state.uploadMaskTexture();
    try {
        for (var materials_1 = __values(materials), materials_1_1 = materials_1.next(); !materials_1_1.done; materials_1_1 = materials_1.next()) {
            var entry = materials_1_1.value;
            patchMaterialForBatchHighlight(entry);
            var uniforms = getOrCreateHighlightUniforms(entry);
            uniforms.u_highlightMask.value = texture;
            var dimensions = state.getMaskTextureDimensions();
            uniforms.u_highlightMaskSize.value.set(dimensions.width, dimensions.height);
            uniforms.u_highlightSelectColor.value.copy(HIGHLIGHT_SELECT_COLOR);
            uniforms.u_highlightHoverColor.value.copy(HIGHLIGHT_HOVER_COLOR);
            if (entry instanceof THREE.ShaderMaterial) {
                entry.uniformsNeedUpdate = true;
            }
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (materials_1_1 && !materials_1_1.done && (_a = materials_1.return)) _a.call(materials_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
}
/**
 * Installs an `onBeforeRender` hook that uploads the batch highlight mask
 * before each draw call sharing the batch material.
 *
 * @param object - Batch drawable whose draw calls should refresh highlight uniforms.
 * @param state - CPU/GPU highlight mask owned by the batch container.
 */
export function installBatchHighlightRenderer(object, state) {
    var runtime = object.userData;
    if (runtime.batchHighlightRendererInstalled) {
        return;
    }
    runtime.batchHighlightRendererInstalled = true;
    var previousOnBeforeRender = object.onBeforeRender;
    object.onBeforeRender = function (renderer, scene, camera, geometry, material, group) {
        previousOnBeforeRender === null || previousOnBeforeRender === void 0 ? void 0 : previousOnBeforeRender.call(object, renderer, scene, camera, geometry, material, group);
        if (!material || !ownedHighlightMaterials.has(object)) {
            return;
        }
        bindBatchHighlightUniforms(material, state);
    };
}
//# sourceMappingURL=AcTrBatchHighlightShaders.js.map