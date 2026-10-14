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
import { applyAutocadPaperColor } from './AcApAciColorProfile';
var color = function (value) { return "#".concat(value.toString(16).padStart(6, '0')); };
var n = function (value) {
    if (!Number.isFinite(value))
        throw new Error('Non-finite vector PDF coordinate');
    return Number(value.toFixed(6));
};
/** Force black pen / keep near-white fills — Align AutoCAD Plot monochrome.ctb. */
export function forceMonochromeRgb(value) {
    var r = (value >> 16) & 0xff;
    var g = (value >> 8) & 0xff;
    var b = value & 0xff;
    if (r >= 240 && g >= 240 && b >= 240)
        return 0xffffff;
    return 0x000000;
}
/**
 * LineMaterial.linewidth is CAD hundredths-of-mm / 40.
 * *1.15: after portrait A4 fix, *0.95 + hairline floor collapsed CTB hierarchy
 * (outlines ≈ dims). Slightly reopen thick/thin gap vs COM mono.ctb.
 */
export function sceneStrokeWidthFromLineWidth(lineWidth, hairline) {
    if (lineWidth == null || !(lineWidth > 0) || !Number.isFinite(lineWidth)) {
        return hairline;
    }
    return Math.max(hairline, Number((lineWidth * 1.15).toFixed(4)));
}
/** Pure vector output from the same glyph geometry that was rendered on screen.
 * Text is deliberately outlined: no embedded-font relayout, whitespace loss,
 * or fallback-font substitution can move it during PDF conversion.
 */
export function sceneBatchesToSvg(lines, meshes, options) {
    var e_1, _a, e_2, _b;
    var _c, _d, _e, _f, _g, _h, _j;
    if (options === void 0) { options = {}; }
    var profile = (_c = options.colorProfile) !== null && _c !== void 0 ? _c : 'autocad';
    var paint = function (value) {
        if (options.monochrome)
            return forceMonochromeRgb(value);
        if (profile === 'autocad')
            return applyAutocadPaperColor(value);
        return value;
    };
    // Monochrome hairline floor for missing lineWidth; keep below outline mapping
    // so thin dims do not match thick contours (0.45 collapsed hierarchy).
    var hairline = (_d = options.strokeWidth) !== null && _d !== void 0 ? _d : (options.monochrome ? 0.35 : 0.12);
    var showLineWeight = !!options.showLineWeight;
    var strokeFor = function (lineWidth) {
        return showLineWeight
            ? sceneStrokeWidthFromLineWidth(lineWidth, hairline)
            : hairline;
    };
    // Without lineWeight, keep non-scaling stroke so zoom/viewBox does not thin pens.
    var strokeAttrs = function (width) {
        return showLineWeight
            ? "stroke-width=\"".concat(width, "\"")
            : "stroke-width=\"".concat(width, "\" vector-effect=\"non-scaling-stroke\"");
    };
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    var point = function (batch, index) {
        var x = n(batch.positions[index * 3] + batch.offset[0]);
        var y = n(-(batch.positions[index * 3 + 1] + batch.offset[1]));
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
        return [x, y];
    };
    var parts = [];
    var _loop_1 = function (batch) {
        var e_3, _k, e_4, _l;
        if (batch.gradientFill)
            throw new Error('Gradient fill is not supported by scene vector PDF');
        var ids = (_e = batch.indices) !== null && _e !== void 0 ? _e : Array.from({ length: batch.positions.length / 3 }, function (_, i) { return i; });
        if (batch.points) {
            try {
                for (var ids_1 = (e_3 = void 0, __values(ids)), ids_1_1 = ids_1.next(); !ids_1_1.done; ids_1_1 = ids_1.next()) {
                    var i = ids_1_1.value;
                    var _m = __read(point(batch, i), 2), x = _m[0], y = _m[1];
                    parts.push("<circle cx=\"".concat(x, "\" cy=\"").concat(y, "\" r=\"0.08\" fill=\"").concat(color(paint(batch.color)), "\"/>"));
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (ids_1_1 && !ids_1_1.done && (_k = ids_1.return)) _k.call(ids_1);
                }
                finally { if (e_3) throw e_3.error; }
            }
            return "continue";
        }
        var d = '';
        for (var i = 0; i + 2 < ids.length; i += 3) {
            d += "M".concat(point(batch, ids[i]).join(' '), "L").concat(point(batch, ids[i + 1]).join(' '), "L").concat(point(batch, ids[i + 2]).join(' '), "Z");
        }
        if (d && batch.hatchPattern) {
            // Clip repeated vector strokes to the actual triangulated hatch boundary,
            // including holes. Never turn a shader pattern into a solid black mesh.
            var id = "hatch-".concat(parts.length);
            var strokes = [];
            var points = Array.from(ids, function (i) { return point(batch, i); });
            var rotation = batch.hatchPattern.patternAngle;
            var _loop_3 = function (line) {
                var e_5, _q;
                var angle = line.angle + rotation;
                var dx = Math.cos(angle), dy = Math.sin(angle);
                var bx = line.base[0] * Math.cos(rotation) -
                    line.base[1] * Math.sin(rotation) +
                    batch.offset[0];
                var by = line.base[0] * Math.sin(rotation) +
                    line.base[1] * Math.cos(rotation) +
                    batch.offset[1];
                var local = points.map(function (_a) {
                    var _b = __read(_a, 2), x = _b[0], y = _b[1];
                    return [
                        (x - bx) * dx + (-y - by) * dy,
                        -(x - bx) * dy + (-y - by) * dx
                    ];
                });
                var xs = local.map(function (p) { return p[0]; }), ys = local.map(function (p) { return p[1]; });
                var xmin = Math.min.apply(Math, __spreadArray([], __read(xs), false)), xmax = Math.max.apply(Math, __spreadArray([], __read(xs), false));
                var dashed = line.patternLength > 0 && line.dashLengths.length > 0;
                var spacing = dashed
                    ? Math.abs(line.offset[1])
                    : Math.hypot.apply(Math, __spreadArray([], __read(line.offset), false));
                if (!(spacing > 1e-8))
                    throw new Error('Invalid hatch spacing');
                var first = Math.floor(Math.min.apply(Math, __spreadArray([], __read(ys), false)) / spacing), last = Math.ceil(Math.max.apply(Math, __spreadArray([], __read(ys), false)) / spacing);
                if (last - first > 10000)
                    throw new Error('Excessive hatch complexity');
                var world = function (x, y) {
                    return "".concat(n(bx + x * dx - y * dy), " ").concat(n(-(by + x * dy + y * dx)));
                };
                for (var k = first; k <= last; k++) {
                    var y = k * spacing;
                    if (!dashed) {
                        strokes.push("M".concat(world(xmin, y), "L").concat(world(xmax, y)));
                        continue;
                    }
                    var shift = (y * line.offset[0]) / line.offset[1];
                    var start = Math.floor((xmin - shift) / line.patternLength);
                    var end = Math.ceil((xmax - shift) / line.patternLength);
                    if (end - start > 10000)
                        throw new Error('Excessive hatch dash complexity');
                    for (var j = start; j <= end; j++) {
                        var x = shift + j * line.patternLength;
                        try {
                            for (var _r = (e_5 = void 0, __values(line.dashLengths)), _s = _r.next(); !_s.done; _s = _r.next()) {
                                var dash = _s.value;
                                if (dash >= 0) {
                                    var a = Math.max(xmin, x), b = Math.min(xmax, x + Math.max(dash, 0.08));
                                    if (b > a)
                                        strokes.push("M".concat(world(a, y), "L").concat(world(b, y)));
                                }
                                x += Math.abs(dash);
                            }
                        }
                        catch (e_5_1) { e_5 = { error: e_5_1 }; }
                        finally {
                            try {
                                if (_s && !_s.done && (_q = _r.return)) _q.call(_r);
                            }
                            finally { if (e_5) throw e_5.error; }
                        }
                    }
                }
            };
            try {
                for (var _o = (e_4 = void 0, __values(batch.hatchPattern.patternLines)), _p = _o.next(); !_p.done; _p = _o.next()) {
                    var line = _p.value;
                    _loop_3(line);
                }
            }
            catch (e_4_1) { e_4 = { error: e_4_1 }; }
            finally {
                try {
                    if (_p && !_p.done && (_l = _o.return)) _l.call(_o);
                }
                finally { if (e_4) throw e_4.error; }
            }
            // HATCH: slight thicken vs hairline; 2.2 made 精车剖面过重吞内部细节。
            var hatchWidth = showLineWeight
                ? Math.max(hairline, Number((hairline * 1.5).toFixed(4)))
                : hairline;
            parts.push("<defs><clipPath id=\"".concat(id, "\" clipPathUnits=\"userSpaceOnUse\"><path d=\"").concat(d, "\"/></clipPath></defs><g clip-path=\"url(#").concat(id, ")\"><path fill=\"none\" stroke=\"").concat(color(paint(batch.color)), "\" ").concat(strokeAttrs(hatchWidth), " d=\"").concat(strokes.join(''), "\"/></g>"));
        }
        else if (d)
            parts.push("<path fill=\"".concat(color(paint(batch.color)), "\" d=\"").concat(d, "\"/>"));
    };
    try {
        for (var meshes_1 = __values(meshes), meshes_1_1 = meshes_1.next(); !meshes_1_1.done; meshes_1_1 = meshes_1.next()) {
            var batch = meshes_1_1.value;
            _loop_1(batch);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (meshes_1_1 && !meshes_1_1.done && (_a = meshes_1.return)) _a.call(meshes_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
    var _loop_2 = function (batch) {
        var ids = (_f = batch.indices) !== null && _f !== void 0 ? _f : Array.from({ length: batch.positions.length / 3 }, function (_, i) { return i; });
        var d = '';
        var _loop_4 = function (i) {
            var a = point(batch, ids[i]), b = point(batch, ids[i + 1]);
            var pattern = (_g = batch.linePattern) === null || _g === void 0 ? void 0 : _g.pattern.map(function (v) { return v * batch.linePattern.viewportScale; });
            if (!(pattern === null || pattern === void 0 ? void 0 : pattern.length) || !pattern.some(function (v) { return v < 0; })) {
                d += "M".concat(a.join(' '), "L").concat(b.join(' '));
                return "continue";
            }
            var length_1 = Math.hypot(b[0] - a[0], b[1] - a[1]);
            var period = pattern.reduce(function (sum, v) { return sum + Math.abs(v); }, 0);
            if (period <= 0 || length_1 <= 0)
                return "continue";
            var phase = ((_j = (_h = batch.lineDistances) === null || _h === void 0 ? void 0 : _h[ids[i]]) !== null && _j !== void 0 ? _j : 0) % period;
            var k = 0;
            while (k < pattern.length - 1 && phase >= Math.abs(pattern[k]))
                phase -= Math.abs(pattern[k++]);
            var t = 0, guard = 0;
            while (t < length_1 && guard++ < 100000) {
                var end = Math.min(length_1, t + Math.abs(pattern[k]) - phase);
                if (pattern[k] > 0 && end > t) {
                    var p = function (v) {
                        return "".concat(n(a[0] + ((b[0] - a[0]) * v) / length_1), " ").concat(n(a[1] + ((b[1] - a[1]) * v) / length_1));
                    };
                    d += "M".concat(p(t), "L").concat(p(end));
                }
                t = end;
                phase = 0;
                k = (k + 1) % pattern.length;
            }
            if (guard >= 100000)
                throw new Error('Excessive line pattern complexity');
        };
        for (var i = 0; i + 1 < ids.length; i += 2) {
            _loop_4(i);
        }
        if (d) {
            var width = strokeFor(batch.lineWidth);
            parts.push("<path fill=\"none\" stroke=\"".concat(color(paint(batch.color)), "\" ").concat(strokeAttrs(width), " d=\"").concat(d, "\"/>"));
        }
    };
    try {
        for (var lines_1 = __values(lines), lines_1_1 = lines_1.next(); !lines_1_1.done; lines_1_1 = lines_1.next()) {
            var batch = lines_1_1.value;
            _loop_2(batch);
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (lines_1_1 && !lines_1_1.done && (_b = lines_1.return)) _b.call(lines_1);
        }
        finally { if (e_2) throw e_2.error; }
    }
    if (!parts.length)
        throw new Error('Empty rendered scene cannot be exported as PDF');
    var margin = Math.max(maxX - minX, maxY - minY) * 0.01;
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"".concat(n(minX - margin), " ").concat(n(minY - margin), " ").concat(n(maxX - minX + 2 * margin), " ").concat(n(maxY - minY + 2 * margin), "\">").concat(parts.join(''), "</svg>");
}
//# sourceMappingURL=AcApSceneVectorSvg.js.map