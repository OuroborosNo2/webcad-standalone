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
/**
 * Give imported DXF text its specified default, not the drawing's current
 * $TEXTSTYLE (which is only the default for newly created text).
 *
 * data-model 1.12.5 leaves omitted group 7 empty and resolveAt('') then selects
 * $TEXTSTYLE. Work on an import copy: retain original bytes for write-back and
 * preserve ANSI/UTF-8 text byte-for-byte. Also visit text in BLOCKS.
 */
export function acapDxfTextStyleDefaults(content) {
    var e_1, _a;
    var _b, _c, _d, _e;
    var bytes = new Uint8Array(content);
    var raw = '';
    for (var offset = 0; offset < bytes.length; offset += 8192) {
        raw += String.fromCharCode.apply(String, __spreadArray([], __read(bytes.subarray(offset, offset + 8192)), false));
    }
    if (raw.startsWith('AutoCAD Binary DXF'))
        return content;
    var lines = __spreadArray([], __read(raw.matchAll(/([^\r\n]*)(\r\n|\n|\r|$)/g)), false).filter(function (line) { return line[0].length > 0; });
    var pairs = [];
    for (var i = 0; i + 1 < lines.length; i += 2) {
        var code = lines[i][1].trim();
        if (!/^\d+$/.test(code))
            return content;
        pairs.push({
            code: Number(code),
            value: lines[i + 1][1].trim(),
            start: lines[i].index
        });
    }
    var edits = [];
    var section = '';
    for (var i = 0; i < pairs.length; i++) {
        var pair = pairs[i];
        if (pair.code !== 0)
            continue;
        if (pair.value === 'SECTION' && ((_b = pairs[i + 1]) === null || _b === void 0 ? void 0 : _b.code) === 2) {
            section = pairs[i + 1].value;
        }
        else if (pair.value === 'ENDSEC') {
            section = '';
        }
        if (!['ENTITIES', 'BLOCKS'].includes(section) ||
            !['MTEXT', 'TEXT', 'ATTRIB', 'ATTDEF'].includes(pair.value))
            continue;
        var end = i + 1;
        while (end < pairs.length && pairs[end].code !== 0)
            end++;
        var record = pairs.slice(i + 1, end);
        var xdata = record.findIndex(function (p) { return p.code >= 1000; });
        var fields = xdata < 0 ? record : record.slice(0, xdata);
        if (fields.some(function (p) { return p.code === 7; }))
            continue;
        // Place before subclass delimiters (ATTRIB has a second subclass) and XData.
        var subclass = fields.findIndex(function (p) { return p.code === 100 && ['AcDbMText', 'AcDbText'].includes(p.value); });
        var insertion = subclass >= 0
            ? (_c = record[subclass + 1]) === null || _c === void 0 ? void 0 : _c.start
            : xdata >= 0
                ? record[xdata].start
                : (_d = pairs[end]) === null || _d === void 0 ? void 0 : _d.start;
        edits.push(insertion !== null && insertion !== void 0 ? insertion : raw.length);
    }
    if (!edits.length)
        return content;
    var newline = ((_e = lines[0]) === null || _e === void 0 ? void 0 : _e[2]) || '\r\n';
    var addition = "  7".concat(newline, "STANDARD").concat(newline);
    var chunks = [];
    var previous = 0;
    try {
        for (var _f = __values(edits.sort(function (a, b) { return a - b; })), _g = _f.next(); !_g.done; _g = _f.next()) {
            var at = _g.value;
            chunks.push(raw.slice(previous, at), addition);
            previous = at;
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (_g && !_g.done && (_a = _f.return)) _a.call(_f);
        }
        finally { if (e_1) throw e_1.error; }
    }
    chunks.push(raw.slice(previous));
    raw = chunks.join('');
    return Uint8Array.from(raw, function (c) { return c.charCodeAt(0); }).buffer;
}
//# sourceMappingURL=AcApDxfTextStyleDefaults.js.map