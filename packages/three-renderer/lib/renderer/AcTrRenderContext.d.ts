import { AcDbDatabase, AcGiContext } from '@mlightcad/data-model';
import { AcTrBatchDrawPolicy } from '../draw/AcTrBatchDrawPolicy';
import { AcTrStyleManager } from '../style/AcTrStyleManager';
/**
 * Per-renderer shared services passed into drawable objects during conversion.
 *
 * Bundles material/style access with scene-graph policies so entity instances
 * only hold one reference while each concern stays in its own module.
 * Extends {@link AcGiContext} so {@link AcGiRenderer.context} can carry the
 * active database and background-dependent colour resolution state.
 *
 * Defaults to {@link alwaysBatchDrawPolicy} so entities merge in
 * {@link AcTrBatchedGroup} whenever possible. Large-coordinate precision is
 * handled at render time by relative-to-eye rebasing in {@link AcTrRenderer}.
 * Inject {@link defaultBatchDrawPolicy} only when you need the legacy
 * coordinate-threshold unbatch path for testing or compatibility.
 */
export declare class AcTrRenderContext extends AcGiContext {
    readonly styleManager: AcTrStyleManager;
    batchDrawPolicy: AcTrBatchDrawPolicy;
    private _database;
    /**
     * Database being drawn. Narrowed from the base context field so we can keep
     * the active database mirrored into the style manager.
     */
    database: AcDbDatabase | undefined;
    constructor(styleManager?: AcTrStyleManager, batchDrawPolicy?: AcTrBatchDrawPolicy);
    /**
     * Refreshes background-dependent fields from the canvas background colour.
     */
    syncBackgroundColor(backgroundColor: number): void;
}
//# sourceMappingURL=AcTrRenderContext.d.ts.map