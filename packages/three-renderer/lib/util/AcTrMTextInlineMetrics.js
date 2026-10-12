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
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import { isCadAngularMeasurement } from './AcTrMTextWordLayout';
/** One authored numeric-angle scope; preserve its original height/width. */
export function scopedAngularText(text) {
    var match = text.match(/^((?:\\A[012];)?\{((?:\\[HW](?:\d+(?:\.\d+)?|\.\d+)x?;)+))([^{}\\]+)(\})$/);
    if (!match || !isCadAngularMeasurement(match[3]))
        return undefined;
    var numbers = __spreadArray([], __read(match[2].matchAll(/\\[HW]([\d.]+)x?;/g)), false);
    if (numbers.some(function (part) { return !(Number(part[1]) > 0); }))
        return undefined;
    return match[1] + match[3].replace(/%%d/gi, '°').replace(/%%p/gi, '±') + match[4];
}
// Only an unscoped, single-line prose paragraph with an optional known layout
// prefix. Never scan font commands, stacks or escaped literals as visible text.
function proseAngleText(text) {
    var _a, _b;
    var prefix = (_b = (_a = text.match(/^\\px(?:sm\d+(?:\.\d+)?(?:,q[lcrj])?|q[lcrj]);/)) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : '';
    var body = text.slice(prefix.length);
    if (!/[\u3400-\u9fff]/.test(body) ||
        /[\\{}\r\n]/.test(body) ||
        !/\d%%d/i.test(body))
        return undefined;
    var normalized = body
        .replace(/(\d)%%d/gi, '$1°')
        .replace(/(\d)%%p(?=[+-]?\d)/gi, '$1±');
    // Unknown percent codes may be custom SHX symbols; leave that paragraph alone.
    return normalized.includes('%%') ? undefined : prefix + normalized;
}
/** Display-only compatibility for mtext-renderer 0.12.4.
 * Its paragraph parser ignores the `sm` line-spacing multiple. Preserve metrics
 * without changing the drawing, text frame, anchor or font height.
 * Recheck this adapter when upgrading the dependency.
 */
export function cadInlineMetrics(data) {
    var _a;
    // The dependency tries legacy SHX code 126 for %%d before Unicode. In its
    // default simplex symbol font that is a tilde, not a degree. Use the current
    // text face's Unicode symbols for plain angular MTEXT and simple numeric
    // angles in prose. Do not reinterpret font scopes, arbitrary SHX codes or TEXT.
    if ((data.drawingDirection == null || [1, 5].includes(data.drawingDirection)) &&
        /%%[dDpP]/.test(data.text)) {
        var text = isCadAngularMeasurement(data.text)
            ? data.text.replace(/%%d/gi, '°').replace(/%%p/gi, '±')
            : /^\d+\/\d+(?:\.\d+)?%%d$/i.test(data.text)
                ? data.text.replace(/%%d/gi, '°')
                : (_a = scopedAngularText(data.text)) !== null && _a !== void 0 ? _a : proseAngleText(data.text);
        if (text != null)
            data = __assign(__assign({}, data), { text: text });
    }
    // Only a single paragraph with one leading spacing directive is supported.
    // Mixed paragraph spacing must not be flattened into one global factor.
    var spacing = data.text.match(/^\\pxsm((?:\d+(?:\.\d*)?|\.\d+));/);
    if (spacing && !/\\[pPNX]|[\r\n]/.test(data.text.slice(spacing[0].length))) {
        var factor = Number(spacing[1]);
        if (Number.isFinite(factor) && factor >= 0.25 && factor <= 4) {
            return factor === data.lineSpaceFactor
                ? data
                : __assign(__assign({}, data), { lineSpaceFactor: factor });
        }
    }
    return data;
}
//# sourceMappingURL=AcTrMTextInlineMetrics.js.map