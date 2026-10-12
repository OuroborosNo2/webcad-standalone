import { AcApContext } from '../app';
import { AcEdCommand } from '../editor';
/**
 * Redoes the last undone database editing operation on the active document.
 */
export declare class AcApRedoCmd extends AcEdCommand {
    constructor();
    execute(context: AcApContext): Promise<void>;
}
//# sourceMappingURL=AcApRedoCmd.d.ts.map