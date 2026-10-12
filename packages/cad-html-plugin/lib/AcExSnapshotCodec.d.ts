import { type AcExEncodedSnapshot, type AcExSnapshotCompression } from './AcExSnapshotCompression';
import { type AcExSnapshot } from './AcExSnapshotTypes';
export type { AcExEncodedSnapshot, AcExSnapshotCompression };
/**
 * Serializes a snapshot to a gzip-compressed base64 string for HTML embedding.
 *
 * @param snapshot - Snapshot to encode; {@link AcExSnapshot.version} must match
 *   {@link ACEX_SNAPSHOT_VERSION}.
 * @returns Base64 payload and the compression format written into the HTML.
 * @throws When the snapshot version is unsupported.
 */
export declare function encodeSnapshot(snapshot: AcExSnapshot): AcExEncodedSnapshot;
/**
 * Parses a gzip-compressed base64 snapshot payload from an exported HTML file.
 *
 * @param payload - Base64 text from the snapshot `<script>` element body.
 * @returns Parsed {@link AcExSnapshot} object.
 * @throws When decompression, parsing, or version validation fails.
 */
export declare function decodeSnapshot(payload: string): AcExSnapshot;
/**
 * MIME type stored on the snapshot `<script type="…">` attribute
 * (before the `+gzip;base64` suffix added by {@link packHtml}).
 */
export declare function snapshotMimeType(): string;
//# sourceMappingURL=AcExSnapshotCodec.d.ts.map