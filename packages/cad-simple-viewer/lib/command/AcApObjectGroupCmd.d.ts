import { AcApContext } from '../app';
import { AcEdCommand } from '../editor';
export declare class AcApObjectGroupCmd extends AcEdCommand {
    private action;
    constructor(action: 'create' | 'ungroup' | 'single' | 'whole' | 'copy' | 'move');
    execute(context: AcApContext): Promise<void>;
}
//# sourceMappingURL=AcApObjectGroupCmd.d.ts.map