import { type AcEdUiTheme } from '../editor/global/AcEdUiTheme';
/**
 * Options for constructing a {@link AcUiDialog}.
 */
export interface AcUiDialogOptions {
    /**
     * Host element that receives the backdrop.
     * @defaultValue `document.body`
     */
    host?: HTMLElement;
    /** Dialog title shown in the header. */
    title: string;
    /**
     * Accessible label for the header close button.
     * @defaultValue `"Close"`
     */
    closeLabel?: string;
    /**
     * Optional `id` for the title element (used by `aria-labelledby`).
     * @defaultValue auto-generated unique id
     */
    titleId?: string;
    /**
     * Extra CSS class names applied to the dialog panel.
     */
    dialogClassName?: string;
    /**
     * Whether clicking the backdrop closes the dialog.
     * @defaultValue `true`
     */
    closeOnBackdrop?: boolean;
    /**
     * Whether pressing Escape closes the dialog.
     * @defaultValue `true`
     */
    closeOnEscape?: boolean;
    /**
     * UI theme tokens applied to the backdrop.
     * When omitted, resolved from the host / document via {@link resolveUiTheme}.
     */
    theme?: AcEdUiTheme;
}
/**
 * Framework-free modal dialog base built with pure HTML and CSS.
 *
 * Subclasses fill {@link bodyEl} / {@link footerEl} and call {@link show}.
 */
export declare class AcUiDialog {
    /** ID of the shared base style element. */
    static readonly styleId = "ml-ui-dialog-styles";
    private static stylesInjected;
    private static nextTitleId;
    /** Full-screen backdrop containing the dialog panel. */
    protected readonly backdrop: HTMLDivElement;
    /** Dialog panel element. */
    protected readonly dialog: HTMLDivElement;
    /** Scrollable / main content container below the header. */
    protected readonly bodyEl: HTMLDivElement;
    /** Optional footer row (e.g. action buttons). */
    protected readonly footerEl: HTMLDivElement;
    /** Title text element in the header. */
    protected readonly titleEl: HTMLDivElement;
    private readonly onKeyDown;
    private readonly closeOnEscape;
    private readonly previouslyFocused;
    private resolve?;
    private openPromise?;
    private disposed;
    /**
     * Builds backdrop, header, body, and footer shell (not yet shown as a promise).
     *
     * @param options - Title, host, and close behavior
     */
    constructor(options: AcUiDialogOptions);
    /**
     * Returns a promise that resolves when the dialog is closed.
     * Safe to call multiple times; subsequent calls return the same promise.
     */
    show(): Promise<void>;
    /**
     * Closes the dialog, removes DOM, and resolves the {@link show} promise.
     * Safe to call multiple times.
     */
    close(): void;
    /**
     * Focuses an element after the current microtask (once the dialog is in the DOM).
     *
     * @param element - Element to focus
     */
    protected focusAfterOpen(element: HTMLElement): void;
    /**
     * Keeps Tab / Shift+Tab focus cycling inside the dialog panel.
     */
    private trapFocus;
    private getFocusableElements;
    /**
     * Injects shared dialog chrome CSS once per document.
     */
    static ensureStyles(): void;
}
//# sourceMappingURL=AcUiDialog.d.ts.map