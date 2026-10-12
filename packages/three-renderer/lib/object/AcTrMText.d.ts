import { AcGiMTextData, AcGiSubEntityTraits, AcGiTextStyle } from '@mlightcad/data-model';
import { MTextObject } from '@mlightcad/mtext-renderer';
import { AcTrMTextRenderer } from '../renderer/AcTrMTextRenderer';
import { AcTrRenderContext } from '../renderer/AcTrRenderContext';
import { AcTrGlyphEntity } from './AcTrGlyphEntity';
/**
 * Display object for a CAD MTEXT entity rendered through the mtext-renderer.
 */
export declare class AcTrMText extends AcTrGlyphEntity {
    /** Source MTEXT data from the CAD database. */
    private _text;
    /**
     * Creates an MTEXT display object.
     *
     * @param text MTEXT content and placement from the CAD database.
     * @param traits CAD sub-entity traits used to resolve color and layer behavior.
     * @param style Text style applied by the mtext-renderer.
     * @param context Active renderer context that owns style and batching policy.
     * @param delay When `true`, skips the initial draw so callers can finish setup first.
     */
    constructor(text: AcGiMTextData, traits: AcGiSubEntityTraits, style: AcGiTextStyle, context: AcTrRenderContext, _delay?: boolean);
    /**
     * Builds renderer input with Z flattened for the 2D plan-view camera.
     *
     * Orthographic views use a narrow near/far band around the camera. MTEXT
     * often carries large DWG elevations while linework/symbols on the same
     * layer may sit at Z=0, so preserving insertion Z would depth-clip glyphs
     * even though the label's XY is inside the viewport.
     *
     * @returns MTEXT payload suitable for the mtext-renderer.
     */
    private toPlanViewMTextData;
    private applyNativeTextBaseline;
    /**
     * @inheritdoc
     */
    protected getDrawPosition(): import("@mlightcad/data-model").AcGeVector3dLike;
    /**
     * @inheritdoc
     */
    protected renderSync(renderer: AcTrMTextRenderer): MTextObject;
    /**
     * @inheritdoc
     */
    protected renderAsync(renderer: AcTrMTextRenderer): Promise<MTextObject>;
    /**
     * @inheritdoc
     */
    protected describeRenderFailure(): string;
    /**
     * Preserves MTEXT payload across INSERT template clones.
     *
     * {@link AcTrEntity.fastDeepClone} would otherwise create a plain
     * {@link AcTrEntity} shell that can no longer {@link asyncDraw} glyphs.
     */
    fastDeepClone(): AcTrMText;
}
//# sourceMappingURL=AcTrMText.d.ts.map