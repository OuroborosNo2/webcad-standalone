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
/** Geometry flag: outline dilation already applied (shared caches stay idempotent). */
var BAKED_FLAG = 'meshGlyphWeightBaked';
/** Default inflate as a fraction of the glyph's local AABB height (em-ish).
 * 精车 A‖B：0.07 相对改前已加肉，相对 COM 表头/加工要求仍偏瘦；
 * 0.10 再逼近 Plot 墨量（非 stroke 冒充）。过大易糊窄笔画（如 440C）。 */
export var DEFAULT_MESH_GLYPH_INFLATE_EM = 0.1;
/**
 * True when this object is a filled mesh glyph leaf (not SHX LineSegments).
 */
export function isFilledGlyphMesh(object) {
    return object.isMesh === true && !!object.geometry;
}
/**
 * Dilates filled mesh glyph outlines in the XY plane by offsetting boundary
 * vertices along averaged outward edge normals.
 *
 * Why: Bridge maps Standard/CJK styles to `simfang.ttf` mesh fills; triangulated
 * outlines read thinner than AutoCAD SHX/bigfont Plot ink. Thickening the
 * **filled contour** (bake) is the allowed G6 path — not hairline stroke width.
 *
 * Display-only: does not rewrite DXF, STYLE, advances, or Hub layout.
 * SHX stroke glyphs (`Line` / `LineSegments`) are left untouched.
 */
export function bakeMeshGlyphWeight(root, options) {
    var _a;
    if (options === void 0) { options = {}; }
    var inflateEm = (_a = options.inflateEm) !== null && _a !== void 0 ? _a : DEFAULT_MESH_GLYPH_INFLATE_EM;
    if (!(inflateEm > 0) || !Number.isFinite(inflateEm))
        return;
    root.traverse(function (object) {
        var _a;
        var _b;
        if (!isFilledGlyphMesh(object))
            return;
        var source = object.geometry;
        if ((_b = source.userData) === null || _b === void 0 ? void 0 : _b[BAKED_FLAG])
            return;
        var dilated = dilateFilledGlyphGeometry(source, inflateEm);
        if (!dilated)
            return;
        // Clone so mtext-renderer geometry caches stay pristine for other sizes /
        // callers; mark the clone so a second attach does not double-inflate.
        dilated.userData = __assign(__assign({}, dilated.userData), (_a = {}, _a[BAKED_FLAG] = true, _a));
        object.geometry = dilated;
    });
}
/**
 * Returns a new geometry with boundary vertices pushed outward, or `null`
 * when the mesh has no usable triangles / zero height.
 */
export function dilateFilledGlyphGeometry(geometry, inflateEm) {
    var e_1, _a, e_2, _b;
    var pos = geometry.getAttribute('position');
    if (!pos || pos.itemSize < 2 || pos.count < 3)
        return null;
    var minX = Infinity;
    var minY = Infinity;
    var maxX = -Infinity;
    var maxY = -Infinity;
    for (var i = 0; i < pos.count; i++) {
        var x = pos.getX(i);
        var y = pos.getY(i);
        if (x < minX)
            minX = x;
        if (y < minY)
            minY = y;
        if (x > maxX)
            maxX = x;
        if (y > maxY)
            maxY = y;
    }
    var height = maxY - minY;
    if (!(height > 1e-12) || !Number.isFinite(height))
        return null;
    var radius = inflateEm * height;
    if (!(radius > 0))
        return null;
    var index = geometry.getIndex();
    var triCount = index ? index.count / 3 : pos.count / 3;
    if (!(triCount >= 1) || !Number.isFinite(triCount))
        return null;
    /** Undirected edge key → how many triangles use it. */
    var edgeUse = new Map();
    /** Boundary edge list as vertex index pairs (oriented loosely). */
    var edges = [];
    var addEdge = function (a, b) {
        var _a;
        var lo = a < b ? a : b;
        var hi = a < b ? b : a;
        var key = "".concat(lo, "|").concat(hi);
        edgeUse.set(key, ((_a = edgeUse.get(key)) !== null && _a !== void 0 ? _a : 0) + 1);
    };
    var corner = function (tri, cornerIndex) {
        if (index)
            return index.getX(tri * 3 + cornerIndex);
        return tri * 3 + cornerIndex;
    };
    for (var t = 0; t < triCount; t++) {
        var i0 = corner(t, 0);
        var i1 = corner(t, 1);
        var i2 = corner(t, 2);
        addEdge(i0, i1);
        addEdge(i1, i2);
        addEdge(i2, i0);
    }
    try {
        for (var edgeUse_1 = __values(edgeUse), edgeUse_1_1 = edgeUse_1.next(); !edgeUse_1_1.done; edgeUse_1_1 = edgeUse_1.next()) {
            var _c = __read(edgeUse_1_1.value, 2), key = _c[0], use = _c[1];
            if (use !== 1)
                continue;
            var _d = __read(key.split('|').map(Number), 2), a = _d[0], b = _d[1];
            edges.push([a, b]);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (edgeUse_1_1 && !edgeUse_1_1.done && (_a = edgeUse_1.return)) _a.call(edgeUse_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
    if (edges.length === 0)
        return null;
    // Accumulated outward normals per boundary vertex.
    var nx = new Float64Array(pos.count);
    var ny = new Float64Array(pos.count);
    var hit = new Uint8Array(pos.count);
    var cx = (minX + maxX) * 0.5;
    var cy = (minY + maxY) * 0.5;
    try {
        for (var edges_1 = __values(edges), edges_1_1 = edges_1.next(); !edges_1_1.done; edges_1_1 = edges_1.next()) {
            var _e = __read(edges_1_1.value, 2), a = _e[0], b = _e[1];
            var ax = pos.getX(a);
            var ay = pos.getY(a);
            var bx = pos.getX(b);
            var by = pos.getY(b);
            var ex = bx - ax;
            var ey = by - ay;
            var len = Math.hypot(ex, ey);
            if (!(len > 1e-14))
                continue;
            // Two perpendiculars; pick the one pointing away from glyph centroid.
            var px = -ey / len;
            var py = ex / len;
            var mx = (ax + bx) * 0.5;
            var my = (ay + by) * 0.5;
            if (px * (mx - cx) + py * (my - cy) < 0) {
                px = -px;
                py = -py;
            }
            nx[a] += px;
            ny[a] += py;
            hit[a] = 1;
            nx[b] += px;
            ny[b] += py;
            hit[b] = 1;
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (edges_1_1 && !edges_1_1.done && (_b = edges_1.return)) _b.call(edges_1);
        }
        finally { if (e_2) throw e_2.error; }
    }
    var out = geometry.clone();
    var outPos = out.getAttribute('position');
    for (var i = 0; i < outPos.count; i++) {
        if (!hit[i])
            continue;
        var len = Math.hypot(nx[i], ny[i]);
        if (!(len > 1e-14))
            continue;
        outPos.setX(i, outPos.getX(i) + (nx[i] / len) * radius);
        outPos.setY(i, outPos.getY(i) + (ny[i] / len) * radius);
    }
    outPos.needsUpdate = true;
    out.computeBoundingBox();
    out.computeBoundingSphere();
    return out;
}
//# sourceMappingURL=AcTrMeshGlyphWeightBake.js.map