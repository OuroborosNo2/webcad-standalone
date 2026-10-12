import * as THREE from 'three';
import type { AcExSnapshot } from './AcExSnapshotTypes';
/**
 * Clears tessellated batch typed arrays on every snapshot layout.
 *
 * Call only after the THREE scene has uploaded geometry to the GPU and any
 * OSNAP index has been built from analytic primitives or tessellated segments.
 */
export declare function releaseSnapshotBatchBuffers(snapshot: AcExSnapshot): void;
/**
 * Drops {@link AcExLayoutSnapshot.osnap} from every layout after
 * {@link AcExOsnapIndex.rebuild}.
 *
 * Call only after the index has copied or retained the catalog's
 * `primitives` array (the runtime keeps that reference internally).
 * Inactive layout catalogs become fully reclaimable; the active layout
 * catalog wrapper is removed from the snapshot while primitive data
 * remains alive for nearest / intersection snap queries.
 */
export declare function releaseSnapshotOsnapCatalogs(snapshot: AcExSnapshot): void;
/**
 * Removes the embedded snapshot script from the DOM after decode.
 *
 * The compressed/base64 payload is often the largest resident string in memory.
 */
export declare function removeSnapshotElement(element: HTMLElement): void;
/**
 * Drops CPU-side typed arrays for static CAD geometry after the first GPU upload.
 *
 * Only traverses layer groups (not measurement overlays). WebGL buffer objects
 * retain the uploaded data; static display geometry never updates CPU buffers again.
 */
export declare function releaseLayerGroupsGeometryCpuArrays(layerGroups: Map<string, THREE.Group>): void;
//# sourceMappingURL=AcExViewerMemory.d.ts.map