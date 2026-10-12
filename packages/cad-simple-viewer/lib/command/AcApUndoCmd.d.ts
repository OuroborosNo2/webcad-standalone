import { AcApContext } from '../app';
import { AcEdCommand } from '../editor';
/**
 * Undoes the last database editing operation on the active document.
 */
export declare class AcApUndoCmd extends AcEdCommand {
    constructor();
    execute(context: AcApContext): Promise<void>;
}
//# sourceMappingURL=AcApUndoCmd.d.ts.map