import type { MTextData, TextStyle } from '@mlightcad/mtext-renderer';
/** Prepare paired measurements for authored leading-space padding.
 * A visible sentinel keeps whitespace-only style runs in the measurement;
 * it is never included in the final drawing or the database.
 */
export declare function cadFormattedPaddingProbe(data: MTextData): MTextData[] | undefined;
export declare function fitCadFormattedPadding(data: MTextData, measured: ReadonlyArray<ReadonlyArray<{
    char: string;
    box?: {
        min: {
            x: number;
        };
        max: {
            x: number;
        };
    };
}>>, style?: TextStyle): MTextData;
/** Narrow numeric MTEXT uses authored padding, sometimes as a wrapped line. */
export declare function hasLeadingCadNumberWhitespace(data: MTextData): boolean;
/**
 * The renderer widens boxes narrower than 1.5 heights and anchors to visible
 * ink, losing an authored whitespace-only first line. Restore that line only
 * when measured ink proves padding + number cannot fit, but each separately
 * fits. When both fit on one line, restore the padding removed by ink-based
 * left alignment. This changes a display copy, never source bubble numbering.
 */
export declare function fitLeadingCadNumberWhitespace(data: MTextData, chars: ReadonlyArray<{
    char: string;
    box?: {
        min: {
            x: number;
        };
        max: {
            x: number;
        };
    };
}>): MTextData;
/** Restrict hanging-punctuation compatibility to left-anchored single paragraphs. */
export declare function canFitTrailingCadPunctuation(data: MTextData): boolean;
/**
 * A full-width final punctuation glyph can fit even though its pen advance does
 * not. Permit that advance only when ALL unwrapped ink still fits the authored
 * frame. Never shrink text or widen genuinely overflowing paragraphs.
 */
export declare function fitTrailingCadPunctuation(data: MTextData, chars: ReadonlyArray<{
    box?: {
        min: {
            x: number;
        };
        max: {
            x: number;
        };
    };
}>): MTextData;
/** A single angular measurement; excludes prose, stacks and explicit breaks. */
export declare function isCadAngularMeasurement(text: string): boolean;
/** Compact CAD identifiers are words, not character-wrapped paragraphs. */
export declare function isUnbrokenCadIdentifier(data: MTextData): boolean;
/** A single chamfer value, with only authored positive height/width runs.
 * Keep its degree suffix on the same line without changing text or font sizes.
 * Stacks, explicit breaks, font switches and prose stay on the normal path.
 */
export declare function isCadChamferMeasurement(text: string): boolean;
/** Expand only the display frame; preserve its paragraph anchor in world space. */
export declare function fitUnbrokenCadIdentifier(data: MTextData, measuredWidth: number): MTextData;
//# sourceMappingURL=AcTrMTextWordLayout.d.ts.map