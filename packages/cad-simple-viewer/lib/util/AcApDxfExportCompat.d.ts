export declare const ACAP_AUTOCAD_2010_DXF_VERSION = "AC1024";
/**
 * Track A helper: `dxfOut` then `acapNormalizeDxfForAutoCad2010`.
 * Raw `database.dxfOut` alone is not always ODA-readable (HANDSEED / dictionaries).
 */
export declare function acapDxfOutForAutoCad2010(database: {
    dxfOut: (...args: any[]) => string | Uint8Array;
}, options?: {
    preserveAcadTables?: boolean;
}): string | Uint8Array;
export declare function acapNormalizeDxfForAutoCad2010(dxfContent: string | Uint8Array, options?: {
    preserveAcadTables?: boolean;
}): string | Uint8Array;
//# sourceMappingURL=AcApDxfExportCompat.d.ts.map