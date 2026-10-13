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
export var ACAP_AUTOCAD_2010_DXF_VERSION = 'AC1024';
var AUTOCAD_2010_UNSTABLE_HEADER_VARS = new Set([
    '$CETRANSPARENCY',
    '$CMLEADERSTYLE',
    '$HPBACKGROUNDCOLOR',
    '$HPCOLOR',
    '$HPLAYER',
    '$HPTRANSPARENCY'
]);
var AUTOCAD_2010_LINEWEIGHTS = [
    -3, -2, -1, 0, 5, 9, 13, 15, 18, 20, 25, 30, 35, 40, 50, 53, 60, 70,
    80, 90, 100, 106, 120, 140, 158, 200, 211
];
var AUTOCAD_2010_LINEWEIGHT_SET = new Set(AUTOCAD_2010_LINEWEIGHTS);
/**
 * Track A helper: `dxfOut` then `acapNormalizeDxfForAutoCad2010`.
 * Raw `database.dxfOut` alone is not always ODA-readable (HANDSEED / dictionaries).
 */
export function acapDxfOutForAutoCad2010(
// Loose typing: data-model AcDbDatabase.dxfOut overload is wider than we need.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
database, options) {
    if (options === void 0) { options = { preserveAcadTables: true }; }
    return acapNormalizeDxfForAutoCad2010(database.dxfOut(undefined, 6, ACAP_AUTOCAD_2010_DXF_VERSION), options);
}
export function acapNormalizeDxfForAutoCad2010(dxfContent, options) {
    var _a, _b, _c;
    if (options === void 0) { options = { preserveAcadTables: true }; }
    var isBinary = typeof dxfContent !== 'string';
    var source = isBinary ? new TextDecoder().decode(dxfContent) : dxfContent;
    var eol = source.includes('\r\n') ? '\r\n' : '\n';
    var lines = source.split(/\r?\n/);
    var headerStart = findHeaderStart(lines);
    if (headerStart < 0)
        return dxfContent;
    var headerEnd = findHeaderEnd(lines, headerStart);
    if (headerEnd < 0)
        return dxfContent;
    var result = [];
    for (var i = 0; i < lines.length; i++) {
        if (i > headerStart && i < headerEnd && isHeaderVarStart(lines, i)) {
            var varName = normalizeHeaderVarName(lines[i + 1]);
            if (AUTOCAD_2010_UNSTABLE_HEADER_VARS.has(varName)) {
                i = skipHeaderVarValue(lines, i + 2) - 1;
                continue;
            }
            if (varName === '$LWDISPLAY' && ((_a = lines[i + 2]) === null || _a === void 0 ? void 0 : _a.trim()) === '70') {
                result.push(lines[i], lines[i + 1], '290');
                if (i + 3 < lines.length) {
                    result.push(lines[i + 3]);
                    i += 3;
                    continue;
                }
            }
            if (varName === '$CECOLOR' &&
                ((_b = lines[i + 2]) === null || _b === void 0 ? void 0 : _b.trim()) === '62' &&
                ((_c = lines[i + 3]) === null || _c === void 0 ? void 0 : _c.trim()) === '0') {
                result.push(lines[i], lines[i + 1], lines[i + 2], '256');
                i += 3;
                continue;
            }
        }
        result.push(lines[i]);
    }
    var normalizedHeaderEnd = findHeaderEnd(result, headerStart);
    ensureLayerPlotStyleNames(result, headerStart, normalizedHeaderEnd);
    ensureDimStyleTableSubclass(result);
    ensureSymbolTableSubclass(result, 'STYLE', 'AcDbSymbolTable');
    normalizeTextStyleFonts(result);
    if (!options.preserveAcadTables) {
        removeRecordsByType(result, 'ACAD_TABLE');
    }
    normalizeLineweights(result);
    normalizeLinetypeShapeFlags(result);
    normalizeTextStyleNames(result);
    normalizeTextEntities(result);
    normalizeDimensionEntities(result);
    removeDanglingBlockInsertReferences(result);
    ensureBlockRecordFirstEntityReferences(result);
    wrapBlockRecordExtensionDictionaries(result);
    normalizeHatchSeedPoints(result);
    removeLeaderEntities(result);
    ensureGroupDictionary(result, headerStart, normalizedHeaderEnd);
    ensureNamedObjectsDictionary(result, headerStart, normalizedHeaderEnd);
    normalizeObjectOwners(result);
    normalizeLayoutViewportReferences(result);
    normalizeViewportAmbientLightColors(result);
    normalizeInvalidTransparencyValues(result);
    updateHandseed(result, headerStart, normalizedHeaderEnd);
    var normalized = result.join(eol);
    return isBinary ? new TextEncoder().encode(normalized) : normalized;
}
function findHeaderStart(lines) {
    for (var i = 0; i < lines.length - 1; i++) {
        if (lines[i].trim() === '2' && lines[i + 1].trim().toUpperCase() === 'HEADER') {
            return i + 1;
        }
    }
    return -1;
}
function findHeaderEnd(lines, start) {
    for (var i = start + 1; i < lines.length - 1; i += 2) {
        if (lines[i].trim() === '0' && lines[i + 1].trim().toUpperCase() === 'ENDSEC') {
            return i;
        }
    }
    return -1;
}
function isHeaderVarStart(lines, index) {
    var _a;
    return ((_a = lines[index]) === null || _a === void 0 ? void 0 : _a.trim()) === '9' && !!lines[index + 1];
}
function normalizeHeaderVarName(value) {
    return (value !== null && value !== void 0 ? value : '').trim().toUpperCase();
}
function skipHeaderVarValue(lines, firstValueIndex) {
    var _a;
    var index = firstValueIndex;
    while (index < lines.length) {
        var code = (_a = lines[index]) === null || _a === void 0 ? void 0 : _a.trim();
        if (code === '0' || code === '9')
            break;
        index += 2;
    }
    return index;
}
function updateHandseed(lines, headerStart, headerEnd) {
    var _a;
    var nextHandle = findNextHandle(lines, headerStart, headerEnd);
    if (!nextHandle)
        return;
    for (var i = headerStart + 1; i < headerEnd - 2; i++) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '9' &&
            normalizeHeaderVarName(lines[i + 1]) === '$HANDSEED') {
            lines[i + 2] = '5';
            lines[i + 3] = nextHandle;
            return;
        }
    }
}
function findNextHandle(lines, headerStart, headerEnd) {
    var _a, _b;
    var maxHandle = 0;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (i > headerStart && i < headerEnd)
            continue;
        var code = (_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim();
        if (code !== '5' && code !== '105')
            continue;
        var handleValue = (_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim();
        if (!handleValue || !/^[0-9a-f]+$/i.test(handleValue))
            continue;
        var numericHandle = Number.parseInt(handleValue, 16);
        if (Number.isFinite(numericHandle)) {
            maxHandle = Math.max(maxHandle, numericHandle);
        }
    }
    if (maxHandle <= 0)
        return undefined;
    return Math.trunc(maxHandle + 1).toString(16).toUpperCase();
}
function ensureLayerPlotStyleNames(lines, headerStart, headerEnd) {
    var e_1, _a;
    var _b, _c, _d, _e;
    var layerRanges = findLayerRecordRanges(lines);
    if (!layerRanges.length)
        return;
    var plotStyleHandle = (_b = findExistingPlotStyleNameHandle(lines)) !== null && _b !== void 0 ? _b : createDefaultPlotStyleNameObjects(lines, headerStart, headerEnd);
    if (!plotStyleHandle)
        return;
    try {
        for (var _f = __values(__spreadArray([], __read(layerRanges), false).reverse()), _g = _f.next(); !_g.done; _g = _f.next()) {
            var range = _g.value;
            if (hasGroupCode(lines, range.start, range.end, '390'))
                continue;
            var insertAt = (_d = (_c = findPairIndex(lines, range.start, range.end, '370')) !== null && _c !== void 0 ? _c : findPairIndex(lines, range.start, range.end, '440')) !== null && _d !== void 0 ? _d : range.end;
            var offset = ((_e = lines[insertAt]) === null || _e === void 0 ? void 0 : _e.trim()) === '370' ? 2 : 0;
            lines.splice(insertAt + offset, 0, '390', plotStyleHandle);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (_g && !_g.done && (_a = _f.return)) _a.call(_f);
        }
        finally { if (e_1) throw e_1.error; }
    }
}
function findLayerRecordRanges(lines) {
    var _a, _b;
    var table = findNamedTableRange(lines, 'LAYER');
    if (!table)
        return [];
    var ranges = [];
    for (var i = table.start; i < table.end - 1; i++) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'LAYER') {
            continue;
        }
        ranges.push({
            start: i,
            end: findNextRecordStart(lines, i + 2, table.end)
        });
    }
    return ranges;
}
function findNamedTableRange(lines, tableName) {
    var _a, _b, _c, _d;
    for (var i = 0; i < lines.length - 3; i++) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'TABLE') {
            continue;
        }
        var headerEnd = Math.min(i + 24, lines.length - 1);
        for (var j = i + 2; j < headerEnd; j++) {
            if (((_c = lines[j]) === null || _c === void 0 ? void 0 : _c.trim()) === '2' &&
                ((_d = lines[j + 1]) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase()) === tableName) {
                return {
                    start: i + 2,
                    end: findEndtab(lines, i + 2)
                };
            }
        }
    }
    return undefined;
}
function findEndtab(lines, start) {
    var _a, _b;
    for (var i = start; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0' && ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) === 'ENDTAB') {
            return i;
        }
    }
    return lines.length;
}
function findNextRecordStart(lines, start, end) {
    var _a;
    for (var i = start; i < end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0')
            return i;
    }
    return end;
}
function hasGroupCode(lines, start, end, groupCode) {
    return findPairIndex(lines, start, end, groupCode) !== undefined;
}
function findPairIndex(lines, start, end, groupCode) {
    var _a;
    for (var i = start; i < end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === groupCode)
            return i;
    }
    return undefined;
}
function findExistingPlotStyleNameHandle(lines) {
    var _a, _b, _c, _d;
    var plotStyleDictionary = findDictionaryEntryHandle(lines, 'ACAD_PLOTSTYLENAME');
    if (!plotStyleDictionary)
        return undefined;
    var dictionaryRange = findObjectRangeByHandle(lines, plotStyleDictionary);
    if (!dictionaryRange)
        return undefined;
    for (var i = dictionaryRange.start; i < dictionaryRange.end - 1; i++) {
        var code = (_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim();
        var value = (_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim();
        if (code === '340' && value)
            return value;
        if (code === '3' && (value === null || value === void 0 ? void 0 : value.toUpperCase()) === 'NORMAL') {
            var handleCode = (_c = lines[i + 2]) === null || _c === void 0 ? void 0 : _c.trim();
            var handleValue = (_d = lines[i + 3]) === null || _d === void 0 ? void 0 : _d.trim();
            if (handleCode === '350' && handleValue)
                return handleValue;
        }
    }
    return undefined;
}
function findDictionaryEntryHandle(lines, entryName) {
    var _a, _b, _c, _d;
    var normalizedEntryName = entryName.toUpperCase();
    for (var i = 0; i < lines.length - 3; i++) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '3' &&
            ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) === normalizedEntryName &&
            ((_c = lines[i + 2]) === null || _c === void 0 ? void 0 : _c.trim()) === '350') {
            return (_d = lines[i + 3]) === null || _d === void 0 ? void 0 : _d.trim();
        }
    }
    return undefined;
}
function findObjectRangeByHandle(lines, handle) {
    var _a, _b, _c;
    var normalizedHandle = handle.toUpperCase();
    for (var i = 0; i < lines.length - 3; i++) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0' &&
            ((_b = lines[i + 2]) === null || _b === void 0 ? void 0 : _b.trim()) === '5' &&
            ((_c = lines[i + 3]) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase()) === normalizedHandle) {
            return {
                start: i,
                end: findNextRecordStart(lines, i + 4, lines.length)
            };
        }
    }
    return undefined;
}
function createDefaultPlotStyleNameObjects(lines, headerStart, headerEnd) {
    var objectsSection = findSectionRange(lines, 'OBJECTS');
    if (!objectsSection)
        return undefined;
    var rootDictionary = findFirstObjectInRange(lines, objectsSection.start + 4, objectsSection.end);
    if (!rootDictionary)
        return undefined;
    var dictionaryHandle = findNextHandle(lines, headerStart, headerEnd);
    if (!dictionaryHandle)
        return undefined;
    var plotStyleHandle = incrementHandle(dictionaryHandle);
    lines.splice(rootDictionary.end, 0, '3', 'ACAD_PLOTSTYLENAME', '350', dictionaryHandle);
    var objectsEnd = findSectionEnd(lines, objectsSection.start);
    lines.splice(objectsEnd, 0, '0', 'ACDBDICTIONARYWDFLT', '5', dictionaryHandle, '330', rootDictionary.handle, '100', 'AcDbDictionary', '280', '0', '281', '1', '3', 'Normal', '350', plotStyleHandle, '100', 'AcDbDictionaryWithDefault', '340', plotStyleHandle, '0', 'ACDBPLACEHOLDER', '5', plotStyleHandle, '102', '{ACAD_REACTORS', '330', dictionaryHandle, '102', '}', '330', dictionaryHandle);
    return plotStyleHandle;
}
function ensureNamedObjectsDictionary(lines, headerStart, headerEnd) {
    var _a;
    if (findDictionaryEntryHandle(lines, 'ACAD_NAMEDOBJECTS'))
        return;
    var objectsSection = findSectionRange(lines, 'OBJECTS');
    if (!objectsSection)
        return;
    var rootDictionary = findFirstObjectInRange(lines, objectsSection.start + 4, objectsSection.end);
    if (!rootDictionary)
        return;
    var dictionaryHandle = incrementHandle((_a = findNextHandle(lines, headerStart, headerEnd)) !== null && _a !== void 0 ? _a : '0');
    lines.splice(rootDictionary.end, 0, '3', 'ACAD_NAMEDOBJECTS', '350', dictionaryHandle);
    var objectsEnd = findSectionEnd(lines, objectsSection.start);
    lines.splice(objectsEnd, 0, '0', 'DICTIONARY', '5', dictionaryHandle, '330', rootDictionary.handle, '100', 'AcDbDictionary', '280', '1', '281', '1');
}
function ensureGroupDictionary(lines, headerStart, headerEnd) {
    if (findDictionaryEntryHandle(lines, 'ACAD_GROUP'))
        return;
    var objectsSection = findSectionRange(lines, 'OBJECTS');
    if (!objectsSection)
        return;
    var rootDictionary = findFirstObjectInRange(lines, objectsSection.start + 4, objectsSection.end);
    if (!rootDictionary)
        return;
    var dictionaryHandle = findNextHandle(lines, headerStart, headerEnd);
    if (!dictionaryHandle)
        return;
    lines.splice(rootDictionary.end, 0, '3', 'ACAD_GROUP', '350', dictionaryHandle);
    var objectsEnd = findSectionEnd(lines, objectsSection.start);
    lines.splice(objectsEnd, 0, '0', 'DICTIONARY', '5', dictionaryHandle, '330', rootDictionary.handle, '100', 'AcDbDictionary', '280', '0', '281', '1');
}
function findSectionRange(lines, sectionName) {
    var _a, _b, _c, _d;
    var normalizedSectionName = sectionName.toUpperCase();
    for (var i = 0; i < lines.length - 3; i++) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0' &&
            ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) === 'SECTION' &&
            ((_c = lines[i + 2]) === null || _c === void 0 ? void 0 : _c.trim()) === '2' &&
            ((_d = lines[i + 3]) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase()) === normalizedSectionName) {
            return {
                start: i,
                end: findSectionEnd(lines, i + 4)
            };
        }
    }
    return undefined;
}
function findSectionEnd(lines, start) {
    var _a, _b;
    for (var i = start; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0' && ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) === 'ENDSEC') {
            return i;
        }
    }
    return lines.length;
}
function findFirstObjectInRange(lines, start, end) {
    var _a, _b, _c;
    for (var i = start; i < end - 3; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0')
            continue;
        var handleCodeIndex = i + 2;
        if (((_b = lines[handleCodeIndex]) === null || _b === void 0 ? void 0 : _b.trim()) !== '5')
            continue;
        var handle = (_c = lines[handleCodeIndex + 1]) === null || _c === void 0 ? void 0 : _c.trim();
        if (!handle)
            continue;
        return {
            start: i,
            end: findNextRecordStart(lines, i + 4, end),
            handle: handle
        };
    }
    return undefined;
}
function incrementHandle(handle) {
    return (Number.parseInt(handle, 16) + 1).toString(16).toUpperCase();
}
function ensureSymbolTableSubclass(lines, tableName, subclassName) {
    var _a, _b;
    var table = findNamedTableRange(lines, tableName);
    if (!table)
        return;
    var firstRecordStart = findNextRecordStart(lines, table.start + 2, table.end);
    for (var i = table.start; i < firstRecordStart - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '100' && ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim()) === subclassName) {
            return;
        }
    }
    var flagsIndex = findPairIndex(lines, table.start, firstRecordStart, '70');
    var insertAt = flagsIndex === undefined ? firstRecordStart : flagsIndex;
    lines.splice(insertAt, 0, '100', subclassName);
}
function ensureDimStyleTableSubclass(lines) {
    var _a, _b;
    var table = findNamedTableRange(lines, 'DIMSTYLE');
    if (!table)
        return;
    var firstRecordStart = findNextRecordStart(lines, table.start + 2, table.end);
    for (var i = table.start; i < firstRecordStart - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '100' &&
            ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim()) === 'AcDbDimStyleTable') {
            return;
        }
    }
    var flagsIndex = findPairIndex(lines, table.start, firstRecordStart, '70');
    var insertAt = flagsIndex === undefined ? firstRecordStart : flagsIndex + 2;
    lines.splice(insertAt, 0, '100', 'AcDbDimStyleTable');
}
function normalizeTextStyleFonts(lines) {
    var e_2, _a, e_3, _b;
    var _c, _d, _e, _f, _g, _h, _j, _k, _l;
    var table = findNamedTableRange(lines, 'STYLE');
    if (!table)
        return;
    var styleRanges = [];
    for (var i = table.start; i < table.end - 1; i++) {
        if (((_c = lines[i]) === null || _c === void 0 ? void 0 : _c.trim()) !== '0' || ((_d = lines[i + 1]) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase()) !== 'STYLE')
            continue;
        styleRanges.push({
            start: i,
            end: findNextRecordStart(lines, i + 2, table.end)
        });
    }
    var usedNames = new Set();
    try {
        for (var styleRanges_1 = __values(styleRanges), styleRanges_1_1 = styleRanges_1.next(); !styleRanges_1_1.done; styleRanges_1_1 = styleRanges_1.next()) {
            var range = styleRanges_1_1.value;
            var nameIndex = findPairIndex(lines, range.start + 2, range.end, '2');
            var name_1 = nameIndex === undefined ? '' : (_e = lines[nameIndex + 1]) === null || _e === void 0 ? void 0 : _e.trim();
            if (name_1 && name_1 !== '0')
                usedNames.add(name_1);
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (styleRanges_1_1 && !styleRanges_1_1.done && (_a = styleRanges_1.return)) _a.call(styleRanges_1);
        }
        finally { if (e_2) throw e_2.error; }
    }
    try {
        for (var _m = __values(styleRanges.reverse()), _o = _m.next(); !_o.done; _o = _m.next()) {
            var range = _o.value;
            var styleEnd = range.end;
            var nameIndex = findPairIndex(lines, range.start + 2, styleEnd, '2');
            var styleName = nameIndex === undefined ? '' : (_f = lines[nameIndex + 1]) === null || _f === void 0 ? void 0 : _f.trim();
            var primaryFontIndex = findPairIndex(lines, range.start + 2, styleEnd, '3');
            var primaryFont = primaryFontIndex === undefined ? undefined : (_g = lines[primaryFontIndex + 1]) === null || _g === void 0 ? void 0 : _g.trim();
            var flagsIndex = findPairIndex(lines, range.start + 2, styleEnd, '70');
            var styleFlags = flagsIndex === undefined ? 0 : Number((_j = (_h = lines[flagsIndex + 1]) === null || _h === void 0 ? void 0 : _h.trim()) !== null && _j !== void 0 ? _j : 0);
            var isShapeStyle = (styleFlags & 1) === 1;
            if (styleName.toUpperCase() === 'STANDARD' && primaryFontIndex !== undefined) {
                var fontName = String((_l = (_k = lines[primaryFontIndex + 1]) === null || _k === void 0 ? void 0 : _k.trim()) !== null && _l !== void 0 ? _l : '').toUpperCase();
                if (fontName === 'STANDARD' || fontName === 'TXT' || fontName === 'TXT.SHX' || fontName === 'SIMPLEX') {
                    lines[primaryFontIndex + 1] = 'romans';
                    if (findPairIndex(lines, range.start + 2, styleEnd, '4') === undefined) {
                        lines.splice(primaryFontIndex + 2, 0, '4', 'hztxt.shx');
                        styleEnd += 2;
                    }
                }
            }
            if ((!styleName || styleName === '0') && nameIndex !== undefined) {
                if (isShapeStyle) {
                    lines[nameIndex + 1] = '';
                }
                else {
                    var fontStem = String(primaryFont !== null && primaryFont !== void 0 ? primaryFont : 'style').replace(/\.shx$/i, '').replace(/[^A-Za-z0-9_]/g, '');
                    var nextName = fontStem || 'STYLE';
                    var suffix = 1;
                    while (usedNames.has(nextName)) {
                        suffix += 1;
                        nextName = "".concat(fontStem, "_").concat(suffix);
                    }
                    lines[nameIndex + 1] = nextName;
                    usedNames.add(nextName);
                }
            }
            var hasXdataFont = hasAcadFontXData(lines, range.start + 2, styleEnd);
            if (primaryFontIndex === undefined) {
                if (!hasXdataFont) {
                    lines.splice(styleEnd, 0, '3', 'txt.shx');
                    styleEnd += 2;
                }
            }
            else if (!primaryFont || primaryFont === '0') {
                if (!hasXdataFont) {
                    lines[primaryFontIndex + 1] = 'txt.shx';
                }
            }
            removeInvalidBigFontFile(lines, range.start + 2, styleEnd);
        }
    }
    catch (e_3_1) { e_3 = { error: e_3_1 }; }
    finally {
        try {
            if (_o && !_o.done && (_b = _m.return)) _b.call(_m);
        }
        finally { if (e_3) throw e_3.error; }
    }
}
function hasAcadFontXData(lines, start, end) {
    var _a, _b, _c, _d;
    for (var i = start; i < end - 3; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '1001')
            continue;
        if (((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'ACAD')
            continue;
        if (((_c = lines[i + 2]) === null || _c === void 0 ? void 0 : _c.trim()) === '1000' && ((_d = lines[i + 3]) === null || _d === void 0 ? void 0 : _d.trim())) {
            return true;
        }
    }
    return false;
}
function findRecordRanges(lines, start, end, recordType) {
    var _a, _b;
    var ranges = [];
    for (var i = start; i < end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== recordType.toUpperCase()) {
            continue;
        }
        ranges.push({
            start: i,
            end: findNextRecordStart(lines, i + 2, end)
        });
    }
    return ranges;
}
function findPairValue(lines, start, end, groupCode) {
    var _a;
    var index = findPairIndex(lines, start, end, groupCode);
    return index === undefined ? undefined : (_a = lines[index + 1]) === null || _a === void 0 ? void 0 : _a.trim();
}
function findEndblk(lines, start) {
    var _a, _b;
    for (var i = start; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0' && ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) === 'ENDBLK') {
            return i;
        }
    }
    return lines.length;
}
function removeInvalidBigFontFile(lines, start, end) {
    var _a, _b;
    for (var i = end - 2; i >= start; i -= 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '4')
            continue;
        var bigFont = (_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim();
        if (!bigFont || bigFont === '0') {
            lines.splice(i, 2);
        }
    }
}
function normalizeLineweights(lines) {
    var _a;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '370')
            continue;
        var normalizedLineweight = normalizeLineweightValue(lines[i + 1]);
        if (normalizedLineweight !== undefined) {
            lines[i + 1] = String(normalizedLineweight);
        }
    }
}
function normalizeLineweightValue(value) {
    var e_4, _a;
    var lineweight = Number((value !== null && value !== void 0 ? value : '').trim());
    if (!Number.isFinite(lineweight))
        return undefined;
    if (lineweight === -1) {
        return -3;
    }
    if (AUTOCAD_2010_LINEWEIGHT_SET.has(lineweight)) {
        return lineweight;
    }
    var bestLineweight = AUTOCAD_2010_LINEWEIGHTS[0];
    var bestDistance = Math.abs(lineweight - bestLineweight);
    try {
        for (var AUTOCAD_2010_LINEWEIGHTS_1 = __values(AUTOCAD_2010_LINEWEIGHTS), AUTOCAD_2010_LINEWEIGHTS_1_1 = AUTOCAD_2010_LINEWEIGHTS_1.next(); !AUTOCAD_2010_LINEWEIGHTS_1_1.done; AUTOCAD_2010_LINEWEIGHTS_1_1 = AUTOCAD_2010_LINEWEIGHTS_1.next()) {
            var candidate = AUTOCAD_2010_LINEWEIGHTS_1_1.value;
            var distance = Math.abs(lineweight - candidate);
            if (distance < bestDistance || (distance === bestDistance && candidate > bestLineweight)) {
                bestLineweight = candidate;
                bestDistance = distance;
            }
        }
    }
    catch (e_4_1) { e_4 = { error: e_4_1 }; }
    finally {
        try {
            if (AUTOCAD_2010_LINEWEIGHTS_1_1 && !AUTOCAD_2010_LINEWEIGHTS_1_1.done && (_a = AUTOCAD_2010_LINEWEIGHTS_1.return)) _a.call(AUTOCAD_2010_LINEWEIGHTS_1);
        }
        finally { if (e_4) throw e_4.error; }
    }
    return bestLineweight;
}
/**
 * AutoCAD 2010 rejects the short value 255 used by the web serializer for
 * several "by block/default" transparency values.  Omitting the optional
 * group is the DXF-compatible way to retain the default opaque appearance.
 */
function wrapBlockRecordExtensionDictionaries(lines) {
    var _a, _b, _c, _d, _e, _f;
    var tablesSection = findSectionRange(lines, 'TABLES');
    if (!tablesSection)
        return;
    var positions = [];
    for (var i = tablesSection.start + 4; i < tablesSection.end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'BLOCK_RECORD')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, tablesSection.end);
        for (var j = i + 2; j < recordEnd - 1; j += 2) {
            if (((_c = lines[j]) === null || _c === void 0 ? void 0 : _c.trim()) !== '360')
                continue;
            var value = (_d = lines[j + 1]) === null || _d === void 0 ? void 0 : _d.trim();
            if (!value || value === '0')
                continue;
            var wrapped = false;
            for (var k = j - 2; k > i; k -= 2) {
                if (((_e = lines[k]) === null || _e === void 0 ? void 0 : _e.trim()) === '102') {
                    wrapped = true;
                    break;
                }
                if (((_f = lines[k]) === null || _f === void 0 ? void 0 : _f.trim()) === '0')
                    break;
            }
            if (!wrapped)
                positions.push(j);
        }
    }
    for (var k = positions.length - 1; k >= 0; k--) {
        var pos = positions[k];
        lines.splice(pos + 2, 0, '102', '}');
        lines.splice(pos, 0, '102', '{ACAD_XDICTIONARY');
    }
}
function ensureBlockRecordFirstEntityReferences(lines) {
    var _a, _b, _c, _d, _e;
    var tablesSection = findSectionRange(lines, 'TABLES');
    if (!tablesSection)
        return;
    for (var i = tablesSection.end - 2; i > tablesSection.start; i -= 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'BLOCK_RECORD')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, tablesSection.end);
        var name_2 = (_d = (_c = findPairValue(lines, i + 2, recordEnd, '2')) === null || _c === void 0 ? void 0 : _c.trim()) !== null && _d !== void 0 ? _d : '';
        if (name_2 === '*Model_Space' || name_2 === '*Paper_Space' || name_2 === '*Paper_Space0')
            continue;
        if (findPairIndex(lines, i + 2, recordEnd, '340') !== undefined)
            continue;
        var nameIndex = findPairIndex(lines, i + 2, recordEnd, '2');
        var insertAt = nameIndex === undefined ? recordEnd : nameIndex + 2;
        var firstEntityHandle = (_e = findBlockFirstEntityHandle(lines, name_2)) !== null && _e !== void 0 ? _e : '0';
        lines.splice(insertAt, 0, '340', firstEntityHandle);
    }
}
function findBlockFirstEntityHandle(lines, blockName) {
    var _a, _b, _c, _d, _e, _f;
    var blocksSection = findSectionRange(lines, 'BLOCKS');
    if (!blocksSection)
        return undefined;
    for (var i = blocksSection.start + 4; i < blocksSection.end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'BLOCK')
            continue;
        var blockRecordEnd = findNextRecordStart(lines, i + 2, blocksSection.end);
        var name_3 = (_c = findPairValue(lines, i + 2, blockRecordEnd, '2')) === null || _c === void 0 ? void 0 : _c.trim();
        if (name_3 !== blockName)
            continue;
        var endblk = findEndblk(lines, blockRecordEnd);
        for (var j = blockRecordEnd; j < endblk - 1; j += 2) {
            if (((_d = lines[j]) === null || _d === void 0 ? void 0 : _d.trim()) !== '0' || ((_e = lines[j + 1]) === null || _e === void 0 ? void 0 : _e.trim().toUpperCase()) === 'ENDBLK')
                continue;
            var entityEnd = findNextRecordStart(lines, j + 2, endblk);
            var handle = (_f = findPairValue(lines, j + 2, entityEnd, '5')) === null || _f === void 0 ? void 0 : _f.trim();
            if (handle)
                return handle;
        }
        return undefined;
    }
    return undefined;
}
function removeDanglingBlockInsertReferences(lines) {
    var _a, _b, _c;
    var blockNames = collectDefinedBlockNames(lines);
    if (!blockNames.size)
        return;
    for (var i = lines.length - 2; i >= 0; i--) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'INSERT')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var blockName = (_c = findPairValue(lines, i + 2, recordEnd, '2')) === null || _c === void 0 ? void 0 : _c.trim();
        if (!blockName)
            continue;
        if (blockNames.has(blockName) || blockNames.has(blockName.toUpperCase()))
            continue;
        lines.splice(i, recordEnd - i);
    }
}
function collectDefinedBlockNames(lines) {
    var _a, _b, _c;
    var names = new Set();
    var blocksSection = findSectionRange(lines, 'BLOCKS');
    if (!blocksSection)
        return names;
    for (var i = blocksSection.start + 4; i < blocksSection.end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'BLOCK')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, blocksSection.end);
        var name_4 = (_c = findPairValue(lines, i + 2, recordEnd, '2')) === null || _c === void 0 ? void 0 : _c.trim();
        if (name_4)
            names.add(name_4);
    }
    return names;
}
function normalizeViewportAmbientLightColors(lines) {
    var _a, _b, _c;
    for (var i = lines.length - 2; i >= 0; i--) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'VIEWPORT')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        for (var j = recordEnd - 2; j >= i + 2; j -= 2) {
            var code = (_c = lines[j]) === null || _c === void 0 ? void 0 : _c.trim();
            if (code === '421' || code === '431') {
                lines.splice(j, 2);
            }
        }
    }
}
function normalizeLinetypeShapeFlags(lines) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var tablesSection = findSectionRange(lines, 'TABLES');
    if (!tablesSection)
        return;
    for (var i = tablesSection.start + 4; i < tablesSection.end - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' || ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'TABLE')
            continue;
        if (((_c = lines[i + 2]) === null || _c === void 0 ? void 0 : _c.trim()) !== '2' || ((_d = lines[i + 3]) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase()) !== 'LTYPE')
            continue;
        var tableEnd = i + 4;
        for (; tableEnd < tablesSection.end - 1; tableEnd += 2) {
            if (((_e = lines[tableEnd]) === null || _e === void 0 ? void 0 : _e.trim()) === '0' && ((_f = lines[tableEnd + 1]) === null || _f === void 0 ? void 0 : _f.trim().toUpperCase()) === 'ENDTAB')
                break;
        }
        for (var j = i + 4; j < tableEnd - 1; j += 2) {
            if (((_g = lines[j]) === null || _g === void 0 ? void 0 : _g.trim()) !== '0' || ((_h = lines[j + 1]) === null || _h === void 0 ? void 0 : _h.trim().toUpperCase()) !== 'LTYPE')
                continue;
            var recordEnd = findNextRecordStart(lines, j + 2, tableEnd);
            normalizeLinetypeRecordShapeFlags(lines, j + 2, recordEnd);
            j = recordEnd - 2;
        }
        return;
    }
}
function normalizeLinetypeRecordShapeFlags(lines, start, end) {
    var e_5, _a;
    var _b, _c, _d, _e;
    var elementStarts = [];
    for (var i = start; i < end - 1; i += 2) {
        if (((_b = lines[i]) === null || _b === void 0 ? void 0 : _b.trim()) === '49')
            elementStarts.push(i);
    }
    for (var k = 0; k < elementStarts.length; k++) {
        var elementStart = elementStarts[k];
        var elementEnd = k + 1 < elementStarts.length ? elementStarts[k + 1] : end;
        var shapeFlagIndices = [];
        var hasShapeNumber = false;
        var hasShapeFile = false;
        for (var i = elementStart; i < elementEnd - 1; i += 2) {
            var code = (_c = lines[i]) === null || _c === void 0 ? void 0 : _c.trim();
            if (code === '74')
                shapeFlagIndices.push(i);
            if (code === '75')
                hasShapeNumber = true;
            if (code === '340')
                hasShapeFile = true;
        }
        try {
            for (var shapeFlagIndices_1 = (e_5 = void 0, __values(shapeFlagIndices)), shapeFlagIndices_1_1 = shapeFlagIndices_1.next(); !shapeFlagIndices_1_1.done; shapeFlagIndices_1_1 = shapeFlagIndices_1.next()) {
                var shapeFlagIndex = shapeFlagIndices_1_1.value;
                var raw = (_e = (_d = lines[shapeFlagIndex + 1]) === null || _d === void 0 ? void 0 : _d.trim()) !== null && _e !== void 0 ? _e : '';
                if (raw !== '0' && raw !== '1' && raw !== '2') {
                    lines[shapeFlagIndex + 1] = '0';
                    continue;
                }
                if ((raw === '1' && !hasShapeNumber) || (raw === '2' && !hasShapeFile)) {
                    lines[shapeFlagIndex + 1] = '0';
                }
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (shapeFlagIndices_1_1 && !shapeFlagIndices_1_1.done && (_a = shapeFlagIndices_1.return)) _a.call(shapeFlagIndices_1);
            }
            finally { if (e_5) throw e_5.error; }
        }
    }
}
function normalizeHatchSeedPoints(lines) {
    var e_6, _a;
    var _b, _c, _d;
    for (var i = lines.length - 2; i >= 0; i--) {
        if (((_b = lines[i]) === null || _b === void 0 ? void 0 : _b.trim()) !== '0' || ((_c = lines[i + 1]) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase()) !== 'HATCH')
            continue;
        var recordStart = i + 2;
        var recordEnd = findNextRecordStart(lines, recordStart, lines.length);
        var solidFillIndex = findPairIndex(lines, recordStart, recordEnd, '70');
        var isSolidFill = solidFillIndex !== undefined && ((_d = lines[solidFillIndex + 1]) === null || _d === void 0 ? void 0 : _d.trim()) === '1';
        if (isSolidFill) {
            try {
                // AutoCAD 2010 expects SOLID hatches to omit pattern-line fields and go
                // straight from the hatch style/type to the seed-point count.
                for (var _e = (e_6 = void 0, __values(['52', '41', '77', '78'])), _f = _e.next(); !_f.done; _f = _e.next()) {
                    var code = _f.value;
                    var patternIndex = findPairIndex(lines, recordStart, recordEnd, code);
                    if (patternIndex !== undefined) {
                        lines.splice(patternIndex, 2);
                        recordEnd -= 2;
                    }
                }
            }
            catch (e_6_1) { e_6 = { error: e_6_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_a = _e.return)) _a.call(_e);
                }
                finally { if (e_6) throw e_6.error; }
            }
        }
        if (findPairIndex(lines, recordStart, recordEnd, '98') !== undefined)
            continue;
        lines.splice(recordEnd, 0, '98', '0');
    }
}
function normalizeInvalidTransparencyValues(lines) {
    var _a, _b;
    for (var i = lines.length - 2; i >= 0; i--) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '440')
            continue;
        if (((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim()) !== '255')
            continue;
        lines.splice(i, 2);
    }
}
/**
 * Repair owner handles emitted by the web database for OBJECTS records.
 *
 * Layout/style objects are owned by their corresponding named dictionaries.
 * The source serializer can emit stale internal ids such as `F` or `A10`
 * instead of the actual dictionary handles written to the same DXF.
 */
function normalizeObjectOwners(lines) {
    var e_7, _a, e_8, _b;
    var owners = [
        ['LAYOUT', 'ACAD_LAYOUT'],
        ['MLEADERSTYLE', 'ACAD_MLEADERSTYLE'],
        ['MLINESTYLE', 'ACAD_MLINESTYLE']
    ];
    var objectsSection = findSectionRange(lines, 'OBJECTS');
    if (!objectsSection)
        return;
    try {
        for (var owners_1 = __values(owners), owners_1_1 = owners_1.next(); !owners_1_1.done; owners_1_1 = owners_1.next()) {
            var _c = __read(owners_1_1.value, 2), recordType = _c[0], dictionaryName = _c[1];
            var ownerHandle = findDictionaryEntryHandle(lines, dictionaryName);
            if (!ownerHandle)
                continue;
            try {
                for (var _d = (e_8 = void 0, __values(findRecordRanges(lines, objectsSection.start + 4, objectsSection.end, recordType))), _e = _d.next(); !_e.done; _e = _d.next()) {
                    var range = _e.value;
                    var ownerIndex = findPairIndex(lines, range.start + 2, range.end, '330');
                    if (ownerIndex !== undefined) {
                        lines[ownerIndex + 1] = ownerHandle;
                    }
                }
            }
            catch (e_8_1) { e_8 = { error: e_8_1 }; }
            finally {
                try {
                    if (_e && !_e.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_8) throw e_8.error; }
            }
        }
    }
    catch (e_7_1) { e_7 = { error: e_7_1 }; }
    finally {
        try {
            if (owners_1_1 && !owners_1_1.done && (_a = owners_1.return)) _a.call(owners_1);
        }
        finally { if (e_7) throw e_7.error; }
    }
}
/**
 * A layout may optionally point to its paper-space viewport through group 331.
 * The web serializer writes 0 for layouts without such a viewport, but 0 is
 * not a valid object handle for AutoCAD 2010's database scanner. Omit only
 * zero or dangling references and preserve valid viewport references.
 */
function normalizeLayoutViewportReferences(lines) {
    var e_9, _a;
    var _b, _c, _d, _e, _f;
    var objectHandles = new Set();
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_b = lines[i]) === null || _b === void 0 ? void 0 : _b.trim()) !== '0')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        var handleIndex = (_c = findPairIndex(lines, i + 2, recordEnd, '5')) !== null && _c !== void 0 ? _c : findPairIndex(lines, i + 2, recordEnd, '105');
        var handle = handleIndex === undefined ? undefined : (_d = lines[handleIndex + 1]) === null || _d === void 0 ? void 0 : _d.trim();
        if (handle && /^[0-9a-f]+$/i.test(handle)) {
            objectHandles.add(handle.toUpperCase());
        }
    }
    var objectsSection = findSectionRange(lines, 'OBJECTS');
    if (!objectsSection)
        return;
    try {
        for (var _g = __values(findRecordRanges(lines, objectsSection.start + 4, objectsSection.end, 'LAYOUT')), _h = _g.next(); !_h.done; _h = _g.next()) {
            var range = _h.value;
            for (var i = range.end - 2; i >= range.start + 2; i -= 2) {
                if (((_e = lines[i]) === null || _e === void 0 ? void 0 : _e.trim()) !== '331')
                    continue;
                var viewportHandle = (_f = lines[i + 1]) === null || _f === void 0 ? void 0 : _f.trim().toUpperCase();
                if (!viewportHandle || viewportHandle === '0' || !objectHandles.has(viewportHandle)) {
                    lines.splice(i, 2);
                }
            }
        }
    }
    catch (e_9_1) { e_9 = { error: e_9_1 }; }
    finally {
        try {
            if (_h && !_h.done && (_a = _g.return)) _a.call(_g);
        }
        finally { if (e_9) throw e_9.error; }
    }
}
function normalizeDimensionEntities(lines) {
    var _a, _b;
    for (var i = lines.length - 2; i >= 0; i--) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0' ||
            ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) !== 'DIMENSION') {
            continue;
        }
        var entityEnd = findNextRecordStart(lines, i + 2, lines.length);
        var blockName = findPairValue(lines, i + 2, entityEnd, '2');
        if (!blockName) {
            lines.splice(i, entityEnd - i);
            continue;
        }
        lines.splice.apply(lines, __spreadArray([i, entityEnd - i], __read(createDimensionBlockInsert(lines, i, entityEnd, blockName)), false));
    }
}
function createDimensionBlockInsert(lines, start, end, blockName) {
    var _a, _b, _c, _d;
    var record = [
        '0',
        'INSERT'
    ];
    appendOptionalPair(record, '5', findPairValue(lines, start + 2, end, '5'));
    appendOptionalPair(record, '330', findPairValue(lines, start + 2, end, '330'));
    record.push('100', 'AcDbEntity', '8', (_a = findPairValue(lines, start + 2, end, '8')) !== null && _a !== void 0 ? _a : '0', '6', (_b = findPairValue(lines, start + 2, end, '6')) !== null && _b !== void 0 ? _b : 'ByLayer', '48', (_c = findPairValue(lines, start + 2, end, '48')) !== null && _c !== void 0 ? _c : '1', '60', (_d = findPairValue(lines, start + 2, end, '60')) !== null && _d !== void 0 ? _d : '0');
    appendOptionalPair(record, '62', findPairValue(lines, start + 2, end, '62'));
    appendOptionalPair(record, '370', findPairValue(lines, start + 2, end, '370'));
    record.push('100', 'AcDbBlockReference', '10', '0', '20', '0', '30', '0', '2', blockName, '41', '1', '42', '1', '43', '1', '50', '0', '210', '0', '220', '0', '230', '1');
    return record;
}
function appendOptionalPair(record, code, value) {
    if (!value)
        return;
    record.push(code, value);
}
function removeLeaderEntities(lines) {
    removeRecordsByType(lines, 'LEADER');
}
function normalizeTextStyleNames(lines) {
    var _a, _b, _c, _d;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0')
            continue;
        var recordType = (_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase();
        if (recordType !== 'TEXT' && recordType !== 'MTEXT')
            continue;
        var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
        for (var j = i + 2; j < recordEnd - 1; j += 2) {
            if (((_c = lines[j]) === null || _c === void 0 ? void 0 : _c.trim()) === '7' && ((_d = lines[j + 1]) === null || _d === void 0 ? void 0 : _d.trim()) === '0') {
                lines[j + 1] = 'STANDARD';
            }
        }
    }
}
function normalizeTextEntities(lines) {
    var e_10, _a, e_11, _b;
    var _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
    for (var i = 0; i < lines.length - 1; i += 2) {
        if (((_c = lines[i]) === null || _c === void 0 ? void 0 : _c.trim()) !== '0' || ((_d = lines[i + 1]) === null || _d === void 0 ? void 0 : _d.trim().toUpperCase()) !== 'TEXT') {
            continue;
        }
        var entityEnd = findNextRecordStart(lines, i + 2, lines.length);
        // The web serializer writes a non-zero thickness for flat text.
        for (var j = entityEnd - 2; j >= i + 2; j -= 2) {
            if (((_e = lines[j]) === null || _e === void 0 ? void 0 : _e.trim()) === '39')
                lines.splice(j, 2);
        }
        entityEnd = findNextRecordStart(lines, i + 2, lines.length);
        var requiredTextSubclassMarkers = 2;
        var textSubclassIndices = [];
        for (var j = i + 2; j < entityEnd - 1; j += 2) {
            if (((_f = lines[j]) === null || _f === void 0 ? void 0 : _f.trim()) === '100' && ((_g = lines[j + 1]) === null || _g === void 0 ? void 0 : _g.trim()) === 'AcDbText') {
                textSubclassIndices.push(j);
            }
        }
        if (textSubclassIndices.length > requiredTextSubclassMarkers) {
            try {
                for (var _p = (e_10 = void 0, __values(textSubclassIndices.slice(requiredTextSubclassMarkers).reverse())), _q = _p.next(); !_q.done; _q = _p.next()) {
                    var duplicateIndex = _q.value;
                    lines.splice(duplicateIndex, 2);
                }
            }
            catch (e_10_1) { e_10 = { error: e_10_1 }; }
            finally {
                try {
                    if (_q && !_q.done && (_a = _p.return)) _a.call(_p);
                }
                finally { if (e_10) throw e_10.error; }
            }
        }
        else {
            while (textSubclassIndices.length < requiredTextSubclassMarkers) {
                lines.splice(entityEnd, 0, '100', 'AcDbText');
                entityEnd += 2;
                textSubclassIndices.push(entityEnd - 2);
            }
        }
        entityEnd = findNextRecordStart(lines, i + 2, lines.length);
        var halign = (_h = findPairValue(lines, i + 2, entityEnd, '72')) !== null && _h !== void 0 ? _h : '0';
        if (halign === '0') {
            // Left-justified text must not carry a second alignment point. The web
            // serializer emits 11/21/31 = (0,0,0) plus a Middle vertical alignment,
            // which AutoCAD 2010 interprets as "draw at the block origin".
            for (var j = entityEnd - 2; j >= i + 2; j -= 2) {
                var code = (_j = lines[j]) === null || _j === void 0 ? void 0 : _j.trim();
                if (code === '73' || code === '11' || code === '21' || code === '31') {
                    lines.splice(j, 2);
                }
            }
            continue;
        }
        // Centered/aligned text keeps vertical alignment after the final marker.
        var verticalAlignValues = [];
        for (var j = entityEnd - 2; j >= i + 2; j -= 2) {
            if (((_k = lines[j]) === null || _k === void 0 ? void 0 : _k.trim()) !== '73')
                continue;
            var value = (_l = lines[j + 1]) === null || _l === void 0 ? void 0 : _l.trim();
            if (value && value !== '0') {
                verticalAlignValues.push(value);
            }
            lines.splice(j, 2);
        }
        entityEnd = findNextRecordStart(lines, i + 2, lines.length);
        var subclassIndices = [];
        for (var j = i + 2; j < entityEnd - 1; j += 2) {
            if (((_m = lines[j]) === null || _m === void 0 ? void 0 : _m.trim()) === '100' && ((_o = lines[j + 1]) === null || _o === void 0 ? void 0 : _o.trim()) === 'AcDbText') {
                subclassIndices.push(j);
            }
        }
        if (subclassIndices.length < 2) {
            lines.splice(entityEnd, 0, '100', 'AcDbText');
            entityEnd += 2;
            subclassIndices.push(entityEnd - 2);
        }
        var insertAt = subclassIndices[subclassIndices.length - 1] + 2;
        if (verticalAlignValues.length > 0) {
            try {
                for (var _r = (e_11 = void 0, __values(verticalAlignValues.reverse())), _s = _r.next(); !_s.done; _s = _r.next()) {
                    var value = _s.value;
                    lines.splice(insertAt, 0, '73', value);
                }
            }
            catch (e_11_1) { e_11 = { error: e_11_1 }; }
            finally {
                try {
                    if (_s && !_s.done && (_b = _r.return)) _b.call(_r);
                }
                finally { if (e_11) throw e_11.error; }
            }
        }
    }
}
function removeRecordsByType(lines, recordType) {
    var _a, _b;
    var normalizedRecordType = recordType.toUpperCase();
    for (var i = lines.length - 2; i >= 0; i--) {
        if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0' &&
            ((_b = lines[i + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase()) === normalizedRecordType) {
            var recordEnd = findNextRecordStart(lines, i + 2, lines.length);
            lines.splice(i, recordEnd - i);
        }
    }
}
//# sourceMappingURL=AcApDxfExportCompat.js.map