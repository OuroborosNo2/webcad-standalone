import { AcGiShapeData, AcGiSubEntityTraits, AcGiTextStyle } from '@mlightcad/data-model';
import { AcTrMTextRenderer } from '../renderer/AcTrMTextRenderer';
import { AcTrRenderContext } from '../renderer/AcTrRenderContext';
import { AcTrGlyphEntity } from './AcTrGlyphEntity';
/**
 * Display object for a CAD SHAPE entity rendered through the mtext-renderer.
 */
export declare class AcTrShape extends AcTrGlyphEntity {
    /** Source SHAPE data from the CAD database. */
    private _shape;
    /**
     * Creates a SHAPE display object.
     *
     * @param shape SHAPE definition and placement from the CAD database.
     * @param traits CAD sub-entity traits used to resolve color and layer behavior.
     * @param style Optional text style override; resolved against shape and context when omitted.
     * @param context Active renderer context that owns style and batching policy.
     * @param delay When `true`, skips the initial draw so callers can finish setup first.
     */
    constructor(shape: AcGiShapeData, traits: AcGiSubEntityTraits, style: AcGiTextStyle | null | undefined, context: AcTrRenderContext, _delay?: boolean);
    /**
     * Builds renderer input with only the glyph key that should be resolved.
     *
     * Chooses either a non-numeric name or a shape code via
     * {@link resolveShapeGlyphKey}, then clears the unused field so mtext-renderer
     * does not incorrectly fall back between them.
     *
     * @returns SHAPE payload suitable for the mtext-renderer.
     */
    private toRenderableShapeData;
    /**
     * @inheritdoc
     */
    protected getDrawPosition(): import("@mlightcad/data-model").AcGeVector3dLike;
    /**
     * @inheritdoc
     */
    protected renderSync(renderer: AcTrMTextRenderer): import("@mlightcad/mtext-renderer").MTextObject;
    /**
     * @inheritdoc
     */
    protected renderAsync(renderer: AcTrMTextRenderer): Promise<import("@mlightcad/mtext-renderer").MTextObject>;
    /**
     * @inheritdoc
     */
    protected describeRenderFailure(): string;
    /**
     * Preserves SHAPE payload across INSERT template clones.
     *
     * {@link AcTrEntity.fastDeepClone} would otherwise create a plain
     * {@link AcTrEntity} shell that can no longer {@link asyncDraw} glyphs.
     */
    fastDeepClone(): AcTrShape;
}
//# sourceMappingURL=AcTrShape.d.ts.map