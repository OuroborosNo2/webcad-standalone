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
var prefix = 'WEBCAD_GROUP_';
var value = function (r, code) { var _a; return (_a = r.find(function (p) { return p[0].trim() === code; })) === null || _a === void 0 ? void 0 : _a[1].trim(); };
var handle = function (r) { var _a; return (_a = value(r, '5')) === null || _a === void 0 ? void 0 : _a.toUpperCase(); };
function records(text) {
    var lines = text.split(/\r?\n/);
    var result = [];
    for (var i = 0; i + 1 < lines.length; i += 2) {
        if (lines[i].trim() === '0' || !result.length)
            result.push([]);
        result[result.length - 1].push([lines[i], lines[i + 1]]);
    }
    return result;
}
var unicode = function (s) { return s.replace(/[^\x00-\x7f]/g, function (c) { return '\\U+' + c.charCodeAt(0).toString(16).padStart(4, '0').toUpperCase(); }); };
function dictEntries(r) {
    var entries = [];
    r.forEach(function (p, i) {
        var _a;
        if (p[0].trim() === '3' && ['350', '360'].includes((_a = r[i + 1]) === null || _a === void 0 ? void 0 : _a[0].trim()))
            entries.push([p[1].trim(), r[i + 1][1].trim().toUpperCase()]);
    });
    return entries;
}
export function acapPatchObjectGroups(base, currentDxf, groups, edited) {
    var e_1, _a, e_2, _b, e_3, _c, e_4, _d, e_5, _e, e_6, _f;
    var _g, _h, _j;
    var binary = base instanceof Uint8Array;
    var text = '';
    if (binary) {
        for (var i = 0; i < base.length; i += 8192)
            text += String.fromCharCode.apply(String, __spreadArray([], __read(base.subarray(i, i + 8192)), false));
    }
    else
        text = base;
    var eol = text.includes('\r\n') ? '\r\n' : '\n';
    var source = records(text);
    var current = records(currentDxf);
    var currentById = new Map(current.filter(handle).map(function (r) { return [handle(r), r]; }));
    var sourceById = new Map(source.filter(handle).map(function (r) { return [handle(r), r]; }));
    var section = '';
    var entities = [];
    var entityEnd = -1;
    var objectEnd = -1;
    source.forEach(function (r, i) {
        var _a;
        if (value(r, '0') === 'SECTION')
            section = (_a = value(r, '2')) !== null && _a !== void 0 ? _a : '';
        else if (value(r, '0') === 'ENDSEC') {
            if (section === 'ENTITIES')
                entityEnd = i;
            if (section === 'OBJECTS')
                objectEnd = i;
            section = '';
        }
        else if (section === 'ENTITIES')
            entities.push(r);
    });
    if (entityEnd < 0 || objectEnd < 0)
        throw new Error('图纸缺少ENTITIES/OBJECTS段，分组无法安全保存。');
    var root = source.find(function (r) { return value(r, '0') === 'DICTIONARY' && value(r, '330') === '0'; });
    if (!root || !handle(root))
        throw new Error('缺少命名对象字典，分组无法安全保存。');
    var max = 255;
    try {
        for (var _k = __values(__spreadArray(__spreadArray([], __read(source), false), __read(current), false)), _l = _k.next(); !_l.done; _l = _k.next()) {
            var r = _l.value;
            var id = parseInt((_g = handle(r)) !== null && _g !== void 0 ? _g : '0', 16);
            if (Number.isFinite(id))
                max = Math.max(max, id);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (_l && !_l.done && (_a = _k.return)) _a.call(_k);
        }
        finally { if (e_1) throw e_1.error; }
    }
    var next = max + 1;
    var allocate = function () { return (next++).toString(16).toUpperCase(); };
    var dictId = (_h = dictEntries(root).find(function (_a) {
        var _b = __read(_a, 1), name = _b[0];
        return name === 'ACAD_GROUP';
    })) === null || _h === void 0 ? void 0 : _h[1];
    var dictionary = dictId ? sourceById.get(dictId) : undefined;
    if (dictId && !dictionary)
        throw new Error('ACAD_GROUP字典引用缺失，未保存。');
    if (!dictionary) {
        var id = allocate();
        dictionary = [['0', 'DICTIONARY'], ['5', id], ['330', handle(root)], ['100', 'AcDbDictionary'], ['281', '1']];
        root.push(['3', 'ACAD_GROUP'], ['350', id]);
    }
    var oldGroups = new Map(dictEntries(dictionary).filter(function (_a) {
        var _b = __read(_a, 1), name = _b[0];
        return name.startsWith(prefix);
    }));
    var oldIds = new Set(oldGroups.values());
    var active = groups.map(function (g) { return (__assign(__assign({}, g), { ids: g.ids.filter(function (id) { return currentById.has(id.toUpperCase()); }) })); })
        .filter(function (g) { return g.ids.length >= 2; });
    var usedIds = new Set(sourceById.keys());
    var newEntities = [];
    var remove = new Set();
    var entityChanged = false;
    try {
        for (var edited_1 = __values(edited), edited_1_1 = edited_1.next(); !edited_1_1.done; edited_1_1 = edited_1.next()) {
            var idValue = edited_1_1.value;
            var id = idValue.toUpperCase();
            var old = sourceById.get(id);
            var now = currentById.get(id);
            if (old && !entities.includes(old))
                throw new Error('不能通过分组编辑嵌套定义或字典对象。');
            if (old && !now) {
                remove.add(old);
                entityChanged = true;
                continue;
            }
            if (!now)
                continue; // A copied object that was undone.
            if (!old) {
                if (usedIds.has(id))
                    throw new Error('新增对象句柄冲突，未保存。');
                newEntities.push(now.map(function (_a) {
                    var _b = __read(_a, 2), code = _b[0], data = _b[1];
                    return [code, binary ? unicode(data) : data];
                }));
                entityChanged = true;
                usedIds.add(id);
                continue;
            }
            // Preserve original style, proxy data, xdata and all non-position fields.
            var type = value(old, '0');
            var codes = new Set(type === 'LINE' || type === 'TEXT'
                ? ['10', '20', '30', '11', '21', '31']
                : type === 'LWPOLYLINE' ? ['10', '20', '38'] : ['10', '20', '30']);
            var _loop_1 = function (code) {
                var a = old.filter(function (p) { return p[0].trim() === code; });
                var b = now.filter(function (p) { return p[0].trim() === code; });
                if (a.length !== b.length && a.length > 0)
                    throw new Error("\u5BF9\u8C61".concat(id, "\u5750\u6807\u7ED3\u6784\u4E0D\u5339\u914D\uFF0C\u672A\u4FDD\u5B58\u3002"));
                a.forEach(function (p, i) {
                    if (Number(p[1]) !== Number(b[i][1])) {
                        p[1] = b[i][1];
                        entityChanged = true;
                    }
                });
            };
            try {
                for (var codes_1 = (e_3 = void 0, __values(codes)), codes_1_1 = codes_1.next(); !codes_1_1.done; codes_1_1 = codes_1.next()) {
                    var code = codes_1_1.value;
                    _loop_1(code);
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (codes_1_1 && !codes_1_1.done && (_c = codes_1.return)) _c.call(codes_1);
                }
                finally { if (e_3) throw e_3.error; }
            }
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (edited_1_1 && !edited_1_1.done && (_b = edited_1.return)) _b.call(edited_1);
        }
        finally { if (e_2) throw e_2.error; }
    }
    var normalized = function (items) { return JSON.stringify(items.map(function (g) { return ({ name: g.name, ids: __spreadArray([], __read(g.ids), false).map(function (id) { return id.toUpperCase(); }).sort() }); }).sort(function (a, b) { return a.name.localeCompare(b.name); })); };
    var before = __spreadArray([], __read(oldGroups), false).map(function (_a) {
        var _b;
        var _c = __read(_a, 2), name = _c[0], id = _c[1];
        return ({ name: name, ids: ((_b = sourceById.get(id)) !== null && _b !== void 0 ? _b : []).filter(function (p) { return p[0].trim() === '340'; }).map(function (p) { return p[1].trim(); }) });
    });
    // Full undo must return the exact original bytes, not create an empty group
    // dictionary or a different HANDSEED and leave the document falsely dirty.
    if (!entityChanged && normalized(before) === normalized(active))
        return base;
    // Remove only editor-owned entries and group objects; unrelated native groups survive.
    for (var i = dictionary.length - 2; i >= 0; i--) {
        if (dictionary[i][0].trim() === '3' && dictionary[i][1].trim().startsWith(prefix))
            dictionary.splice(i, 2);
    }
    source.forEach(function (r) { if (value(r, '0') === 'GROUP' && oldIds.has(handle(r)))
        remove.add(r); });
    var additions = [];
    if (!dictId)
        additions.push(dictionary);
    var members = new Map();
    var _loop_2 = function (group) {
        var id = (_j = oldGroups.get(group.name)) !== null && _j !== void 0 ? _j : allocate();
        dictionary.push(['3', group.name], ['350', id]);
        additions.push(__spreadArray([['0', 'GROUP'], ['5', id], ['330', handle(dictionary)],
            ['100', 'AcDbGroup'], ['300', group.name], ['70', '0'], ['71', '1']], __read(group.ids.map(function (member) { return ['340', member]; })), false));
        group.ids.forEach(function (member) { var _a; return members.set(member.toUpperCase(), __spreadArray(__spreadArray([], __read(((_a = members.get(member.toUpperCase())) !== null && _a !== void 0 ? _a : [])), false), [id], false)); });
    };
    try {
        for (var active_1 = __values(active), active_1_1 = active_1.next(); !active_1_1.done; active_1_1 = active_1.next()) {
            var group = active_1_1.value;
            _loop_2(group);
        }
    }
    catch (e_4_1) { e_4 = { error: e_4_1 }; }
    finally {
        try {
            if (active_1_1 && !active_1_1.done && (_d = active_1.return)) _d.call(active_1);
        }
        finally { if (e_4) throw e_4.error; }
    }
    try {
        for (var _m = __values(__spreadArray(__spreadArray([], __read(entities), false), __read(newEntities), false)), _o = _m.next(); !_o.done; _o = _m.next()) {
            var r = _o.value;
            // Keep other persistent reactors intact.
            var inReactors = false;
            for (var i = 0; i < r.length; i++) {
                var _p = __read(r[i].map(function (s) { return s.trim(); }), 2), code = _p[0], data = _p[1];
                if (code === '102')
                    inReactors = data === '{ACAD_REACTORS';
                if (inReactors && code === '330' && oldIds.has(data.toUpperCase())) {
                    r.splice(i--, 1);
                }
            }
            var ids = members.get(handle(r));
            if (ids === null || ids === void 0 ? void 0 : ids.length) {
                var start = r.findIndex(function (p) { return p[0].trim() === '102' && p[1].trim() === '{ACAD_REACTORS'; });
                if (start >= 0)
                    r.splice.apply(r, __spreadArray([start + 1, 0], __read(ids.map(function (id) { return ['330', id]; })), false));
                else
                    r.splice.apply(r, __spreadArray(__spreadArray([2, 0, ['102', '{ACAD_REACTORS']], __read(ids.map(function (id) { return ['330', id]; })), false), [['102', '}']], false));
            }
        }
    }
    catch (e_5_1) { e_5 = { error: e_5_1 }; }
    finally {
        try {
            if (_o && !_o.done && (_e = _m.return)) _e.call(_m);
        }
        finally { if (e_5) throw e_5.error; }
    }
    var out = [];
    source.forEach(function (r, i) {
        if (i === entityEnd)
            out.push.apply(out, __spreadArray([], __read(newEntities), false));
        if (i === objectEnd)
            out.push.apply(out, __spreadArray([], __read(additions), false));
        if (!remove.has(r))
            out.push(r);
    });
    var _loop_3 = function (r) {
        r.forEach(function (p, i) {
            if (p[0].trim() === '9' && p[1].trim() === '$HANDSEED' && r[i + 1])
                r[i + 1][1] = next.toString(16).toUpperCase();
        });
    };
    try {
        for (var out_1 = __values(out), out_1_1 = out_1.next(); !out_1_1.done; out_1_1 = out_1.next()) {
            var r = out_1_1.value;
            _loop_3(r);
        }
    }
    catch (e_6_1) { e_6 = { error: e_6_1 }; }
    finally {
        try {
            if (out_1_1 && !out_1_1.done && (_f = out_1.return)) _f.call(out_1);
        }
        finally { if (e_6) throw e_6.error; }
    }
    var result = out.flatMap(function (r) { return r.flat(); }).join(eol) + eol;
    return binary ? Uint8Array.from(result, function (c) { return c.charCodeAt(0); }) : result;
}
//# sourceMappingURL=AcApDxfObjectGroups.js.map