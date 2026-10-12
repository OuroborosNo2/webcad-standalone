import { AcCmColor, AcCmColorMethod, AcDbSystemVariables, AcDbSysVarManager } from '@mlightcad/data-model';
function aciIndexToCss(index) {
    var _a;
    var color = new AcCmColor(AcCmColorMethod.ByACI, index);
    return (_a = color.cssColor) !== null && _a !== void 0 ? _a : "rgb(".concat(color.red, ", ").concat(color.green, ", ").concat(color.blue, ")");
}
/**
 * Reads grip appearance from `GRIPSIZE`, `GRIPCOLOR`, and `GRIPHOT`.
 */
export function readGripAppearance(database) {
    var manager = AcDbSysVarManager.instance();
    var size = manager.getVar(AcDbSystemVariables.GRIPSIZE, database);
    var gripColor = manager.getVar(AcDbSystemVariables.GRIPCOLOR, database);
    var gripHot = manager.getVar(AcDbSystemVariables.GRIPHOT, database);
    return {
        size: size,
        colorCss: aciIndexToCss(gripColor),
        hotColorCss: aciIndexToCss(gripHot)
    };
}
/** Sysvar names that affect grip handle appearance or visibility. */
export var GRIP_APPEARANCE_SYSVARS = new Set([
    AcDbSystemVariables.GRIPSIZE.toLowerCase(),
    AcDbSystemVariables.GRIPCOLOR.toLowerCase(),
    AcDbSystemVariables.GRIPHOT.toLowerCase()
]);
export function isGripAppearanceSysVar(name) {
    return GRIP_APPEARANCE_SYSVARS.has(name.toLowerCase());
}
//# sourceMappingURL=AcEdGripAppearance.js.map