/**
 * Give imported DXF text its specified default, not the drawing's current
 * $TEXTSTYLE (which is only the default for newly created text).
 *
 * data-model 1.12.5 leaves omitted group 7 empty and resolveAt('') then selects
 * $TEXTSTYLE. Work on an import copy: retain original bytes for write-back and
 * preserve ANSI/UTF-8 text byte-for-byte. Also visit text in BLOCKS.
 */
export declare function acapDxfTextStyleDefaults(content: ArrayBuffer): ArrayBuffer;
//# sourceMappingURL=AcApDxfTextStyleDefaults.d.ts.map