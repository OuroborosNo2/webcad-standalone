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
/** An exported filename alias is not a different typeface. Resolve only the
 * audited alias when the STYLE's embedded family confirms its identity.
 * Return a display copy; do not rewrite STYLE records in the saved drawing.
 */
export function resolveCadFontAlias(style) {
    var _a;
    if (/^simfang_0(?:\.ttf)?$/i.test(style.font) &&
        /^fangsong_gb2312$/i.test((_a = style.extendedFont) !== null && _a !== void 0 ? _a : '') &&
        !style.bigFont) {
        return __assign(__assign({}, style), { font: style.extendedFont });
    }
    return style;
}
//# sourceMappingURL=AcTrCadFontAlias.js.map