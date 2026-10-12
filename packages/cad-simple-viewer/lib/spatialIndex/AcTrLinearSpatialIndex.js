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
import { estimateSpatialItemsBytes, isSpatialBoxFullyInside } from './AcTrSpatialIndex';
/** Approx. Map entry overhead (key pointer + value pointer + slot). */
var MAP_ENTRY_BYTES = 40;
/**
 * A simple spatial index implementation that performs linear scanning
 * over all stored bounding boxes.
 *
 * This index does not build any spatial acceleration structure. All
 * spatial queries are executed by iterating through the full item list
 * and testing bounding-box intersection one by one.
 *
 * Typical use cases:
 * - Small datasets where index construction overhead is unnecessary
 * - Highly dynamic data with frequent insert/remove operations
 * - Debugging or validation of spatial query correctness
 * - Fallback implementation when spatial indexing is not available
 *
 * Time complexity:
 * - Insert / Remove: O(1)
 * - Search / Collides: O(n)
 *
 * This implementation is memory-efficient and predictable, but does
 * not scale well for large numbers of items.
 */
var AcTrLinearSpatialIndex = /** @class */ (function () {
    function AcTrLinearSpatialIndex() {
        /**
         * Items keyed by object id, or by an internal anon key when `item.id` is
         * empty so multiple hatch fill islands can coexist.
         */
        this.items = new Map();
        this.anonKeySeq = 0;
    }
    AcTrLinearSpatialIndex.prototype.storageKey = function (item) {
        if (typeof item.id === 'string' && item.id.length > 0) {
            return item.id;
        }
        return "__anon_".concat(this.anonKeySeq++);
    };
    AcTrLinearSpatialIndex.prototype.insert = function (item) {
        if (typeof item.id === 'string' && item.id.length > 0) {
            this.items.set(item.id, item);
            return;
        }
        this.items.set(this.storageKey(item), item);
    };
    AcTrLinearSpatialIndex.prototype.load = function (items) {
        var e_1, _a;
        try {
            for (var items_1 = __values(items), items_1_1 = items_1.next(); !items_1_1.done; items_1_1 = items_1.next()) {
                var item = items_1_1.value;
                this.insert(item);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (items_1_1 && !items_1_1.done && (_a = items_1.return)) _a.call(items_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
    };
    AcTrLinearSpatialIndex.prototype.remove = function (item) {
        var e_2, _a;
        if (typeof item.id === 'string' && item.id.length > 0) {
            this.items.delete(item.id);
            return;
        }
        try {
            for (var _b = __values(this.items), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), key = _d[0], value = _d[1];
                if (value === item ||
                    (value.id === item.id &&
                        value.minX === item.minX &&
                        value.minY === item.minY &&
                        value.maxX === item.maxX &&
                        value.maxY === item.maxY)) {
                    this.items.delete(key);
                    return;
                }
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_2) throw e_2.error; }
        }
    };
    AcTrLinearSpatialIndex.prototype.removeById = function (id) {
        if (typeof id === 'string' && id.length > 0) {
            this.items.delete(id);
        }
    };
    AcTrLinearSpatialIndex.prototype.clear = function () {
        this.items.clear();
    };
    AcTrLinearSpatialIndex.prototype.search = function (bbox, options) {
        var e_3, _a;
        var result = [];
        try {
            for (var _b = __values(this.items.values()), _c = _b.next(); !_c.done; _c = _b.next()) {
                var item = _c.value;
                if (!intersects(item, bbox)) {
                    continue;
                }
                if ((options === null || options === void 0 ? void 0 : options.selectionMode) === 'window' &&
                    !isSpatialBoxFullyInside(item, bbox)) {
                    continue;
                }
                result.push(item);
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_3) throw e_3.error; }
        }
        return result;
    };
    AcTrLinearSpatialIndex.prototype.collides = function (bbox) {
        var e_4, _a;
        try {
            for (var _b = __values(this.items.values()), _c = _b.next(); !_c.done; _c = _b.next()) {
                var item = _c.value;
                if (intersects(item, bbox)) {
                    return true;
                }
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_4) throw e_4.error; }
        }
        return false;
    };
    AcTrLinearSpatialIndex.prototype.all = function () {
        return Array.from(this.items.values());
    };
    AcTrLinearSpatialIndex.prototype.getStats = function () {
        var items = this.all();
        var itemCount = items.length;
        return {
            kind: 'linear',
            itemCount: itemCount,
            estimatedBytes: estimateSpatialItemsBytes(items) + itemCount * MAP_ENTRY_BYTES
        };
    };
    return AcTrLinearSpatialIndex;
}());
export { AcTrLinearSpatialIndex };
function intersects(a, b) {
    return !(a.maxX < b.minX ||
        a.minX > b.maxX ||
        a.maxY < b.minY ||
        a.minY > b.maxY);
}
//# sourceMappingURL=AcTrLinearSpatialIndex.js.map