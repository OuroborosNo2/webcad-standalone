import { AcDbObjectId } from '@mlightcad/data-model';
import { AcEdSpatialQueryResultItem } from '../editor/view';
import { AcTrSpatialIndex, AcTrSpatialIndexBBox, AcTrSpatialIndexStats, AcTrSpatialSearchOptions } from './AcTrSpatialIndex';
export declare class AcTrRBushSpatialIndex implements AcTrSpatialIndex {
    private readonly tree;
    private readonly idMap;
    constructor(maxEntries?: number);
    insert(item: AcEdSpatialQueryResultItem): void;
    load(items: readonly AcEdSpatialQueryResultItem[]): void;
    remove(item: AcEdSpatialQueryResultItem, equals?: (a: AcEdSpatialQueryResultItem, b: AcEdSpatialQueryResultItem) => boolean): void;
    removeById(id: AcDbObjectId): void;
    clear(): void;
    search(bbox: AcTrSpatialIndexBBox, options?: AcTrSpatialSearchOptions): AcEdSpatialQueryResultItem[];
    collides(bbox: AcTrSpatialIndexBBox): boolean;
    all(): AcEdSpatialQueryResultItem[];
    getStats(): AcTrSpatialIndexStats;
}
//# sourceMappingURL=AcTrRBushSpatialIndex.d.ts.map