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
import { AcDbBlockReference, AcDbBlockTableRecord, AcDbText, AcGeMatrix3d, AcGePoint3d } from '@mlightcad/data-model';
import { acapRunServiceEdit } from './AcApServiceEdit';
/** Opt-in isolated feature. Native BLOCK definitions + INSERT references, not GROUP. */
export var SHARED_BLOCK_PREFIX = 'WEBCAD_BLOCK_';
export var decodeBlockText = function (text) { return text.replace(/\\U\+([0-9a-f]{4})/gi, function (_, h) { return String.fromCharCode(parseInt(h, 16)); }); };
var supported = new Set(['LINE', 'CIRCLE', 'ARC', 'LWPOLYLINE', 'TEXT', 'MTEXT']);
var services = new WeakMap();
export function sharedBlocksFor(db, source) {
    var service = services.get(db);
    if (!service) {
        service = new AcApSharedBlocks(db, source);
        services.set(db, service);
    }
    return service;
}
var AcApSharedBlocks = /** @class */ (function () {
    function AcApSharedBlocks(db, source) {
        var _this = this;
        this.db = db;
        this.touchedNames = new Set();
        this.touchedTopLevel = new Set();
        this.wrapperHandles = new Map();
        var lines = (source !== null && source !== void 0 ? source : '').split(/\r?\n/);
        for (var i = 0; i + 1 < lines.length; i += 2)
            if (['5', '105'].includes(lines[i].trim()) && /^[a-f0-9]+$/i.test(lines[i + 1].trim()))
                db.updateMaxHandle(lines[i + 1].trim());
        this.definitions().forEach(function (b) { return _this.instances(b.name).forEach(function (e) { return _this.touchedTopLevel.add(e.objectId); }); });
    }
    AcApSharedBlocks.prototype.definitions = function () {
        return __spreadArray([], __read(this.db.tables.blockTable.newIterator()), false).filter(function (b) { return b.name.startsWith(SHARED_BLOCK_PREFIX); });
    };
    AcApSharedBlocks.prototype.definition = function (name) {
        var _a;
        var b = (_a = this.db.tables.blockTable.getAt(name)) !== null && _a !== void 0 ? _a : this.definitions().find(function (b) { return decodeBlockText(b.name) === decodeBlockText(name); });
        if (!b || !name.startsWith(SHARED_BLOCK_PREFIX) || b.isUnresolvedXref)
            throw new Error('请选择本功能创建的普通共享块。');
        return b;
    };
    AcApSharedBlocks.prototype.instances = function (name) {
        return __spreadArray([], __read(this.db.tables.blockTable.modelSpace.newIterator()), false).filter(function (e) { var _a, _b; return e instanceof AcDbBlockReference && decodeBlockText((_b = (_a = e.blockTableRecord) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : '') === decodeBlockText(name); });
    };
    AcApSharedBlocks.prototype.unlocked = function (e) {
        var _a;
        if ((_a = this.db.tables.layerTable.getAt(e.layer)) === null || _a === void 0 ? void 0 : _a.isLocked)
            throw new Error('对象或实例位于锁定图层，请先解锁。');
    };
    AcApSharedBlocks.prototype.ready = function () {
        if (this.db.transactionManager.hasTransaction())
            throw new Error('请先结束当前绘图或文字编辑命令。');
    };
    AcApSharedBlocks.prototype.point = function (x, y) {
        if (![x, y].every(Number.isFinite))
            throw new Error('坐标必须是有效数字。');
        return new AcGePoint3d(x, y, 0);
    };
    AcApSharedBlocks.prototype.create = function (label, ids, x, y) {
        var e_1, _a;
        var _this = this;
        if (x === void 0) { x = 0; }
        if (y === void 0) { y = 0; }
        this.ready();
        var point = this.point(x, y);
        label = label.trim();
        if (!label || label.length > 80 || /[<>/\\":;?*|=,\x00-\x1f]/.test(label))
            throw new Error('块名称为空、过长或含非法字符。');
        var name = SHARED_BLOCK_PREFIX + label;
        if (__spreadArray([], __read(this.db.tables.blockTable.newIterator()), false).some(function (b) { return decodeBlockText(b.name).toLowerCase() === name.toLowerCase(); }))
            throw new Error('块名已存在；可插入已有块，不可静默覆盖。');
        var model = this.db.tables.blockTable.modelSpace;
        var entities = __spreadArray([], __read(new Set(ids)), false).map(function (id) { return _this.db.tables.blockTable.getEntityById(id); });
        if (!entities.length)
            throw new Error('请先选择要封装的对象。');
        try {
            for (var entities_1 = __values(entities), entities_1_1 = entities_1.next(); !entities_1_1.done; entities_1_1 = entities_1.next()) {
                var e = entities_1_1.value;
                if (!e || e.ownerId !== model.objectId || !supported.has(e.dxfTypeName))
                    throw new Error('第一版仅支持模型空间顶层线、圆、圆弧、多段线和文字；嵌套块、属性和尺寸暂不支持。');
                this.unlocked(e);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (entities_1_1 && !entities_1_1.done && (_a = entities_1.return)) _a.call(entities_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
        // Do not silently break partial membership in existing native groups.
        var groups = __spreadArray([], __read(this.db.objects.group.entries()), false).filter(function (_a) {
            var _b = __read(_a, 2), g = _b[1];
            return g.entityIds.some(function (id) { return ids.includes(id); });
        });
        if (groups.length)
            throw new Error('选中对象属于分组，请先解除分组，再创建共享块。');
        var clones = entities.map(function (e) { return e.clone(); });
        if (clones.some(function (e) { return !e; }))
            throw new Error('对象不能完整复制，未创建块。');
        var shift = new AcGeMatrix3d().makeTranslation(-x, -y, 0);
        clones.forEach(function (e) { return e.transformBy(shift); });
        return acapRunServiceEdit(this.db, '创建共享块', function () {
            var block = new AcDbBlockTableRecord({ name: name });
            _this.db.tables.blockTable.add(block);
            block.appendEntity(clones);
            var insert = new AcDbBlockReference(name);
            insert.position = point;
            model.appendEntity(insert);
            entities.forEach(function (e) { _this.touchedTopLevel.add(e.objectId); _this.db.openEntityForWrite(e).erase(); });
            _this.touchedNames.add(name);
            _this.touchedTopLevel.add(insert.objectId);
            _this.wrapperHandles.set(name, [_this.db.generateHandle(), _this.db.generateHandle()]);
            return insert.objectId;
        });
    };
    AcApSharedBlocks.prototype.insert = function (name, x, y, rotation, scale) {
        var _this = this;
        var _a;
        if (rotation === void 0) { rotation = 0; }
        if (scale === void 0) { scale = 1; }
        this.ready();
        name = this.definition(name).name;
        var p = this.point(x, y);
        if (!Number.isFinite(rotation) || !Number.isFinite(scale) || scale <= 0)
            throw new Error('旋转角和正缩放比例必须有效。');
        if ((_a = this.db.tables.layerTable.getAt(this.db.clayer)) === null || _a === void 0 ? void 0 : _a.isLocked)
            throw new Error('当前图层已锁定。');
        return acapRunServiceEdit(this.db, '插入共享块', function () {
            var e = new AcDbBlockReference(name);
            e.position = p;
            e.rotation = rotation * Math.PI / 180;
            e.scaleFactors = { x: scale, y: scale, z: scale };
            e.layer = _this.db.clayer;
            _this.db.tables.blockTable.modelSpace.appendEntity(e);
            _this.touchedTopLevel.add(e.objectId);
            return e.objectId;
        });
    };
    AcApSharedBlocks.prototype.transform = function (id, dx, dy, copy) {
        var _this = this;
        var _a, _b;
        this.ready();
        this.point(dx, dy);
        var e = this.db.tables.blockTable.getEntityById(id);
        if (!(e instanceof AcDbBlockReference) || e.ownerId !== this.db.tables.blockTable.modelSpace.objectId)
            throw new Error('请只选择一个共享块实例。');
        this.definition((_b = (_a = e.blockTableRecord) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : '');
        this.unlocked(e);
        return acapRunServiceEdit(this.db, copy ? '复制共享块实例' : '移动共享块实例', function () {
            var target = copy ? e.clone() : _this.db.openEntityForWrite(e);
            target.transformBy(new AcGeMatrix3d().makeTranslation(dx, dy, 0));
            if (copy)
                _this.db.tables.blockTable.modelSpace.appendEntity(target);
            _this.touchedTopLevel.add(target.objectId);
            return target.objectId;
        });
    };
    /** Atomic typed API for later feature integration. Coordinates are block-local. */
    AcApSharedBlocks.prototype.update = function (name, edits) {
        var _this = this;
        this.ready();
        var block = this.definition(name);
        this.instances(name).forEach(function (e) { return _this.unlocked(e); });
        var members = __spreadArray([], __read(block.newIterator()), false);
        if (new Set(edits.map(function (e) { return e.id; })).size !== edits.length)
            throw new Error('同一成员不能重复提交。');
        if (members.every(function (e) { return edits.some(function (edit) { return edit.id === e.objectId && edit.remove; }); }))
            throw new Error('至少保留一个块成员。');
        var prepared = edits.map(function (edit) {
            var _a, _b;
            var e = members.find(function (e) { return e.objectId === edit.id; });
            if (!e || !supported.has(e.dxfTypeName))
                throw new Error('块成员不存在或类型暂不支持。');
            _this.unlocked(e);
            _this.point((_a = edit.dx) !== null && _a !== void 0 ? _a : 0, (_b = edit.dy) !== null && _b !== void 0 ? _b : 0);
            if (edit.text !== undefined && !['TEXT', 'MTEXT'].includes(e.dxfTypeName))
                throw new Error('只有文字对象可以修改内容。');
            if (edit.text !== undefined && (typeof edit.text !== 'string' || edit.text.length > 10000))
                throw new Error('文字内容无效或过长。');
            if (edit.radius !== undefined && (!['CIRCLE', 'ARC'].includes(e.dxfTypeName) || !Number.isFinite(edit.radius) || edit.radius <= 0))
                throw new Error('半径必须大于零。');
            if (edit.height !== undefined && (!['TEXT', 'MTEXT'].includes(e.dxfTypeName) || !Number.isFinite(edit.height) || edit.height <= 0))
                throw new Error('字高必须大于零。');
            return { e: e, edit: edit };
        });
        return acapRunServiceEdit(this.db, '编辑共享块定义', function () {
            prepared.forEach(function (_a) {
                var _b, _c;
                var e = _a.e, edit = _a.edit;
                var w = _this.db.openEntityForWrite(e);
                if (edit.remove) {
                    w.erase();
                    return;
                }
                if (edit.text !== undefined) {
                    if (e.dxfTypeName === 'TEXT')
                        w.textString = edit.text;
                    else
                        w.contents = edit.text;
                }
                if (edit.height !== undefined)
                    w.height = edit.height;
                if (edit.radius !== undefined)
                    w.radius = edit.radius;
                if (edit.dx || edit.dy)
                    w.transformBy(new AcGeMatrix3d().makeTranslation((_b = edit.dx) !== null && _b !== void 0 ? _b : 0, (_c = edit.dy) !== null && _c !== void 0 ? _c : 0, 0));
            });
            _this.touchedNames.add(name);
        });
    };
    AcApSharedBlocks.prototype.addText = function (name, text, x, y, height) {
        var _this = this;
        if (height === void 0) { height = 2.5; }
        this.ready();
        var block = this.definition(name);
        var p = this.point(x, y);
        this.instances(name).forEach(function (e) { return _this.unlocked(e); });
        if (!text || text.length > 10000 || !Number.isFinite(height) || height <= 0)
            throw new Error('文字和字高必须有效。');
        return acapRunServiceEdit(this.db, '块内新增文字', function () {
            var t = new AcDbText();
            t.textString = text;
            t.position = p;
            t.height = height;
            block.appendEntity(t);
            _this.touchedNames.add(name);
            return t.objectId;
        });
    };
    return AcApSharedBlocks;
}());
export { AcApSharedBlocks };
//# sourceMappingURL=AcApSharedBlocks.js.map