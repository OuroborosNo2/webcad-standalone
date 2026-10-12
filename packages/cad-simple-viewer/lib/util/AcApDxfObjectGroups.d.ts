/** Lossless source-record patching for the bounded WEBCAD grouping editor. */
export interface AcApSavedGroup {
    name: string;
    ids: string[];
}
export declare function acapPatchObjectGroups(base: string | Uint8Array, currentDxf: string, groups: AcApSavedGroup[], edited: Set<string>): string | Uint8Array;
//# sourceMappingURL=AcApDxfObjectGroups.d.ts.map