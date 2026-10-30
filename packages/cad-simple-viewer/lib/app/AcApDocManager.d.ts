import { AcCmEventManager, AcDbDatabase, AcDbOpenDatabaseOptions } from '@mlightcad/data-model';
import { AcEdCommand, AcEdCommandStack, AcEdOpenMode } from '../editor';
import { AcApPluginManager } from '../plugin/AcApPluginManager';
import { AcTrView2d } from '../view';
import type { AcTrLayout } from '../view/AcTrLayout';
import { AcApContext } from './AcApContext';
import { AcApDocument } from './AcApDocument';
import { type AcApOpenDocumentDefaultsResolver } from './AcApOpenFileDialog';
import { AcApOpenDatabaseOptions } from './AcDbOpenDatabaseOptions';
/**
 * Event arguments for document-related events.
 */
export interface AcDbDocumentEventArgs {
    /** The document involved in the event */
    doc: AcApDocument;
    /** The access mode used for the document open lifecycle */
    mode: AcEdOpenMode;
}
/**
 * Defines URLs for Web Worker JavaScript bundles used by the CAD viewer.
 *
 * Each entry points to a standalone worker script responsible for
 * off-main-thread processing such as file parsing or text rendering.
 */
export interface AcApWebworkerFiles {
    /**
     * URL of the Web Worker bundle responsible for parsing DWG files.
     *
     * DWG parsing is computationally expensive and must be executed
     * in a Web Worker to maintain UI responsiveness.
     */
    dwgParser?: string | URL;
    /**
     * URL of the Web Worker bundle responsible for rendering MTEXT entities.
     *
     * This worker handles MTEXT layout, formatting, and glyph processing
     * independently from the main rendering thread.
     */
    mtextRender?: string | URL;
}
/**
 * Options for creating AcApDocManager instance
 */
export interface AcApDocManagerOptions {
    /**
     * Optional HTML container element for rendering. If not provided, a new container will be created
     */
    container?: HTMLElement;
    /**
     * Width of the canvas element. If not provided, use container's width
     */
    width?: number;
    /**
     * Height of the canvas element. If not provided, use container's height
     */
    height?: number;
    /**
     * The flag whether to auto resize canvas when container size changed. Default is false.
     */
    autoResize?: boolean;
    /**
     * Base URL to load resources (such as fonts annd drawing templates) needed
     */
    baseUrl?: string;
    /** Optional font repository override, independent of drawing templates. */
    fontsBaseUrl?: string;
    /**
     * The flag whether to use main thread or webwork to render drawing.
     * - true: use main thread to render drawing. This approach take less memory and take longer time to show
     *         rendering results.
     * - false: use web worker to render drawing. This approach take more memory and take shorter time to show
     *         rendering results.
     */
    useMainThreadDraw?: boolean;
    /**
     * When `true`, eagerly preload the modern fallback font chain at viewer
     * init via {@link AcApDocManager.loadDefaultFonts}. Default is `false`:
     * fonts load on demand through {@link FontManager.lazyFontLoading}.
     */
    preloadDefaultFonts?: boolean;
    /**
     * URLs for Web Worker JavaScript bundles used by the CAD viewer.
     */
    webworkerFileUrls?: AcApWebworkerFiles;
    /**
     * When true, verify worker script URLs via HEAD requests after initialization.
     * The result is exposed through {@link AcApDocManager.workersReady} and the
     * `workersReady` event. Defaults to false.
     */
    checkWorkersOnInit?: boolean;
    /**
     * URL of the offline HTML viewer runtime bundle (`viewer-runtime.iife.js`).
     * Used by the HTML export plugin when packaging standalone HTML files.
     */
    htmlViewerRuntimeUrl?: string | URL;
    /**
     * Host element for the busy overlay (e.g. HTML export spinner).
     * Set to the viewer shell so the mask covers ribbon, toolbars, and status bar.
     * Defaults to the canvas container when omitted.
     */
    busyIndicatorHost?: HTMLElement;
    /**
     * Configuration for automatic plugin loading.
     *
     * Plugins can be loaded automatically during initialization from:
     * - A configuration array of plugin instances or factory functions
     * - A folder path with a list of plugin files to load
     *
     * @example
     * ```typescript
     * // Load plugins from configuration
     * AcApDocManager.createInstance({
     *   plugins: {
     *     fromConfig: [
     *       new MyPlugin1(),
     *       () => new MyPlugin2()
     *     ]
     *   }
     * });
     *
     * // Load plugins from folder
     * AcApDocManager.createInstance({
     *   plugins: {
     *     fromFolder: {
     *       folderPath: './plugins',
     *       pluginList: ['Plugin1.js', 'Plugin2.js'],
     *       continueOnError: true
     *     }
     *   }
     * });
     * ```
     */
    plugins?: {
        /**
         * Load plugins from a configuration array.
         * Each item can be a plugin instance or a factory function that returns a plugin.
         */
        fromConfig?: Array<import('../plugin/AcApPlugin').AcApPlugin | (() => import('../plugin/AcApPlugin').AcApPlugin)>;
        /**
         * Load plugins from a folder using dynamic imports.
         */
        fromFolder?: {
            /** Path to the folder containing plugin files */
            folderPath: string;
            /** List of plugin file names to load */
            pluginList: string[];
            /** Continue loading other plugins if one fails (default: false) */
            continueOnError?: boolean;
        };
    };
    /**
     * Optional command alias overrides.
     *
     * Key is command global name, value is one alias or alias list.
     * If a command is not configured here, built-in default aliases are used.
     *
     * @example
     * ```typescript
     * commandAliases: {
     *   LINE: ['L', 'LN'],
     *   CIRCLE: 'CI'
     * }
     * ```
     */
    commandAliases?: Record<string, string | string[]>;
    /**
     * When false, the built-in OPEN command file picker is not installed.
     * Defaults to true.
     */
    builtinOpenFileDialog?: boolean;
    /**
     * Default options for files opened through the built-in OPEN command dialog.
     *
     * Can be updated later via {@link AcApDocManager.setOpenDocumentDefaults}.
     */
    openDocumentDefaults?: AcApOpenDocumentDefaultsResolver;
}
/**
 * Document manager that handles CAD document lifecycle and provides the main entry point for the CAD viewer.
 *
 * This singleton class manages:
 * - Document creation and opening (from URLs or file content)
 * - View and context management
 * - Command registration and execution
 * - Font loading for text rendering
 * - Event handling for document lifecycle
 *
 * The manager follows a singleton pattern to ensure only one instance manages the application state.
 */
export declare class AcApDocManager {
    /** The current application context binding document and view */
    private _context;
    /** Font loader for managing CAD text fonts */
    private _fontLoader;
    /** Base URL to get fonts, templates, and example files */
    private _baseUrl;
    /** URL of the HTML viewer runtime bundle for export */
    private _htmlViewerRuntimeUrl?;
    /** Busy overlay for long-running command operations */
    private _busyIndicator;
    /** Open-file progress overlay and event normalization */
    private _openFileProgress;
    /** Optional OPENPROF session profiler (console stage timings) */
    private _openFileProfiler;
    /** Command manager */
    private _commandManager;
    /** Plugin manager */
    private _pluginManager;
    /**
     * Alias overrides provided by caller options.
     *
     * Storage format:
     * - Key: normalized command global name (uppercase)
     * - Value: normalized alias list (uppercase, deduplicated)
     *
     * The map is prepared once during manager initialization and reused when
     * registering built-in and system-variable commands.
     */
    private _commandAliasOverrides;
    /** Default options for the built-in OPEN file dialog */
    private _openDocumentDefaults?;
    /** Singleton instance */
    private static _instance?;
    /** Worker URLs configured at initialization */
    private _webworkerFileUrls?;
    /** Cached worker readiness; null until checked, then true or false */
    private _workersReady;
    /** In-flight worker readiness check */
    private _workersReadyCheckPromise?;
    /** Loaded overlay (reference/base drawing) state, keyed by overlay id */
    private _overlays;
    /** Monotonically increasing counter used to generate overlay ids */
    private _nextOverlayId;
    /** Events fired during document lifecycle */
    readonly events: {
        /** Fired before a document starts opening */
        documentToBeOpened: AcCmEventManager<AcDbDocumentEventArgs>;
        /** Fired when a new document is created */
        documentCreated: AcCmEventManager<AcDbDocumentEventArgs>;
        /** Fired when a document becomes active */
        documentActivated: AcCmEventManager<AcDbDocumentEventArgs>;
        /** Fired when a worker readiness check completes */
        workersReady: AcCmEventManager<{
            ready: boolean;
        }>;
    };
    /**
     * Private constructor for singleton pattern.
     *
     * Creates an empty document with a 2D view and sets up the application context.
     * Registers default commands and creates an example document.
     *
     * @param options -Options for creating AcApDocManager instance
     * @private
     */
    private constructor();
    /**
     * Creates the singleton instance with an optional canvas element.
     *
     * This method should be called before accessing the `instance` property
     * if you want to provide a specific canvas element.
     *
     * @param options -Options for creating AcApDocManager instance
     * @returns The singleton instance
     */
    static createInstance(options?: AcApDocManagerOptions): AcApDocManager | undefined;
    /**
     * Checks whether configured worker scripts are reachable without creating an
     * {@link AcApDocManager} instance.
     */
    static checkWebworkerReadiness(webworkerFileUrls?: AcApWebworkerFiles): Promise<boolean>;
    /**
     * Gets the singleton instance of the document manager.
     * Throw one exception if the instance isn't created yet.
     *
     * @returns The singleton document manager instance
     */
    static get instance(): AcApDocManager;
    /**
     * Destroy the view and unload all plugins
     */
    destroy(): Promise<void>;
    /**
     * Last worker readiness result for this manager, or null if not checked yet.
     */
    get workersReady(): boolean | null;
    /**
     * Returns true when all configured worker files are reachable.
     *
     * Uses HEAD requests internally. A successful result is cached on this
     * instance for fast subsequent calls; failures update {@link workersReady}
     * to false but can be retried. The underlying URL probe does not cache
     * failures, so transient network errors can recover on a later call.
     */
    areWorkersReady(): Promise<boolean>;
    /**
     * Gets the current application context.
     *
     * The context binds the current document with its associated view.
     *
     * @returns The current application context
     */
    get context(): AcApContext;
    /**
     * Gets the currently open CAD document.
     *
     * @returns The current document instance
     */
    get curDocument(): AcApDocument;
    /**
     * Gets the currently active document.
     *
     * For now, this is the same as `curDocument` since only one document
     * can be active at a time.
     *
     * @returns The current active document
     */
    get mdiActiveDocument(): AcApDocument;
    /**
     * Gets the current 2D view used to display the drawing.
     *
     * @returns The current 2D view instance
     */
    get curView(): AcTrView2d;
    /**
     * Gets the editor instance for handling user input.
     *
     * @returns The current editor instance
     */
    get editor(): import("../editor").AcEditor;
    /**
     * Gets command manager to look up and register commands
     *
     * @returns The command manager
     */
    get commandManager(): AcEdCommandStack;
    /**
     * Gets plugin manager to load and unload plugins
     *
     * @returns The plugin manager
     */
    get pluginManager(): AcApPluginManager;
    /**
     * Base URL to load fonts
     */
    get baseUrl(): string;
    /**
     * URL of the offline HTML viewer runtime bundle used for HTML export.
     */
    get htmlViewerRuntimeUrl(): string | URL | undefined;
    /**
     * Resolves colors for creating new entities.
     *
     * Returns:
     * - `entityColor`: the resolved RGB color (24-bit) to use for newly created entities.
     * - `layerColor`: the current layer's resolved RGB color (24-bit).
     */
    resolveColors(): {
        entityColor: number;
        layerColor: number;
    };
    /**
     * Resolves an AcCmColor into a 24-bit RGB number.
     * Falls back to ACI 7 when the color is ByLayer/ByBlock or undefined.
     */
    private resolveColorToRgb;
    /**
     * Resolves ACI 7 based on the current viewer background color.
     * - Light background (white): use black.
     * - Dark background: use white.
     */
    private resolveAci7ForBackground;
    /**
     * Gets the list of available fonts that can be loaded.
     *
     * Note: These fonts are available for loading but may not be loaded yet.
     *
     * @returns Array of available font names
     */
    get avaiableFonts(): import("@mlightcad/mtext-renderer").FontInfo[];
    /**
     * Loads the specified fonts for text rendering.
     *
     * @param fonts - Array of font names to load
     * @returns Promise that resolves when fonts are loaded
     *
     * @example
     * ```typescript
     * await docManager.loadFonts(['Arial', 'Times New Roman']);
     * ```
     */
    loadFonts(fonts: string[]): Promise<void>;
    /**
     * Loads default fonts for CAD text rendering.
     *
     * This method loads either the specified fonts or the configured default font
     * fallback chains ({@link DEFAULT_FONTS_PRESET}, currently `modern`: text
     * `hztxt` 鈫?`simsun`, symbol `amgdt`) if no fonts are provided. The loaded
     * fonts are used for rendering CAD text entities like MText and Text in the viewer.
     *
     * It is better to load default fonts when viewer is initialized so that the viewer can
     * render text correctly if fonts used in the document are not available.
     *
     * @param fonts - Optional array of font names to load. If not provided or null,
     *               loads the active {@link FontManager.getFontsToLoad} chains
     * @returns Promise that resolves when all specified fonts are loaded
     *
     * @example
     * ```typescript
     * // Load the modern default font chain
     * await docManager.loadDefaultFonts();
     *
     * // Load specific fonts
     * await docManager.loadDefaultFonts(['Arial', 'SimSun']);
     *
     * // Load no fonts (empty array)
     * await docManager.loadDefaultFonts([]);
     * ```
     *
     * @see {@link AcApFontLoader.load} - The underlying font loading implementation
     * @see {@link createExampleDoc} - Method that uses this for example document creation
     */
    loadDefaultFonts(fonts?: string[]): Promise<void>;
    /**
     * Opens a CAD document from a URL.
     *
     * This method loads a document from the specified URL and replaces the current document.
     * It handles the complete document lifecycle including before/after open events.
     *
     * @param url - The URL of the CAD file to open
     * @param options - Optional database opening options. If not provided, default options with font loader will be used
     * @returns Promise that resolves to true if the document was successfully opened, false otherwise
     *
     * @example
     * ```typescript
     * const success = await docManager.openUrl('https://example.com/drawing.dwg');
     * if (success) {
     *   log.info('Document opened successfully');
     * }
     * ```
     */
    openUrl(url: string, options?: AcApOpenDatabaseOptions): Promise<boolean>;
    /**
     * Opens a CAD document from file content.
     *
     * This method loads a document from the provided file content (binary data)
     * and replaces the current document. It handles the complete document lifecycle
     * including before/after open events.
     *
     * @param fileName - The name of the file being opened (used for format detection)
     * @param content - The file content
     * @param options - Database opening options including font loader settings
     * @returns Promise that resolves to true if the document was successfully opened, false otherwise
     *
     * @example
     * ```typescript
     * const fileContent = await file.arrayBuffer();
     * const success = await docManager.openDocument('drawing.dwg', fileContent, options);
     * ```
     */
    openDocument(fileName: string, content: ArrayBuffer, options: AcApOpenDatabaseOptions): Promise<boolean>;
    /**
     * Loads a DWG/DXF file as a read-only overlay (base drawing/reference)
     * rendered alongside the currently open document in the same WCS
     * coordinate system, without replacing it.
     *
     * Unlike {@link openDocument}, this parses the file into a standalone
     * {@link AcDbDatabase} that never becomes `curDocument` — it isn't touched
     * by undo, the layer panel/table, or selection. Overlay geometry currently
     * covers top-level entities (lines, arcs, polylines, text, hatch, etc.);
     * block (INSERT) expansion, viewports, and dimensions are not yet
     * supported and are skipped.
     *
     * @param fileName - Input file name, used to determine DWG vs DXF from its extension.
     * @param content - Input file content as an `ArrayBuffer`.
     * @param options - Input options forwarded to the underlying database read.
     * @returns The generated overlay id, used with {@link removeOverlay} and
     * {@link setOverlayVisible}.
     *
     * @example
     * ```typescript
     * const fileContent = await file.arrayBuffer();
     * const overlayId = await docManager.loadOverlay('base.dwg', fileContent);
     * docManager.setOverlayVisible(overlayId, false); // hide it later
     * docManager.removeOverlay(overlayId); // or remove it entirely
     * ```
     */
    loadOverlay(fileName: string, content: ArrayBuffer, options?: AcDbOpenDatabaseOptions): Promise<string>;
    /**
     * Registers an already-parsed read-only database as an overlay.
     *
     * Prefer this when the caller already loaded the secondary database (e.g.
     * XATTACH extents preview) to avoid reading the same file twice.
     */
    registerOverlayDatabase(db: AcDbDatabase): Promise<string>;
    /**
     * Removes a previously loaded overlay and disposes its rendered geometry.
     *
     * @param overlayId - Input the id returned by {@link loadOverlay}.
     * @returns True when an overlay with the given id was found and removed.
     */
    removeOverlay(overlayId: string): boolean;
    /**
     * Shows or hides a previously loaded overlay without removing it.
     *
     * @param overlayId - Input the id returned by {@link loadOverlay}.
     * @param visible - Input whether the overlay should be visible.
     * @returns True when an overlay with the given id was found.
     */
    setOverlayVisible(overlayId: string, visible: boolean): boolean;
    /**
     * Removes all loaded overlays and disposes their geometry.
     */
    clearOverlays(): void;
    /**
     * Ids of all currently loaded overlays.
     */
    get overlayIds(): string[];
    /**
     * Returns the rendered layout for a loaded overlay, if any.
     *
     * Used by {@link AcApXrefManager} to apply INSERT transforms to reference
     * geometry without registering the layout in {@link AcTrScene}.
     */
    getOverlayLayout(overlayId: string): AcTrLayout | undefined;
    /**
     * Creates a new CAD document from the default ISO drawing template.
     *
     * This method loads the predefined template (`acadiso.dxf`) from {@link baseUrl}
     * and replaces the current document in write mode with default open options.
     *
     * @param options - Optional database opening options merged with write mode
     * @returns Promise that resolves to true if the document was successfully created
     *
     * @example
     * ```typescript
     * const success = await docManager.newDocument();
     * ```
     */
    newDocument(options?: AcApOpenDatabaseOptions): Promise<boolean>;
    /**
     * Sets default options applied when opening files through the built-in OPEN dialog.
     */
    setOpenDocumentDefaults(defaults?: AcApOpenDocumentDefaultsResolver): void;
    /**
     * Resolves default open options for the built-in OPEN file dialog.
     */
    resolveOpenDocumentDefaults(): AcApOpenDatabaseOptions | Promise<AcApOpenDatabaseOptions>;
    /**
     * Redraws the current view. Currently it is used once you modified font mapping
     * for missed fonts so that the drawing can apply new fonts.
     */
    regen(): void;
    /**
     * Resolves the font repository URL from {@link baseUrl}.
     */
    private resolveFontsBaseUrl;
    /**
     * Search through all of the local and translated names in all of the command groups in the command stack
     * starting at the top of the stack trying to find a match with cmdName. If a match is found, the matched
     * AcEdCommand object is returned. Otherwise undefined is returned to indicate that the command could not
     * be found. If more than one command of the same name is present in the command stack (that is, in
     * separate command groups), then the first one found is used.
     *
     * The command which is compatible with the open mode of the current document is only returned
     *
     * @param cmdName - Input the command name to search for
     * @returns Return the matched AcEdCommand object if a match is found and compatible with the open mode of
     * the current document. Otherwise, return undefined.
     */
    lookupLocalCmd(cmdName: string): AcEdCommand<{}> | undefined;
    /**
     * Search through all of the global and untranslated names in all of the command groups in the command
     * stack starting at the top of the stack trying to find a match with cmdName. If a match is found, the
     * matched AcEdCommand object is returned. Otherwise undefined is returned to indicate that the command
     * could not be found. If more than one command of the same name is present in the command stack (that
     * is, in separate command groups), then the first one found is used.
     *
     * The command is only returned if it is compatible with that open mode of the current document.
     * Higher value modes are compatible with lower value modes.
     *
     * @param cmdName - Input the command name to search for
     * @returns Return the matched AcEdCommand object if a match is found and compatible with the open mode
     * of the current document. Otherwise, return undefined.
     */
    lookupGlobalCmd(cmdName: string): AcEdCommand<{}> | undefined;
    /**
     * Fuzzy search for commands by prefix using the command iterator.
     *
     * This method iterates through all commands in all command groups and returns those
     * whose global or local names start with the provided prefix. The search is case-insensitive.
     * Only commands which are compatible with that open mode of the current document are returned.
     * Higher value modes are compatible with lower value modes.
     *
     * @param prefix - The prefix string to search for. Case-insensitive.
     * @returns An array of objects containing matched commands and their corresponding group names.
     */
    searchCommandsByPrefix(prefix: string): import("../editor/command/AcEdCommandIterator").AcEdCommandIteratorItem[];
    /**
     * Registers all default commands available in the CAD viewer.
     *
     * This method sets up the command system by registering built-in commands including:
     * - cdxf: Convert to DXF
     * - pngout: Export to PNG
     * - log: Output debug information in console
     * - open: Open document
     * - qnew: Quick new document
     * - pan: Pan/move the view
     * - select: Select entities
     * - zoom: Zoom in/out
     *
     * All commands are registered under the system command group.
     */
    private registerCommands;
    /**
     * Normalizes external command alias configuration into an internal map.
     *
     * Normalization rules:
     * - Command names and aliases are trimmed and converted to uppercase.
     * - Empty command names are ignored.
     * - Alias strings are deduplicated per command.
     * - Alias values identical to the command name are ignored.
     *
     * This method does not validate cross-command conflicts; conflict checks are
     * handled by `AcEdCommandStack.addCommand` during registration.
     *
     * @param config - Optional command alias configuration from user options
     * @returns Normalized alias override map keyed by command global name
     */
    private normalizeCommandAliasConfig;
    /**
     * Resolves the final alias list for a command.
     *
     * Behavior:
     * - If the user configured aliases for this command, return that list directly.
     * - Otherwise, return normalized built-in defaults.
     *
     * All returned aliases are uppercase and deduplicated. Any alias equal to the
     * command name itself is dropped to avoid redundant/ambiguous registration.
     *
     * @param commandName - Command global name
     * @param defaultAliases - Built-in default aliases for this command
     * @returns Final aliases used for command registration
     */
    private resolveCommandAliases;
    /**
     * Executes a command by its string name.
     *
     * This method looks up a registered command by name and executes it with the current context.
     * If the command is not registered yet, it attempts to load a lazy plugin whose trigger
     * matches the command name (see {@link AcApPluginManager.loadByTrigger}).
     * It checks if the command's required mode is compatible with the document's current mode.
     * If the command is not found or not compatible, an error is thrown.
     *
     * @param cmdStr - The command string to execute (e.g., 'pan', 'zoom', 'select')
     * @throws {Error} If the command is not found or if the command's mode is not compatible with the document's mode
     *
     * @example
     * ```typescript
     * docManager.sendStringToExecute('zoom');
     * docManager.sendStringToExecute('pan');
     * ```
     */
    sendStringToExecute(cmdStr: string): void;
    /**
     * Executes a command script, loading lazy plugins when needed.
     *
     * When the command is missing from the command stack, {@link AcApPluginManager.loadByTrigger}
     * is invoked so plugins registered via {@link AcApPluginManager.registerLazyPlugin} can load.
     *
     * @param cmdStr - Command script (first line is the command name)
     */
    private executeCommandString;
    /**
     * Splits command script into Enter-separated values.
     * First line is command name, remaining lines are queued inputs for getXXX.
     */
    private splitCommandScript;
    /**
     * Configures layout information for the current view.
     *
     * Sets up the active layout block table record ID and model space block table
     * record ID based on the current document's space configuration.
     */
    setActiveLayout(): void;
    /**
     * Performs cleanup operations before opening a new document.
     *
     * This protected method is called automatically before any document opening operation.
     * It clears the current view to prepare for the new document content.
     *
     * @protected
     */
    protected onBeforeOpenDocument(options?: AcApOpenDatabaseOptions): void;
    /**
     * Performs setup operations after a document opening attempt.
     *
     * This protected method is called automatically after any document opening operation.
     * If the document was successfully opened, it dispatches the documentActivated event,
     * sets up layout information, and zooms the view to fit the content.
     *
     * A large DWG/DXF parse can fail (e.g. a worker timeout) after entities have already
     * been committed to the database in earlier pipeline stages, leaving `isSuccess` false
     * while the database already has valid, non-empty extents. Without this check the view
     * never initializes and the user is left with a blank canvas despite the data being in
     * memory. When that happens, treat it as a recovered partial open so the view still
     * activates and frames whatever content did land.
     *
     * @param isSuccess - Whether the document was successfully opened
     * @protected
     */
    protected onAfterOpenDocument(isSuccess: boolean, options?: AcApOpenDatabaseOptions): void;
    /**
     * Waits for entity conversion to idle, then releases orphan pending entities
     * whose layers never reached the scene (缺层假缺失). A second idle wait
     * covers the convert pass started by the flush.
     */
    private releaseOrphanPendingAfterOpen;
    /**
     * Checks whether EXTMIN/EXTMAX describe a real drawing area usable for
     * view framing.
     *
     * AutoCAD marks unsaved/invalid extents with ±1e20 sentinel values (and
     * some writers emit other degenerate near-zero/huge pairs). Framing such
     * a box zooms the camera out to effectively infinity and the drawing
     * renders as a black canvas, so those sentinels must fall through to
     * `zoomToFitDrawing()` instead.
     *
     * @param db - Input database whose header extents are checked.
     * @returns True when EXTMIN/EXTMAX are finite, sane and span a real area.
     * @private
     */
    private hasUsableDrawingExtents;
    /**
     * Checks whether the current document's database already has usable content
     * even though the open operation reported failure.
     *
     * @returns True when the database has recoverable partial content.
     * @protected
     */
    protected hasRecoverablePartialContent(): boolean;
    /**
     * Sets up or validates database opening options.
     *
     * Fonts are not loaded during open; {@link FontManager.lazyFontLoading}
     * fetches them on demand while text is drawn.
     *
     * @param options - Optional database opening options to validate/modify
     * @returns The validated options object
     * @private
     */
    private setOptions;
    /**
     * Removes removed open-time font options that integrators may still pass via
     * cast/spread so they cannot silently affect `db.read`.
     */
    private stripObsoleteFontOpenOptions;
    /**
     * Resolves the open mode used in document lifecycle events.
     *
     * When callers omit `mode`, document open APIs default to read mode.
     */
    private getDocumentEventMode;
    /**
     * Resolves how the view is framed when a document finishes opening.
     *
     * Explicit `openViewMode` wins; otherwise Read/Review zoom to the drawing and
     * Write restores AutoCAD's saved view.
     */
    private resolveOpenViewMode;
    /**
     * Shows a spinner overlay, optionally with a message (e.g. HTML export).
     *
     * Supports nested calls via an internal reference count; the overlay stays
     * visible until the outermost matching {@link hideBusyIndicator} runs.
     */
    showBusyIndicator(message?: string): void;
    /**
     * Hides the spinner overlay shown by {@link showBusyIndicator}.
     *
     * No-op when the reference count is already zero.
     */
    hideBusyIndicator(): void;
    /**
     * Updates the message on the active busy overlay.
     *
     * @param message - New message text; pass an empty string to hide the label
     */
    setBusyIndicatorMessage(message: string): void;
    /**
     * Runs {@link work} while the busy overlay is visible.
     *
     * The overlay is always hidden in a `finally` block, even when {@link work}
     * throws.
     */
    withBusyIndicator<T>(work: () => T | Promise<T>, message?: string): Promise<T>;
    /**
     * Registers file format converters for CAD file processing.
     *
     * DXF needs no registration: the {@link AcDbDatabaseConverterManager}
     * singleton binds the native DXF converter in its own constructor, so the
     * converter is always attached to the same instance this app imports.
     *
     * DWG uses `@mlightcad/libredwg-converter` with a worker URL.
     *
     * Registration errors are logged without throwing so the application can
     * continue if registration fails.
     */
    private registerConverters;
    /**
     * Initializes background workers used by the viewer runtime.
     *
     * This function performs two tasks:
     * - Registers the LibreDWG DWG converter (parser runs in a worker). DXF is
     *   already handled by the converter manager's built-in native converter.
     * - Initializes the MText renderer by pointing it to its dedicated Web Worker
     *   script for text layout and shaping.
     *
     * The function is safe to call during application startup. Errors during
     * initialization are handled inside the respective registration routines.
     */
    private registerWorkers;
    /**
     * Loads plugins automatically based on the provided configuration.
     *
     * This method is called during initialization if plugins are configured.
     * It supports loading from both configuration arrays and folder paths.
     *
     * @param pluginsConfig - Plugin loading configuration
     * @private
     */
    private loadPlugins;
}
//# sourceMappingURL=AcApDocManager.d.ts.map