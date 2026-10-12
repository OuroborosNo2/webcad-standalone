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
import { AcDbBlockReference, AcDbGroup, AcGeMatrix3d } from '@mlightcad/data-model';
export var WEBCAD_GROUP_PREFIX = 'WEBCAD_GROUP_';
var supported = new Set(['LINE', 'CIRCLE', 'ARC', 'LWPOLYLINE', 'TEXT', 'MTEXT', 'INSERT']);
/** Native, independent object groups, not shared block definitions. */
var AcApObjectGroups = /** @class */ (function () {
    function AcApObjectGroups(db, source) {
        var _this = this;
        this.db = db;
        this.singleSelection = false;
        /** Retained through undo: export resolves current database state, never replays operations. */
        this.editedHandles = new Set();
        // Some proxy/dictionary records are not imported. Reserve their handles too.
        if (source) {
            var lines = source.split(/\r?\n/);
            for (var i = 0; i + 1 < lines.length; i += 2) {
                if (['5', '105'].includes(lines[i].trim()) && /^[0-9a-f]+$/i.test(lines[i + 1].trim()))
                    db.updateMaxHandle(lines[i + 1].trim());
            }
        }
        this.entries().forEach(function (_a) {
            var _b = __read(_a, 2), group = _b[1];
            return group.entityIds.forEach(function (id) { return _this.editedHandles.add(id); });
        });
    }
    AcApObjectGroups.prototype.entries = function () {
        return __spreadArray([], __read(this.db.objects.group.entries()), false).filter(function (_a) {
            var _b = __read(_a, 1), name = _b[0];
            return name.startsWith(WEBCAD_GROUP_PREFIX);
        });
    };
    AcApObjectGroups.prototype.expand = function (ids) {
        var e_1, _a, e_2, _b;
        if (this.singleSelection)
            return ids;
        var result = new Set(ids);
        try {
            for (var _c = __values(this.entries()), _d = _c.next(); !_d.done; _d = _c.next()) {
                var _e = __read(_d.value, 2), group = _e[1];
                if (group.selectable && group.entityIds.some(function (id) { return result.has(id); })) {
                    try {
                        for (var _f = (e_2 = void 0, __values(group.entityIds)), _g = _f.next(); !_g.done; _g = _f.next()) {
                            var id = _g.value;
                            if (this.db.tables.blockTable.getEntityById(id))
                                result.add(id);
                        }
                    }
                    catch (e_2_1) { e_2 = { error: e_2_1 }; }
                    finally {
                        try {
                            if (_g && !_g.done && (_b = _f.return)) _b.call(_f);
                        }
                        finally { if (e_2) throw e_2.error; }
                    }
                }
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_1) throw e_1.error; }
        }
        return __spreadArray([], __read(result), false);
    };
    AcApObjectGroups.prototype.validate = function (ids) {
        var e_3, _a;
        var _this = this;
        var _b;
        var entities = __spreadArray([], __read(new Set(ids)), false).map(function (id) { return _this.db.tables.blockTable.getEntityById(id); });
        var model = this.db.tables.blockTable.modelSpace;
        try {
            for (var entities_1 = __values(entities), entities_1_1 = entities_1.next(); !entities_1_1.done; entities_1_1 = entities_1.next()) {
                var entity = entities_1_1.value;
                if (!entity || entity.ownerId !== model.objectId)
                    throw new Error('仅支持当前模型空间的顶层对象。');
                if (!supported.has(entity.dxfTypeName))
                    throw new Error("\u6682\u4E0D\u652F\u6301 ".concat(entity.dxfTypeName, " \u5206\u7EC4\u5199\u56DE\uFF1B\u672A\u4FEE\u6539\u4EFB\u4F55\u5BF9\u8C61\u3002"));
                if ((_b = this.db.tables.layerTable.getAt(entity.layer)) === null || _b === void 0 ? void 0 : _b.isLocked)
                    throw new Error('选中对象包含锁定图层，请先解锁。');
                if (entity instanceof AcDbBlockReference && __spreadArray([], __read(entity.attributeIterator()), false).length) {
                    throw new Error('带属性的块引用暂不支持整体复制，请先取消选择该对象。');
                }
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (entities_1_1 && !entities_1_1.done && (_a = entities_1.return)) _a.call(entities_1);
            }
            finally { if (e_3) throw e_3.error; }
        }
        return entities;
    };
    AcApObjectGroups.prototype.create = function (ids) {
        var _this = this;
        var entities = this.validate(ids);
        if (entities.length < 2)
            throw new Error('请先选择至少两个对象，再建立分组。');
        if (this.entries().some(function (_a) {
            var _b = __read(_a, 2), group = _b[1];
            return group.entityIds.some(function (id) { return ids.includes(id); });
        })) {
            throw new Error('对象已属于一个分组，请先解除原分组。');
        }
        var index = 1;
        while (this.db.objects.group.has(WEBCAD_GROUP_PREFIX + index))
            index++;
        var name = WEBCAD_GROUP_PREFIX + index;
        var group = new AcDbGroup();
        group.name = name;
        group.selectable = true;
        group.unnamed = false;
        group.entityIds = entities.map(function (entity) { return entity.objectId; });
        this.db.objects.group.setAt(name, group);
        entities.forEach(function (entity) { return _this.editedHandles.add(entity.objectId); });
        return name;
    };
    AcApObjectGroups.prototype.ungroup = function (ids) {
        var _this = this;
        var entries = this.entries().filter(function (_a) {
            var _b = __read(_a, 2), group = _b[1];
            return group.entityIds.some(function (id) { return ids.includes(id); });
        });
        entries.forEach(function (_a) {
            var _b = __read(_a, 1), name = _b[0];
            return _this.db.objects.group.remove(name);
        });
        return entries.length;
    };
    AcApObjectGroups.prototype.translate = function (ids, delta, copy) {
        var e_4, _a;
        var _this = this;
        var _b, _c;
        var entities = this.validate(ids);
        var matrix = new AcGeMatrix3d().makeTranslation(delta.x, delta.y, (_b = delta.z) !== null && _b !== void 0 ? _b : 0);
        if (![delta.x, delta.y, (_c = delta.z) !== null && _c !== void 0 ? _c : 0].every(Number.isFinite))
            throw new Error('位移必须是有效数字。');
        if (!copy) {
            entities.forEach(function (entity) {
                _this.db.openEntityForWrite(entity).transformBy(matrix);
                _this.editedHandles.add(entity.objectId);
            });
            return ids;
        }
        var copies = entities.map(function (entity) { return entity.clone(); });
        if (copies.some(function (entity) { return !entity; }))
            throw new Error('对象无法完整复制，已取消。');
        copies.forEach(function (entity) { return entity.transformBy(matrix); });
        this.db.tables.blockTable.modelSpace.appendEntity(copies);
        var mapping = new Map(entities.map(function (entity, index) { return [entity.objectId, copies[index].objectId]; }));
        try {
            for (var _d = __values(this.entries()), _e = _d.next(); !_e.done; _e = _d.next()) {
                var _f = __read(_e.value, 2), group = _f[1];
                if (group.entityIds.every(function (id) { return mapping.has(id); }))
                    this.create(group.entityIds.map(function (id) { return mapping.get(id); }));
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
            }
            finally { if (e_4) throw e_4.error; }
        }
        copies.forEach(function (entity) { return _this.editedHandles.add(entity.objectId); });
        return copies.map(function (entity) { return entity.objectId; });
    };
    return AcApObjectGroups;
}());
export { AcApObjectGroups };
//# sourceMappingURL=AcApObjectGroups.js.map