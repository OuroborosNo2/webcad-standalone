import { AcDbDatabase, AcDbObjectId } from '@mlightcad/data-model';
import { AcEdOpenMode } from '../editor/view';
import { AcApEntityService } from '../service/AcApEntityService';
import type { AcApLayerIsoSnapshot } from '../service/AcApLayerIsoState';
import { AcApLayerService } from '../service/AcApLayerService';
import type { AcApLayerStore } from '../service/AcApLayerStore';
import type { AcApLayerIsolateResult, AcApLayerIsolationMode } from '../service/types';
import type { AcApLayerPreviousSnapshot } from './AcApLayerSessionState';
import { AcApOpenDatabaseOptions } from './AcDbOpenDatabaseOptions';
import type { AcApDxfTextPatch } from '../util/AcApDxfIncrementalPatcher';
import { AcApObjectGroups } from '../service/AcApObjectGroups';
/** Sentinel stored in {@link AcApDocument.docTitle} for unsaved documents. */
export declare const ACAP_UNTITLED_DOC_TITLE = "Untitled";
/**
 * Represents a CAD document that manages a drawing database and associated metadata.
 *
 * This class handles:
 * - Opening CAD files from URIs or file content (DWG/DXF formats)
 * - Managing document properties (title, access mode)
 * - Providing access to the underlying database
 * - Handling file loading errors through event emission
 */
export declare class AcApDocument {
    /** The URI of the opened document, if opened from a URI */
    private _uri?;
    /** The underlying CAD database containing all drawing data */
    private _database;
    /** The file name of the document */
    private _fileName;
    /** The display title of the document */
    private _docTitle;
    /** The access mode for the document */
    private _openMode;
    /** Object ids temporarily hidden by HIDEOBJECTS in the current session */
    private _hiddenObjects;
    /** Layer table snapshot captured before the last layer-modifying operation (`LAYERP`). */
    private _layerPreviousSnapshot?;
    /** Isolation snapshot from the latest `LAYISO` run for `LAYUNISO`. */
    private _layerIsoSnapshot?;
    /** Lazily created layer service bound to this document's database. */
    private _layerService?;
    /** Lazily created entity service bound to this document's database. */
    private _entityService?;
    /** Original DXF text retained for incremental write-back. */
    private _sourceDxf?;
    /** Original DXF bytes retained so ANSI code-page files can be patched losslessly. */
    private _sourceDxfBytes?;
    private _webCadTextPatches;
    private _dirtyEntityHandles;
    private _objectGroups?;
    get objectGroups(): AcApObjectGroups;
    /** Imported text baseline: absence in the runtime is not proof of deletion. */
    readonly sourceTextSnapshot: Map<string, {
        type: string;
        text: string;
        width: number;
        lineSpacingFactor?: number;
    }>;
    captureSourceTextSnapshot(): void;
    /** Lazily created layer store bound to this document. */
    private _layerStore?;
    /**
     * Creates a new document instance with an empty database.
     *
     * The document is initialized with {@link ACAP_UNTITLED_DOC_TITLE} and write mode enabled.
     */
    constructor();
    /**
     * Opens a CAD document from a URI.
     *
     * @param uri - The URI of the CAD file to open
     * @param options - Options for opening the database
     * @returns Promise resolving to true if successful, false if failed
     *
     * @example
     * ```typescript
     * const success = await document.openUri('https://example.com/drawing.dwg', {
     *   mode: AcEdOpenMode.Read
     * });
     * ```
     */
    openUri(uri: string, options: AcApOpenDatabaseOptions): Promise<boolean>;
    /**
     * Opens a CAD document from file content.
     *
     * @param fileName - The name of the file (used to determine file type from extension)
     * @param content - The file content as string or ArrayBuffer
     * @param options - Options for opening the database
     * @returns Promise resolving to true if successful, false if failed
     *
     * @example
     * ```typescript
     * const fileContent = await fetch('drawing.dwg').then(r => r.arrayBuffer());
     * const success = await document.openDocument('drawing.dwg', fileContent, {
     *   mode: AcEdOpenMode.Write
     * });
     * ```
     */
    openDocument(fileName: string, content: ArrayBuffer, options: AcApOpenDatabaseOptions): Promise<boolean>;
    /**
     * Clears file identity after creating a document from a template.
     *
     * Template content remains in the database; only URI, file name, and title
     * are reset so the document presents as a new unsaved drawing.
     */
    resetNewDocumentIdentity(): void;
    /**
     * Gets the URI of the document if opened from a URI.
     *
     * @returns The document URI, or undefined if not opened from URI
     */
    get uri(): string | undefined;
    /**
     * Gets the database object containing all drawing data.
     *
     * @returns The underlying CAD database instance
     */
    get database(): AcDbDatabase;
    /**
     * Gets the file name of the current document.
     *
     * @returns The file name, or an empty string for untitled documents
     */
    get fileName(): string;
    /**
     * Gets the display title of the document.
     *
     * @returns The title of the document
     */
    get docTitle(): string;
    /**
     * Sets the display title of the document.
     *
     * Notes:
     * The browser tab title isn't updated on purpose because users may use it as
     * one component and don't want to the browser tab title changed. So if you
     * want to change the browser tab title, you can listen events
     * `AcApDocManager.events.documentActivated` to change it in your event listener.
     *
     * @param value - The new document title
     */
    set docTitle(value: string);
    /**
     * Gets the access mode of the document.
     *
     * @returns The access mode (Read, Review, or Write)
     */
    get openMode(): AcEdOpenMode;
    /**
     * Returns true when the object is temporarily hidden by HIDEOBJECTS.
     */
    isObjectHidden(objectId: AcDbObjectId): boolean;
    /**
     * Records one object as temporarily hidden in the current session.
     */
    addHiddenObject(objectId: AcDbObjectId): void;
    /**
     * Returns and clears all temporarily hidden object ids.
     */
    takeHiddenObjects(): AcDbObjectId[];
    /**
     * Returns the layer service for this document's database.
     */
    get layerService(): AcApLayerService;
    /**
     * Returns the entity service for this document's database.
     */
    get entityService(): AcApEntityService;
    get sourceDxf(): string | undefined;
    get sourceDxfBytes(): Uint8Array | undefined;
    get webCadTextPatches(): AcApDxfTextPatch[];
    setWebCadTextPatches(patches: AcApDxfTextPatch[]): void;
    markEntityDirty(entity: unknown): void;
    get dirtyEntityHandles(): Set<string>;
    /**
     * Returns the layer store for UI integrations observing this document.
     */
    get layerStore(): AcApLayerStore;
    /**
     * Tears down document-scoped services and session state.
     *
     * Call before replacing this document's drawing content or when discarding
     * the document. Lazy services are recreated on the next access.
     */
    destroy(): void;
    /**
     * Captures the current layer table state for {@link AcApLayerPCmd}.
     */
    captureLayerPreviousState(): void;
    /**
     * Returns the stored `LAYERP` snapshot without clearing it.
     */
    getLayerPreviousSnapshot(): AcApLayerPreviousSnapshot | undefined;
    /**
     * Clears the stored `LAYERP` snapshot without restoring it.
     */
    clearLayerPreviousState(): void;
    /**
     * Stores the latest `LAYISO` snapshot for {@link AcApLayerUnisoCmd}.
     *
     * @param snapshot - Isolation snapshot produced by `LAYISO`.
     */
    setLayerIsoSnapshot(snapshot: AcApLayerIsoSnapshot): void;
    /**
     * Consumes the stored `LAYISO` snapshot for a one-shot `LAYUNISO` restore.
     */
    consumeLayerIsoSnapshot(): AcApLayerIsoSnapshot | undefined;
    /**
     * Clears the stored `LAYISO` snapshot without restoring it.
     */
    clearLayerIsoSnapshot(): void;
    /**
     * Restores the previously captured `LAYERP` layer table state.
     *
     * @returns `true` when a snapshot existed and was applied.
     */
    restoreLayerPreviousState(): boolean;
    /**
     * Isolates layers using `LAYISO` semantics and stores an undo snapshot.
     *
     * @param layerNames - Names of layers to keep visible.
     * @param isolationMode - How non-isolated layers are hidden.
     * @returns Public isolation result, or `undefined` when `layerNames` is empty.
     */
    isolateLayers(layerNames: string[], isolationMode: AcApLayerIsolationMode): AcApLayerIsolateResult | undefined;
    /**
     * Restores the latest `LAYISO` snapshot (`LAYUNISO`).
     *
     * @returns Number of restored layers, or `undefined` when no snapshot exists.
     */
    unisolateLayers(): number | undefined;
    /**
     * Emits `failed-to-open-file` with structured error details from the database.
     */
    private emitOpenFileFailed;
    /**
     * Extracts the file name from a URI.
     *
     * @param uri - The URI to extract the file name from
     * @returns The extracted file name, or empty string if extraction fails
     * @private
     */
    private getFileNameFromUri;
}
//# sourceMappingURL=AcApDocument.d.ts.map