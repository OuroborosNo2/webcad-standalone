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
 * Approximate monochrome.ctb **pen** scale from source RGB (before mono paint).
 *
 * CAXA/精车等图实体线宽多为 Default/ByLayer（-3/-1）→ LineMaterial.linewidth
 * 塌成同一档；COM Plot 仍靠 CTB「颜色→笔宽」拉开轮廓与尺寸细线。
 * 此处仅作用于 stroke 层级，**禁止**用来冒充字重（P1.4）。
 */
export function ctbLikePenScale(rgb) {
    var value = rgb & 0xffffff;
    var r = (value >> 16) & 0xff;
    var g = (value >> 8) & 0xff;
    var b = value & 0xff;
    // Yellow / bright dims (ACI 2…) → thin pen
    if (r >= 180 && g >= 180 && b <= 100)
        return 0.55;
    // Cyan / green centerlines & marks
    if (r <= 80 && g >= 180 && b >= 180)
        return 0.55;
    if (r <= 80 && g >= 180 && b <= 100)
        return 0.6;
    // ACI 30 orange body / outlines — thick, but P1.1 1.45 在精车 mono 偏「糊墨」
    // （G9 残留）：略压到 1.28，仍明显粗于黄/青细笔。
    if (r >= 200 && g >= 70 && g <= 190 && b <= 90)
        return 1.28;
    // Light gray (ACI 250-ish) contour
    if (Math.abs(r - g) <= 20 &&
        Math.abs(g - b) <= 20 &&
        r >= 170 &&
        r <= 230) {
        return 1.12;
    }
    // Near-black / dark
    if (r <= 40 && g <= 40 && b <= 40)
        return 1.18;
    // Mid gray
    if (Math.abs(r - g) <= 25 && Math.abs(g - b) <= 25 && r >= 80 && r < 170) {
        return 1;
    }
    return 1;
}
/**
 * LineMaterial.linewidth is CAD hundredths-of-mm / 40.
 *
 * When DXF lineweights collapse to Default, pass `color` so {@link ctbLikePenScale}
 * reopens thick/thin gap vs COM mono.ctb (P1.1). Base *1.10 替代 P1.1 的 *1.25，
 * 减轻整体「糊墨」同时保留色→笔层级（G9 逼近；非字重）。
 */
export function sceneStrokeWidthFromLineWidth(lineWidth, hairline, colorRgb) {
    var pen = colorRgb == null ? 1 : ctbLikePenScale(colorRgb);
    var raw = lineWidth == null || !(lineWidth > 0) || !Number.isFinite(lineWidth)
        ? hairline
        : lineWidth;
    // Thin pens may sit slightly under the default hairline floor; outlines stay above.
    var floor = pen < 0.85 ? Math.max(0.18, hairline * 0.65) : hairline;
    return Math.max(floor, Number((raw * 1.1 * pen).toFixed(4)));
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
    // Monochrome hairline = missing-lineWidth floor for mid pens; thin CTB pens
    // may go lower via sceneStrokeWidthFromLineWidth (not glyph/字重).
    var hairline = (_d = options.strokeWidth) !== null && _d !== void 0 ? _d : (options.monochrome ? 0.32 : 0.12);
    var showLineWeight = !!options.showLineWeight;
    var strokeFor = function (lineWidth, colorRgb) {
        return showLineWeight
            ? sceneStrokeWidthFromLineWidth(lineWidth, hairline, colorRgb)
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
        var e_3, _k, e_4, _l, e_5, _m;
        if (batch.gradientFill)
            throw new Error('Gradient fill is not supported by scene vector PDF');
        var ids = (_e = batch.indices) !== null && _e !== void 0 ? _e : Array.from({ length: batch.positions.length / 3 }, function (_, i) { return i; });
        if (batch.points) {
            try {
                for (var ids_1 = (e_3 = void 0, __values(ids)), ids_1_1 = ids_1.next(); !ids_1_1.done; ids_1_1 = ids_1.next()) {
                    var i = ids_1_1.value;
                    var _o = __read(point(batch, i), 2), x = _o[0], y = _o[1];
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
                var e_6, _t;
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
                            for (var _u = (e_6 = void 0, __values(line.dashLengths)), _v = _u.next(); !_v.done; _v = _u.next()) {
                                var dash = _v.value;
                                if (dash >= 0) {
                                    var a = Math.max(xmin, x), b = Math.min(xmax, x + Math.max(dash, 0.08));
                                    if (b > a)
                                        strokes.push("M".concat(world(a, y), "L").concat(world(b, y)));
                                }
                                x += Math.abs(dash);
                            }
                        }
                        catch (e_6_1) { e_6 = { error: e_6_1 }; }
                        finally {
                            try {
                                if (_v && !_v.done && (_t = _u.return)) _t.call(_u);
                            }
                            finally { if (e_6) throw e_6.error; }
                        }
                    }
                }
            };
            try {
                for (var _p = (e_4 = void 0, __values(batch.hatchPattern.patternLines)), _q = _p.next(); !_q.done; _q = _p.next()) {
                    var line = _q.value;
                    _loop_3(line);
                }
            }
            catch (e_4_1) { e_4 = { error: e_4_1 }; }
            finally {
                try {
                    if (_q && !_q.done && (_l = _p.return)) _l.call(_p);
                }
                finally { if (e_4) throw e_4.error; }
            }
            // HATCH (P1.2→G7 残留): patternLines carry geometry; stroke must stay a
            // small fraction of spacing or mono export reads as 墨块.
            // Cap by min line spacing (shader-local |offset|) so dense ANSI31 stays countable.
            // P1.2 的 *0.18/*0.022 仍比 COM 深（精车 hatch dark≈0.081 vs COM≈0.047）；
            // 再压到 *0.11/*0.014（floor 0.030）逼近 COM 斜线深浅。
            var minSpacing = Infinity;
            try {
                for (var _r = (e_5 = void 0, __values(batch.hatchPattern.patternLines)), _s = _r.next(); !_s.done; _s = _r.next()) {
                    var line = _s.value;
                    var dashed = line.patternLength > 0 && line.dashLengths.length > 0;
                    var spacing = dashed
                        ? Math.abs(line.offset[1])
                        : Math.hypot.apply(Math, __spreadArray([], __read(line.offset), false));
                    if (spacing > 1e-8 && spacing < minSpacing)
                        minSpacing = spacing;
                }
            }
            catch (e_5_1) { e_5 = { error: e_5_1 }; }
            finally {
                try {
                    if (_s && !_s.done && (_m = _r.return)) _m.call(_r);
                }
                finally { if (e_5) throw e_5.error; }
            }
            if (!(minSpacing < Infinity))
                minSpacing = hairline * 8;
            // mono hairline≈0.32；精车 ANSI31 spacing≈3.6 → ~0.035 更接近 COM 斜线
            var byHair = hairline * 0.11;
            var bySpace = minSpacing * 0.014;
            var hatchWidth = showLineWeight
                ? Math.max(0.03, Number(Math.min(byHair, bySpace).toFixed(4)))
                : Math.max(0.028, Number(Math.min(hairline * 0.28, bySpace).toFixed(4)));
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
            var width = strokeFor(batch.lineWidth, batch.color);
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