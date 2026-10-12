import { gunzipSync, gzipSync } from 'fflate';
/** Snapshot payload compression stored on the HTML script `type` attribute. */
export var ACEX_SNAPSHOT_COMPRESSION = 'gzip';
/** Compresses a snapshot binary payload with gzip for HTML export. */
export function compressSnapshotBinary(data) {
    return {
        bytes: gzipSync(data),
        compression: ACEX_SNAPSHOT_COMPRESSION
    };
}
/** Decompresses a gzip snapshot binary payload from an exported HTML file. */
export function decompressSnapshotBinary(data) {
    return gunzipSync(data);
}
//# sourceMappingURL=AcExSnapshotCompression.js.map