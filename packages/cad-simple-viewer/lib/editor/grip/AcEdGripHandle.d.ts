import { AcGePoint2dLike } from '@mlightcad/data-model';
import { AcEdGripAppearance } from './AcEdGripAppearance';
/** Visual state of a grip handle. */
export type AcEdGripHandleState = 'normal' | 'hover' | 'hot';
/**
 * Interactive DOM grip square rendered in container-local screen coordinates.
 */
export declare class AcEdGripHandle {
    private readonly _host;
    private readonly _el;
    private _state;
    constructor(_host: HTMLElement, appearance: AcEdGripAppearance);
    get element(): HTMLElement;
    get state(): AcEdGripHandleState;
    setState(state: AcEdGripHandleState): void;
    setPosition(pos: AcGePoint2dLike): void;
    applyAppearance(appearance: AcEdGripAppearance): void;
    destroy(): void;
    private static injectCSS;
}
//# sourceMappingURL=AcEdGripHandle.d.ts.map