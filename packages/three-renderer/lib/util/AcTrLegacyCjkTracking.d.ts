import type { MTextData, TextStyle } from '@mlightcad/mtext-renderer';
/** Measure actual fallback-font advance without hardcoding a replacement font. */
export declare function legacyCjkTrackingProbe(data: MTextData, style: TextStyle): MTextData | undefined;
/** Adjust only character advance in the display copy; glyph size/frame stay intact. */
export declare function fitLegacyCjkTracking(data: MTextData, style: TextStyle, chars: ReadonlyArray<{
    char: string;
    box?: {
        min: {
            x: number;
        };
    };
}>): MTextData;
//# sourceMappingURL=AcTrLegacyCjkTracking.d.ts.map