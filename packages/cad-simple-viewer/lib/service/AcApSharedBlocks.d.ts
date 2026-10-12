import { AcDbDatabase, AcDbBlockReference, AcDbBlockTableRecord } from '@mlightcad/data-model';
/** Opt-in isolated feature. Native BLOCK definitions + INSERT references, not GROUP. */
export declare const SHARED_BLOCK_PREFIX = "WEBCAD_BLOCK_";
export declare const decodeBlockText: (text: string) => string;
export type BlockMemberEdit = {
    id: string;
    text?: string;
    dx?: number;
    dy?: number;
    radius?: number;
    height?: number;
    remove?: boolean;
};
export declare function sharedBlocksFor(db: AcDbDatabase, source?: string): AcApSharedBlocks;
export declare class AcApSharedBlocks {
    readonly db: AcDbDatabase;
    readonly touchedNames: Set<string>;
    readonly touchedTopLevel: Set<string>;
    readonly wrapperHandles: Map<string, [string, string]>;
    constructor(db: AcDbDatabase, source?: string);
    definitions(): AcDbBlockTableRecord[];
    definition(name: string): AcDbBlockTableRecord;
    instances(name: string): AcDbBlockReference[];
    private unlocked;
    private ready;
    private point;
    create(label: string, ids: string[], x?: number, y?: number): string;
    insert(name: string, x: number, y: number, rotation?: number, scale?: number): string;
    transform(id: string, dx: number, dy: number, copy: boolean): string;
    /** Atomic typed API for later feature integration. Coordinates are block-local. */
    update(name: string, edits: BlockMemberEdit[]): void;
    addText(name: string, text: string, x: number, y: number, height?: number): string;
}
//# sourceMappingURL=AcApSharedBlocks.d.ts.map