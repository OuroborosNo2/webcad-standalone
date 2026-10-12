import type { MTextData } from '@mlightcad/mtext-renderer';
/** One authored numeric-angle scope; preserve its original height/width. */
export declare function scopedAngularText(text: string): string | undefined;
/** Display-only compatibility for mtext-renderer 0.12.4.
 * Its paragraph parser ignores the `sm` line-spacing multiple. Preserve metrics
 * without changing the drawing, text frame, anchor or font height.
 * Recheck this adapter when upgrading the dependency.
 */
export declare function cadInlineMetrics(data: MTextData): MTextData;
//# sourceMappingURL=AcTrMTextInlineMetrics.d.ts.map