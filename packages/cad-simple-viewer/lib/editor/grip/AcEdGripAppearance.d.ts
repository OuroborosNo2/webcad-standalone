import { AcDbDatabase } from '@mlightcad/data-model';
/** Visual appearance of grip handles derived from grip system variables. */
export interface AcEdGripAppearance {
    /** Grip square edge length in CSS pixels (`GRIPSIZE`). */
    size: number;
    /** CSS color for unheated grips (`GRIPCOLOR`). */
    colorCss: string;
    /** CSS color for hot / hovered grips (`GRIPHOT`). */
    hotColorCss: string;
}
/**
 * Reads grip appearance from `GRIPSIZE`, `GRIPCOLOR`, and `GRIPHOT`.
 */
export declare function readGripAppearance(database: AcDbDatabase): AcEdGripAppearance;
/** Sysvar names that affect grip handle appearance or visibility. */
export declare const GRIP_APPEARANCE_SYSVARS: Set<string>;
export declare function isGripAppearanceSysVar(name: string): boolean;
//# sourceMappingURL=AcEdGripAppearance.d.ts.map