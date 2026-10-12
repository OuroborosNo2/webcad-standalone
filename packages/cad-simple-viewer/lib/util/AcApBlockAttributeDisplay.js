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
var configured = new WeakSet();
/**
 * Compatibility for data-model 1.12.5: its block cache also draws variable
 * ATTDEF defaults, on top of the INSERT's actual ATTRIB values. Definitions
 * are templates, not a second visible value. Constant definitions still draw.
 * Install a per-object drawing guard, never edit visibility/flags/text or DXF.
 */
export function acapConfigureBlockAttributeDisplay(database, rootBlock) {
    var e_1, _a;
    var count = 0;
    var pending = rootBlock
        ? [rootBlock]
        : __spreadArray([], __read(database.tables.blockTable.newIterator()), false);
    var visited = new Set();
    while (pending.length) {
        var block = pending.pop();
        if (visited.has(block))
            continue;
        visited.add(block);
        if (block.isModelSapce || block.isPaperSapce)
            continue;
        var _loop_1 = function (entity) {
            var nested = entity.blockTableRecord;
            if (nested)
                pending.push(nested);
            if (entity.dxfTypeName !== 'ATTDEF' || configured.has(entity))
                return "continue";
            var definition = entity;
            var originalDraw = definition.subWorldDraw;
            definition.subWorldDraw = function (renderer, delay) {
                var _a;
                var owner = (_a = this.database) === null || _a === void 0 ? void 0 : _a.tables.blockTable.getIdAt(this.ownerId);
                var isLoose = (owner === null || owner === void 0 ? void 0 : owner.isModelSapce) || (owner === null || owner === void 0 ? void 0 : owner.isPaperSapce);
                if (!isLoose && !this.isConst)
                    return undefined;
                return originalDraw.call(this, renderer, delay);
            };
            configured.add(entity);
            count++;
        };
        try {
            for (var _b = (e_1 = void 0, __values(block.newIterator())), _c = _b.next(); !_c.done; _c = _b.next()) {
                var entity = _c.value;
                _loop_1(entity);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
    }
    return count;
}
//# sourceMappingURL=AcApBlockAttributeDisplay.js.map