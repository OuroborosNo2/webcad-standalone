/** Max viewport width (px) treated as mobile/narrow UI layout (phones). */
export var ML_UI_MOBILE_MAX_WIDTH = 600;
/** Media query matching {@link ML_UI_MOBILE_MAX_WIDTH}. */
export var ML_UI_MOBILE_MEDIA_QUERY = "(max-width: ".concat(ML_UI_MOBILE_MAX_WIDTH, "px)");
/** Whether the current viewport matches the narrow mobile UI layout. */
export function isMobileUiLayout() {
    var _a, _b;
    return (_b = (_a = window.matchMedia) === null || _a === void 0 ? void 0 : _a.call(window, ML_UI_MOBILE_MEDIA_QUERY).matches) !== null && _b !== void 0 ? _b : false;
}
/** Max viewport width (px) for compact app-shell layout (e.g. collapsible sidebars). */
export var ML_UI_COMPACT_MAX_WIDTH = 960;
/** Media query matching {@link ML_UI_COMPACT_MAX_WIDTH}. */
export var ML_UI_COMPACT_MEDIA_QUERY = "(max-width: ".concat(ML_UI_COMPACT_MAX_WIDTH, "px)");
/** Whether the current viewport matches the compact app-shell layout. */
export function isCompactUiLayout() {
    var _a, _b;
    return (_b = (_a = window.matchMedia) === null || _a === void 0 ? void 0 : _a.call(window, ML_UI_COMPACT_MEDIA_QUERY).matches) !== null && _b !== void 0 ? _b : false;
}
//# sourceMappingURL=AcEdUiLayout.js.map