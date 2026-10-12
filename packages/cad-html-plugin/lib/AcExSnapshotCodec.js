import { decodeSnapshotBinary, encodeSnapshotBinary } from './AcExSnapshotBinaryCodec';
import { compressSnapshotBinary, decompressSnapshotBinary } from './AcExSnapshotCompression';
import { ACEX_SNAPSHOT_VERSION } from './AcExSnapshotTypes';
var SNAPSHOT_MIME = 'application/vnd.mlightcad.acex-snapshot+binary';
/**
 * Serializes a snapshot to a gzip-compressed base64 string for HTML embedding.
 *
 * @param snapshot - Snapshot to encode; {@link AcExSnapshot.version} must match
 *   {@link ACEX_SNAPSHOT_VERSION}.
 * @returns Base64 payload and the compression format written into the HTML.
 * @throws When the snapshot version is unsupported.
 */
export function encodeSnapshot(snapshot) {
    if (snapshot.version !== ACEX_SNAPSHOT_VERSION) {
        throw new Error("Unsupported snapshot version: ".concat(snapshot.version));
    }
    var binary = encodeSnapshotBinary(snapshot);
    var compressed = compressSnapshotBinary(binary);
    return {
        payload: uint8ToBase64(compressed.bytes),
        compression: compressed.compression
    };
}
/**
 * Parses a gzip-compressed base64 snapshot payload from an exported HTML file.
 *
 * @param payload - Base64 text from the snapshot `<script>` element body.
 * @returns Parsed {@link AcExSnapshot} object.
 * @throws When decompression, parsing, or version validation fails.
 */
export function decodeSnapshot(payload) {
    var bytes = base64ToUint8(payload.trim());
    var binary = decompressSnapshotBinary(bytes);
    return decodeSnapshotBinary(binary);
}
/**
 * MIME type stored on the snapshot `<script type="…">` attribute
 * (before the `+gzip;base64` suffix added by {@link packHtml}).
 */
export function snapshotMimeType() {
    return SNAPSHOT_MIME;
}
function uint8ToBase64(bytes) {
    var binary = '';
    for (var i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}
function base64ToUint8(base64) {
    var binary = atob(base64);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
}
//# sourceMappingURL=AcExSnapshotCodec.js.map