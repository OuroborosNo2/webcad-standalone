var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
/** Works on both worker-reconstructed and main-thread SHX glyph trees. */
export function hasStrokeGlyphs(rendered) {
    var hasStrokes = false;
    rendered.traverse(function (object) {
        if (object.isLine)
            hasStrokes = true;
    });
    return hasStrokes;
}
/** Keep spaced Chinese field labels in one bigfont metric system. */
export function chineseLabelDisplayStyle(data, style) {
    var _a;
    var bigFont = (_a = style.bigFont) === null || _a === void 0 ? void 0 : _a.trim();
    // Restrict this compatibility path to plain, horizontal Chinese labels.
    // Mixed dimensions, paragraphs, inline font commands and Latin text retain
    // their primary-font spacing. No source text, style or coordinates change.
    if (!bigFont ||
        !/\.shx$/i.test(bigFont) ||
        data.rotation ||
        !/^[\u3400-\u9fff]+(?: +[\u3400-\u9fff]+)+$/.test(data.text))
        return style;
    return __assign(__assign({}, style), { font: bigFont.replace(/\.shx$/i, '') });
}
/** SHX uses a stroke baseline; only mesh fonts need the legacy half-cell shift. */
export function nativeTextBaselineOffset(data, isShx) {
    // BOTTOM_TO_TOP=4 is the native TEXT adapter, attachment 10..12 is baseline.
    var baseline = data.attachmentPoint;
    return !isShx &&
        data.drawingDirection === 4 &&
        (baseline === 10 || baseline === 11 || baseline === 12)
        ? data.height * 0.5
        : 0;
}
//# sourceMappingURL=AcTrTextBaseline.js.map