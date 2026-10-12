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
// DIMENSION group code 1/3 carries the authored dimension text override.
// Include it in the incremental patch path because the in-memory data model
// may render a modified dimension correctly but omit that property on export.
var TEXT_RECORD_TYPES = new Set(['TEXT', 'MTEXT', 'ATTRIB', 'ATTDEF', 'DIMENSION']);
export function acapPatchDxfText(baseDxf, patches) {
    var e_1, _a;
    var _b, _c, _d;
    if (!patches.some(function (patch) { return patch.mode !== 'preserve-source'; }))
        return baseDxf;
    var source = baseDxf.replace(/^\uFEFF/, '');
    var eol = source.includes('\r\n') ? '\r\n' : '\n';
    var lines = source.split(/\r?\n/);
    try {
        for (var patches_1 = __values(patches), patches_1_1 = patches_1.next(); !patches_1_1.done; patches_1_1 = patches_1.next()) {
            var patch = patches_1_1.value;
            if (patch.mode === 'preserve-source')
                continue;
            if (patch.mode === 'delete-entity-by-handle') {
                deleteEntityByHandle(lines, patch.handle, patch.expectedType);
            }
            else if (patch.mode === 'require-clean-bubble-source') {
                assertCleanBubbleSource(lines, patch.prefix);
            }
            else if (patch.mode === 'append-bubble-block') {
                appendBubbleBlock(lines, patch);
            }
            else if (patch.mode === 'audited-text-layout') {
                applyAuditedTextLayout(lines, patch);
            }
            else if (patch.mode === 'replace-by-handle') {
                if (patch.syncDimensionDisplay)
                    syncAuthoredDimensionDisplay(lines, patch.handle, patch.value);
                replaceTextByHandle(lines, patch.handle, patch.value, patch.width, patch.lineSpacingFactor);
            }
            else if (patch.mode === 'replace-dimension-by-handle') {
                replaceDimensionByHandle(lines, patch.handle, patch.value, patch.nominal, (_b = patch.clearTolerance) !== null && _b !== void 0 ? _b : false);
            }
            else if (patch.mode === 'replace-by-text') {
                replaceTextByContent(lines, patch.oldText, patch.value, (_c = patch.exact) !== null && _c !== void 0 ? _c : false, (_d = patch.all) !== null && _d !== void 0 ? _d : false);
            }
            else if (patch.mode === 'replace-table-cell') {
                replaceTableCell(lines, patch);
            }
            else if (patch.mode === 'append-circle') {
                appendCircleEntity(lines, patch);
            }
            else {
                appendTextEntity(lines, patch);
            }
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (patches_1_1 && !patches_1_1.done && (_a = patches_1.return)) _a.call(patches_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
    return lines.join(eol);
}
/** Applies text patches while preserving every original source byte. */
export function acapPatchDxfBytes(baseDxf, patches) {
    var binary = bytesToBinaryString(baseDxf);
    var encodedPatches = patches.map(function (patch) {
        if (patch.mode === 'replace-by-text') {
            return __assign(__assign({}, patch), { oldText: utf8ToBinaryString(patch.oldText), value: encodeDxfUnicodeEscapes(patch.value) });
        }
        if (patch.mode === 'replace-by-handle' || patch.mode === 'audited-text-layout') {
            return __assign(__assign({}, patch), { value: encodeDxfUnicodeEscapes(patch.value) });
        }
        if (patch.mode === 'replace-dimension-by-handle') {
            return __assign(__assign({}, patch), { value: encodeDxfUnicodeEscapes(patch.value) });
        }
        if (patch.mode === 'replace-table-cell' || patch.mode === 'append-text') {
            return __assign(__assign({}, patch), { value: encodeDxfUnicodeEscapes(patch.value) });
        }
        return patch;
    });
    return binaryStringToBytes(acapPatchDxfText(binary, encodedPatches));
}
function utf8ToBinaryString(value) {
    return bytesToBinaryString(new TextEncoder().encode(String(value !== null && value !== void 0 ? value : '')));
}
function replaceTableCell(lines, patch) {
    var _a, _b, _c, _d, _e, _f;
    var normalizedHandle = patch.tableHandle.trim().toUpperCase();
    if (!Number.isFinite(Number(patch.row)) || !Number.isFinite(Number(patch.col)))
        return;
    var signatureRows = Number(patch.tableRows);
    var signatureColumns = Number(patch.tableColumns);
    var hasTableSignature = Number.isFinite(signatureRows) && signatureRows > 0 &&
        Number.isFinite(signatureColumns) && signatureColumns > 0;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'ACAD_TABLE')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var handle = (_c = findPairValue(lines, i + 2, recordEnd, '5')) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase();
        var rows = 0;
        var columns = 0;
        var sawRows = false;
        for (var k = i + 2; k < recordEnd - 1; k += 2) {
            var code = (_d = lines[k]) === null || _d === void 0 ? void 0 : _d.trim();
            if (code === '91' && !sawRows) {
                rows = Number(lines[k + 1]);
                sawRows = true;
            }
            else if (code === '92' && sawRows) {
                columns = Number(lines[k + 1]);
                break;
            }
        }
        var handleMatches = Boolean(normalizedHandle) && handle === normalizedHandle;
        var signatureMatches = hasTableSignature && rows === signatureRows && columns === signatureColumns;
        if (!handleMatches && !signatureMatches) {
            i = recordEnd - 2;
            continue;
        }
        var targetIndex = Number(patch.row) * columns + Number(patch.col);
        if (!columns || targetIndex < 0 || targetIndex >= rows * columns) {
            i = recordEnd - 2;
            continue;
        }
        var cellIndex = 0;
        for (var j = i + 2; j < recordEnd - 1; j += 2) {
            if (((_e = lines[j]) === null || _e === void 0 ? void 0 : _e.trim()) !== '171')
                continue;
            var cellStart = j;
            var cellEnd = findNextPairCode(lines, j + 2, recordEnd, '171');
            if (cellIndex === targetIndex) {
                replaceTableCellValue(lines, cellStart, cellEnd, String((_f = patch.value) !== null && _f !== void 0 ? _f : ''));
                break;
            }
            cellIndex += 1;
        }
        // Skip the rest of this (potentially very large) table record. Continue
        // scanning because the same logical table may have another ACAD_TABLE
        // representation in model space or an anonymous block.
        i = recordEnd - 2;
    }
}
function findNextPairCode(lines, start, end, code) {
    var _a;
    for (var i = start; i < end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === code)
            return i;
    }
    return end;
}
function replaceTableCellValue(lines, start, end, value) {
    var _a, _b;
    var firstContent = -1;
    for (var i = start + 2; i < end - 1; i += 2) {
        var code = (_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim();
        if (code === '1' || code === '2' || code === '302' || code === '303') {
            if (lines[i + 1] === 'CELL_VALUE' || lines[i + 1] === 'ACVALUE_END')
                continue;
            firstContent = i;
            break;
        }
    }
    if (firstContent < 0) {
        lines.splice(end, 0, '1', value);
        return;
    }
    lines[firstContent + 1] = value;
    for (var i = firstContent + 2; i < end - 1; i += 2) {
        var code = (_b = lines[i]) === null || _b === void 0 ? void 0 : _b.trim();
        if (code === '1' || code === '2' || code === '302' || code === '303') {
            lines[i + 1] = '';
        }
    }
}
export function acapPatchDxfEntityRecords(baseDxf, patches) {
    var e_2, _a;
    if (!patches.length)
        return baseDxf;
    var source = baseDxf.replace(/^\uFEFF/, '');
    var eol = source.includes('\r\n') ? '\r\n' : '\n';
    var lines = source.split(/\r?\n/);
    try {
        for (var patches_2 = __values(patches), patches_2_1 = patches_2.next(); !patches_2_1.done; patches_2_1 = patches_2.next()) {
            var patch = patches_2_1.value;
            if (patch.mode !== 'update-coordinates-by-handle')
                continue;
            updateCoordinatesByHandle(lines, patch.handle, patch.coordinates);
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (patches_2_1 && !patches_2_1.done && (_a = patches_2.return)) _a.call(patches_2);
        }
        finally { if (e_2) throw e_2.error; }
    }
    return lines.join(eol);
}
export function acapPatchDxfEntityBytes(baseDxf, patches) {
    return binaryStringToBytes(acapPatchDxfEntityRecords(bytesToBinaryString(baseDxf), patches));
}
function bytesToBinaryString(bytes) {
    var result = '';
    var chunkSize = 0x8000;
    for (var i = 0; i < bytes.length; i += chunkSize) {
        var chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
        result += String.fromCharCode.apply(String, __spreadArray([], __read(chunk), false));
    }
    return result;
}
function binaryStringToBytes(value) {
    var bytes = new Uint8Array(value.length);
    for (var i = 0; i < value.length; i++)
        bytes[i] = value.charCodeAt(i) & 0xff;
    return bytes;
}
function encodeDxfUnicodeEscapes(value) {
    var chars = Array.from(String(value !== null && value !== void 0 ? value : ''));
    return chars.map(function (char, index) {
        var _a, _b;
        if (/^[\x00-\x7f]$/.test(char))
            return char;
        var code = (_a = char.codePointAt(0)) !== null && _a !== void 0 ? _a : 0;
        var escaped = "\\U+".concat(code.toString(16).toUpperCase().padStart(4, '0'));
        // Some DXF readers greedily consume hexadecimal ASCII immediately after
        // a Unicode escape.  Group the escape when the next character is 0-9/A-F
        // so values such as “共15页” cannot be parsed as one oversized codepoint.
        return /^[0-9A-Fa-f]$/.test((_b = chars[index + 1]) !== null && _b !== void 0 ? _b : '') ? "{".concat(escaped, "}") : escaped;
    }).join('');
}
var COORDINATE_CODES = new Set(['10', '20', '30', '11', '21', '31']);
function updateCoordinatesByHandle(lines, handle, coordinates) {
    var _a, _b, _c, _d;
    var normalizedHandle = handle.trim().toUpperCase();
    if (!normalizedHandle || !coordinates.length)
        return;
    for (var i = lines.length - 2; i >= 0; i--) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0')
            continue;
        var recordType = (_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase();
        if (recordType === 'SECTION' ||
            recordType === 'ENDSEC' ||
            recordType === 'TABLE' ||
            recordType === 'ENDTAB' ||
            recordType === 'BLOCK' ||
            recordType === 'ENDBLK' ||
            recordType === 'EOF') {
            continue;
        }
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var recordHandle = (_c = findPairValue(lines, i + 2, recordEnd, '5')) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase();
        if (recordHandle !== normalizedHandle)
            continue;
        var coordinateIndex = 0;
        for (var j = i + 2; j < recordEnd - 1; j += 2) {
            if (COORDINATE_CODES.has((_d = lines[j]) === null || _d === void 0 ? void 0 : _d.trim())) {
                if (coordinateIndex >= coordinates.length)
                    break;
                lines[j + 1] = coordinates[coordinateIndex];
                coordinateIndex += 1;
            }
        }
        return;
    }
}
function replaceTextByHandle(lines, handle, value, width, lineSpacingFactor) {
    var _a, _b, _c;
    var normalizedHandle = handle.trim().toUpperCase();
    if (!normalizedHandle)
        return;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0')
            continue;
        var type = (_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase();
        if (!TEXT_RECORD_TYPES.has(type))
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var recordHandle = (_c = findPairValue(lines, i + 2, recordEnd, '5')) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase();
        if (recordHandle !== normalizedHandle)
            continue;
        if (type === 'DIMENSION') {
            replaceDimensionTextValue(lines, i + 2, recordEnd, value);
        }
        else {
            replaceTextValue(lines, i + 2, recordEnd, value, type === 'MTEXT');
        }
        if (type === 'MTEXT' && Number(width) > 0) {
            replaceOrInsertPair(lines, i + 2, findNextRecordStart(lines, i + 2, lines.length), '41', formatNumber(Number(width)));
        }
        if (type === 'MTEXT' && Number.isFinite(lineSpacingFactor) && Number(lineSpacingFactor) > 0) {
            replaceOrInsertPair(lines, i + 2, findNextRecordStart(lines, i + 2, lines.length), '44', formatNumber(Number(lineSpacingFactor)));
        }
        return;
    }
}
function syncAuthoredDimensionDisplay(lines, handle, value) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    var target = handle.trim().toUpperCase();
    var dimensions = [];
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim()) !== 'DIMENSION')
            continue;
        var end = findNextRecordStart(lines, i + 2, lines.length);
        dimensions.push({
            handle: (_d = (_c = findPairValue(lines, i + 2, end, '5')) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase()) !== null && _d !== void 0 ? _d : '',
            block: (_f = (_e = findPairValue(lines, i + 2, end, '2')) === null || _e === void 0 ? void 0 : _e.trim().toUpperCase()) !== null && _f !== void 0 ? _f : ''
        });
    }
    var parent = dimensions.find(function (item) { return item.handle === target; });
    var bounds = (parent === null || parent === void 0 ? void 0 : parent.block) ? findBlockEntityBounds(lines, parent.block) : undefined;
    if (!parent || !bounds || value.includes('<>')) {
        throw new Error("DIMENSION_DISPLAY_UNRESOLVED: ".concat(handle));
    }
    if (dimensions.some(function (item) { return item.handle !== target && item.block === parent.block; })) {
        throw new Error("DIMENSION_DISPLAY_SHARED: ".concat(handle));
    }
    var texts = [];
    for (var i = bounds.start; i < bounds.end - 1; i += 2) {
        if (((_g = lines[i]) === null || _g === void 0 ? void 0 : _g.trim()) !== '0' || !['TEXT', 'MTEXT', 'ATTRIB', 'ATTDEF'].includes((_h = lines[i + 1]) === null || _h === void 0 ? void 0 : _h.trim()))
            continue;
        var end = findNextRecordStart(lines, i + 2, bounds.end);
        var text = readTextValue(lines, i + 2, end);
        if (text.trim())
            texts.push({ start: i + 2, end: end, value: text });
    }
    // ODA sometimes writes the diameter glyph separately. Resolve only within
    // this exact dimension block, never by a numeric substring across the DWG.
    var plain = function (text) { return text
        .replace(/\\U\+([0-9a-f]{4})/gi, function (_, hex) { return String.fromCharCode(parseInt(hex, 16)); })
        .replace(/\\[fFhHwWcCaA][^;]*;/g, '').replace(/[{}\s]/g, ''); };
    var isDiameter = function (text) { return /^(?:%%c|[ØΦφ∅]|Ã˜|Î¦|Ï†)$/i.test(plain(text)); };
    var markers = texts.filter(function (item) { return isDiameter(item.value); });
    var candidates = texts.filter(function (item) { return !isDiameter(item.value); });
    if (candidates.length !== 1 || markers.length > 1) {
        throw new Error("DIMENSION_DISPLAY_AMBIGUOUS: ".concat(handle, " (").concat(candidates.length, " texts)"));
    }
    var item = candidates[0];
    // Replace the entire old authored value (including its old tolerance), but
    // retain leading MTEXT font/width formatting and entity placement/geometry.
    var prefix = (_k = (_j = item.value.match(/^(?:\{|\\[fFhHwWcCaA][^;]*;)*/)) === null || _j === void 0 ? void 0 : _j[0]) !== null && _k !== void 0 ? _k : '';
    var suffix = '}'.repeat(((_l = prefix.match(/\{/g)) !== null && _l !== void 0 ? _l : []).length);
    var displayed = value;
    if (markers.length) {
        displayed = displayed.replace(/^(?:%%[cC]|[ØΦφ∅]|\{?\\U\+(?:03A6|2205|00D8)\}?)/i, '');
    }
    replaceTextValue(lines, item.start, item.end, "".concat(prefix).concat(displayed).concat(suffix));
}
function syncAuditedSingleColumnWidth(record, width) {
    // R2010 MTEXT may duplicate group 41 in its ACAD column XDATA. Leaving
    // that width stale makes ODA/AutoCAD restore the old frame and shift its
    // center after a save, even though the ordinary width/position were patched.
    var begin = record.indexOf('ACAD_MTEXT_COLUMN_INFO_BEGIN');
    if (begin < 0)
        return;
    var end = record.indexOf('ACAD_MTEXT_COLUMN_INFO_END', begin + 1);
    if (end < 0)
        throw new Error('Audited MTEXT column metadata is incomplete');
    var count;
    var widthIndex;
    for (var i = begin + 1; i < end - 3; i += 2) {
        if (record[i].trim() !== '1070')
            continue;
        var tag = Number(record[i + 1]);
        if (tag === 76 && record[i + 2].trim() === '1070')
            count = Number(record[i + 3]);
        if (tag === 48 && record[i + 2].trim() === '1040')
            widthIndex = i + 3;
    }
    if (count !== 1 || widthIndex === undefined) {
        throw new Error('Audited MTEXT layout requires a single column');
    }
    record[widthIndex] = formatNumber(width);
}
function applyAuditedTextLayout(lines, patch) {
    var _a, _b;
    var _loop_1 = function (i) {
        var e_3, _c;
        if (lines[i].trim() !== '0')
            return "continue";
        var end = findNextRecordStart(lines, i + 2, lines.length);
        if (((_a = findPairValue(lines, i + 2, end, '5')) === null || _a === void 0 ? void 0 : _a.trim().toUpperCase()) !== patch.handle.toUpperCase())
            return "continue";
        if (lines[i + 1].trim() !== patch.expectedType)
            throw new Error('Audited layout source type mismatch');
        var record = lines.slice(i, end);
        if (patch.convertToMText) {
            var subclass = record.findIndex(function (code, j) { var _a; return j % 2 === 0 && code.trim() === '100' && ((_a = record[j + 1]) === null || _a === void 0 ? void 0 : _a.trim()) === 'AcDbText'; });
            if (patch.expectedType !== 'TEXT' || subclass < 0 || !(Number(patch.width) > 0))
                throw new Error('Invalid audited TEXT conversion');
            // Retain handle, owner, layer and entity display attributes, replace only
            // the TEXT-specific subclasses. No duplicate entity is appended.
            record = __spreadArray(__spreadArray([], __read(record.slice(0, subclass)), false), ['100', 'AcDbMText', '1', patch.value], false);
            record[1] = 'MTEXT';
        }
        else {
            replaceTextValue(record, 2, record.length, patch.value);
        }
        var pairs = [
            ['10', formatNumber(patch.position.x)], ['20', formatNumber(patch.position.y)],
            ['30', formatNumber((_b = patch.position.z) !== null && _b !== void 0 ? _b : 0)], ['40', formatNumber(patch.height)]
        ];
        if (patch.width !== undefined)
            pairs.push(['41', formatNumber(patch.width)]);
        if (patch.attachmentPoint !== undefined)
            pairs.push(['71', String(patch.attachmentPoint)]);
        if (patch.styleName)
            pairs.push(['7', patch.styleName]);
        try {
            for (var pairs_1 = (e_3 = void 0, __values(pairs)), pairs_1_1 = pairs_1.next(); !pairs_1_1.done; pairs_1_1 = pairs_1.next()) {
                var _d = __read(pairs_1_1.value, 2), code = _d[0], value = _d[1];
                replaceOrInsertPair(record, 2, record.length, code, value);
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (pairs_1_1 && !pairs_1_1.done && (_c = pairs_1.return)) _c.call(pairs_1);
            }
            finally { if (e_3) throw e_3.error; }
        }
        if (patch.width !== undefined)
            syncAuditedSingleColumnWidth(record, patch.width);
        lines.splice.apply(lines, __spreadArray([i, end - i], __read(record), false));
        return { value: void 0 };
    };
    for (var i = 0; i < lines.length - 1; i += 2) {
        var state_1 = _loop_1(i);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    throw new Error("Audited layout handle ".concat(patch.handle, " missing from source DXF"));
}
function replaceDimensionByHandle(lines, handle, value, nominal, clearTolerance) {
    var e_4, _a;
    var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    if (clearTolerance === void 0) { clearTolerance = false; }
    var normalizedHandle = handle.trim().toUpperCase();
    if (!normalizedHandle)
        return;
    var blockName = '';
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_b = lines[i]) === null || _b === void 0 ? void 0 : _b.trim()) !== '0' || ((_c = lines[i + 1]) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase()) !== 'DIMENSION')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var recordHandle = (_d = findPairValue(lines, i + 2, recordEnd, '5')) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase();
        if (recordHandle !== normalizedHandle)
            continue;
        blockName = (_f = (_e = findPairValue(lines, i + 2, recordEnd, '2')) === null || _e === void 0 ? void 0 : _e.trim()) !== null && _f !== void 0 ? _f : '';
        break;
    }
    var parentValue = clearTolerance ? '<>' : value;
    var blockBounds = blockName ? findBlockEntityBounds(lines, blockName) : undefined;
    var blockTexts = [];
    if (blockBounds) {
        for (var i = blockBounds.start; i < blockBounds.end - 1; i += 2) {
            if (((_g = lines[i]) === null || _g === void 0 ? void 0 : _g.trim()) !== '0')
                continue;
            var type = (_h = lines[i + 1]) === null || _h === void 0 ? void 0 : _h.trim().toUpperCase();
            if (!['TEXT', 'MTEXT', 'ATTRIB', 'ATTDEF'].includes(type))
                continue;
            var recordEnd = findNextRecordStart(lines, i + 2, blockBounds.end);
            var current = readTextValue(lines, i + 2, recordEnd);
            blockTexts.push({ start: i + 2, end: recordEnd, value: current });
        }
    }
    var hasSeparateDiameterMarker = blockTexts.some(function (item) {
        return /^(?:%%[cC]|[ØΦφ])$/.test(item.value.replace(/[{}\s]/g, ''));
    });
    var blockValue = hasSeparateDiameterMarker
        ? value.replace(/^(?:%%[cC]|[ØΦφ])/, '')
        : value;
    if (hasSeparateDiameterMarker && !clearTolerance)
        parentValue = blockValue;
    try {
        for (var blockTexts_1 = __values(blockTexts), blockTexts_1_1 = blockTexts_1.next(); !blockTexts_1_1.done; blockTexts_1_1 = blockTexts_1.next()) {
            var item = blockTexts_1_1.value;
            var updated = clearTolerance
                ? clearDimensionTolerance(item.value, nominal, blockValue)
                : replaceDimensionNominal(item.value, nominal, blockValue);
            if (updated == null)
                continue;
            replaceTextValue(lines, item.start, item.end, updated);
            break;
        }
    }
    catch (e_4_1) { e_4 = { error: e_4_1 }; }
    finally {
        try {
            if (blockTexts_1_1 && !blockTexts_1_1.done && (_a = blockTexts_1.return)) _a.call(blockTexts_1);
        }
        finally { if (e_4) throw e_4.error; }
    }
    // Locate the parent again after the optional block edit so group-code
    // insertion remains correct even for a non-standard section order.
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_j = lines[i]) === null || _j === void 0 ? void 0 : _j.trim()) !== '0' || ((_k = lines[i + 1]) === null || _k === void 0 ? void 0 : _k.trim().toUpperCase()) !== 'DIMENSION')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var recordHandle = (_l = findPairValue(lines, i + 2, recordEnd, '5')) === null || _l === void 0 ? void 0 : _l.trim().toUpperCase();
        if (recordHandle !== normalizedHandle)
            continue;
        replaceDimensionTextValue(lines, i + 2, recordEnd, parentValue);
        return;
    }
}
function clearDimensionTolerance(current, nominal, value) {
    var e_5, _a;
    var rawNominal = nominal.trim();
    if (!current || !rawNominal)
        return undefined;
    var numericNominal = rawNominal.replace(/^(?:%%[cC]|[ØΦφ])/, '');
    var candidates = Array.from(new Set([
        rawNominal,
        rawNominal.replace(/^[ØΦφ]/, '%%c'),
        numericNominal
    ].filter(Boolean))).sort(function (left, right) { return right.length - left.length; });
    try {
        for (var candidates_1 = __values(candidates), candidates_1_1 = candidates_1.next(); !candidates_1_1.done; candidates_1_1 = candidates_1.next()) {
            var candidate = candidates_1_1.value;
            var index = current.indexOf(candidate);
            if (index < 0)
                index = current.toLowerCase().indexOf(candidate.toLowerCase());
            if (index < 0)
                continue;
            var start = index;
            if (/^(?:%%[cC]|[ØΦφ])/.test(value) && /^%%[cC]$/i.test(current.slice(Math.max(0, index - 3), index))) {
                start = index - 3;
            }
            else if (/^(?:%%[cC]|[ØΦφ])/.test(value) && /[ØΦφ]/.test(current.slice(Math.max(0, index - 1), index))) {
                start = index - 1;
            }
            // Everything after the nominal in a generated dimension block is its
            // tolerance/control suffix.  Dropping it preserves the existing style
            // prefix while restoring the clean nominal display.
            return "".concat(current.slice(0, start)).concat(value);
        }
    }
    catch (e_5_1) { e_5 = { error: e_5_1 }; }
    finally {
        try {
            if (candidates_1_1 && !candidates_1_1.done && (_a = candidates_1.return)) _a.call(candidates_1);
        }
        finally { if (e_5) throw e_5.error; }
    }
    return undefined;
}
function findBlockEntityBounds(lines, blockName) {
    var _a, _b, _c, _d, _e;
    var targetName = blockName.trim().toUpperCase();
    if (!targetName)
        return undefined;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'BLOCK')
            continue;
        var headerEnd = findNextRecordStart(lines, i + 2, lines.length);
        var name_1 = (_c = findPairValue(lines, i + 2, headerEnd, '2')) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase();
        if (name_1 !== targetName)
            continue;
        for (var j = headerEnd; j < lines.length - 1; j += 2) {
            if (((_d = lines[j]) === null || _d === void 0 ? void 0 : _d.trim()) === '0' && ((_e = lines[j + 1]) === null || _e === void 0 ? void 0 : _e.trim().toUpperCase()) === 'ENDBLK') {
                return { start: headerEnd, end: j };
            }
        }
        return undefined;
    }
    return undefined;
}
function replaceDimensionNominal(current, nominal, value) {
    var e_6, _a;
    var rawNominal = nominal.trim();
    if (!current || !rawNominal)
        return undefined;
    var numericNominal = rawNominal.replace(/^(?:%%[cC]|[ØΦφ])/, '');
    var candidates = Array.from(new Set([
        rawNominal,
        rawNominal.replace(/^[ØΦφ]/, '%%c'),
        numericNominal
    ].filter(Boolean))).sort(function (left, right) { return right.length - left.length; });
    try {
        for (var candidates_2 = __values(candidates), candidates_2_1 = candidates_2.next(); !candidates_2_1.done; candidates_2_1 = candidates_2.next()) {
            var candidate = candidates_2_1.value;
            var index = current.indexOf(candidate);
            if (index < 0)
                index = current.toLowerCase().indexOf(candidate.toLowerCase());
            if (index < 0)
                continue;
            var start = index;
            if (/^(?:%%[cC]|[ØΦφ])/.test(value) && /^%%[cC]$/i.test(current.slice(Math.max(0, index - 3), index))) {
                start = index - 3;
            }
            else if (/^(?:%%[cC]|[ØΦφ])/.test(value) && /[ØΦφ]/.test(current.slice(Math.max(0, index - 1), index))) {
                start = index - 1;
            }
            return "".concat(current.slice(0, start)).concat(value).concat(current.slice(index + candidate.length));
        }
    }
    catch (e_6_1) { e_6 = { error: e_6_1 }; }
    finally {
        try {
            if (candidates_2_1 && !candidates_2_1.done && (_a = candidates_2.return)) _a.call(candidates_2);
        }
        finally { if (e_6) throw e_6.error; }
    }
    return undefined;
}
function replaceDimensionTextValue(lines, start, end, value) {
    var _a, _b, _c;
    for (var i = start; i < end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '1')
            continue;
        lines[i + 1] = value;
        return;
    }
    // Group code 1 belongs to the AcDbDimension subclass. Inserting it after
    // AcDbAlignedDimension/AcDbRotatedDimension or after XDATA makes ODA ignore
    // the override during DXF -> DWG conversion.
    var sawDimensionSubclass = false;
    for (var i = start; i < end - 1; i += 2) {
        var code = (_b = lines[i]) === null || _b === void 0 ? void 0 : _b.trim();
        var pairValue = (_c = lines[i + 1]) === null || _c === void 0 ? void 0 : _c.trim();
        if (code === '100' && pairValue === 'AcDbDimension') {
            sawDimensionSubclass = true;
            continue;
        }
        if (!sawDimensionSubclass)
            continue;
        if ((code === '100' && pairValue !== 'AcDbDimension') || code === '1001') {
            lines.splice(i, 0, '1', value);
            return;
        }
    }
    lines.splice(end, 0, '1', value);
}
function replaceOrInsertPair(lines, start, end, code, value) {
    var _a, _b;
    for (var index = start; index < end - 1; index += 2) {
        if (((_a = lines[index]) === null || _a === void 0 ? void 0 : _a.trim()) !== code)
            continue;
        lines[index + 1] = value;
        return;
    }
    var insertAt = end;
    for (var index = start; index < end - 1; index += 2) {
        if (((_b = lines[index]) === null || _b === void 0 ? void 0 : _b.trim()) !== '1')
            continue;
        insertAt = index;
        break;
    }
    lines.splice(insertAt, 0, code, value);
}
function replaceTextByContent(lines, oldText, value, exact, replaceAll) {
    var _a, _b;
    var normalizedOld = acapNormalizeDxfTextForMatch(oldText);
    if (!normalizedOld)
        return;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0')
            continue;
        var type = (_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase();
        if (!TEXT_RECORD_TYPES.has(type))
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var current = readTextValue(lines, i + 2, recordEnd);
        if (!current)
            continue;
        var matches = exact ? current === oldText : acapNormalizeDxfTextForMatch(current) === normalizedOld;
        if (!matches)
            continue;
        replaceTextValue(lines, i + 2, recordEnd, value, type === 'MTEXT');
        if (!replaceAll)
            return;
        i = findNextRecordStart(lines, i + 2, lines.length) - 2;
    }
}
function appendTextEntity(lines, patch) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    var blockName = (_a = patch.blockName) === null || _a === void 0 ? void 0 : _a.trim();
    var blockHandle = (_b = patch.blockHandle) === null || _b === void 0 ? void 0 : _b.trim();
    var blockTarget = blockName || blockHandle ? findBlockInsertTarget(lines, blockName, blockHandle) : undefined;
    var insertAt = (_c = blockTarget === null || blockTarget === void 0 ? void 0 : blockTarget.insertAt) !== null && _c !== void 0 ? _c : (function () {
        var entitiesEnd = findSectionEnd(lines, 'ENTITIES');
        return entitiesEnd < 0 ? lines.length : entitiesEnd;
    })();
    var handle = ((_d = patch.handle) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase()) || nextHandle(lines);
    var layer = (_e = patch.layer) !== null && _e !== void 0 ? _e : '0';
    var height = Number(patch.height) > 0 ? Number(patch.height) : 2.5;
    var x = Number(patch.position.x);
    var y = Number(patch.position.y);
    var z = Number((_f = patch.position.z) !== null && _f !== void 0 ? _f : 0);
    var entityType = patch.entityType === 'MTEXT' ? 'MTEXT' : 'TEXT';
    var ownerHandle = (_h = (_g = blockTarget === null || blockTarget === void 0 ? void 0 : blockTarget.ownerHandle) !== null && _g !== void 0 ? _g : findModelSpaceBlockRecordHandle(lines)) !== null && _h !== void 0 ? _h : '0';
    var attachmentPoint = Number(patch.attachmentPoint);
    var record = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
        '0', entityType,
        '5', handle,
        '330', ownerHandle,
        '100', 'AcDbEntity',
        '8', layer,
        '100', entityType === 'MTEXT' ? 'AcDbMText' : 'AcDbText',
        '10', formatNumber(x),
        '20', formatNumber(y),
        '30', formatNumber(z),
        '40', formatNumber(height)
    ], __read((patch.styleName ? ['7', patch.styleName] : [])), false), __read((entityType === 'MTEXT'
        ? ['41', formatNumber(Number(patch.width) > 0 ? Number(patch.width) : 0)]
        : Number(patch.widthFactor) > 0
            ? ['41', formatNumber(Number(patch.widthFactor))]
            : [])), false), __read((entityType === 'MTEXT' && attachmentPoint >= 1 && attachmentPoint <= 9
        ? ['71', String(Math.trunc(attachmentPoint))]
        : [])), false), __read((entityType === 'MTEXT' && Number.isFinite(patch.lineSpacingFactor) && Number(patch.lineSpacingFactor) > 0
        ? ['44', formatNumber(Number(patch.lineSpacingFactor))]
        : [])), false), __read(textValuePairs(String((_j = patch.value) !== null && _j !== void 0 ? _j : ''), entityType === 'MTEXT')), false), __read((entityType === 'TEXT' && patch.middleCenter ? [
        '72', '1', '11', formatNumber(x), '21', formatNumber(y), '31', formatNumber(z)
    ] : [])), false), __read((entityType === 'TEXT' ? __spreadArray(['100', 'AcDbText'], __read((patch.middleCenter ? ['73', '2'] : [])), false) : [])), false);
    lines.splice.apply(lines, __spreadArray([insertAt, 0], __read(record), false));
    advanceHandseed(lines, handle);
}
function appendCircleEntity(lines, patch) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var radius = Number(patch.radius);
    var x = Number(patch.position.x);
    var y = Number(patch.position.y);
    var z = Number((_a = patch.position.z) !== null && _a !== void 0 ? _a : 0);
    if (![radius, x, y, z].every(Number.isFinite) || radius <= 0)
        return;
    var blockName = (_b = patch.blockName) === null || _b === void 0 ? void 0 : _b.trim();
    var blockHandle = (_c = patch.blockHandle) === null || _c === void 0 ? void 0 : _c.trim();
    var blockTarget = blockName || blockHandle ? findBlockInsertTarget(lines, blockName, blockHandle) : undefined;
    var insertAt = (_d = blockTarget === null || blockTarget === void 0 ? void 0 : blockTarget.insertAt) !== null && _d !== void 0 ? _d : (function () {
        var entitiesEnd = findSectionEnd(lines, 'ENTITIES');
        return entitiesEnd < 0 ? lines.length : entitiesEnd;
    })();
    var handle = ((_e = patch.handle) === null || _e === void 0 ? void 0 : _e.trim().toUpperCase()) || nextHandle(lines);
    var ownerHandle = (_g = (_f = blockTarget === null || blockTarget === void 0 ? void 0 : blockTarget.ownerHandle) !== null && _f !== void 0 ? _f : findModelSpaceBlockRecordHandle(lines)) !== null && _g !== void 0 ? _g : '0';
    var record = [
        '0', 'CIRCLE',
        '5', handle,
        '330', ownerHandle,
        '100', 'AcDbEntity',
        '8',
        (_h = patch.layer) !== null && _h !== void 0 ? _h : '0',
        '100', 'AcDbCircle',
        '10', formatNumber(x),
        '20', formatNumber(y),
        '30', formatNumber(z),
        '40', formatNumber(radius)
    ];
    lines.splice.apply(lines, __spreadArray([insertAt, 0], __read(record), false));
    advanceHandseed(lines, handle);
}
function assertCleanBubbleSource(lines, prefix) {
    var _a;
    if (!prefix.trim())
        throw new Error('BUBBLE_SOURCE_PREFIX_EMPTY');
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (lines[i].trim() !== '0' || !['BLOCK', 'BLOCK_RECORD'].includes(lines[i + 1].trim()))
            continue;
        var end = findNextRecordStart(lines, i + 2, lines.length);
        var name_2 = (_a = findPairValue(lines, i + 2, end, '2')) !== null && _a !== void 0 ? _a : '';
        if (name_2.toUpperCase().startsWith(prefix.toUpperCase())) {
            // Existing numbered drawings are outside the clean-input contract.
            // Never delete source blocks/dictionaries or fall back to full serialization.
            throw new Error("BUBBLE_SOURCE_ALREADY_NUMBERED: ".concat(name_2));
        }
    }
}
/** Add only the six records needed by a bubble; keep original CAD objects intact. */
function appendBubbleBlock(lines, patch) {
    var blockName = patch.blockName, number = patch.number, radius = patch.radius, textHeight = patch.textHeight, layer = patch.layer, color = patch.color;
    var _a = patch.position, x = _a.x, y = _a.y, _b = _a.z, z = _b === void 0 ? 0 : _b;
    if (!blockName || /[\r\n]/.test(blockName + layer) || !Number.isInteger(number) || number <= 0 ||
        ![x, y, z, radius, textHeight, color].every(Number.isFinite) || radius <= 0 || textHeight <= 0 ||
        !Number.isInteger(color) || color < 0 || color > 256)
        throw new Error('BUBBLE_PATCH_INVALID');
    var owner = findModelSpaceBlockRecordHandle(lines);
    var tableStart = -1;
    var tableEnd = -1;
    var tableHandle;
    var countIndex = -1;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (lines[i].trim() !== '0')
            continue;
        var end_1 = findNextRecordStart(lines, i + 2, lines.length);
        var type = lines[i + 1].trim();
        var name_3 = findPairValue(lines, i + 2, end_1, '2');
        if ((type === 'BLOCK_RECORD' || type === 'BLOCK') && (name_3 === null || name_3 === void 0 ? void 0 : name_3.toUpperCase()) === blockName.toUpperCase()) {
            throw new Error("BUBBLE_BLOCK_COLLISION: ".concat(blockName));
        }
        if (type === 'TABLE' && name_3 === 'BLOCK_RECORD') {
            tableStart = i;
            tableHandle = findPairValue(lines, i + 2, end_1, '5');
            for (var j = i + 2; j < end_1; j += 2)
                if (lines[j].trim() === '70')
                    countIndex = j + 1;
        }
        if (tableStart >= 0 && tableEnd < 0 && type === 'ENDTAB')
            tableEnd = i;
    }
    if (!owner || !tableHandle || tableEnd < 0 || countIndex < 0 ||
        findSectionEnd(lines, 'BLOCKS') < 0 || findSectionEnd(lines, 'ENTITIES') < 0) {
        throw new Error('BUBBLE_SOURCE_STRUCTURE_MISSING');
    }
    var first = Number.parseInt(nextHandle(lines), 16);
    var _c = __read(Array.from({ length: 6 }, function (_, i) { return (first + i).toString(16).toUpperCase(); }), 6), record = _c[0], begin = _c[1], circle = _c[2], text = _c[3], end = _c[4], insert = _c[5];
    var entity = function (type, handle, parent) { return [
        '0', type, '5', handle, '330', parent, '100', 'AcDbEntity', '8', layer, '62', String(color)
    ]; };
    var origin = ['10', '0', '20', '0', '30', '0'];
    lines[countIndex] = String(Number(lines[countIndex]) + 1);
    lines.splice(tableEnd, 0, '0', 'BLOCK_RECORD', '5', record, '330', tableHandle, '100', 'AcDbSymbolTableRecord', '100', 'AcDbBlockTableRecord', '2', blockName, '70', '0', '280', '1', '281', '0');
    lines.splice.apply(lines, __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([findSectionEnd(lines, 'BLOCKS'), 0], __read(entity('BLOCK', begin, record)), false), ['100', 'AcDbBlockBegin', '2', blockName, '70', '0'], false), __read(origin), false), ['3', blockName, '1', ''], false), __read(entity('CIRCLE', circle, record)), false), ['100', 'AcDbCircle'], false), __read(origin), false), ['40', formatNumber(radius)], false), __read(entity('MTEXT', text, record)), false), ['100', 'AcDbMText'], false), __read(origin), false), ['40', formatNumber(textHeight), '41', formatNumber(radius * 2), '71', '5', '72', '1', '1', String(number)], false), __read(entity('ENDBLK', end, record)), false), ['100', 'AcDbBlockEnd'], false));
    lines.splice.apply(lines, __spreadArray(__spreadArray([findSectionEnd(lines, 'ENTITIES'), 0], __read(entity('INSERT', insert, owner)), false), ['100', 'AcDbBlockReference', '2', blockName,
        '10', formatNumber(x), '20', formatNumber(y), '30', formatNumber(z),
        '41', '1', '42', '1', '43', '1', '50', '0'], false));
    advanceHandseed(lines, insert);
}
function findModelSpaceBlockRecordHandle(lines) {
    var _a, _b, _c, _d;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'BLOCK_RECORD')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var name_4 = (_c = findPairValue(lines, i + 2, recordEnd, '2')) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase();
        if (name_4 !== '*MODEL_SPACE')
            continue;
        return (_d = findPairValue(lines, i + 2, recordEnd, '5')) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase();
    }
    return undefined;
}
function advanceHandseed(lines, insertedHandle) {
    var _a, _b, _c, _d, _e;
    var inserted = Number.parseInt(insertedHandle, 16);
    if (!Number.isFinite(inserted))
        return;
    for (var i = 0; i < lines.length - 3; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '9' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== '$HANDSEED')
            continue;
        if (((_c = lines[i + 2]) === null || _c === void 0 ? void 0 : _c.trim()) !== '5')
            return;
        var current = Number.parseInt((_e = (_d = lines[i + 3]) === null || _d === void 0 ? void 0 : _d.trim()) !== null && _e !== void 0 ? _e : '', 16);
        if (!Number.isFinite(current) || current <= inserted) {
            lines[i + 3] = (inserted + 1).toString(16).toUpperCase();
        }
        return;
    }
}
function findBlockInsertTarget(lines, blockName, blockHandle) {
    var _a, _b, _c, _d, _e, _f, _g;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'BLOCK')
            continue;
        var headerEnd = findNextRecordStart(lines, i + 2, lines.length);
        var name_5 = (_c = findPairValue(lines, i + 2, headerEnd, '2')) === null || _c === void 0 ? void 0 : _c.trim();
        var ownerHandle = ((_d = findPairValue(lines, i + 2, headerEnd, '5')) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase()) || '0';
        var blockRecordHandle = ((_e = findPairValue(lines, i + 2, headerEnd, '330')) === null || _e === void 0 ? void 0 : _e.trim().toUpperCase()) || '';
        var matchesHandle = !!blockHandle && (ownerHandle === blockHandle.toUpperCase() || blockRecordHandle === blockHandle.toUpperCase());
        var matchesName = !!blockName && !!name_5 && (name_5 === blockName || name_5.toUpperCase() === blockName.toUpperCase());
        if (!matchesHandle && !matchesName)
            continue;
        for (var j = headerEnd; j < lines.length - 1; j += 2) {
            if (((_f = lines[j]) === null || _f === void 0 ? void 0 : _f.trim()) === '0' && ((_g = lines[j + 1]) === null || _g === void 0 ? void 0 : _g.trim().toUpperCase()) === 'ENDBLK') {
                return { insertAt: j, ownerHandle: ownerHandle };
            }
        }
        return undefined;
    }
    return undefined;
}
function deleteEntityByHandle(lines, handle, expectedType) {
    var _a, _b, _c;
    var normalizedHandle = handle.trim().toUpperCase();
    if (!normalizedHandle)
        return;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0')
            continue;
        var type = (_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase();
        if (expectedType && type !== expectedType)
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var recordHandle = (_c = findPairValue(lines, i + 2, recordEnd, '5')) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase();
        if (recordHandle !== normalizedHandle)
            continue;
        lines.splice(i, recordEnd - i);
        return;
    }
}
function textValuePairs(value, mtext) {
    // Literal line breaks cannot occur in a DXF group value. MTEXT uses \\P.
    var normalized = value.replace(/\r\n?|\n/g, mtext ? '\\P' : ' ');
    if (!mtext)
        return ['1', normalized];
    var pairs = [];
    var offset = 0;
    while (normalized.length - offset > 250) {
        pairs.push('3', normalized.slice(offset, offset + 250));
        offset += 250;
    }
    pairs.push('1', normalized.slice(offset));
    return pairs;
}
function replaceTextValue(lines, start, end, value, replaceMTextChunks) {
    var _a, _b, _c;
    if (replaceMTextChunks === void 0) { replaceMTextChunks = false; }
    if (replaceMTextChunks) {
        var textPairs = [];
        for (var i = start; i < end - 1; i += 2) {
            var code = (_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim();
            if (code === '1' || code === '3')
                textPairs.push(i);
        }
        if (textPairs.length) {
            var insertAt = textPairs[0];
            for (var i = textPairs.length - 1; i >= 0; i -= 1) {
                lines.splice(textPairs[i], 2);
            }
            lines.splice.apply(lines, __spreadArray([insertAt, 0], __read(textValuePairs(value, true)), false));
            return;
        }
    }
    for (var i = start; i < end - 1; i += 2) {
        var code = (_b = lines[i]) === null || _b === void 0 ? void 0 : _b.trim();
        if (code === '1') {
            lines[i + 1] = value.replace(/\r\n?|\n/g, replaceMTextChunks ? '\\P' : ' ');
            return;
        }
    }
    var sawTextCode = false;
    for (var i = end - 2; i >= start; i -= 2) {
        if (((_c = lines[i]) === null || _c === void 0 ? void 0 : _c.trim()) === '3') {
            lines[i + 1] = sawTextCode ? '' : value;
            sawTextCode = true;
        }
    }
    if (sawTextCode)
        return;
    lines.splice(end, 0, '1', value);
}
function readTextValue(lines, start, end) {
    var _a, _b;
    var parts = [];
    for (var i = start; i < end - 1; i += 2) {
        var code = (_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim();
        if (code === '1' || code === '3') {
            var value = (_b = lines[i + 1]) !== null && _b !== void 0 ? _b : '';
            if (value)
                parts.push(value);
        }
    }
    return parts.join('');
}
function findNextRecordStart(lines, start, end) {
    var _a;
    for (var i = start; i < end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0')
            return i;
    }
    return end;
}
function findPairValue(lines, start, end, code) {
    var _a;
    for (var i = start; i < end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === code)
            return lines[i + 1];
    }
    return undefined;
}
function findSectionEnd(lines, sectionName) {
    var _a, _b, _c, _d, _e, _f;
    for (var i = 0; i < lines.length - 3; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0' &&
            ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) === 'SECTION' &&
            ((_c = lines[i + 2]) === null || _c === void 0 ? void 0 : _c.trim()) === '2' &&
            ((_d = lines[i + 3]) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase()) === sectionName.toUpperCase()) {
            for (var j = i + 4; j < lines.length - 1; j += 2) {
                if (((_e = lines[j]) === null || _e === void 0 ? void 0 : _e.trim()) === '0' && ((_f = lines[j + 1]) === null || _f === void 0 ? void 0 : _f.trim().toUpperCase()) === 'ENDSEC') {
                    return j;
                }
            }
            return lines.length;
        }
    }
    return -1;
}
function nextHandle(lines) {
    var _a, _b;
    var max = 0;
    for (var i = 0; i < lines.length - 1; i += 2) {
        var code = (_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim();
        if (code !== '5' && code !== '105')
            continue;
        var value = (_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim();
        if (!/^[0-9a-f]+$/i.test(value))
            continue;
        max = Math.max(max, Number.parseInt(value, 16));
    }
    return Math.max(1, max + 1).toString(16).toUpperCase();
}
/** Shared by persisted cleanup and its live-preview counterpart. */
export function acapNormalizeDxfTextForMatch(value) {
    return value
        .replace(/\\P/g, ' ')
        .replace(/\{\\[^;]+;/g, '')
        .replace(/[{}]/g, '')
        .replace(/\\[A-Za-z][^;]*;?/g, '')
        .replace(/[\\_*\s]/g, '')
        .toLowerCase();
}
function formatNumber(value) {
    if (!Number.isFinite(value))
        return '0';
    return String(Math.round(value * 1e6) / 1e6);
}
//# sourceMappingURL=AcApDxfIncrementalPatcher.js.map