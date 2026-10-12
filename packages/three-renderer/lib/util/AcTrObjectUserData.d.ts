import { AcGePoint3dLike } from '@mlightcad/data-model';
import * as THREE from 'three';
import type { AcTrMTextEntityTraits } from './AcTrMTextColorUtil';
/**
 * Relative-to-eye flags stored on {@link THREE.Object3D.userData}.
 *
 * @see AcTrRelativeToEyeUtil
 */
export interface AcTrRteObjectUserData {
    /** Shader hook installed for camera-relative rendering. */
    relativeToEyeEnabled?: boolean;
    /** Vertex shader uses split translation instead of geometry rebase. */
    useSplitTranslation?: boolean;
    /** Local geometry was rebased (or rebase was skipped intentionally). */
    geometryRebased?: boolean;
    /** MTEXT layout cache invalidated after geometry rebase. */
    layoutCache?: unknown;
}
/**
 * Runtime fields on {@link THREE.Material.userData} for relative-to-eye patching.
 */
export interface AcTrMaterialRuntimeUserData {
    /** Program-cache key written when the material shader is patched. */
    relativeToEyePatchVersion?: string;
    /** Compiled shader instance from the latest `onBeforeCompile`. */
    relativeToEyeCompiledShader?: unknown;
    /** Batch slot-mask highlight shader patch installed on this material. */
    batchHighlightPatched?: boolean;
    /** Persistent highlight uniform bag shared by compiled shader programs. */
    batchHighlightUniforms?: Record<string, {
        value: unknown;
    }>;
}
/**
 * Entity must stay unbatched (pattern hatch, image, …).
 */
export type AcTrNoBatchUserData = {
    noBatch?: true;
};
/**
 * Pick metadata copied into batched geometry records and leaf drawables.
 */
export interface AcTrPickableObjectUserData {
    bboxIntersectionCheck?: boolean;
    isPoint?: boolean;
    position?: AcGePoint3dLike;
}
/**
 * Style-manager linkage for drawable leaves before batching.
 */
export interface AcTrStyledDrawableUserData {
    styleMaterialId?: number;
    /** Entity colour/layer snapshot for unbatched MTEXT/TEXT placement roots. */
    textEntityTraits?: AcTrMTextEntityTraits;
}
/**
 * Database identity stored on {@link AcTrEntity} and descendants.
 */
export interface AcTrEntityIdentityUserData {
    objectId?: string;
    ownerId?: string;
    layerName?: string;
    /**
     * Layer name authored in the block definition before layer-0 inheritance.
     * Set when {@link layerName} is remapped from `"0"` to an INSERT layer so
     * material remapping can still treat the drawable as layer-0 ByLayer.
     */
    authoredLayerName?: string;
    /**
     * Layer of the outermost (or owning) INSERT that produced this drawable.
     * Used to hide all INSERT fragments when that INSERT layer is frozen.
     */
    insertLayerName?: string;
}
/**
 * {@link AcTrEntity} container userData.
 */
export interface AcTrEntityUserData extends AcTrEntityIdentityUserData, AcTrRteObjectUserData {
    originalMaterial?: THREE.Material | THREE.Material[];
}
/**
 * When an unbatched drawable is cloned into world space, stores the source
 * world matrix so HTML export can re-align hatch pattern coordinates.
 */
export type AcTrBakedWorldMatrixUserData = {
    bakedWorldMatrix?: number[];
};
/**
 * Leaf line/mesh/point objects produced by entity conversion, prior to batching.
 */
export type AcTrSceneDrawableUserData = AcTrPickableObjectUserData & AcTrStyledDrawableUserData & AcTrRteObjectUserData & AcTrNoBatchUserData & AcTrBakedWorldMatrixUserData;
export interface AcTrHighlightUserData {
    objectId?: string;
    disposeGeometryOnRemove?: boolean;
    /** Marks geometry extracted for command preview overlays. */
    previewDrawable?: boolean;
}
/**
 * Marks a preview subset container created by {@link AcTrBatchedGroup.createPreviewSubset}.
 */
export interface AcTrPreviewSubsetGroupUserData {
    /** Set to `true` on the subset root group. */
    previewSubsetGroup?: true;
}
/**
 * Marks the root group of one command preview overlay.
 */
export interface AcTrEntityPreviewRootUserData {
    /** Set to `true` on preview roots registered with {@link AcTrPreviewOverlayManager}. */
    entityPreviewRoot?: true;
}
/**
 * Marks a {@link THREE.Group} that holds transient selection/hover highlight
 * clones instead of source drawing geometry.
 */
export interface AcTrHighlightOverlayGroupUserData {
    highlightOverlayGroup?: true;
}
/**
 * Selection or hover overlay container inside {@link AcTrBatchedGroup}.
 */
export type AcTrHighlightOverlayGroup = THREE.Group & {
    userData: AcTrHighlightOverlayGroupUserData;
};
/**
 * Temporary highlight clones attached to hover/selection overlay groups.
 */
export type AcTrHighlightObjectUserData = AcTrHighlightUserData & AcTrSceneDrawableUserData;
/**
 * Packed batch container (`AcTrBatchedLine`, `AcTrBatchedMesh`, …) userData.
 */
export type AcTrBatchedContainerUserData = AcTrRteObjectUserData;
/**
 * Full set of optional fields that may appear on renderer {@link THREE.Object3D.userData}.
 *
 * Use role-specific types (`AcTrEntityUserData`, `AcTrSceneDrawableUserData`, …)
 * at assignment sites; this interface is the superset used for safe reads/writes.
 */
export interface AcTrObjectUserDataFields extends AcTrEntityIdentityUserData, AcTrPickableObjectUserData, AcTrStyledDrawableUserData, AcTrRteObjectUserData, AcTrNoBatchUserData, AcTrHighlightUserData, AcTrHighlightOverlayGroupUserData, AcTrPreviewSubsetGroupUserData, AcTrEntityPreviewRootUserData {
    originalMaterial?: THREE.Material | THREE.Material[];
}
/** Partial patch accepted when writing userData fields. */
export type AcTrObjectUserDataPatch = Partial<AcTrObjectUserDataFields>;
/**
 * {@link THREE.Object3D} with cad-viewer userData typing.
 */
export type AcTrObject3D = THREE.Object3D & {
    userData: AcTrObjectUserDataPatch;
};
export declare function asAcTrObject(object: THREE.Object3D): AcTrObject3D;
export declare function getObjectUserData(object: THREE.Object3D): AcTrObjectUserDataPatch;
export declare function getRteUserData(object: THREE.Object3D): AcTrRteObjectUserData;
export declare function getMaterialRuntimeUserData(material: THREE.Material): AcTrMaterialRuntimeUserData;
export declare function getSceneDrawableUserData(object: THREE.Object3D): AcTrSceneDrawableUserData;
/**
 * Resolves a style-cache material remap for one drawable material instance.
 */
export declare function resolveCachedMaterialRemap(material: THREE.Material, materials: Record<number, THREE.Material>, styleMaterialId?: number): THREE.Material | undefined;
/**
 * Keeps {@link AcTrStyledDrawableUserData.styleMaterialId} aligned with drawable materials.
 *
 * Array materials only store a style id when every slot shares the same material id.
 */
export declare function syncStyleMaterialIdFromMaterials(userData: AcTrStyledDrawableUserData, material: THREE.Material | THREE.Material[]): void;
type AcTrMaterialDrawable = THREE.Mesh | THREE.Line | THREE.LineSegments;
/**
 * Patches drawable material slots after the style cache replaces material instances.
 */
export declare function patchDrawableMaterialFromCache(drawable: AcTrMaterialDrawable, materials: Record<number, THREE.Material>): void;
export declare function getHighlightUserData(object: THREE.Object3D): AcTrHighlightObjectUserData;
/**
 * Reads preview-root flags from one preview overlay group.
 *
 * @param object - Preview overlay root group
 */
export declare function getEntityPreviewRootUserData(object: THREE.Object3D): AcTrEntityPreviewRootUserData;
export declare function getHighlightOverlayGroupUserData(object: THREE.Object3D): AcTrHighlightOverlayGroupUserData;
/**
 * Tags one group as a selection/hover highlight overlay container.
 */
export declare function markHighlightOverlayGroup(group: THREE.Group): AcTrHighlightOverlayGroup;
/**
 * Returns whether `object` or any ancestor is a highlight overlay container.
 */
export declare function isHighlightOverlayDescendant(object: THREE.Object3D): boolean;
/**
 * Returns whether `object` is a transient selection/hover highlight clone rather
 * than source drawing geometry.
 *
 * Highlight clones receive `userData.objectId` in
 * {@link AcTrBatchedGroup.highlight}; leaf drawables in the normal scene graph do
 * not. Entity containers also carry `objectId`, but they are excluded here.
 */
export declare function isHighlightCloneDrawable(object: THREE.Object3D): boolean;
/**
 * Returns the drawable material to use for HTML/export snapshots.
 *
 * Unbatched selection and hover tinting swaps materials in place while
 * preserving the source material on {@link AcTrObjectUserDataFields.originalMaterial}.
 */
export declare function resolveDrawableExportMaterial(object: THREE.Object3D): THREE.Material | THREE.Material[] | undefined;
export declare function getBatchedContainerUserData(object: THREE.Object3D): AcTrBatchedContainerUserData;
/**
 * Sets {@link AcTrRteObjectUserData.useSplitTranslation} when the object's world
 * origin is large enough to require the RTE shader path.
 */
export declare function markSplitTranslationFlag(_object: THREE.Object3D): void;
/**
 * Resolves the Object3D that carries MTEXT insertion/rotation from the renderer.
 * Worker output is already the placement root; sync output wraps it under `MText`.
 */
export declare function resolveMTextRenderRoot(mtext: THREE.Object3D): THREE.Object3D;
/**
 * Copies RTE / no-batch flags from a source drawable onto a highlight clone.
 */
export declare function copyHighlightObjectFlags(source: THREE.Object3D, target: THREE.Object3D): void;
export {};
//# sourceMappingURL=AcTrObjectUserData.d.ts.map