import type { AcDbBlockTableRecord, AcDbDatabase } from '@mlightcad/data-model';
/**
 * Compatibility for data-model 1.12.5: its block cache also draws variable
 * ATTDEF defaults, on top of the INSERT's actual ATTRIB values. Definitions
 * are templates, not a second visible value. Constant definitions still draw.
 * Install a per-object drawing guard, never edit visibility/flags/text or DXF.
 */
export declare function acapConfigureBlockAttributeDisplay(database: AcDbDatabase, rootBlock?: AcDbBlockTableRecord): number;
//# sourceMappingURL=AcApBlockAttributeDisplay.d.ts.map