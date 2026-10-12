/** Matches the offline HTML viewer orthographic half-height in world units. */
var HTML_VIEWER_CAMERA_FRUSTUM = 400;
/**
 * Resolves export options with package defaults.
 */
export function resolveAcApHtmlExportOptions(options) {
    var _a, _b;
    if (options === void 0) { options = {}; }
    return {
        exportInvisibleLayers: options.exportInvisibleLayers !== false,
        initialView: (_a = options.initialView) !== null && _a !== void 0 ? _a : 'fit',
        viewerMode: (_b = options.viewerMode) !== null && _b !== void 0 ? _b : 'measure'
    };
}
/**
 * Captures the active 2D view as camera state understood by the offline viewer.
 */
export function captureAcApHtmlViewState(view) {
    var layoutView = view.activeLayoutView;
    var center = layoutView.center;
    var zoomMain = layoutView.trCamera.zoom;
    var height = Math.max(layoutView.height, 1);
    var zoom = (zoomMain * (2 * HTML_VIEWER_CAMERA_FRUSTUM)) / height;
    return {
        centerX: center.x,
        centerY: center.y,
        zoom: zoom
    };
}
//# sourceMappingURL=AcApHtmlExportOptions.js.map