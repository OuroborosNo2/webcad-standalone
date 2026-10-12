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
import { sharedBlocksFor, decodeBlockText } from '../service/AcApSharedBlocks';
var get = function (r, c) { var _a; return (_a = r.find(function (p) { return p[0].trim() === c; })) === null || _a === void 0 ? void 0 : _a[1].trim(); };
var id = function (r) { var _a; return get(r, '0') === 'SECTION' ? undefined : (_a = get(r, '5')) === null || _a === void 0 ? void 0 : _a.toUpperCase(); };
var set = function (r, c, v) { var p = r.find(function (p) { return p[0].trim() === c; }); if (p)
    p[1] = v;
else
    r.push([c, v]); };
function parse(text) {
    var lines = text.split(/\r?\n/), rows = [];
    for (var i = 0; i + 1 < lines.length; i += 2) {
        if (lines[i].trim() === '0' || !rows.length)
            rows.push([]);
        rows[rows.length - 1].push([lines[i], lines[i + 1]]);
    }
    return rows;
}
function blockChunks(rows, byteNames) {
    var e_1, _a;
    if (byteNames === void 0) { byteNames = false; }
    var map = new Map();
    var chunk = null;
    try {
        for (var rows_1 = __values(rows), rows_1_1 = rows_1.next(); !rows_1_1.done; rows_1_1 = rows_1.next()) {
            var r = rows_1_1.value;
            if (get(r, '0') === 'BLOCK') {
                chunk = [];
                var name_1 = get(r, '2');
                if (byteNames)
                    name_1 = new TextDecoder().decode(Uint8Array.from(name_1, function (c) { return c.charCodeAt(0); }));
                map.set(decodeBlockText(name_1), chunk);
            }
            if (chunk)
                chunk.push(r);
            if (get(r, '0') === 'ENDBLK')
                chunk = null;
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (rows_1_1 && !rows_1_1.done && (_a = rows_1.return)) _a.call(rows_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
    return map;
}
/** Surgical replacement of explicitly edited native definitions and INSERTs only. */
export function patchSharedBlocks(base, db) {
    var e_2, _a, e_3, _b, e_4, _c, e_5, _d, e_6, _e;
    var svc = sharedBlocksFor(db);
    if (!svc.touchedNames.size && !svc.touchedTopLevel.size)
        return base;
    var binary = base instanceof Uint8Array;
    var text = '';
    if (binary)
        for (var i = 0; i < base.length; i += 8192)
            text += String.fromCharCode.apply(String, __spreadArray([], __read(base.subarray(i, i + 8192)), false));
    else
        text = base;
    var source = parse(text), current = parse(String(db.dxfOut(undefined, 6, 'AC1024')));
    var byId = new Map(current.filter(id).map(function (r) { return [id(r), r]; }));
    var oldChunks = blockChunks(source, binary), newChunks = blockChunks(current);
    var remove = new Set(), replacements = new Map(), newBlocks = [], newRecords = [], newEntities = [];
    var changed = false;
    var encode = function (r) { return r.map(function (_a) {
        var _b = __read(_a, 2), c = _b[0], v = _b[1];
        if (!binary)
            return [c, v];
        // AC1024 symbol names must be UTF-8, not text-style \\U+ escapes.
        // ODA audits escaped names into $TD_AUDIT_GENERATED_ blocks.
        var symbolReference = ['6', '7', '8'].includes(c.trim())
            || (['2', '3'].includes(c.trim()) && decodeBlockText(v).startsWith('WEBCAD_BLOCK_'));
        // Layer/style/linetype names are symbols too: escaping a Chinese layer in
        // a new INSERT makes ODA auto-create a duplicate of the existing layer.
        if (symbolReference)
            return [c, Array.from(new TextEncoder().encode(decodeBlockText(v)), function (n) { return String.fromCharCode(n); }).join('')];
        return [c, v.replace(/[^\x00-\x7f]/g, function (ch) { return '\\U+' + ch.charCodeAt(0).toString(16).padStart(4, '0').toUpperCase(); })];
    }); };
    var _loop_1 = function (name_2) {
        var old = oldChunks.get(decodeBlockText(name_2)), now = newChunks.get(decodeBlockText(name_2));
        if (!old && !now)
            return "continue"; // fully undone create
        if (old && !now)
            throw new Error('共享块定义意外缺失，拒绝保存。');
        var chunk = now.map(encode);
        if (old) {
            // Do not rebuild dimensions, hatches or nested attributed INSERTs via
            // the browser's limited serializer when editing a region definition.
            var editable_1 = new Set(['LINE', 'CIRCLE', 'ARC', 'LWPOLYLINE', 'TEXT', 'MTEXT']);
            var currentMembers_1 = new Map(chunk.slice(1, -1).map(function (r) { return [id(r), r]; }));
            var oldIds_1 = new Set(old.slice(1, -1).map(id));
            var kept = old.slice(1, -1).flatMap(function (r) {
                var _a;
                return editable_1.has((_a = get(r, '0')) !== null && _a !== void 0 ? _a : '')
                    ? (currentMembers_1.has(id(r)) ? [currentMembers_1.get(id(r))] : [])
                    : [r.map(function (p) { return __spreadArray([], __read(p), false); })];
            });
            var added = chunk.slice(1, -1).filter(function (r) { var _a; return !oldIds_1.has(id(r)) && editable_1.has((_a = get(r, '0')) !== null && _a !== void 0 ? _a : ''); });
            chunk = __spreadArray(__spreadArray(__spreadArray([chunk[0]], __read(kept), false), __read(added), false), [chunk[chunk.length - 1]], false);
        }
        var wrappers = svc.wrapperHandles.get(name_2);
        if (old)
            wrappers = [id(old[0]), id(old[old.length - 1])];
        if (!wrappers) {
            wrappers = [db.generateHandle(), db.generateHandle()];
            svc.wrapperHandles.set(name_2, wrappers);
        }
        set(chunk[0], '5', wrappers[0]);
        set(chunk[chunk.length - 1], '5', wrappers[1]);
        if (old) {
            replacements.set(old[0], chunk);
            old.slice(1).forEach(function (r) { return remove.add(r); });
        }
        else {
            newBlocks.push.apply(newBlocks, __spreadArray([], __read(chunk), false));
            var record = current.find(function (r) { var _a; return get(r, '0') === 'BLOCK_RECORD' && decodeBlockText((_a = get(r, '2')) !== null && _a !== void 0 ? _a : '') === decodeBlockText(name_2); });
            if (!record)
                throw new Error('块记录缺失，拒绝保存。');
            newRecords.push(encode(record));
        }
        changed = true;
    };
    try {
        for (var _f = __values(svc.touchedNames), _g = _f.next(); !_g.done; _g = _f.next()) {
            var name_2 = _g.value;
            _loop_1(name_2);
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (_g && !_g.done && (_a = _f.return)) _a.call(_f);
        }
        finally { if (e_2) throw e_2.error; }
    }
    var _loop_2 = function (handle) {
        var e_7, _k;
        var key = handle.toUpperCase(), old = source.find(function (r) { return id(r) === key; }), now = byId.get(key);
        if (old && !now) {
            remove.add(old);
            changed = true;
        }
        else if (now && !old) {
            newEntities.push(encode(now));
            changed = true;
        }
        else if (now && old && get(now, '0') === 'INSERT') {
            var r = old.map(function (p) { return __spreadArray([], __read(p), false); });
            try {
                for (var _l = (e_7 = void 0, __values(['10', '20', '30', '41', '42', '43', '50'])), _m = _l.next(); !_m.done; _m = _l.next()) {
                    var c = _m.value;
                    var v = get(now, c), previous = get(old, c), fallback = ['41', '42', '43'].includes(c) ? 1 : 0;
                    if (Number(v !== null && v !== void 0 ? v : fallback) !== Number(previous !== null && previous !== void 0 ? previous : fallback)) {
                        set(r, c, v !== null && v !== void 0 ? v : String(fallback));
                        changed = true;
                    }
                }
            }
            catch (e_7_1) { e_7 = { error: e_7_1 }; }
            finally {
                try {
                    if (_m && !_m.done && (_k = _l.return)) _k.call(_l);
                }
                finally { if (e_7) throw e_7.error; }
            }
            replacements.set(old, [r]);
        }
    };
    try {
        // Selected originals erased during creation and inserted/copy instances.
        for (var _h = __values(svc.touchedTopLevel), _j = _h.next(); !_j.done; _j = _h.next()) {
            var handle = _j.value;
            _loop_2(handle);
        }
    }
    catch (e_3_1) { e_3 = { error: e_3_1 }; }
    finally {
        try {
            if (_j && !_j.done && (_b = _h.return)) _b.call(_h);
        }
        finally { if (e_3) throw e_3.error; }
    }
    if (!changed)
        return base;
    var section = '', table = '', blockEnd = -1, entityEnd = -1, recordEnd = -1, recordTable;
    source.forEach(function (r, i) {
        var _a, _b;
        var type = get(r, '0');
        if (type === 'SECTION')
            section = (_a = get(r, '2')) !== null && _a !== void 0 ? _a : '';
        if (type === 'TABLE') {
            table = (_b = get(r, '2')) !== null && _b !== void 0 ? _b : '';
            if (table === 'BLOCK_RECORD')
                recordTable = r;
        }
        if (type === 'ENDTAB') {
            if (table === 'BLOCK_RECORD')
                recordEnd = i;
            table = '';
        }
        if (type === 'ENDSEC') {
            if (section === 'BLOCKS')
                blockEnd = i;
            if (section === 'ENTITIES')
                entityEnd = i;
            section = '';
        }
    });
    if (blockEnd < 0 || entityEnd < 0 || recordEnd < 0 || !recordTable)
        throw new Error('缺少原生块保存所需的 DXF 段。');
    try {
        for (var newRecords_1 = __values(newRecords), newRecords_1_1 = newRecords_1.next(); !newRecords_1_1.done; newRecords_1_1 = newRecords_1.next()) {
            var r = newRecords_1_1.value;
            set(r, '330', id(recordTable));
        }
    }
    catch (e_4_1) { e_4 = { error: e_4_1 }; }
    finally {
        try {
            if (newRecords_1_1 && !newRecords_1_1.done && (_c = newRecords_1.return)) _c.call(newRecords_1);
        }
        finally { if (e_4) throw e_4.error; }
    }
    if (newRecords.length)
        set(recordTable, '70', String(source.filter(function (r) { return get(r, '0') === 'BLOCK_RECORD'; }).length + newRecords.length));
    var out = [];
    source.forEach(function (r, i) { var _a; if (i === blockEnd)
        out.push.apply(out, __spreadArray([], __read(newBlocks), false)); if (i === entityEnd)
        out.push.apply(out, __spreadArray([], __read(newEntities), false)); if (i === recordEnd)
        out.push.apply(out, __spreadArray([], __read(newRecords), false)); if (!remove.has(r))
        out.push.apply(out, __spreadArray([], __read(((_a = replacements.get(r)) !== null && _a !== void 0 ? _a : [r])), false)); });
    // Serialized wrappers are stable; transient dxfOut handles never leak into HANDSEED.
    var seen = new Set();
    var max = 255;
    try {
        for (var out_1 = __values(out), out_1_1 = out_1.next(); !out_1_1.done; out_1_1 = out_1.next()) {
            var r = out_1_1.value;
            var h = id(r);
            if (h) {
                if (seen.has(h))
                    throw new Error('块保存句柄冲突：' + h);
                seen.add(h);
                max = Math.max(max, parseInt(h, 16));
            }
        }
    }
    catch (e_5_1) { e_5 = { error: e_5_1 }; }
    finally {
        try {
            if (out_1_1 && !out_1_1.done && (_d = out_1.return)) _d.call(out_1);
        }
        finally { if (e_5) throw e_5.error; }
    }
    var _loop_3 = function (r) {
        r.forEach(function (p, i) { if (p[0].trim() === '9' && p[1].trim() === '$HANDSEED' && r[i + 1])
            r[i + 1][1] = (max + 1).toString(16).toUpperCase(); });
    };
    try {
        for (var out_2 = __values(out), out_2_1 = out_2.next(); !out_2_1.done; out_2_1 = out_2.next()) {
            var r = out_2_1.value;
            _loop_3(r);
        }
    }
    catch (e_6_1) { e_6 = { error: e_6_1 }; }
    finally {
        try {
            if (out_2_1 && !out_2_1.done && (_e = out_2.return)) _e.call(out_2);
        }
        finally { if (e_6) throw e_6.error; }
    }
    var eol = text.includes('\r\n') ? '\r\n' : '\n', result = out.flatMap(function (r) { return r.flat(); }).join(eol) + eol;
    return binary ? Uint8Array.from(result, function (c) { return c.charCodeAt(0); }) : result;
}
//# sourceMappingURL=AcApDxfSharedBlocks.js.map