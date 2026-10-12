import { AcDbDatabase, AcDbEntity, AcDbGroup, AcGePoint3dLike } from '@mlightcad/data-model';
export declare const WEBCAD_GROUP_PREFIX = "WEBCAD_GROUP_";
/** Native, independent object groups, not shared block definitions. */
export declare class AcApObjectGroups {
    readonly db: AcDbDatabase;
    singleSelection: boolean;
    /** Retained through undo: export resolves current database state, never replays operations. */
    readonly editedHandles: Set<string>;
    constructor(db: AcDbDatabase, source?: string);
    entries(): [string, AcDbGroup][];
    expand(ids: string[]): string[];
    validate(ids: string[]): AcDbEntity[];
    create(ids: string[]): string;
    ungroup(ids: string[]): number;
    translate(ids: string[], delta: AcGePoint3dLike, copy: boolean): string[];
}
//# sourceMappingURL=AcApObjectGroups.d.ts.map