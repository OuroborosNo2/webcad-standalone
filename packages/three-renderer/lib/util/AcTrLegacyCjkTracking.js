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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
// Unresolved legacy FangSong_GB2312 in the AutoCAD reference environment.
// Repeated 口/件/、 probes at multiple heights and absolute widths all give
// advance / height / width = 256/179. This is NOT a modern FangSong font metric.
var LEGACY_CJK_ADVANCE_EM = 256 / 179;
var plainRun = /^(?:\\pxsm[\d.]+;)?\{\\W(\d+(?:\.\d+)?);([\u3400-\u9fff\u3001\u3002\uff0c\uff1a\uff1b\uff01\uff1f]+)\}$/;
// Calibrated in the same temporary AutoCAD document at two heights/widths.
// Only simple width-formatted CJK prose with numeric angles is admitted.
var mixedRun = /^\{\\W(\d+(?:\.\d+)?);([\u3400-\u9fff\u3001\u3002\uff0c\uff1a\uff1b\uff01\uff1f0-9.±×°]+)\}$/;
var isCjk = function (char) {
    return /[\u3400-\u9fff\u3001\u3002\uff0c\uff1a\uff1b\uff01\uff1f]/.test(char);
};
function probeSymbols(body) {
    return __spreadArray(['口'], __read(new Set(__spreadArray([], __read(body), false).filter(function (c) { return !isCjk(c); }))), false);
}
function advanceEm(char) {
    if (/\d/.test(char))
        return (char === '1' ? 16 : 20) / 21;
    if (char === '.')
        return 10 / 21;
    if (char === '±')
        return 26 / 21;
    if (char === '°')
        return 8 / 21;
    return LEGACY_CJK_ADVANCE_EM;
}
function eligible(data, style) {
    var _a, _b, _c;
    if (!/^fangsong_gb2312$/i.test(style.font) ||
        style.bigFont ||
        (style.extendedFont && !/^fangsong_gb2312$/i.test(style.extendedFont)) ||
        !(data.height > 0) ||
        !Number.isFinite(data.height) ||
        !(data.width > 0) ||
        !Number.isFinite(data.width) ||
        ((_a = data.rotation) !== null && _a !== void 0 ? _a : 0) !== 0 ||
        ![1, 4, 7].includes((_b = data.attachmentPoint) !== null && _b !== void 0 ? _b : 1) ||
        (data.drawingDirection != null &&
            ![1, 5].includes(data.drawingDirection)) ||
        (data.directionVector &&
            (data.directionVector.x <= 0 ||
                data.directionVector.y !== 0 ||
                data.directionVector.z !== 0)))
        return undefined;
    var mixed = data.text.match(mixedRun);
    var match = (_c = data.text.match(plainRun)) !== null && _c !== void 0 ? _c : (mixed && /[\u3400-\u9fff]/.test(mixed[2]) && /\d°/.test(mixed[2])
        ? mixed
        : null);
    return match && Number(match[1]) > 0 && Number.isFinite(Number(match[1]))
        ? match
        : undefined;
}
/** Measure actual fallback-font advance without hardcoding a replacement font. */
export function legacyCjkTrackingProbe(data, style) {
    var match = eligible(data, style);
    if (!match)
        return undefined;
    return __assign(__assign({}, data), { text: "{\\W".concat(match[1], ";").concat(probeSymbols(match[2])
            .map(function (c) { return c.repeat(2); })
            .join(''), "}"), width: Infinity, attachmentPoint: 1, position: { x: 0, y: 0, z: 0 } });
}
/** Adjust only character advance in the display copy; glyph size/frame stay intact. */
export function fitLegacyCjkTracking(data, style, chars) {
    var e_1, _a;
    var match = eligible(data, style);
    if (match && !plainRun.test(data.text)) {
        var symbols = probeSymbols(match[2]);
        if (chars.length !== symbols.length * 2)
            return data;
        var ratios = new Map();
        var cjkAdvance = 0;
        for (var i = 0; i < symbols.length; i++) {
            var char = symbols[i], a = chars[i * 2], b = chars[i * 2 + 1];
            if (a.char !== char || b.char !== char || !a.box || !b.box)
                return data;
            var advance_1 = b.box.min.x - a.box.min.x;
            var ratio_1 = (data.height * Number(match[1]) * advanceEm(char)) / advance_1;
            if (!Number.isFinite(ratio_1) || ratio_1 < 0.2 || ratio_1 > 1.5)
                return data;
            if (i === 0) {
                if (ratio_1 < 0.95 || ratio_1 > 1.05)
                    return data;
                cjkAdvance = advance_1;
            }
            else {
                // This correction is specific to the measured fallback metrics:
                // digits/dot are half-em, symbols are full-em. Reject other faces.
                var expected = cjkAdvance * (/[0-9.]/.test(char) ? 0.5 : 1);
                if (Math.abs(advance_1 / expected - 1) > 0.01)
                    return data;
            }
            ratios.set(char, ratio_1);
        }
        var text = '', lastRatio = NaN;
        try {
            for (var _b = __values(match[2]), _c = _b.next(); !_c.done; _c = _b.next()) {
                var char = _c.value;
                var ratio_2 = ratios.get(isCjk(char) ? '口' : char);
                if (ratio_2 !== lastRatio)
                    text += "\\T".concat(ratio_2, ";");
                text += char;
                lastRatio = ratio_2;
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
        return __assign(__assign({}, data), { text: "{\\W".concat(match[1], ";").concat(text, "}") });
    }
    if (!match ||
        chars.length !== 2 ||
        chars.some(function (c) { return c.char !== '口' || !c.box; }))
        return data;
    var advance = chars[1].box.min.x - chars[0].box.min.x;
    var ratio = (data.height * Number(match[1]) * LEGACY_CJK_ADVANCE_EM) / advance;
    // Do not force unrelated fallback fonts into this small legacy correction.
    if (!Number.isFinite(ratio) ||
        ratio < 0.95 ||
        ratio > 1.05 ||
        Math.abs(ratio - 1) < 1e-6)
        return data;
    return __assign(__assign({}, data), { text: data.text.replace(/(\\W[\d.]+;)/, "$1\\T".concat(ratio, ";")) });
}
//# sourceMappingURL=AcTrLegacyCjkTracking.js.map