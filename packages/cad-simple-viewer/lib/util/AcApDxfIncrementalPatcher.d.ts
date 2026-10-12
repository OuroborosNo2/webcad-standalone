export interface AcApDxfTextPoint {
    x: number;
    y: number;
    z?: number;
}
export interface AcApDxfEntityPatch {
    mode: 'update-coordinates-by-handle';
    handle: string;
    coordinates: string[];
}
export type AcApDxfTextPatch = {
    mode: 'preserve-source';
} | {
    mode: 'delete-entity-by-handle';
    handle: string;
    expectedType?: 'TEXT' | 'MTEXT';
} | {
    mode: 'require-clean-bubble-source';
    prefix: string;
} | {
    mode: 'append-bubble-block';
    blockName: string;
    number: number;
    position: AcApDxfTextPoint;
    radius: number;
    textHeight: number;
    layer: string;
    color: number;
} | {
    mode: 'audited-text-layout';
    handle: string;
    value: string;
    expectedType: 'TEXT' | 'MTEXT';
    position: AcApDxfTextPoint;
    height: number;
    convertToMText?: boolean;
    width?: number;
    attachmentPoint?: number;
    styleName?: string;
} | {
    mode: 'replace-by-handle';
    handle: string;
    value: string;
    width?: number;
    lineSpacingFactor?: number;
    /** Strict authored DIMENSION writes must also replace their display cache. */
    syncDimensionDisplay?: boolean;
} | {
    mode: 'replace-dimension-by-handle';
    handle: string;
    value: string;
    nominal: string;
    clearTolerance?: boolean;
} | {
    mode: 'replace-by-text';
    oldText: string;
    value: string;
    exact?: boolean;
    all?: boolean;
} | {
    mode: 'append-text';
    value: string;
    position: AcApDxfTextPoint;
    height?: number;
    layer?: string;
    handle?: string;
    blockName?: string;
    blockHandle?: string;
    entityType?: 'TEXT' | 'MTEXT';
    width?: number;
    widthFactor?: number;
    lineSpacingFactor?: number;
    attachmentPoint?: number;
    middleCenter?: boolean;
    styleName?: string;
} | {
    mode: 'append-circle';
    position: AcApDxfTextPoint;
    radius: number;
    layer?: string;
    handle?: string;
    blockName?: string;
    blockHandle?: string;
} | {
    mode: 'replace-table-cell';
    tableHandle: string;
    row: number;
    col: number;
    value: string;
    /**
     * Optional table signature used for ODA drawings that expose a runtime
     * object id different from the source DXF handle.  ODA can keep both a
     * block-local and a model-space ACAD_TABLE for the same visible table;
     * matching the dimensions lets us update both source representations.
     */
    tableRows?: number;
    tableColumns?: number;
};
export declare function acapPatchDxfText(baseDxf: string, patches: AcApDxfTextPatch[]): string;
/** Applies text patches while preserving every original source byte. */
export declare function acapPatchDxfBytes(baseDxf: Uint8Array, patches: AcApDxfTextPatch[]): Uint8Array;
export declare function acapPatchDxfEntityRecords(baseDxf: string, patches: AcApDxfEntityPatch[]): string;
export declare function acapPatchDxfEntityBytes(baseDxf: Uint8Array, patches: AcApDxfEntityPatch[]): Uint8Array;
/** Shared by persisted cleanup and its live-preview counterpart. */
export declare function acapNormalizeDxfTextForMatch(value: string): string;
//# sourceMappingURL=AcApDxfIncrementalPatcher.d.ts.map