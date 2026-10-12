/** Snapshot payload compression stored on the HTML script `type` attribute. */
export declare const ACEX_SNAPSHOT_COMPRESSION: "gzip";
export type AcExSnapshotCompression = typeof ACEX_SNAPSHOT_COMPRESSION;
export interface AcExCompressedSnapshotBinary {
    bytes: Uint8Array;
    compression: AcExSnapshotCompression;
}
/** Result of {@link encodeSnapshot} for HTML packaging. */
export interface AcExEncodedSnapshot {
    payload: string;
    compression: AcExSnapshotCompression;
}
/** Compresses a snapshot binary payload with gzip for HTML export. */
export declare function compressSnapshotBinary(data: Uint8Array): AcExCompressedSnapshotBinary;
/** Decompresses a gzip snapshot binary payload from an exported HTML file. */
export declare function decompressSnapshotBinary(data: Uint8Array): Uint8Array;
//# sourceMappingURL=AcExSnapshotCompression.d.ts.map