import { AcDbCircle, AcDbEntity, AcDbLine, AcDbMText, AcDbText, AcGePoint3dLike } from '@mlightcad/data-model';
import type { AcApDocument } from '../app/AcApDocument';
import { type AcApDxfTextPatch } from '../util/AcApDxfIncrementalPatcher';
export type AcApWebCadEntityId = unknown;
export interface AcApWebCadDisplayOptions {
    layer?: string;
    color?: unknown;
    lineType?: string;
    lineWeight?: number;
    linetypeScale?: number;
    transparency?: unknown;
}
export interface AcApWebCadTextOptions extends AcApWebCadDisplayOptions {
    rotation?: number;
    styleName?: string;
    align?: 'left' | 'center' | 'right';
}
export interface AcApWebCadMTextOptions extends AcApWebCadDisplayOptions {
    height?: number;
    styleName?: string;
    attachmentPoint?: number;
    lineSpacingFactor?: number;
}
export interface AcApWebCadCopyOptions {
    append?: boolean;
}
export interface AcApWebCadAdapterOptions {
    refreshView?: boolean;
}
/**
 * AutoCAD COM-like adapter for browser CAD database mutations.
 *
 * This service gives migration code a stable API shaped after the old COM calls
 * (`AddLine`, `AddCircle`, `AddText`, `Move`, `ScaleEntity`, `CopyObjects`) while
 * the implementation writes to cad-viewer's in-memory `AcDbDatabase`.
 */
export declare class AcApWebCadAdapter {
    private readonly doc;
    private readonly entityService;
    constructor(doc: AcApDocument, _options?: AcApWebCadAdapterOptions);
    get database(): import("@mlightcad/data-model").AcDbDatabase;
    get modelSpace(): import("@mlightcad/data-model").AcDbBlockTableRecord;
    addLine(start: AcGePoint3dLike | number[], end: AcGePoint3dLike | number[], options?: AcApWebCadDisplayOptions): AcDbLine;
    addCircle(center: AcGePoint3dLike | number[], radius: number, options?: AcApWebCadDisplayOptions): AcDbCircle;
    addText(text: string, position: AcGePoint3dLike | number[], height: number, options?: AcApWebCadTextOptions): AcDbText;
    addMText(text: string, position: AcGePoint3dLike | number[], width: number, options?: AcApWebCadMTextOptions): AcDbMText;
    move(entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>, from: AcGePoint3dLike | number[], to: AcGePoint3dLike | number[]): number;
    translate(entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>, displacement: AcGePoint3dLike | number[]): number;
    scale(entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>, base: AcGePoint3dLike | number[], scale: number): number;
    copy(entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>, from: AcGePoint3dLike | number[], to: AcGePoint3dLike | number[], options?: AcApWebCadCopyOptions): AcDbEntity[];
    erase(entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>): number;
    setLayer(entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>, layer: string): number;
    exportDxf(version?: string | number): string | Uint8Array;
    exportPatchedDxf(baseDxf: string | Uint8Array, patches?: AcApDxfTextPatch[]): string | Uint8Array;
    exportIncrementalFromSource(baseDxf: string | Uint8Array): string | Uint8Array;
    private patchObjectGroups;
    private patchLegacyObjectGroups;
    private collectEntityRecordPatchesFromMemory;
    private findDxfNextRecordStart;
    private findDxfPairValue;
    private collectTextPatchesFromMemory;
    private collectSourceTextTypes;
    private append;
    private resolveEntities;
    private getEntityId;
    private toPoint3d;
    private createScaleMatrix;
    private applyDisplayOptions;
    private applyTextAlignment;
    private getAny;
    private setAny;
}
//# sourceMappingURL=AcApWebCadAdapter.d.ts.map