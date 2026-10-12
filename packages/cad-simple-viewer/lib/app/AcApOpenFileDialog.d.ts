import type { AcApOpenDatabaseOptions } from './AcDbOpenDatabaseOptions';
/**
 * Resolver for default options used by the built-in OPEN file dialog.
 *
 * May be a static options object or a factory that returns options synchronously
 * or asynchronously.
 */
export type AcApOpenDocumentDefaultsResolver = AcApOpenDatabaseOptions | (() => AcApOpenDatabaseOptions | Promise<AcApOpenDatabaseOptions>);
/**
 * Configuration for the built-in OPEN file dialog installed by {@link acapInstallOpenFileDialog}.
 */
export interface AcApOpenFileDialogOptions {
    /** When false, the built-in OPEN dialog is not installed. Defaults to true. */
    enabled?: boolean;
    /** Supplies open options for files chosen through the built-in dialog. */
    getOpenDocumentDefaults?: () => AcApOpenDatabaseOptions | Promise<AcApOpenDatabaseOptions>;
}
/**
 * Installs the built-in file picker used by the OPEN command.
 *
 * Listens for `open-file` events, prompts for a local `.dxf` / `.dwg` file,
 * and opens it through {@link AcApDocManager.openDocument}.
 *
 * @param options - Dialog configuration. When `enabled` is `false`, installation is skipped.
 */
export declare function acapInstallOpenFileDialog(options?: AcApOpenFileDialogOptions): void;
/**
 * Updates options for an already installed built-in OPEN file dialog.
 *
 * @param options - Replacement dialog configuration merged into the active install.
 */
export declare function acapUpdateOpenFileDialogOptions(options: AcApOpenFileDialogOptions): void;
/** Removes the built-in OPEN file dialog and its hidden input element. */
export declare function acapUninstallOpenFileDialog(): void;
//# sourceMappingURL=AcApOpenFileDialog.d.ts.map