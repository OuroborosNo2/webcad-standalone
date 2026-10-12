import { AcDbEntity, AcDbObjectId } from '@mlightcad/data-model';
import { AcApContext } from '../app';
/**
 * Options for {@link resolveSelectedEntities}.
 */
export interface AcApResolveSelectedOptions {
    /** I18n `sysCmdPrompt` key used when prompting for a selection. */
    promptKey?: string;
    /** When `true`, empty selection clears the selection set. Default `true`. */
    clearOnEmpty?: boolean;
}
/**
 * Result of resolving selected entities from preselection or a prompt.
 */
export interface AcApResolveSelectedResult {
    /** Resolved entity instances. */
    entities: AcDbEntity[];
    /** Object ids corresponding to `entities`. */
    ids: AcDbObjectId[];
}
/**
 * Resolves selected entities from preselection or an interactive prompt.
 *
 * In review mode, annotation entities are filtered from the selection.
 *
 * @param context - Application context with view, document, and editor access.
 * @param options - Prompt and empty-selection behavior.
 * @returns Resolved entities and ids, or `undefined` when nothing is selected.
 */
export declare function resolveSelectedEntities(context: AcApContext, options?: AcApResolveSelectedOptions): Promise<AcApResolveSelectedResult | undefined>;
/**
 * Resolves entity ids from selection, supporting erase-style preselection handling.
 *
 * Uses the active selection set when non-empty; otherwise prompts with `promptKey`.
 * In review mode, annotation entities are filtered out.
 *
 * @param context - Application context with view, document, and editor access.
 * @param promptKey - I18n `sysCmdPrompt` key for the selection prompt.
 * @returns Resolved entity ids, or `undefined` when nothing is selected.
 */
export declare function resolveSelectedIds(context: AcApContext, promptKey: string): Promise<AcDbObjectId[] | undefined>;
//# sourceMappingURL=AcApEntitySelection.d.ts.map