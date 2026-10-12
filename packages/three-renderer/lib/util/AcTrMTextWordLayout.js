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
// Compatibility metric for the legacy, unresolved FangSong_GB2312 face in
// these CAD templates (not modern FangSong/simfang.ttf). AutoCAD 2010 read-only
// probes MUST use a same-script sentinel: a Latin sentinel changes the fallback
// used by spaces before CJK/fullwidth units. At height 3 and width .7, 21 spaces
// advance 39.9 before kg, but 31.535195530726 before 条/件/％. Both scale with
// height and space count. These are font metrics, not sheet coordinates.
// Restrict them to plain padded units/integers, never paragraphs or titles.
var LEGACY_FANGSONG_LATIN_SPACE_EM = 19 / 21;
var LEGACY_FANGSONG_CJK_SPACE_EM = 31.535195530726 / (21 * 3 * 0.7);
/** Prepare paired measurements for authored leading-space padding.
 * A visible sentinel keeps whitespace-only style runs in the measurement;
 * it is never included in the final drawing or the database.
 */
export function cadFormattedPaddingProbe(data) {
    var _a, _b, _c;
    if (!Number.isFinite(data.width) ||
        data.width <= 0 ||
        !Number.isFinite(data.height) ||
        data.height <= 0 ||
        ((_a = data.rotation) !== null && _a !== void 0 ? _a : 0) !== 0 ||
        ![1, 2, 4, 5, 7, 8].includes((_b = data.attachmentPoint) !== null && _b !== void 0 ? _b : 1) ||
        (data.drawingDirection != null &&
            ![1, 5].includes(data.drawingDirection)) ||
        (data.directionVector != null &&
            (data.directionVector.x <= 0 ||
                data.directionVector.y !== 0 ||
                data.directionVector.z !== 0)) ||
        /\\[PpSX]|[\r\n\t]/.test(data.text))
        return undefined;
    var end = 0, spaces = 0, formatted = false, prefix = '';
    while (end < data.text.length) {
        var c = data.text[end];
        if (c === ' ') {
            spaces++;
            end++;
            continue;
        }
        if (c === '{' || c === '}') {
            prefix += c;
            end++;
            continue;
        }
        var command = data.text
            .slice(end)
            .match(/^\\(?:[fF][^;]+|[HW][-+\d.eEx]+);/);
        if (command) {
            prefix += command[0];
            end += command[0].length;
            formatted = true;
            continue;
        }
        break;
    }
    // Plain, left-anchored single words (such as table units) also lose their
    // leading spaces when the renderer aligns visible ink. Keep narrow numeric
    // boxes on their existing wrapped-line path and do not alter paragraphs.
    var plainPaddedWord = /^(?: {2,}[^\\{}\s]+| +\d+ *)$/.test(data.text) &&
        data.width >= 1.5 * data.height &&
        [1, 4, 7].includes((_c = data.attachmentPoint) !== null && _c !== void 0 ? _c : 1);
    if (!spaces ||
        (!formatted && !plainPaddedWord) ||
        end === data.text.length ||
        data.text[end] === '\\')
        return undefined;
    var probe = __assign(__assign({}, data), { width: Infinity, attachmentPoint: 1, position: { x: 0, y: 0, z: 0 } });
    return [
        __assign(__assign({}, probe), { text: 'M' + data.text }),
        __assign(__assign({}, probe), { text: 'M' + prefix + data.text.slice(end) })
    ];
}
export function fitCadFormattedPadding(data, measured, style) {
    var _a;
    if (!cadFormattedPaddingProbe(data) || measured.length !== 2)
        return data;
    var visible = measured.map(function (chars) { return chars.filter(function (c) { return c.char.trim(); }); });
    if (visible.some(function (chars) {
        return chars.length < 2 ||
            chars[0].char !== 'M' ||
            chars.some(function (c) {
                return !c.box ||
                    !Number.isFinite(c.box.min.x) ||
                    !Number.isFinite(c.box.max.x);
            });
    }))
        return data;
    if (visible[0].map(function (c) { return c.char; }).join('') !==
        visible[1].map(function (c) { return c.char; }).join(''))
        return data;
    var padding = visible[0][1].box.min.x - visible[1][1].box.min.x;
    if (!(padding > 0))
        return data;
    var unitPadding = data.text.match(/^( +)(kg|件|条|％|%|\d+) *$/);
    if (unitPadding &&
        style &&
        /^fangsong_gb2312$/i.test(style.font) &&
        !style.bigFont &&
        (!style.extendedFont || /^fangsong_gb2312$/i.test(style.extendedFont))) {
        var factor = data.widthFactor || style.widthFactor || 1;
        if (!Number.isFinite(factor) || factor <= 0)
            return data;
        var spaceEm = /^[件条％]$/.test(unitPadding[2])
            ? LEGACY_FANGSONG_CJK_SPACE_EM
            : LEGACY_FANGSONG_LATIN_SPACE_EM;
        padding = unitPadding[1].length * data.height * factor * spaceEm;
    }
    var inkWidth = Math.max.apply(Math, __spreadArray([], __read(visible[0].slice(1).map(function (c) { return c.box.max.x; })), false)) -
        visible[0][1].box.min.x;
    if (!(padding > 0) || inkWidth + padding > data.width)
        return data;
    var centered = [2, 5, 8].includes((_a = data.attachmentPoint) !== null && _a !== void 0 ? _a : 1);
    return __assign(__assign({}, data), { position: __assign(__assign({}, data.position), { x: data.position.x + padding * (centered ? 0.5 : 1) }) });
}
/** Narrow numeric MTEXT uses authored padding, sometimes as a wrapped line. */
export function hasLeadingCadNumberWhitespace(data) {
    var _a, _b;
    return (/^ +\d+$/.test(data.text) &&
        Number.isFinite(data.width) &&
        data.width > 0 &&
        Number.isFinite(data.height) &&
        data.height > 0 &&
        data.width < 1.5 * data.height &&
        ((_a = data.attachmentPoint) !== null && _a !== void 0 ? _a : 1) === 1 &&
        ((_b = data.rotation) !== null && _b !== void 0 ? _b : 0) === 0 &&
        (data.drawingDirection == null || [1, 5].includes(data.drawingDirection)) &&
        (data.directionVector == null ||
            (data.directionVector.x > 0 &&
                data.directionVector.y === 0 &&
                data.directionVector.z === 0)));
}
/**
 * The renderer widens boxes narrower than 1.5 heights and anchors to visible
 * ink, losing an authored whitespace-only first line. Restore that line only
 * when measured ink proves padding + number cannot fit, but each separately
 * fits. When both fit on one line, restore the padding removed by ink-based
 * left alignment. This changes a display copy, never source bubble numbering.
 */
export function fitLeadingCadNumberWhitespace(data, chars) {
    var _a;
    if (!hasLeadingCadNumberWhitespace(data) ||
        chars.map(function (c) { return c.char; }).join('') !== data.text)
        return data;
    if (chars.some(function (c) {
        return !c.box || !Number.isFinite(c.box.min.x) || !Number.isFinite(c.box.max.x);
    }))
        return data;
    var spaces = chars.filter(function (c) { return c.char === ' '; });
    var digits = chars.filter(function (c) { return c.char !== ' '; });
    var left = Math.min.apply(Math, __spreadArray([], __read(spaces.map(function (c) { return c.box.min.x; })), false));
    var spaceRight = Math.max.apply(Math, __spreadArray([], __read(spaces.map(function (c) { return c.box.max.x; })), false));
    var wordLeft = Math.min.apply(Math, __spreadArray([], __read(digits.map(function (c) { return c.box.min.x; })), false));
    var right = Math.max.apply(Math, __spreadArray([], __read(digits.map(function (c) { return c.box.max.x; })), false));
    var factor = (_a = data.lineSpaceFactor) !== null && _a !== void 0 ? _a : 1;
    if (!Number.isFinite(factor) ||
        factor <= 0 ||
        spaceRight - left > data.width ||
        right - wordLeft > data.width ||
        wordLeft < spaceRight ||
        right < wordLeft)
        return data;
    if (right - left <= data.width) {
        return __assign(__assign({}, data), { text: data.text.trimStart(), position: __assign(__assign({}, data.position), { x: data.position.x + wordLeft - left }) });
    }
    return __assign(__assign({}, data), { text: data.text.trimStart(), position: __assign(__assign({}, data.position), { y: data.position.y - data.height * (5 / 3) * factor }) });
}
/** Restrict hanging-punctuation compatibility to left-anchored single paragraphs. */
export function canFitTrailingCadPunctuation(data) {
    var _a, _b;
    return (data.width > 0 &&
        Number.isFinite(data.width) &&
        data.height > 0 &&
        ((_a = data.rotation) !== null && _a !== void 0 ? _a : 0) === 0 &&
        [1, 4, 7].includes((_b = data.attachmentPoint) !== null && _b !== void 0 ? _b : 1) &&
        (data.drawingDirection == null || [1, 5].includes(data.drawingDirection)) &&
        !/\\[PpSX]|[\r\n]/.test(data.text) &&
        /[\u3400-\u9fff]/.test(data.text) &&
        /[。，；：！？、）】》」』][}\s]*$/.test(data.text));
}
/**
 * A full-width final punctuation glyph can fit even though its pen advance does
 * not. Permit that advance only when ALL unwrapped ink still fits the authored
 * frame. Never shrink text or widen genuinely overflowing paragraphs.
 */
export function fitTrailingCadPunctuation(data, chars) {
    if (!canFitTrailingCadPunctuation(data) || !chars.length)
        return data;
    var boxes = chars.map(function (c) { return c.box; });
    if (boxes.some(function (box) { return !box || !Number.isFinite(box.min.x) || !Number.isFinite(box.max.x); }))
        return data;
    var min = Math.min.apply(Math, __spreadArray([], __read(boxes.map(function (box) { return box.min.x; })), false));
    var max = Math.max.apply(Math, __spreadArray([], __read(boxes.map(function (box) { return box.max.x; })), false));
    if (min < data.position.x - 1e-6 || max > data.position.x + data.width + 1e-6)
        return data;
    return __assign(__assign({}, data), { width: data.width + 2 * data.height });
}
/** A single angular measurement; excludes prose, stacks and explicit breaks. */
export function isCadAngularMeasurement(text) {
    return /^(?:\\pxq[clr];)?[0-9]+(?:\.[0-9]+)?(?:°|%%[dD])(?:(?:±|%%[pP])[0-9]+(?:\.[0-9]+)?(?:°|%%[dD]|['′]))?$/.test(text);
}
/** Compact CAD identifiers are words, not character-wrapped paragraphs. */
export function isUnbrokenCadIdentifier(data) {
    // A simple tolerance is one measurement, not two lines after the decimal
    // point. Keep explicit paragraphs and stacked tolerances on their own path.
    var simpleTolerance = /^(?:\\pxq[clr];)?[RrØ⌀Φφ]?[0-9]+(?:\.[0-9]+)?(?:±|%%[pP])[0-9]+(?:\.[0-9]+)?$/.test(data.text);
    return (data.width > 0 &&
        Number.isFinite(data.width) &&
        // Only horizontal MTEXT; native TEXT uses BOTTOM_TO_TOP (4).
        (data.drawingDirection == null ||
            data.drawingDirection === 1 ||
            data.drawingDirection === 5) &&
        (simpleTolerance ||
            isCadChamferMeasurement(data.text) ||
            isCadAngularMeasurement(data.text) ||
            /^(?:\\pxq[clr];)?[A-Za-z0-9][A-Za-z0-9._/\-]+$/.test(data.text)));
}
/** A single chamfer value, with only authored positive height/width runs.
 * Keep its degree suffix on the same line without changing text or font sizes.
 * Stacks, explicit breaks, font switches and prose stay on the normal path.
 */
export function isCadChamferMeasurement(text) {
    var e_1, _a;
    var plain = text.replace(/^\\A[012];/, '');
    var depth = 0;
    try {
        for (var plain_1 = __values(plain), plain_1_1 = plain_1.next(); !plain_1_1.done; plain_1_1 = plain_1.next()) {
            var c = plain_1_1.value;
            if (c === '{') {
                if (++depth > 1)
                    return false;
            }
            if (c === '}') {
                if (--depth < 0)
                    return false;
            }
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (plain_1_1 && !plain_1_1.done && (_a = plain_1.return)) _a.call(plain_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
    if (depth !== 0)
        return false;
    var metrics = __spreadArray([], __read(plain.matchAll(/\\[HW](\d+(?:\.\d+)?|\.\d+)x?;/g)), false);
    if (metrics.some(function (m) { return !(Number(m[1]) > 0); }))
        return false;
    plain = plain.replace(/\\[HW](\d+(?:\.\d+)?|\.\d+)x?;/g, '').replace(/[{}]/g, '');
    return /^\d+(?:\.\d+)?(?:±\d+(?:\.\d+)?)?×\d+(?:\.\d+)?°$/.test(plain);
}
/** Expand only the display frame; preserve its paragraph anchor in world space. */
export function fitUnbrokenCadIdentifier(data, measuredWidth) {
    var _a, _b, _c;
    if (!Number.isFinite(measuredWidth) || measuredWidth <= data.width)
        return data;
    var width = measuredWidth + data.height; // room for trailing SHX pen advance
    var attachment = (_a = data.attachmentPoint) !== null && _a !== void 0 ? _a : 1;
    var anchor = ((attachment - 1) % 3) / 2;
    var alignment = (_b = data.text.match(/^\\pxq([clr]);/)) === null || _b === void 0 ? void 0 : _b[1];
    var paragraph = alignment === 'r'
        ? 1
        : alignment === 'l'
            ? 0
            : alignment === 'c'
                ? 0.5
                : anchor;
    var offset = (anchor - paragraph) * (width - data.width);
    var rotation = (_c = data.rotation) !== null && _c !== void 0 ? _c : 0;
    return __assign(__assign({}, data), { width: width, position: __assign(__assign({}, data.position), { x: data.position.x + Math.cos(rotation) * offset, y: data.position.y + Math.sin(rotation) * offset }) });
}
//# sourceMappingURL=AcTrMTextWordLayout.js.map