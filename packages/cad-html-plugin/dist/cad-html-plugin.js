import { isHighlightOverlayDescendant as sn, isHighlightCloneDrawable as ln, AcTrBatchedLine as yt, AcTrBatchedLine2 as cn, AcTrBatchedMesh as xt, AcTrBatchedPoint as dn, isObjectHierarchyVisible as un, getMaterialMetadata as fn, isBatchGeometryActive as gn, isBatchGeometryVisible as hn } from "@mlightcad/three-renderer";
import * as I from "three";
import { LineMaterial as mn } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 as pn } from "three/examples/jsm/lines/LineSegments2.js";
import { AcDbTable as vn, AcDbDimension as wn, AcDbCircle as bn, AcDbArc as yn, AcDbEllipse as ut, AcDbSpline as xn, AcDbPolyline as An, AcDb2dPolyline as kn, AcDb3dPolyline as Mn, AcDbHatch as Cn, AcDbRay as Sn, AcDbXline as Ln, AcDbTrace as En, AcDbFace as zn, AcDbLeader as Tn, AcDbMLine as In, AcDbMLeader as Bn, AcDbText as Fn, AcDbMText as _n, AcDbRasterImage as Pn, AcDbPoint as Hn, AcDbLine as Un, AcGeTol as Te, FLOAT_TOL as Nt, TAU as xe, AcGeCircArc2d as me, AcGePolyline2d as Dn, AcGeLoop2d as On, AcGeLine2d as Vt, AcGeEllipseArc2d as jt, AcGePoint2d as $t, AcGeNurbsCurve as Rn, accmYieldForPaint as K } from "@mlightcad/data-model";
import { ML_UI_MOBILE_MAX_WIDTH as Nn, AcApI18n as A, AcTrView2d as Vn, AcApDocManager as Ae, getDrawingExportBaseName as jn, resolveExportDownloadName as $n, AcEdCommand as Zn, AcEdPromptKeywordOptions as He, AcEdPromptStatus as G, AcEdCommandStack as Gn } from "@mlightcad/cad-simple-viewer";
import { HTML_PLUGIN_NAME as _o, HTML_PLUGIN_TRIGGERS as Po } from "./cad-html-plugin-register.js";
const ie = 2;
var C = Uint8Array, $ = Uint16Array, ft = Int32Array, Ie = new C([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]), Be = new C([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]), Ze = new C([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), Zt = function(e, t) {
  for (var n = new $(31), r = 0; r < 31; ++r)
    n[r] = t += 1 << e[r - 1];
  for (var a = new ft(n[30]), r = 1; r < 30; ++r)
    for (var o = n[r]; o < n[r + 1]; ++o)
      a[o] = o - n[r] << 5 | r;
  return { b: n, r: a };
}, Gt = Zt(Ie, 2), Yt = Gt.b, Ge = Gt.r;
Yt[28] = 258, Ge[258] = 28;
var Xt = Zt(Be, 0), Yn = Xt.b, At = Xt.r, Ye = new $(32768);
for (var b = 0; b < 32768; ++b) {
  var re = (b & 43690) >> 1 | (b & 21845) << 1;
  re = (re & 52428) >> 2 | (re & 13107) << 2, re = (re & 61680) >> 4 | (re & 3855) << 4, Ye[b] = ((re & 65280) >> 8 | (re & 255) << 8) >> 1;
}
var q = (function(e, t, n) {
  for (var r = e.length, a = 0, o = new $(t); a < r; ++a)
    e[a] && ++o[e[a] - 1];
  var i = new $(t);
  for (a = 1; a < t; ++a)
    i[a] = i[a - 1] + o[a - 1] << 1;
  var s;
  if (n) {
    s = new $(1 << t);
    var l = 15 - t;
    for (a = 0; a < r; ++a)
      if (e[a])
        for (var c = a << 4 | e[a], d = t - e[a], u = i[e[a] - 1]++ << d, f = u | (1 << d) - 1; u <= f; ++u)
          s[Ye[u] >> l] = c;
  } else
    for (s = new $(r), a = 0; a < r; ++a)
      e[a] && (s[a] = Ye[i[e[a] - 1]++] >> 15 - e[a]);
  return s;
}), ae = new C(288);
for (var b = 0; b < 144; ++b)
  ae[b] = 8;
for (var b = 144; b < 256; ++b)
  ae[b] = 9;
for (var b = 256; b < 280; ++b)
  ae[b] = 7;
for (var b = 280; b < 288; ++b)
  ae[b] = 8;
var ke = new C(32);
for (var b = 0; b < 32; ++b)
  ke[b] = 5;
var Xn = /* @__PURE__ */ q(ae, 9, 0), Wn = /* @__PURE__ */ q(ae, 9, 1), Kn = /* @__PURE__ */ q(ke, 5, 0), Jn = /* @__PURE__ */ q(ke, 5, 1), Ue = function(e) {
  for (var t = e[0], n = 1; n < e.length; ++n)
    e[n] > t && (t = e[n]);
  return t;
}, W = function(e, t, n) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, De = function(e, t) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, gt = function(e) {
  return (e + 7) / 8 | 0;
}, Fe = function(e, t, n) {
  return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new C(e.subarray(t, n));
}, qn = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
], Y = function(e, t, n) {
  var r = new Error(t || qn[e]);
  if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, Y), !n)
    throw r;
  return r;
}, Qn = function(e, t, n, r) {
  var a = e.length, o = 0;
  if (!a || t.f && !t.l)
    return n || new C(0);
  var i = !n, s = i || t.i != 2, l = t.i;
  i && (n = new C(a * 3));
  var c = function(ve) {
    var we = n.length;
    if (ve > we) {
      var ce = new C(Math.max(we * 2, ve));
      ce.set(n), n = ce;
    }
  }, d = t.f || 0, u = t.p || 0, f = t.b || 0, g = t.l, p = t.d, h = t.m, w = t.n, U = a * 8;
  do {
    if (!g) {
      d = W(e, u, 1);
      var R = W(e, u + 1, 3);
      if (u += 3, R)
        if (R == 1)
          g = Wn, p = Jn, h = 9, w = 5;
        else if (R == 2) {
          var H = W(e, u, 31) + 257, L = W(e, u + 10, 15) + 4, v = H + W(e, u + 5, 31) + 1;
          u += 14;
          for (var m = new C(v), E = new C(19), M = 0; M < L; ++M)
            E[Ze[M]] = W(e, u + M * 3, 7);
          u += L * 3;
          for (var F = Ue(E), ne = (1 << F) - 1, N = q(E, F, 1), M = 0; M < v; ) {
            var D = N[W(e, u, ne)];
            u += D & 15;
            var S = D >> 4;
            if (S < 16)
              m[M++] = S;
            else {
              var z = 0, y = 0;
              for (S == 16 ? (y = 3 + W(e, u, 3), u += 2, z = m[M - 1]) : S == 17 ? (y = 3 + W(e, u, 7), u += 3) : S == 18 && (y = 11 + W(e, u, 127), u += 7); y--; )
                m[M++] = z;
            }
          }
          var O = m.subarray(0, H), T = m.subarray(H);
          h = Ue(O), w = Ue(T), g = q(O, h, 1), p = q(T, w, 1);
        } else
          Y(1);
      else {
        var S = gt(u) + 4, P = e[S - 4] | e[S - 3] << 8, B = S + P;
        if (B > a) {
          l && Y(0);
          break;
        }
        s && c(f + P), n.set(e.subarray(S, B), f), t.b = f += P, t.p = u = B * 8, t.f = d;
        continue;
      }
      if (u > U) {
        l && Y(0);
        break;
      }
    }
    s && c(f + 131072);
    for (var pe = (1 << h) - 1, Z = (1 << w) - 1, Q = u; ; Q = u) {
      var z = g[De(e, u) & pe], V = z >> 4;
      if (u += z & 15, u > U) {
        l && Y(0);
        break;
      }
      if (z || Y(2), V < 256)
        n[f++] = V;
      else if (V == 256) {
        Q = u, g = null;
        break;
      } else {
        var j = V - 254;
        if (V > 264) {
          var M = V - 257, x = Ie[M];
          j = W(e, u, (1 << x) - 1) + Yt[M], u += x;
        }
        var J = p[De(e, u) & Z], se = J >> 4;
        J || Y(3), u += J & 15;
        var T = Yn[se];
        if (se > 3) {
          var x = Be[se];
          T += De(e, u) & (1 << x) - 1, u += x;
        }
        if (u > U) {
          l && Y(0);
          break;
        }
        s && c(f + 131072);
        var le = f + j;
        if (f < T) {
          var Me = o - T, Ce = Math.min(T, le);
          for (Me + f < 0 && Y(3); f < Ce; ++f)
            n[f] = r[Me + f];
        }
        for (; f < le; ++f)
          n[f] = n[f - T];
      }
    }
    t.l = g, t.p = Q, t.b = f, t.f = d, g && (d = 1, t.m = h, t.d = p, t.n = w);
  } while (!d);
  return f != n.length && i ? Fe(n, 0, f) : n.subarray(0, f);
}, ee = function(e, t, n) {
  n <<= t & 7;
  var r = t / 8 | 0;
  e[r] |= n, e[r + 1] |= n >> 8;
}, be = function(e, t, n) {
  n <<= t & 7;
  var r = t / 8 | 0;
  e[r] |= n, e[r + 1] |= n >> 8, e[r + 2] |= n >> 16;
}, Oe = function(e, t) {
  for (var n = [], r = 0; r < e.length; ++r)
    e[r] && n.push({ s: r, f: e[r] });
  var a = n.length, o = n.slice();
  if (!a)
    return { t: Kt, l: 0 };
  if (a == 1) {
    var i = new C(n[0].s + 1);
    return i[n[0].s] = 1, { t: i, l: 1 };
  }
  n.sort(function(B, H) {
    return B.f - H.f;
  }), n.push({ s: -1, f: 25001 });
  var s = n[0], l = n[1], c = 0, d = 1, u = 2;
  for (n[0] = { s: -1, f: s.f + l.f, l: s, r: l }; d != a - 1; )
    s = n[n[c].f < n[u].f ? c++ : u++], l = n[c != d && n[c].f < n[u].f ? c++ : u++], n[d++] = { s: -1, f: s.f + l.f, l: s, r: l };
  for (var f = o[0].s, r = 1; r < a; ++r)
    o[r].s > f && (f = o[r].s);
  var g = new $(f + 1), p = Xe(n[d - 1], g, 0);
  if (p > t) {
    var r = 0, h = 0, w = p - t, U = 1 << w;
    for (o.sort(function(H, L) {
      return g[L.s] - g[H.s] || H.f - L.f;
    }); r < a; ++r) {
      var R = o[r].s;
      if (g[R] > t)
        h += U - (1 << p - g[R]), g[R] = t;
      else
        break;
    }
    for (h >>= w; h > 0; ) {
      var S = o[r].s;
      g[S] < t ? h -= 1 << t - g[S]++ - 1 : ++r;
    }
    for (; r >= 0 && h; --r) {
      var P = o[r].s;
      g[P] == t && (--g[P], ++h);
    }
    p = t;
  }
  return { t: new C(g), l: p };
}, Xe = function(e, t, n) {
  return e.s == -1 ? Math.max(Xe(e.l, t, n + 1), Xe(e.r, t, n + 1)) : t[e.s] = n;
}, kt = function(e) {
  for (var t = e.length; t && !e[--t]; )
    ;
  for (var n = new $(++t), r = 0, a = e[0], o = 1, i = function(l) {
    n[r++] = l;
  }, s = 1; s <= t; ++s)
    if (e[s] == a && s != t)
      ++o;
    else {
      if (!a && o > 2) {
        for (; o > 138; o -= 138)
          i(32754);
        o > 2 && (i(o > 10 ? o - 11 << 5 | 28690 : o - 3 << 5 | 12305), o = 0);
      } else if (o > 3) {
        for (i(a), --o; o > 6; o -= 6)
          i(8304);
        o > 2 && (i(o - 3 << 5 | 8208), o = 0);
      }
      for (; o--; )
        i(a);
      o = 1, a = e[s];
    }
  return { c: n.subarray(0, r), n: t };
}, ye = function(e, t) {
  for (var n = 0, r = 0; r < t.length; ++r)
    n += e[r] * t[r];
  return n;
}, Wt = function(e, t, n) {
  var r = n.length, a = gt(t + 2);
  e[a] = r & 255, e[a + 1] = r >> 8, e[a + 2] = e[a] ^ 255, e[a + 3] = e[a + 1] ^ 255;
  for (var o = 0; o < r; ++o)
    e[a + o + 4] = n[o];
  return (a + 4 + r) * 8;
}, Mt = function(e, t, n, r, a, o, i, s, l, c, d) {
  ee(t, d++, n), ++a[256];
  for (var u = Oe(a, 15), f = u.t, g = u.l, p = Oe(o, 15), h = p.t, w = p.l, U = kt(f), R = U.c, S = U.n, P = kt(h), B = P.c, H = P.n, L = new $(19), v = 0; v < R.length; ++v)
    ++L[R[v] & 31];
  for (var v = 0; v < B.length; ++v)
    ++L[B[v] & 31];
  for (var m = Oe(L, 7), E = m.t, M = m.l, F = 19; F > 4 && !E[Ze[F - 1]]; --F)
    ;
  var ne = c + 5 << 3, N = ye(a, ae) + ye(o, ke) + i, D = ye(a, f) + ye(o, h) + i + 14 + 3 * F + ye(L, E) + 2 * L[16] + 3 * L[17] + 7 * L[18];
  if (l >= 0 && ne <= N && ne <= D)
    return Wt(t, d, e.subarray(l, l + c));
  var z, y, O, T;
  if (ee(t, d, 1 + (D < N)), d += 2, D < N) {
    z = q(f, g, 0), y = f, O = q(h, w, 0), T = h;
    var pe = q(E, M, 0);
    ee(t, d, S - 257), ee(t, d + 5, H - 1), ee(t, d + 10, F - 4), d += 14;
    for (var v = 0; v < F; ++v)
      ee(t, d + 3 * v, E[Ze[v]]);
    d += 3 * F;
    for (var Z = [R, B], Q = 0; Q < 2; ++Q)
      for (var V = Z[Q], v = 0; v < V.length; ++v) {
        var j = V[v] & 31;
        ee(t, d, pe[j]), d += E[j], j > 15 && (ee(t, d, V[v] >> 5 & 127), d += V[v] >> 12);
      }
  } else
    z = Xn, y = ae, O = Kn, T = ke;
  for (var v = 0; v < s; ++v) {
    var x = r[v];
    if (x > 255) {
      var j = x >> 18 & 31;
      be(t, d, z[j + 257]), d += y[j + 257], j > 7 && (ee(t, d, x >> 23 & 31), d += Ie[j]);
      var J = x & 31;
      be(t, d, O[J]), d += T[J], J > 3 && (be(t, d, x >> 5 & 8191), d += Be[J]);
    } else
      be(t, d, z[x]), d += y[x];
  }
  return be(t, d, z[256]), d + y[256];
}, er = /* @__PURE__ */ new ft([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), Kt = /* @__PURE__ */ new C(0), tr = function(e, t, n, r, a, o) {
  var i = o.z || e.length, s = new C(r + i + 5 * (1 + Math.ceil(i / 7e3)) + a), l = s.subarray(r, s.length - a), c = o.l, d = (o.r || 0) & 7;
  if (t) {
    d && (l[0] = o.r >> 3);
    for (var u = er[t - 1], f = u >> 13, g = u & 8191, p = (1 << n) - 1, h = o.p || new $(32768), w = o.h || new $(p + 1), U = Math.ceil(n / 3), R = 2 * U, S = function(Pe) {
      return (e[Pe] ^ e[Pe + 1] << U ^ e[Pe + 2] << R) & p;
    }, P = new ft(25e3), B = new $(288), H = new $(32), L = 0, v = 0, m = o.i || 0, E = 0, M = o.w || 0, F = 0; m + 2 < i; ++m) {
      var ne = S(m), N = m & 32767, D = w[ne];
      if (h[N] = D, w[ne] = N, M <= m) {
        var z = i - m;
        if ((L > 7e3 || E > 24576) && (z > 423 || !c)) {
          d = Mt(e, l, 0, P, B, H, v, E, F, m - F, d), E = L = v = 0, F = m;
          for (var y = 0; y < 286; ++y)
            B[y] = 0;
          for (var y = 0; y < 30; ++y)
            H[y] = 0;
        }
        var O = 2, T = 0, pe = g, Z = N - D & 32767;
        if (z > 2 && ne == S(m - Z))
          for (var Q = Math.min(f, z) - 1, V = Math.min(32767, m), j = Math.min(258, z); Z <= V && --pe && N != D; ) {
            if (e[m + O] == e[m + O - Z]) {
              for (var x = 0; x < j && e[m + x] == e[m + x - Z]; ++x)
                ;
              if (x > O) {
                if (O = x, T = Z, x > Q)
                  break;
                for (var J = Math.min(Z, x - 2), se = 0, y = 0; y < J; ++y) {
                  var le = m - Z + y & 32767, Me = h[le], Ce = le - Me & 32767;
                  Ce > se && (se = Ce, D = le);
                }
              }
            }
            N = D, D = h[N], Z += N - D & 32767;
          }
        if (T) {
          P[E++] = 268435456 | Ge[O] << 18 | At[T];
          var ve = Ge[O] & 31, we = At[T] & 31;
          v += Ie[ve] + Be[we], ++B[257 + ve], ++H[we], M = m + O, ++L;
        } else
          P[E++] = e[m], ++B[e[m]];
      }
    }
    for (m = Math.max(m, M); m < i; ++m)
      P[E++] = e[m], ++B[e[m]];
    d = Mt(e, l, c, P, B, H, v, E, F, m - F, d), c || (o.r = d & 7 | l[d / 8 | 0] << 3, d -= 7, o.h = w, o.p = h, o.i = m, o.w = M);
  } else {
    for (var m = o.w || 0; m < i + c; m += 65535) {
      var ce = m + 65535;
      ce >= i && (l[d / 8 | 0] = c, ce = i), d = Wt(l, d + 1, e.subarray(m, ce));
    }
    o.i = i;
  }
  return Fe(s, 0, r + gt(d) + a);
}, nr = /* @__PURE__ */ (function() {
  for (var e = new Int32Array(256), t = 0; t < 256; ++t) {
    for (var n = t, r = 9; --r; )
      n = (n & 1 && -306674912) ^ n >>> 1;
    e[t] = n;
  }
  return e;
})(), rr = function() {
  var e = -1;
  return {
    p: function(t) {
      for (var n = e, r = 0; r < t.length; ++r)
        n = nr[n & 255 ^ t[r]] ^ n >>> 8;
      e = n;
    },
    d: function() {
      return ~e;
    }
  };
}, ar = function(e, t, n, r, a) {
  if (!a && (a = { l: 1 }, t.dictionary)) {
    var o = t.dictionary.subarray(-32768), i = new C(o.length + e.length);
    i.set(o), i.set(e, o.length), e = i, a.w = o.length;
  }
  return tr(e, t.level == null ? 6 : t.level, t.mem == null ? a.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, n, r, a);
}, We = function(e, t, n) {
  for (; n; ++t)
    e[t] = n, n >>>= 8;
}, or = function(e, t) {
  var n = t.filename;
  if (e[0] = 31, e[1] = 139, e[2] = 8, e[8] = t.level < 2 ? 4 : t.level == 9 ? 2 : 0, e[9] = 3, t.mtime != 0 && We(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)), n) {
    e[3] = 8;
    for (var r = 0; r <= n.length; ++r)
      e[r + 10] = n.charCodeAt(r);
  }
}, ir = function(e) {
  (e[0] != 31 || e[1] != 139 || e[2] != 8) && Y(6, "invalid gzip data");
  var t = e[3], n = 10;
  t & 4 && (n += (e[10] | e[11] << 8) + 2);
  for (var r = (t >> 3 & 1) + (t >> 4 & 1); r > 0; r -= !e[n++])
    ;
  return n + (t & 2);
}, sr = function(e) {
  var t = e.length;
  return (e[t - 4] | e[t - 3] << 8 | e[t - 2] << 16 | e[t - 1] << 24) >>> 0;
}, lr = function(e) {
  return 10 + (e.filename ? e.filename.length + 1 : 0);
};
function cr(e, t) {
  t || (t = {});
  var n = rr(), r = e.length;
  n.p(e);
  var a = ar(e, t, lr(t), 8), o = a.length;
  return or(a, t), We(a, o - 8, n.d()), We(a, o - 4, r), a;
}
function dr(e, t) {
  var n = ir(e);
  return n + 8 > e.length && Y(6, "invalid gzip data"), Qn(e.subarray(n, -8), { i: 2 }, new C(sr(e)), t);
}
var Ct = typeof TextEncoder < "u" && /* @__PURE__ */ new TextEncoder(), Ke = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), ur = 0;
try {
  Ke.decode(Kt, { stream: !0 }), ur = 1;
} catch {
}
var fr = function(e) {
  for (var t = "", n = 0; ; ) {
    var r = e[n++], a = (r > 127) + (r > 223) + (r > 239);
    if (n + a > e.length)
      return { s: t, r: Fe(e, n - 1) };
    a ? a == 3 ? (r = ((r & 15) << 18 | (e[n++] & 63) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) - 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023)) : a & 1 ? t += String.fromCharCode((r & 31) << 6 | e[n++] & 63) : t += String.fromCharCode((r & 15) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) : t += String.fromCharCode(r);
  }
};
function gr(e, t) {
  var n;
  if (Ct)
    return Ct.encode(e);
  for (var r = e.length, a = new C(e.length + (e.length >> 1)), o = 0, i = function(c) {
    a[o++] = c;
  }, n = 0; n < r; ++n) {
    if (o + 5 > a.length) {
      var s = new C(o + 8 + (r - n << 1));
      s.set(a), a = s;
    }
    var l = e.charCodeAt(n);
    l < 128 || t ? i(l) : l < 2048 ? (i(192 | l >> 6), i(128 | l & 63)) : l > 55295 && l < 57344 ? (l = 65536 + (l & 1047552) | e.charCodeAt(++n) & 1023, i(240 | l >> 18), i(128 | l >> 12 & 63), i(128 | l >> 6 & 63), i(128 | l & 63)) : (i(224 | l >> 12), i(128 | l >> 6 & 63), i(128 | l & 63));
  }
  return Fe(a, 0, o);
}
function hr(e, t) {
  var n;
  if (Ke)
    return Ke.decode(e);
  var r = fr(e), a = r.s, n = r.r;
  return n.length && Y(8), a;
}
const mr = "gzip";
function pr(e) {
  return {
    bytes: cr(e),
    compression: mr
  };
}
function vr(e) {
  return dr(e);
}
const Jt = 1480934209, Je = 1, qe = 2, Qe = 4, et = 8, tt = 1, nt = 2, rt = 4, at = 8, ot = 16, qt = 32;
function wr(e) {
  if (e.version !== ie)
    throw new Error(`Unsupported snapshot version: ${e.version}`);
  const t = new Sr();
  t.writeU32(Jt), t.writeU8(ie), t.writeU8(0), t.writeU8(0), t.writeU8(0), t.writeJson(e.meta), t.writeJson(e.layers), t.writeString(e.activeLayoutBtrId), t.writeU32(e.layouts.length);
  for (const n of e.layouts)
    yr(t, n);
  return t.toUint8Array();
}
function br(e) {
  const t = new Lr(e);
  if (t.readU32() !== Jt)
    throw new Error("Invalid snapshot magic");
  const r = t.readU8();
  if (t.readU8(), t.readU8(), t.readU8(), r !== ie)
    throw new Error(`Unsupported snapshot version: ${r}`);
  const a = t.readJson(), o = t.readJson(), i = t.readString(), s = t.readU32(), l = [];
  for (let c = 0; c < s; c++)
    l.push(xr(t));
  return {
    version: ie,
    meta: a,
    layers: o,
    layouts: l,
    activeLayoutBtrId: i
  };
}
function yr(e, t) {
  e.writeString(t.btrId), e.writeString(t.name), e.writeU8(t.isModelSpace ? 1 : 0), e.writeJson(t.osnap ?? null), e.writeU32(t.lineBatches.length);
  for (const n of t.lineBatches)
    Ar(e, n);
  e.writeU32(t.meshBatches.length);
  for (const n of t.meshBatches)
    Mr(e, n);
}
function xr(e) {
  const t = e.readString(), n = e.readString(), r = e.readU8() !== 0, o = e.readJson() ?? void 0, i = e.readU32(), s = [];
  for (let d = 0; d < i; d++)
    s.push(kr(e));
  const l = e.readU32(), c = [];
  for (let d = 0; d < l; d++)
    c.push(Cr(e));
  return { btrId: t, name: n, isModelSpace: r, lineBatches: s, meshBatches: c, osnap: o };
}
function Ar(e, t) {
  e.writeString(t.layer), e.writeU32(t.color >>> 0), e.writeF64(t.offset[0]), e.writeF64(t.offset[1]), e.writeF64(t.offset[2]), e.writeFloat32Array(t.positions);
  let n = 0;
  t.indices && t.indices.length > 0 && (n |= Je), t.linePattern && (n |= qe), t.lineDistances && t.lineDistances.length > 0 && (n |= Qe), t.lineWidth != null && t.lineWidth > 0 && (n |= et), e.writeU8(n), n & Je && e.writeUint32Array(t.indices), n & qe && e.writeJson(t.linePattern), n & Qe && e.writeFloat32Array(t.lineDistances), n & et && e.writeF32(t.lineWidth);
}
function kr(e) {
  const t = e.readString(), n = e.readU32(), r = [
    e.readF64(),
    e.readF64(),
    e.readF64()
  ], a = e.readFloat32Array(), o = e.readU8(), i = { layer: t, color: n, offset: r, positions: a };
  return o & Je && (i.indices = e.readUint32Array()), o & qe && (i.linePattern = e.readJson()), o & Qe && (i.lineDistances = e.readFloat32Array()), o & et && (i.lineWidth = e.readF32()), i;
}
function Mr(e, t) {
  e.writeString(t.layer), e.writeU32(t.color >>> 0), e.writeF64(t.offset[0]), e.writeF64(t.offset[1]), e.writeF64(t.offset[2]), e.writeFloat32Array(t.positions);
  let n = 0;
  t.indices && t.indices.length > 0 && (n |= tt), t.hatchPattern && (n |= nt), t.gradientFill && (n |= rt), t.gradientPositions && t.gradientPositions.length > 0 && (n |= at), t.side != null && (n |= ot), t.points && (n |= qt), e.writeU8(n), n & tt && e.writeUint32Array(t.indices), n & nt && e.writeJson(t.hatchPattern), n & rt && e.writeJson(t.gradientFill), n & at && e.writeFloat32Array(t.gradientPositions), n & ot && e.writeU8(t.side);
}
function Cr(e) {
  const t = e.readString(), n = e.readU32(), r = [
    e.readF64(),
    e.readF64(),
    e.readF64()
  ], a = e.readFloat32Array(), o = e.readU8(), i = { layer: t, color: n, offset: r, positions: a };
  return o & tt && (i.indices = e.readUint32Array()), o & nt && (i.hatchPattern = e.readJson()), o & rt && (i.gradientFill = e.readJson()), o & at && (i.gradientPositions = e.readFloat32Array()), o & ot && (i.side = e.readU8()), o & qt && (i.points = !0), i;
}
class Sr {
  constructor() {
    this.chunks = [], this.length = 0;
  }
  writeU8(t) {
    const n = new Uint8Array(1);
    n[0] = t & 255, this.chunks.push(n), this.length += 1;
  }
  writeU32(t) {
    const n = new Uint8Array(4);
    new DataView(n.buffer).setUint32(0, t >>> 0, !0), this.chunks.push(n), this.length += 4;
  }
  writeF32(t) {
    const n = new Uint8Array(4);
    new DataView(n.buffer).setFloat32(0, t, !0), this.chunks.push(n), this.length += 4;
  }
  writeF64(t) {
    const n = new Uint8Array(8);
    new DataView(n.buffer).setFloat64(0, t, !0), this.chunks.push(n), this.length += 8;
  }
  writeBytes(t) {
    this.chunks.push(t), this.length += t.length;
  }
  writeString(t) {
    const n = gr(t);
    this.writeU32(n.length), this.writeBytes(n);
  }
  writeJson(t) {
    this.writeString(JSON.stringify(t));
  }
  writeFloat32Array(t) {
    this.alignTo(4);
    const n = new Uint8Array(
      t.buffer,
      t.byteOffset,
      t.byteLength
    );
    this.writeU32(n.length), this.writeBytes(n);
  }
  writeUint32Array(t) {
    this.alignTo(4);
    const n = new Uint8Array(
      t.buffer,
      t.byteOffset,
      t.byteLength
    );
    this.writeU32(n.length), this.writeBytes(n);
  }
  alignTo(t) {
    const n = this.length % t;
    if (n === 0)
      return;
    const r = t - n;
    for (let a = 0; a < r; a++)
      this.writeU8(0);
  }
  toUint8Array() {
    const t = new Uint8Array(this.length);
    let n = 0;
    for (const r of this.chunks)
      t.set(r, n), n += r.length;
    return t;
  }
}
class Lr {
  constructor(t) {
    this.bytes = t, this.offset = 0;
  }
  readU8() {
    return this.bytes[this.offset++];
  }
  readU32() {
    const n = new DataView(
      this.bytes.buffer,
      this.bytes.byteOffset + this.offset,
      4
    ).getUint32(0, !0);
    return this.offset += 4, n;
  }
  readF32() {
    const n = new DataView(
      this.bytes.buffer,
      this.bytes.byteOffset + this.offset,
      4
    ).getFloat32(0, !0);
    return this.offset += 4, n;
  }
  readF64() {
    const n = new DataView(
      this.bytes.buffer,
      this.bytes.byteOffset + this.offset,
      8
    ).getFloat64(0, !0);
    return this.offset += 8, n;
  }
  readBytes(t) {
    const n = this.bytes.subarray(this.offset, this.offset + t);
    return this.offset += t, n;
  }
  readString() {
    const t = this.readU32();
    return t === 0 ? "" : hr(this.readBytes(t));
  }
  readJson() {
    const t = this.readString();
    if (t.length === 0)
      throw new Error("Expected JSON payload");
    return JSON.parse(t);
  }
  alignTo(t) {
    const n = this.offset % t;
    n !== 0 && (this.offset += t - n);
  }
  readFloat32Array() {
    this.alignTo(4);
    const t = this.readU32();
    if (t === 0)
      return new Float32Array(0);
    if (t % 4 !== 0)
      throw new Error("Invalid float32 buffer length");
    const n = this.readBytes(t);
    if (n.byteOffset % 4 === 0)
      return new Float32Array(n.buffer, n.byteOffset, t / 4);
    const r = new ArrayBuffer(t);
    return new Uint8Array(r).set(n), new Float32Array(r);
  }
  readUint32Array() {
    this.alignTo(4);
    const t = this.readU32();
    if (t === 0)
      return new Uint32Array(0);
    if (t % 4 !== 0)
      throw new Error("Invalid uint32 buffer length");
    const n = this.readBytes(t);
    if (n.byteOffset % 4 === 0)
      return new Uint32Array(n.buffer, n.byteOffset, t / 4);
    const r = new ArrayBuffer(t);
    return new Uint8Array(r).set(n), new Uint32Array(r);
  }
}
const Er = "application/vnd.mlightcad.acex-snapshot+binary";
function zr(e) {
  if (e.version !== ie)
    throw new Error(`Unsupported snapshot version: ${e.version}`);
  const t = wr(e), n = pr(t);
  return {
    payload: Ir(n.bytes),
    compression: n.compression
  };
}
function So(e) {
  const t = Br(e.trim()), n = vr(t);
  return br(n);
}
function Tr() {
  return Er;
}
function Ir(e) {
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += String.fromCharCode(e[n]);
  return btoa(t);
}
function Br(e) {
  const t = atob(e), n = new Uint8Array(t.length);
  for (let r = 0; r < t.length; r++)
    n[r] = t.charCodeAt(r);
  return n;
}
function he(e, t, n) {
  if (n <= 0)
    return new Float32Array(0);
  const r = new Float32Array(n);
  for (let a = 0; a < n; a++)
    r[a] = e[t + a];
  return r;
}
function Fr(e, t, n) {
  if (n <= 0)
    return new Uint32Array(0);
  const r = new Uint32Array(n);
  for (let a = 0; a < n; a++)
    r[a] = e[t + a];
  return r;
}
function Qt(e, t) {
  if (t.length === 0)
    return { positions: e, indices: t };
  let n = 0;
  for (let a = 0; a < t.length; a++) {
    const o = t[a];
    o > n && (n = o);
  }
  const r = (n + 1) * 3;
  return r >= e.length ? { positions: e, indices: t } : {
    positions: he(e, 0, r),
    indices: t
  };
}
function St(e, t) {
  return e + t;
}
const de = { x: 0, y: 0, z: 0 };
function _r(e) {
  e.updateMatrixWorld(!0);
  const t = e.matrixWorld.elements;
  return de.x = t[12], de.y = t[13], de.z = t[14], [de.x, de.y, de.z];
}
function Pr(e, t) {
  const n = t.elements, r = e.positions;
  if (r.length === 0)
    return { positions: new Float32Array(0), indices: e.indices };
  const a = new Float32Array(r.length);
  for (let o = 0; o < r.length; o += 3) {
    const i = r[o], s = r[o + 1], l = r[o + 2];
    a[o] = n[0] * i + n[4] * s + n[8] * l + n[12], a[o + 1] = n[1] * i + n[5] * s + n[9] * l + n[13], a[o + 2] = n[2] * i + n[6] * s + n[10] * l + n[14];
  }
  return {
    positions: a,
    indices: e.indices ? new Uint32Array(e.indices) : void 0
  };
}
function Hr(e) {
  const t = e.positions;
  if (t.length < 3)
    return { slice: e, offset: [0, 0, 0] };
  let n = 1 / 0, r = 1 / 0, a = 1 / 0, o = -1 / 0, i = -1 / 0, s = -1 / 0;
  for (let d = 0; d < t.length; d += 3) {
    const u = t[d], f = t[d + 1], g = t[d + 2];
    n = Math.min(n, u), r = Math.min(r, f), a = Math.min(a, g), o = Math.max(o, u), i = Math.max(i, f), s = Math.max(s, g);
  }
  const l = [
    (n + o) / 2,
    (r + i) / 2,
    (a + s) / 2
  ], c = new Float32Array(t.length);
  for (let d = 0; d < t.length; d += 3)
    c[d] = t[d] - l[0], c[d + 1] = t[d + 1] - l[1], c[d + 2] = t[d + 2] - l[2];
  return {
    slice: {
      positions: c,
      indices: e.indices ? new Uint32Array(e.indices) : void 0
    },
    offset: l
  };
}
function Ur(e, t, n = {}) {
  e.updateMatrixWorld(!0);
  const r = Pr(t, e.matrixWorld);
  return n.preserveWorldSpaceForPatternFill ? { slice: r, offset: [0, 0, 0] } : Hr(r);
}
function ht(e) {
  const t = e;
  if (t.isShaderMaterial === !0 || e.type === "ShaderMaterial")
    return t;
}
function Dr(e) {
  var o;
  const t = ht(e);
  if (!t)
    return;
  const n = t.uniforms.pattern, r = t.uniforms.patternLength;
  if (!n || !r)
    return;
  const a = n.value;
  if (!(!Array.isArray(a) || a.length === 0))
    return {
      pattern: [...a],
      patternLength: Number(r.value),
      viewportScale: Number(((o = t.uniforms.u_viewportScale) == null ? void 0 : o.value) ?? 1)
    };
}
function Or(e) {
  var a;
  const t = ht(e);
  if (!t)
    return;
  const n = t.uniforms.u_patternLines;
  if (!n)
    return;
  const r = n.value;
  if (!(!Array.isArray(r) || r.length === 0))
    return {
      patternAngle: Number(((a = t.uniforms.u_patternAngle) == null ? void 0 : a.value) ?? 0),
      patternLines: r.map(Nr)
    };
}
function Rr(e) {
  var o, i, s, l, c;
  const t = ht(e);
  if (!t || t.uniforms.u_patternLines)
    return;
  const n = (o = t.uniforms.u_startColor) == null ? void 0 : o.value, r = (i = t.uniforms.u_endColor) == null ? void 0 : i.value, a = t.uniforms.u_gradientType;
  if (!(!(n != null && n.getHex) || a == null))
    return {
      startColor: n.getHex(),
      endColor: ((s = r == null ? void 0 : r.getHex) == null ? void 0 : s.call(r)) ?? n.getHex(),
      angle: Number(((l = t.uniforms.u_angle) == null ? void 0 : l.value) ?? 0),
      shift: Number(((c = t.uniforms.u_shift) == null ? void 0 : c.value) ?? 0),
      gradientType: Number(a.value)
    };
}
function Nr(e) {
  return {
    angle: e.angle,
    base: [e.base.x, e.base.y],
    offset: [e.offset.x, e.offset.y],
    dashLengths: [...e.dashLengths],
    patternLength: e.patternLength
  };
}
function en(e) {
  const t = e.length / 3;
  if (t < 2)
    return new Float32Array(0);
  const n = new Float32Array(t);
  for (let r = 0; r < t; r += 2) {
    r === 0 ? n[r] = 0 : n[r] = n[r - 1];
    const a = e[r * 3], o = e[r * 3 + 1], i = e[r * 3 + 2] ?? 0, s = e[(r + 1) * 3], l = e[(r + 1) * 3 + 1], c = e[(r + 1) * 3 + 2] ?? 0, d = s - a, u = l - o, f = c - i;
    n[r + 1] = n[r] + Math.sqrt(d * d + u * u + f * f);
  }
  return n;
}
function Vr(e, t) {
  const n = e.getAttribute(t);
  if (!n || n.count === 0)
    return;
  const r = n.itemSize;
  if (e.getIndex()) {
    const u = n.array;
    return he(u, 0, n.count * r);
  }
  const o = e.drawRange, i = n.count, s = Math.max(0, Math.min(Math.floor(o.start), i)), l = Math.max(0, i - s), c = !Number.isFinite(o.count) || o.count <= 0 ? l : Math.min(Math.floor(o.count), l);
  if (c <= 0)
    return;
  const d = n.array;
  return he(d, s * r, c * r);
}
function jr(e, t) {
  const n = Math.atan2(t[1], t[0]), r = (o, i) => [
    t[0] * o + t[4] * i + t[12],
    t[1] * o + t[5] * i + t[13]
  ], a = (o, i) => [
    t[0] * o + t[4] * i,
    t[1] * o + t[5] * i
  ];
  return {
    patternAngle: e.patternAngle + n,
    patternLines: e.patternLines.map((o) => ({
      angle: o.angle + n,
      base: r(o.base[0], o.base[1]),
      offset: a(o.offset[0], o.offset[1]),
      dashLengths: [...o.dashLengths],
      patternLength: o.patternLength
    }))
  };
}
function it(e, t) {
  return !Number.isFinite(e) || e < 0 ? 0 : Math.min(Math.floor(e), t);
}
function st(e, t, n) {
  const r = Math.max(0, t - n);
  return !Number.isFinite(e) || e <= 0 ? r : Math.min(Math.floor(e), r);
}
function Lt(e) {
  const t = e.getAttribute("position");
  if (!t)
    return { positions: new Float32Array(0) };
  const n = e.drawRange, r = t.array, a = t.itemSize, o = e.getIndex();
  if (o) {
    const c = he(r, 0, t.count * a), d = o.array, u = it(n.start, o.count), f = st(
      n.count,
      o.count,
      u
    ), g = Fr(d, u, f);
    return Qt(c, g);
  }
  const i = it(n.start, t.count), s = st(
    n.count,
    t.count,
    i
  );
  return { positions: he(
    r,
    i * a,
    s * a
  ) };
}
function lt(e) {
  return gn(e.flags) && hn(e.flags);
}
function mt(e, t) {
  const n = t.getAttribute("position");
  if (!n)
    return { positions: new Float32Array(0) };
  const r = n.itemSize, a = n.array, o = t.getIndex(), { count: i } = e.mappingStats;
  if (o) {
    const l = he(
      a,
      0,
      n.count * r
    ), c = o.array, d = [];
    for (let u = 0; u < i; u++) {
      let f;
      try {
        f = e.getGeometryRangeAt(u);
      } catch {
        continue;
      }
      const g = f.indexStart ?? 0, p = f.indexCount ?? 0;
      if (!(!lt(f) || p <= 0))
        for (let h = 0; h < p; h++)
          d.push(c[g + h]);
    }
    return d.length === 0 ? { positions: new Float32Array(0) } : Qt(l, new Uint32Array(d));
  }
  const s = [];
  for (let l = 0; l < i; l++) {
    let c;
    try {
      c = e.getGeometryRangeAt(l);
    } catch {
      continue;
    }
    if (!lt(c) || c.vertexCount <= 0)
      continue;
    const d = c.vertexStart * r, u = c.vertexCount * r;
    for (let f = 0; f < u; f++)
      s.push(a[d + f]);
  }
  return { positions: new Float32Array(s) };
}
function Le(e, t, n) {
  e.push(
    t.getX(n),
    t.getY(n),
    t.getZ(n)
  );
}
function $r(e, t) {
  const n = t.getAttribute("instanceStart"), r = t.getAttribute("instanceEnd");
  if (!n || !r)
    return { positions: new Float32Array(0) };
  const { count: a } = e.mappingStats, o = [];
  for (let i = 0; i < a; i++) {
    let s;
    try {
      s = e.getGeometryRangeAt(i);
    } catch {
      continue;
    }
    if (!lt(s) || s.vertexCount <= 0)
      continue;
    const l = s.vertexStart, c = l + s.vertexCount;
    for (let d = l; d < c; d++)
      Le(o, n, d), Le(o, r, d);
  }
  return { positions: new Float32Array(o) };
}
function Zr(e, t) {
  const r = e.instanceCount;
  if (Number.isFinite(r) && r >= 0)
    return Math.min(Math.floor(r), t);
  const a = e.drawRange, o = it(a.start, t);
  return st(a.count, t, o);
}
function Gr(e) {
  const t = e.getAttribute("instanceStart"), n = e.getAttribute("instanceEnd");
  if (!t || !n || t.count === 0)
    return { positions: new Float32Array(0) };
  const r = Zr(
    e,
    t.count
  );
  if (r <= 0)
    return { positions: new Float32Array(0) };
  const a = [];
  for (let o = 0; o < r; o++)
    Le(a, t, o), Le(a, n, o);
  return { positions: new Float32Array(a) };
}
function Re(e) {
  return un(e);
}
function tn(e) {
  if (e instanceof mn)
    return e.linewidth;
}
function Ne(e) {
  if ("material" in e) {
    const n = e.userData.originalMaterial ?? e.material;
    return Array.isArray(n) ? n[0] : n;
  }
  return e.material;
}
function ge(e) {
  var c;
  const t = fn(e), n = t.layer ?? "0", r = e;
  let a = r.color != null ? r.color.getHex() : t.color ?? 16777215;
  const o = Dr(e), i = Or(e), s = Rr(e);
  if (e instanceof I.ShaderMaterial || e.type === "ShaderMaterial") {
    const u = (c = e.uniforms.u_color) == null ? void 0 : c.value;
    u != null && u.getHex ? a = u.getHex() : s && (a = s.startColor);
  }
  return {
    color: a,
    layer: n,
    linePattern: o,
    hatchPattern: i,
    gradientFill: s,
    side: !!i || !!s ? e.side : void 0
  };
}
function Yr(e, t) {
  if (!t)
    return;
  const n = e.userData.bakedWorldMatrix;
  return !n || n.length < 16 ? t : jr(t, n);
}
function _e(e) {
  return _r(e);
}
function Ve(e, t, n = {}) {
  const r = Ur(e, t, n);
  return {
    ...r.slice,
    offset: r.offset
  };
}
function pt(e, t, n, r, a) {
  const o = ge(t), i = Yr(n, o.hatchPattern), s = o.gradientFill ? Vr(e, "gradientPosition") : void 0;
  return {
    layer: o.layer,
    color: o.color,
    offset: a,
    hatchPattern: i,
    gradientFill: o.gradientFill,
    gradientPositions: s,
    side: o.side,
    ...r
  };
}
function Xr(e) {
  const t = $r(e, e.geometry);
  if (t.positions.length === 0)
    return;
  const { color: n, layer: r } = ge(e.material), a = tn(e.material);
  return {
    layer: r,
    color: n,
    offset: _e(e),
    lineWidth: a,
    ...t
  };
}
function Wr(e) {
  const t = mt(e, e.geometry);
  if (t.positions.length === 0)
    return;
  const { color: n, layer: r, linePattern: a } = ge(
    e.material
  ), o = a ? en(t.positions) : void 0;
  return {
    layer: r,
    color: n,
    offset: _e(e),
    linePattern: a,
    lineDistances: o,
    ...t
  };
}
function Kr(e) {
  const t = mt(e, e.geometry);
  if (t.positions.length !== 0)
    return pt(
      e.geometry,
      e.material,
      e,
      t,
      _e(e)
    );
}
function Jr(e) {
  const t = mt(e, e.geometry);
  if (t.positions.length !== 0)
    return {
      points: !0,
      ...pt(
        e.geometry,
        e.material,
        e,
        t,
        _e(e)
      )
    };
}
function Et(e) {
  const t = [], n = [];
  return e.traverse((r) => {
    if (!(sn(r) || ln(r))) {
      if (r instanceof yt) {
        const a = Wr(r);
        a && t.push(a);
        return;
      }
      if (r instanceof cn) {
        const a = Xr(r);
        a && t.push(a);
        return;
      }
      if (r instanceof xt) {
        const a = Kr(r);
        a && n.push(a);
        return;
      }
      if (r instanceof dn) {
        const a = Jr(r);
        a && n.push(a);
        return;
      }
      if (r instanceof pn) {
        if (!Re(r)) return;
        const a = Gr(r.geometry);
        if (a.positions.length === 0) return;
        const o = Ne(r), { color: i, layer: s } = ge(o), { offset: l, ...c } = Ve(r, a);
        t.push({
          layer: s,
          color: i,
          offset: l,
          lineWidth: tn(o),
          ...c
        });
      } else if (r instanceof I.LineSegments && !(r instanceof yt)) {
        if (!Re(r)) return;
        const a = Lt(r.geometry);
        if (a.positions.length === 0) return;
        const o = Ne(r), { color: i, layer: s, linePattern: l } = ge(o), { offset: c, ...d } = Ve(r, a), u = l ? en(d.positions) : void 0;
        t.push({
          layer: s,
          color: i,
          offset: c,
          linePattern: l,
          lineDistances: u,
          ...d
        });
      } else if (r instanceof I.Mesh && !(r instanceof xt)) {
        if (!Re(r)) return;
        const a = Lt(r.geometry);
        if (a.positions.length === 0) return;
        const o = Ne(r), i = ge(o), { offset: s, ...l } = Ve(r, a, {
          preserveWorldSpaceForPatternFill: !!i.hatchPattern
        });
        n.push(
          pt(r.geometry, o, r, l, s)
        );
      }
    }
  }), { lineBatches: t, meshBatches: n };
}
function zt(e, t) {
  const n = e.extmin, r = e.extmax;
  return {
    title: t == null ? void 0 : t.title,
    extents: {
      minX: n.x,
      minY: n.y,
      maxX: r.x,
      maxY: r.y
    },
    units: {
      insunits: e.insunits,
      lunits: e.lunits,
      luprec: e.luprec,
      aunits: e.aunits,
      auprec: e.auprec,
      measurement: e.measurement,
      ltscale: e.ltscale,
      angbase: e.angbase,
      angdir: e.angdir
    },
    background: (t == null ? void 0 : t.background) ?? 0
  };
}
const Lo = [
  "endpoint",
  "midpoint",
  "center",
  "quadrant",
  "intersection",
  "nearest"
];
function vt(e) {
  return e.z >= 0 ? 1 : -1;
}
const qr = 1e6;
function k(e, t) {
  const n = new I.Vector3(t.x, t.y, t.z ?? 0).applyMatrix4(e);
  return { x: n.x, y: n.y };
}
function Qr(e) {
  const t = e.elements;
  return new I.Matrix4(
    t[0],
    t[4],
    t[8],
    t[12],
    t[1],
    t[5],
    t[9],
    t[13],
    t[2],
    t[6],
    t[10],
    t[14],
    t[3],
    t[7],
    t[11],
    t[15]
  );
}
function Ee(e, t) {
  return new I.Matrix4().multiplyMatrices(
    e,
    Qr(t)
  );
}
function wt(e, t) {
  const n = new I.Vector3(t.x, t.y, t.z ?? 0).transformDirection(e).normalize();
  return { x: n.x, y: n.y };
}
function ct(e) {
  const t = new I.Vector3(
    e.elements[0],
    e.elements[1],
    e.elements[2]
  ).length(), n = new I.Vector3(
    e.elements[4],
    e.elements[5],
    e.elements[6]
  ).length();
  return Te.equal(t, n, Nt * Math.max(t, n, 1));
}
function ea(e, t) {
  const n = e.tables.blockTable.getIdAt(t);
  if (n)
    return n;
  for (const a of e.tables.blockTable.newIterator())
    if (a.objectId === t)
      return a;
  const r = e.tables.blockTable.modelSpace;
  if (r.objectId === t)
    return r;
}
function ta(e) {
  if (e instanceof Un)
    return !0;
  const t = e;
  return (t.type === "LINE" || t.type === "Line") && t.startPoint != null && t.endPoint != null;
}
function na(e, t, n, r) {
  te(e, t, n, r.startPoint, r.endPoint);
}
function nn(e, t) {
  return e.blockTableRecord ?? (e.blockName ? t.tables.blockTable.getAt(e.blockName) : void 0);
}
function ra(e, t) {
  const n = e.dimBlockId;
  return n ? t.tables.blockTable.getAt(n) : void 0;
}
function aa(e, t) {
  const r = nn(e, t);
  if (r)
    return r;
  const a = e.owningBlockRecordId;
  return a ? t.tables.blockTable.getAt(a) : void 0;
}
function rn(e) {
  return e.getFullInsertionTransform();
}
function oa(e) {
  for (const t of e.newIterator())
    return !0;
  return !1;
}
function ia(e) {
  return typeof e.getFullInsertionTransform == "function" && "blockTableRecord" in e;
}
function te(e, t, n, r, a) {
  const o = k(n, r), i = k(n, a), s = {
    kind: "line",
    layer: t,
    x0: o.x,
    y0: o.y,
    x1: i.x,
    y1: i.y
  };
  e.push(s);
}
function Tt(e, t, n, r, a, o) {
  const i = k(n, r), s = wt(n, a), l = Math.hypot(s.x, s.y) || 1, c = s.x / l, d = s.y / l, u = qr, f = o ? i.x - c * u : i.x, g = o ? i.y - d * u : i.y, p = i.x + c * u, h = i.y + d * u;
  e.push({ kind: "line", layer: t, x0: f, y0: g, x1: p, y1: h });
}
function oe(e, t, n, r, a) {
  if (r.length < 2) return;
  const o = a ? r.length : r.length - 1;
  for (let i = 0; i < o; i++)
    te(
      e,
      t,
      n,
      r[i],
      r[(i + 1) % r.length]
    );
}
function sa(e, t, n, r) {
  const a = [r.startPosition];
  for (const o of r.segments)
    a.push(o.position);
  oe(e, t, n, a, r.closed);
}
function la(e, t, n) {
  if (n.vertices.length >= 2)
    return n.vertices;
  if (n.vertices.length === 0)
    return [];
  const r = n.vertices[0], a = t.lastLeaderLinePoint ?? t.landingPoint ?? e.landingPoint ?? e.contentBasePosition;
  if (!a)
    return n.vertices;
  const o = r.x - a.x, i = r.y - a.y, s = (r.z ?? 0) - (a.z ?? 0);
  return Math.hypot(o, i, s) <= Nt ? n.vertices : [r, a];
}
function ca(e, t, n, r) {
  var o, i;
  for (const s of r.leaders)
    for (const l of s.leaderLines) {
      const c = la(r, s, l);
      oe(e, t, n, c, !1);
    }
  const a = (s) => {
    if (!s) return;
    const l = k(n, s);
    e.push({ kind: "point", layer: t, x: l.x, y: l.y });
  };
  a(r.contentBasePosition), a((o = r.mtextContent) == null ? void 0 : o.anchorPoint), a((i = r.blockContent) == null ? void 0 : i.position);
}
function da(e, t, n, r) {
  const a = r.numberOfVertices;
  if (a < 2) return;
  const o = r.elevation, i = r.closed ? a : a - 1;
  for (let s = 0; s < i; s++) {
    const l = r.getPointAt(s), c = r.getPointAt((s + 1) % a), d = r.getBulgeAt(s), u = { x: l.x, y: l.y, z: o }, f = { x: c.x, y: c.y, z: o };
    if (Te.isPositive(Math.abs(d))) {
      const g = k(n, u), p = k(n, f), h = new me(g, p, d), w = h.center;
      e.push({
        kind: "arc",
        layer: t,
        cx: w.x,
        cy: w.y,
        r: h.radius,
        startAngle: h.startAngle,
        endAngle: h.endAngle,
        normalSign: h.clockwise ? -1 : 1
      });
    } else
      te(e, t, n, u, f);
  }
}
function ua(e, t, n, r, a, o) {
  const i = k(n, r), s = new I.Vector3(
    n.elements[0],
    n.elements[1],
    n.elements[2]
  ).length(), l = {
    kind: "circle",
    layer: t,
    cx: i.x,
    cy: i.y,
    r: a * s,
    normalSign: vt(o)
  };
  e.push(l);
}
function fa(e, t, n, r) {
  const a = k(n, r.center), o = new I.Vector3(
    n.elements[0],
    n.elements[1],
    n.elements[2]
  ).length(), i = {
    kind: "arc",
    layer: t,
    cx: a.x,
    cy: a.y,
    r: r.radius * o,
    startAngle: r.startAngle,
    endAngle: r.endAngle,
    normalSign: vt(r.normal)
  };
  e.push(i);
}
function je(e, t, n, r) {
  const a = k(n, r.center), o = r._geo, i = (o == null ? void 0 : o.majorAxis) ?? { x: 1, y: 0, z: 0 }, s = wt(n, i), l = Math.hypot(s.x, s.y) || 1, c = new I.Vector3(
    n.elements[0],
    n.elements[1],
    n.elements[2]
  ).length(), d = new I.Vector3(
    n.elements[4],
    n.elements[5],
    n.elements[6]
  ).length(), u = {
    kind: "ellipse",
    layer: t,
    cx: a.x,
    cy: a.y,
    majorX: s.x / l,
    majorY: s.y / l,
    majorR: r.majorAxisRadius * c,
    minorR: r.minorAxisRadius * d,
    startAngle: r.startAngle,
    endAngle: r.endAngle,
    closed: r.closed,
    normalSign: vt(r.normal)
  };
  e.push(u);
}
function ga(e, t, n, r) {
  var s, l;
  const a = r._geo;
  if (!((s = a == null ? void 0 : a.controlPoints) != null && s.length)) return;
  const o = [];
  for (const c of a.controlPoints) {
    const d = k(n, c);
    o.push(d.x, d.y);
  }
  const i = {
    kind: "spline",
    layer: t,
    controlPoints: o,
    degree: a.degree ?? 3,
    knots: [...a.knots ?? []],
    weights: [...a.weights ?? []],
    closed: a.closed ?? !1
  };
  if ((l = a.fitPoints) != null && l.length) {
    i.fitPoints = [];
    for (const c of a.fitPoints) {
      const d = k(n, c);
      i.fitPoints.push(d.x, d.y);
    }
  }
  e.push(i);
}
function ha(e, t, n, r) {
  var l;
  const a = (l = r._geo) == null ? void 0 : l.vertices, o = a && a.length > 1 ? a.map((c) => ({ x: c.x, y: c.y, bulge: c.bulge })) : Array.from({ length: r.numberOfVertices }, (c, d) => {
    const u = r.getPoint2dAt(d);
    return { x: u.x, y: u.y, bulge: 0 };
  }), i = o.length;
  if (i < 2) return;
  const s = r.closed ? i : i - 1;
  for (let c = 0; c < s; c++) {
    const d = o[c], u = o[(c + 1) % i], f = d.bulge ?? 0;
    if (Te.isPositive(Math.abs(f))) {
      const g = k(n, { x: d.x, y: d.y, z: 0 }), p = k(n, { x: u.x, y: u.y, z: 0 }), h = new me(g, p, f), w = h.center;
      e.push({
        kind: "arc",
        layer: t,
        cx: w.x,
        cy: w.y,
        r: h.radius,
        startAngle: h.startAngle,
        endAngle: h.endAngle,
        normalSign: h.clockwise ? -1 : 1
      });
    } else
      te(
        e,
        t,
        n,
        { x: d.x, y: d.y, z: 0 },
        { x: u.x, y: u.y, z: 0 }
      );
  }
}
function ma(e, t, n, r, a) {
  if (ct(n)) {
    const o = k(n, {
      x: r.center.x,
      y: r.center.y,
      z: a
    }), i = new I.Vector3(
      n.elements[0],
      n.elements[1],
      n.elements[2]
    ).length();
    e.push({
      kind: "arc",
      layer: t,
      cx: o.x,
      cy: o.y,
      r: r.radius * i,
      startAngle: r.startAngle,
      endAngle: r.endAngle,
      normalSign: r.clockwise ? -1 : 1
    });
    return;
  }
  te(
    e,
    t,
    n,
    { x: r.startPoint.x, y: r.startPoint.y, z: a },
    { x: r.endPoint.x, y: r.endPoint.y, z: a }
  );
}
function pa(e, t, n, r, a) {
  const o = k(n, {
    x: r.center.x,
    y: r.center.y,
    z: a
  }), i = wt(n, {
    x: Math.cos(r.rotation),
    y: Math.sin(r.rotation),
    z: 0
  }), s = Math.hypot(i.x, i.y) || 1, l = new I.Vector3(
    n.elements[0],
    n.elements[1],
    n.elements[2]
  ).length(), c = new I.Vector3(
    n.elements[4],
    n.elements[5],
    n.elements[6]
  ).length();
  e.push({
    kind: "ellipse",
    layer: t,
    cx: o.x,
    cy: o.y,
    majorX: i.x / s,
    majorY: i.y / s,
    majorR: r.majorAxisRadius * l,
    minorR: r.minorAxisRadius * c,
    startAngle: r.startAngle,
    endAngle: r.endAngle,
    closed: !1,
    normalSign: r.clockwise ? -1 : 1
  });
}
function va(e, t, n, r, a) {
  var s;
  const o = r.numberOfVertices;
  if (o < 2) return;
  const i = r.closed ? o : o - 1;
  for (let l = 0; l < i; l++) {
    const c = r.getPointAt(l), d = r.getPointAt((l + 1) % o), u = ((s = r.vertices[l]) == null ? void 0 : s.bulge) ?? 0, f = { x: c.x, y: c.y, z: a }, g = { x: d.x, y: d.y, z: a };
    if (Te.isPositive(Math.abs(u))) {
      const p = k(n, f), h = k(n, g), w = new me(p, h, u), U = w.center;
      e.push({
        kind: "arc",
        layer: t,
        cx: U.x,
        cy: U.y,
        r: w.radius,
        startAngle: w.startAngle,
        endAngle: w.endAngle,
        normalSign: w.clockwise ? -1 : 1
      });
    } else
      te(e, t, n, f, g);
  }
}
function wa(e, t, n, r, a) {
  if (r instanceof Dn) {
    va(e, t, n, r, a);
    return;
  }
  if (r instanceof On)
    for (const o of r.curves)
      o instanceof Vt ? te(
        e,
        t,
        n,
        {
          x: o.startPoint.x,
          y: o.startPoint.y,
          z: a
        },
        {
          x: o.endPoint.x,
          y: o.endPoint.y,
          z: a
        }
      ) : o instanceof me ? ma(e, t, n, o, a) : o instanceof jt && pa(e, t, n, o, a);
}
function ba(e, t, n, r) {
  var i;
  const a = (i = r._geo) == null ? void 0 : i.loops;
  if (!(a != null && a.length)) return;
  const o = r.elevation;
  for (const s of a)
    wa(e, t, n, s, o);
}
function ya(e, t, n, r) {
  const a = Ee(n, rn(r)), o = [0];
  for (let c = 0; c < r.numColumns; c++)
    o.push(o[c] + r.columnWidth(c));
  const i = [0];
  for (let c = 0; c < r.numRows; c++)
    i.push(i[c] - r.rowHeight(c));
  const s = o[o.length - 1], l = i[i.length - 1];
  for (const c of i)
    te(
      e,
      t,
      a,
      { x: 0, y: c, z: 0 },
      { x: s, y: c, z: 0 }
    );
  for (const c of o)
    te(
      e,
      t,
      a,
      { x: c, y: 0, z: 0 },
      { x: c, y: l, z: 0 }
    );
}
function xa(e, t, n, r, a, o, i) {
  const s = dt(e.layer, n);
  if (i && !i(s))
    return;
  const l = aa(e, o);
  if (l && !a.has(l.objectId) && oa(l)) {
    a.add(l.objectId);
    const d = Ee(t, rn(e));
    ze(l, d, s, r, a, o, i), a.delete(l.objectId);
    return;
  }
  ya(r, s, t, e);
  const c = k(t, e.position);
  r.push({ kind: "point", layer: s, x: c.x, y: c.y });
}
function Aa(e, t, n, r) {
  let a = r.boundaryPath();
  if (a.length > 1) {
    const i = a[0], s = a[a.length - 1];
    i.x === s.x && i.y === s.y && (i.z ?? 0) === (s.z ?? 0) && (a = a.slice(0, -1));
  }
  a.length >= 2 && oe(e, t, n, a, !0);
  const o = k(n, r.position);
  e.push({ kind: "point", layer: t, x: o.x, y: o.y });
}
function dt(e, t) {
  return e === "0" ? t : e;
}
function ka(e, t, n, r, a, o, i) {
  if (!e.visibility) return;
  const s = dt(e.layer, n);
  if (!(i && !i(s))) {
    if (e instanceof vn) {
      xa(
        e,
        t,
        n,
        r,
        a,
        o,
        i
      );
      return;
    }
    if (ia(e)) {
      const l = nn(e, o);
      if (!l || a.has(l.objectId)) return;
      a.add(l.objectId);
      const c = Ee(t, e.getFullInsertionTransform()), d = dt(e.layer, n);
      ze(
        l,
        c,
        d,
        r,
        a,
        o,
        i
      ), a.delete(l.objectId);
      return;
    }
    if (e instanceof wn) {
      const l = e, c = ra(l, o);
      if (!c || a.has(c.objectId)) return;
      a.add(c.objectId);
      const d = Ee(
        t,
        l.getFullDimBlockTransform()
      );
      ze(c, d, s, r, a, o, i), a.delete(c.objectId);
      return;
    }
    if (ta(e)) {
      na(r, s, t, e);
      return;
    }
    if (e instanceof bn) {
      ct(t) ? ua(
        r,
        s,
        t,
        e.center,
        e.radius,
        e.normal
      ) : je(r, s, t, Ma(e));
      return;
    }
    if (e instanceof yn) {
      ct(t) ? fa(r, s, t, e) : je(r, s, t, Ca(e));
      return;
    }
    if (e instanceof ut) {
      je(r, s, t, e);
      return;
    }
    if (e instanceof xn) {
      ga(r, s, t, e);
      return;
    }
    if (e instanceof An) {
      ha(r, s, t, e);
      return;
    }
    if (e instanceof kn) {
      da(r, s, t, e);
      return;
    }
    if (e instanceof Mn) {
      const l = [];
      for (let c = 0; c < e.numberOfVertices; c++)
        l.push(e.getPointAt(c));
      oe(r, s, t, l, e.closed);
      return;
    }
    if (e instanceof Cn) {
      ba(r, s, t, e);
      return;
    }
    if (e instanceof Sn) {
      Tt(
        r,
        s,
        t,
        e.basePoint,
        e.unitDir,
        !1
      );
      return;
    }
    if (e instanceof Ln) {
      Tt(r, s, t, e.basePoint, e.unitDir, !0);
      return;
    }
    if (e instanceof En) {
      const l = [
        e.getPointAt(0),
        e.getPointAt(1),
        e.getPointAt(2),
        e.getPointAt(3)
      ];
      oe(r, s, t, l, !0);
      return;
    }
    if (e instanceof zn) {
      const l = e.subGetGripPoints();
      l.length >= 2 && oe(r, s, t, l, l.length >= 3);
      return;
    }
    if (e instanceof Tn) {
      const l = e.vertices;
      l.length >= 2 && oe(r, s, t, l, !1);
      return;
    }
    if (e instanceof In) {
      sa(r, s, t, e);
      return;
    }
    if (e instanceof Bn) {
      ca(r, s, t, e);
      return;
    }
    if (e instanceof Fn) {
      const l = k(t, e.position);
      r.push({ kind: "point", layer: s, x: l.x, y: l.y });
      return;
    }
    if (e instanceof _n) {
      const l = k(t, e.location);
      r.push({ kind: "point", layer: s, x: l.x, y: l.y });
      return;
    }
    if (e instanceof Pn) {
      Aa(r, s, t, e);
      return;
    }
    if (e instanceof Hn) {
      const l = k(t, e.position);
      r.push({ kind: "point", layer: s, x: l.x, y: l.y });
    }
  }
}
function ze(e, t, n, r, a, o, i) {
  for (const s of e.newIterator())
    ka(
      s,
      t,
      n,
      r,
      a,
      o,
      i
    );
}
function Ma(e) {
  return new ut(
    e.center,
    e.normal,
    { x: 1, y: 0, z: 0 },
    e.radius,
    e.radius,
    0,
    xe
  );
}
function Ca(e) {
  return new ut(
    e.center,
    e.normal,
    { x: 1, y: 0, z: 0 },
    e.radius,
    e.radius,
    e.startAngle,
    e.endAngle
  );
}
function It(e, t, n = {}) {
  const r = ea(e, t);
  if (!r)
    return { primitives: [] };
  const a = [], o = new I.Matrix4();
  return ze(
    r,
    o,
    "0",
    a,
    /* @__PURE__ */ new Set(),
    e,
    n.includeLayer
  ), { primitives: a };
}
function Sa(e, t) {
  let n = t - e;
  for (; n <= 0; ) n += xe;
  for (; n > xe; ) n -= xe;
  return n;
}
function Bt(e, t, n, r, a) {
  const o = a === -1 ? -1 : 1;
  return new $t(
    e + o * n * Math.cos(r),
    t + n * Math.sin(r)
  );
}
function La(e) {
  const t = Bt(
    e.cx,
    e.cy,
    e.r,
    e.startAngle,
    e.normalSign
  ), n = Bt(
    e.cx,
    e.cy,
    e.r,
    e.endAngle,
    e.normalSign
  ), r = Sa(e.startAngle, e.endAngle), a = e.normalSign * Math.tan(r / 4);
  return new me(t, n, a);
}
function Ea(e) {
  return e.kind === "circle" ? new me(
    { x: e.cx, y: e.cy },
    e.r,
    0,
    xe,
    e.normalSign === -1
  ) : La(e);
}
function za(e) {
  const t = Math.atan2(e.majorY, e.majorX);
  return new jt(
    { x: e.cx, y: e.cy, z: 0 },
    e.majorR,
    e.minorR,
    e.startAngle,
    e.endAngle,
    e.closed,
    t
  );
}
function Ta(e) {
  const t = [];
  for (let n = 0; n + 1 < e.controlPoints.length; n += 2)
    t.push({
      x: e.controlPoints[n],
      y: e.controlPoints[n + 1],
      z: 0
    });
  return new Rn(
    e.degree,
    e.knots,
    t,
    e.weights.length > 0 ? e.weights : void 0
  );
}
function Eo(e) {
  switch (e.kind) {
    case "line":
      return {
        kind: "line",
        curve: new Vt(
          { x: e.x0, y: e.y0 },
          { x: e.x1, y: e.y1 }
        )
      };
    case "circle":
    case "arc":
      return { kind: "circArc", curve: Ea(e) };
    case "ellipse":
      return { kind: "ellipse", curve: za(e) };
    case "spline":
      return { kind: "spline", curve: Ta(e) };
    case "point":
      return { kind: "point", point: new $t(e.x, e.y) };
  }
}
const Se = ["en", "zh", "cs", "tr"], Ia = {
  en: "EN",
  zh: "中",
  cs: "CS",
  tr: "TR"
}, an = "mlcad-html-locale", Ft = {
  en: {
    toolbar: {
      viewerTools: "Viewer tools",
      zoomExtents: "Zoom extents",
      measureDistance: "Measure distance",
      measureAngle: "Measure angle",
      measureArc: "Measure arc length",
      measureArea: "Measure area",
      measureCoordinate: "Measure coordinates",
      clearMeasurements: "Clear measurements",
      settings: "Measure settings",
      layers: "Layers",
      language: "Language",
      languageSwitch: "Switch language",
      collapse: "Collapse toolbar",
      expand: "Expand toolbar"
    },
    settings: {
      toolbar: "Measure settings",
      measureColor: "Measure color",
      ortho: "Toggle orthogonal mode",
      polar: "Polar tracking angles",
      polarAngles: "Polar tracking angles"
    },
    layers: {
      title: "Layers",
      close: "Close layers",
      showAll: "Show all",
      hideAll: "Hide all",
      zoomTo: "Zoom to {name}"
    },
    status: {
      ready: "Ready",
      measureDistanceHint: "Click two points to measure distance (object snap enabled).",
      measureAngleHint: "Click vertex, then two points on each arm (object snap enabled).",
      measureArcHint: "Click arc start, a point on the arc, then arc end (object snap enabled).",
      measureAreaHint: "Click polygon vertices; click near the first point or press Enter to finish.",
      measureCoordinateHint: "Click a point to read its X/Y coordinates (object snap enabled).",
      distance: "Distance: {value}",
      coordinates: "X: {x}  Y: {y}",
      angle: "Angle: {value}",
      arcLength: "Arc length: {value}",
      area: "Area: {value}",
      lengthTotal: "Length total: {value}",
      areaTotal: "Area total: {value}",
      zoomLayer: "Zoom: {name}",
      loadFailed: "Failed to load drawing: {error}",
      noLayout: "No layout data in snapshot."
    }
  },
  zh: {
    toolbar: {
      viewerTools: "查看器工具",
      zoomExtents: "范围缩放",
      measureDistance: "测量距离",
      measureAngle: "测量角度",
      measureArc: "测量弧长",
      measureArea: "测量面积",
      measureCoordinate: "测量坐标",
      clearMeasurements: "清除测量",
      settings: "测量设置",
      layers: "图层",
      language: "语言",
      languageSwitch: "切换语言",
      collapse: "收起工具栏",
      expand: "展开工具栏"
    },
    settings: {
      toolbar: "测量设置",
      measureColor: "测量颜色",
      ortho: "切换正交模式",
      polar: "极轴追踪角度",
      polarAngles: "极轴追踪角度"
    },
    layers: {
      title: "图层",
      close: "关闭图层",
      showAll: "全部显示",
      hideAll: "全部隐藏",
      zoomTo: "缩放到 {name}"
    },
    status: {
      ready: "就绪",
      measureDistanceHint: "点击两点以测量距离（已启用对象捕捉）。",
      measureAngleHint: "依次点击顶点与两条边上的点（已启用对象捕捉）。",
      measureArcHint: "依次点击弧起点、弧上一点与弧端点（已启用对象捕捉）。",
      measureAreaHint: "依次点击多边形顶点；靠近首点或按 Enter 完成。",
      measureCoordinateHint: "点击一点以读取其 X/Y 坐标（已启用对象捕捉）。",
      distance: "距离：{value}",
      coordinates: "X：{x}  Y：{y}",
      angle: "角度：{value}",
      arcLength: "弧长：{value}",
      area: "面积：{value}",
      lengthTotal: "长度合计：{value}",
      areaTotal: "面积合计：{value}",
      zoomLayer: "缩放：{name}",
      loadFailed: "无法加载图纸：{error}",
      noLayout: "快照中没有布局数据。"
    }
  },
  cs: {
    toolbar: {
      viewerTools: "Nástroje prohlížeče",
      zoomExtents: "Zoom na rozsah",
      measureDistance: "Změřit vzdálenost",
      measureAngle: "Změřit úhel",
      measureArc: "Změřit délku oblouku",
      measureArea: "Změřit plochu",
      measureCoordinate: "Změřit souřadnice",
      clearMeasurements: "Vymazat měření",
      settings: "Nastavení měření",
      layers: "Hladiny",
      language: "Jazyk",
      languageSwitch: "Přepnout jazyk",
      collapse: "Sbalit panel nástrojů",
      expand: "Rozbalit panel nástrojů"
    },
    settings: {
      toolbar: "Nastavení měření",
      measureColor: "Barva měření",
      ortho: "Přepnout ortogonální režim",
      polar: "Úhly polárního trasování",
      polarAngles: "Úhly polárního trasování"
    },
    layers: {
      title: "Hladiny",
      close: "Zavřít hladiny",
      showAll: "Zobrazit vše",
      hideAll: "Skrýt vše",
      zoomTo: "Přiblížit na {name}"
    },
    status: {
      ready: "Připraveno",
      measureDistanceHint: "Klikněte na dva body pro změření vzdálenosti (uchopení objektů zapnuto).",
      measureAngleHint: "Klikněte na vrchol, poté na dva body na každém rameni (uchopení objektů zapnuto).",
      measureArcHint: "Klikněte na začátek oblouku, bod na oblouku a poté na konec oblouku (uchopení objektů zapnuto).",
      measureAreaHint: "Klikejte na vrcholy mnohoúhelníku; dokončete kliknutím poblíž prvního bodu nebo stiskem Enter.",
      measureCoordinateHint: "Klikněte na bod pro zobrazení jeho souřadnic X/Y (uchopení objektů zapnuto).",
      distance: "Vzdálenost: {value}",
      coordinates: "X: {x}  Y: {y}",
      angle: "Úhel: {value}",
      arcLength: "Délka oblouku: {value}",
      area: "Plocha: {value}",
      lengthTotal: "Celková délka: {value}",
      areaTotal: "Celková plocha: {value}",
      zoomLayer: "Zoom: {name}",
      loadFailed: "Nepodařilo se načíst výkres: {error}",
      noLayout: "Snímek neobsahuje data rozvržení."
    }
  },
  tr: {
    toolbar: {
      viewerTools: "Görüntüleyici araçları",
      zoomExtents: "Sınırlara yakınlaştır",
      measureDistance: "Mesafe ölç",
      measureAngle: "Açı ölç",
      measureArc: "Yay uzunluğu ölç",
      measureArea: "Alan ölç",
      measureCoordinate: "Koordinat ölç",
      clearMeasurements: "Ölçümleri temizle",
      settings: "Ölçüm ayarları",
      layers: "Katmanlar",
      language: "Dil",
      languageSwitch: "Dili değiştir",
      collapse: "Araç çubuğunu daralt",
      expand: "Araç çubuğunu genişlet"
    },
    settings: {
      toolbar: "Ölçüm ayarları",
      measureColor: "Ölçüm rengi",
      ortho: "Dik modu aç/kapat",
      polar: "Kutupsal izleme açıları",
      polarAngles: "Kutupsal izleme açıları"
    },
    layers: {
      title: "Katmanlar",
      close: "Katmanları kapat",
      showAll: "Tümünü göster",
      hideAll: "Tümünü gizle",
      zoomTo: "{name} katmanına yakınlaştır"
    },
    status: {
      ready: "Hazır",
      measureDistanceHint: "Mesafe ölçmek için iki nokta tıklayın (nesne yakalama etkin).",
      measureAngleHint: "Önce köşe noktasını, sonra her koldan birer nokta tıklayın (nesne yakalama etkin).",
      measureArcHint: "Yay başlangıcını, yay üzerinde bir noktayı ve yay sonunu tıklayın (nesne yakalama etkin).",
      measureAreaHint: "Çokgen köşelerini tıklayın; bitirmek için ilk noktanın yakınına tıklayın veya Enter’a basın.",
      measureCoordinateHint: "X/Y koordinatlarını okumak için bir nokta tıklayın (nesne yakalama etkin).",
      distance: "Mesafe: {value}",
      coordinates: "X: {x}  Y: {y}",
      angle: "Açı: {value}",
      arcLength: "Yay uzunluğu: {value}",
      area: "Alan: {value}",
      lengthTotal: "Toplam uzunluk: {value}",
      areaTotal: "Toplam alan: {value}",
      zoomLayer: "Yakınlaştır: {name}",
      loadFailed: "Çizim yüklenemedi: {error}",
      noLayout: "Anlık görüntüde yerleşim verisi yok."
    }
  }
};
function bt(e) {
  if (e == null || e === "") return null;
  const t = e.toLowerCase().replace("_", "-");
  for (const n of Se)
    if (t === n || t.startsWith(`${n}-`))
      return n;
  return null;
}
function Ba() {
  if (typeof navigator > "u") return "en";
  const e = [
    ...navigator.languages ?? [],
    navigator.language
  ].filter(Boolean);
  for (const t of e) {
    const n = bt(t);
    if (n) return n;
  }
  return "en";
}
function Fa() {
  if (typeof localStorage < "u")
    try {
      const e = localStorage.getItem(an), t = bt(e);
      if (t) return t;
    } catch {
    }
  return Ba();
}
function _t(e, t) {
  const n = t.split(".");
  let r = e;
  for (const a of n) {
    if (r == null || typeof r == "string") return;
    r = r[a];
  }
  return typeof r == "string" ? r : void 0;
}
function _a(e, t) {
  return t ? e.replace(/\{(\w+)\}/g, (n, r) => {
    const a = t[r];
    return a != null ? String(a) : `{${r}}`;
  }) : e;
}
class zo {
  /**
   * @param initialLocale - Starting locale; defaults to {@link detectAcExHtmlLocale} when omitted.
   */
  constructor(t) {
    this._onChange = null, this._locale = t ?? Fa();
  }
  /** Active locale used for {@link AcExHtmlI18n.t}. */
  get locale() {
    return this._locale;
  }
  /** Short badge text shown on the language toolbar button (e.g. `EN`, `中`, `CS`). */
  get localeBadge() {
    return Ia[this._locale];
  }
  /**
   * Registers a callback invoked after {@link AcExHtmlI18n.setLocale} or
   * {@link AcExHtmlI18n.toggleLocale} updates the UI.
   *
   * @param handler - Listener, or `null` to clear.
   */
  setOnChange(t) {
    this._onChange = t;
  }
  /**
   * Resolves and formats a message for the active locale, falling back to English.
   *
   * @param key - Dot-separated message key.
   * @param params - Optional placeholder values for `{name}` tokens.
   */
  t(t, n) {
    const r = _t(Ft[this._locale], t) ?? _t(Ft.en, t) ?? t;
    return _a(r, n);
  }
  /**
   * Advances to the next locale in {@link ACEX_HTML_LOCALES} (wrapping around),
   * persists the choice, and refreshes the DOM. Drives the language button,
   * which cycles through all supported locales on each click.
   *
   * @returns The locale after switching.
   */
  toggleLocale() {
    const t = Se.indexOf(this._locale), n = Se[(t + 1) % Se.length];
    return this.setLocale(n), n;
  }
  /**
   * Sets the active locale, updates `<html lang>`, storage, and bound DOM nodes.
   *
   * @param locale - Target locale.
   */
  setLocale(t) {
    var n;
    if (this._locale !== t) {
      this._locale = t, typeof document < "u" && (document.documentElement.lang = t);
      try {
        typeof localStorage < "u" && localStorage.setItem(an, t);
      } catch {
      }
      this.applyToDocument(), (n = this._onChange) == null || n.call(this);
    }
  }
  /**
   * Applies translated text to elements under `root` (or the full document).
   * Only updates leaf nodes with `data-i18n-text` to avoid clobbering icon markup.
   *
   * @param root - Subtree to scan; defaults to `document` when omitted.
   */
  applyToDocument(t) {
    if (typeof document > "u") return;
    const n = t ?? document;
    document.documentElement.lang = this._locale, n.querySelectorAll("[data-i18n-text]").forEach((o) => {
      const i = o.dataset.i18nKey;
      i && (o.textContent = this.t(i));
    }), n.querySelectorAll("[data-i18n-attr]").forEach((o) => {
      var c;
      const i = o.dataset.i18nKey, s = ((c = o.dataset.i18nAttr) == null ? void 0 : c.split(/\s+/)) ?? [];
      if (!i || s.length === 0) return;
      const l = this.t(i);
      for (const d of s)
        o.setAttribute(d, l);
    });
    const r = document.getElementById("mlcad-lang-badge");
    r && (r.textContent = this.localeBadge);
    const a = document.getElementById("mlcad-lang-btn");
    a && (a.setAttribute("title", this.t("toolbar.languageSwitch")), a.setAttribute("aria-label", this.t("toolbar.languageSwitch")));
  }
}
const Pa = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M9.3333 14.125 5.875 10.6667V14.125H9.3333Zm4.7917-3.4583-3.4583 3.4583H14.125V10.6667ZM10.6667 5.875 14.125 9.3333V5.875H10.6667ZM5.875 9.3333 9.3333 5.875H5.875V9.3333Zm9.2083 5.475c1.2333-1.3 1.9083-3.0333 1.9083-4.825-.0083-3.325-2.35-6.1833-5.6083-6.8417C8.125 2.4833 4.85 4.2 3.55 7.2583c-1.3 3.0583-.275 6.6083 2.4583 8.5 2.725 1.8917 6.4167 1.6 8.8167-.6917.0917-.0833.175-.175.2583-.2583Zm1.2583.5917 2.575 2.575c-.3167.3167-.625.625-.9417.9417-.8583-.8583-1.7167-1.7167-2.575-2.575-3.4083 2.9-8.4917 2.5917-11.525-.6917S.9417 7.275 4.1083 4.1083C7.2667.9417 12.3667.8417 15.65 3.875s3.5917 8.1167.6917 11.525Z"/></svg>', Ha = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M3.75 9.25h12.5v1.5H3.75v-1.5ZM2.25 6.5h1.5v7h-1.5v-7ZM16.25 6.5h1.5v7h-1.5v-7Z"/></svg>', Ua = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><polygon fill="currentColor" points="5.74 7.13 7 9.5 4.15 7.72 3.2 7.12 3 7 7 4.5 6.17 6.05 5.67 7 5.74 7.13"/><polygon fill="currentColor" points="16 12.5 13.5 16.5 12.66 15.15 11.92 13.97 11 12.5 12 13.03 12.98 13.55 13.5 13.83 16 12.5"/><rect fill="currentColor" x="2" y="2.5" width="1" height="15"/><rect fill="currentColor" x="3" y="16.5" width="15" height="1"/><path fill="currentColor" d="M14,13c0,.18,0,.37,0,.55v0a6.82,6.82,0,0,1-.32,1.57l-.74-1.18L13,13.5c0-.14,0-.31,0-.47v0a6,6,0,0,0-6-6,6.74,6.74,0,0,0-1.26.13l-.29.07a5.61,5.61,0,0,0-1.3.52l-1-.6a7.07,7.07,0,0,1,2-.88,6.78,6.78,0,0,1,1-.19A7.7,7.7,0,0,1,7,6a7,7,0,0,1,7,7Z"/></svg>', Da = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><rect fill="currentColor" x="2" y="16" width="2" height="2"/><rect fill="currentColor" x="16" y="2" width="2" height="2"/><rect fill="currentColor" x="6.1" y="6.11" width="2" height="2"/><path fill="currentColor" d="M4.99,9.11c-1.15,1.74-1.94,3.74-2.24,5.89h.81c.32-2.18,1.16-4.18,2.39-5.89h-.96Z"/><path fill="currentColor" d="M9.1,5v.96c1.71-1.23,3.72-2.07,5.9-2.4v-.81c-2.16,.3-4.16,1.09-5.9,2.24Z"/></svg>', Oa = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M4 4h12v12H4V4Zm1.5 1.5v9h9v-9h-9Z"/><circle fill="currentColor" cx="4" cy="4" r="1.5"/><circle fill="currentColor" cx="16" cy="4" r="1.5"/><circle fill="currentColor" cx="4" cy="16" r="1.5"/><circle fill="currentColor" cx="16" cy="16" r="1.5"/></svg>', Ra = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M9.25 2h1.5v5.25H16v1.5h-5.25V16h-1.5v-7.25H4v-1.5h5.25V2Z"/><circle fill="currentColor" cx="10" cy="10" r="1.75"/></svg>', Na = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>', Va = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="m434.8 137.65-149.36-68.1c-16.19-7.4-42.69-7.4-58.88 0L77.3 137.65c-17.6 8-17.6 21.09 0 29.09l148 67.5c16.89 7.7 44.69 7.7 61.58 0l148-67.5c17.52-8 17.52-21.1-.08-29.09M160 308.52l-82.7 37.11c-17.6 8-17.6 21.1 0 29.1l148 67.5c16.89 7.69 44.69 7.69 61.58 0l148-67.5c17.6-8 17.6-21.1 0-29.1l-79.94-38.47"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="m160 204.48-82.8 37.16c-17.6 8-17.6 21.1 0 29.1l148 67.49c16.89 7.7 44.69 7.7 61.58 0l148-67.49c17.7-8 17.7-21.1.1-29.1L352 204.48"/></svg>', ja = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10.09 3.53 16.09 6.97 10.09 10.29 4.18 7 10.09 3.56M10.09 2.4 2.17 7 3.31 7.65 10.09 11.45 17 7.62 18.17 7 10.08 2.37 10.09 2.4Z"/><path fill="currentColor" d="M10.25 14.83 18.17 10.22 17 9.57 10.22 13.57 3.32 9.59 2.17 10.22 10.25 14.83Z"/><path fill="currentColor" d="M10.25 17.63 18.17 13 17 12.37 10.22 16.37 3.32 12.38 2.17 13 10.25 17.63Z"/></svg>', $a = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10.09 5.15 16.09 8.59 10.09 11.91 4.18 8.59 10.09 5.15ZM10.09 4 2.17 8.61 3.31 9.25 10.09 13.06 17 9.24 18.16 8.61 10.08 4 10.09 4Z"/><path fill="currentColor" d="M10.25 16.46 18.17 11.85 17 11.2 10.22 15.2 3.32 11.21 2.17 11.85 10.25 16.46Z"/><path fill="currentColor" d="M3.5 3.5 16.5 16.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>', Za = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m18.5 10 4.4 11h-2.155l-1.201-3h-4.09l-1.199 3h-2.154L16.5 10h2zM10 2v2h6v2h-1.968a18.222 18.222 0 0 1-3.62 6.301 14.864 14.864 0 0 0 2.336 1.707l-.751 1.878A17.015 17.015 0 0 1 9 13.725 16.676 16.676 0 0 1 3.524 17.273l-.536-1.929a14.7 14.7 0 0 0 5.327-3.042A18.078 18.078 0 0 1 4.767 8h2.24A16.032 16.032 0 0 0 9 10.877 16.165 16.165 0 0 0 11.91 6.001L2 6V4h6V2h2zm7.5 10.885L16.253 16h2.492L17.5 12.885z"/></svg>', Ga = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" aria-hidden="true"><path fill="currentColor" d="M600.704 64a32 32 0 0 1 30.464 22.208l35.2 109.376c14.784 7.232 28.928 15.36 42.432 24.512l112.384-24.192a32 32 0 0 1 34.432 15.36L944.32 364.8a32 32 0 0 1-4.032 37.504l-77.12 85.12a357 357 0 0 1 0 49.024l77.12 85.248a32 32 0 0 1 4.032 37.504l-88.704 153.6a32 32 0 0 1-34.432 15.296L708.8 803.904c-13.44 9.088-27.648 17.28-42.368 24.512l-35.264 109.376A32 32 0 0 1 600.704 960H423.296a32 32 0 0 1-30.464-22.208L357.696 828.48a352 352 0 0 1-42.56-24.64l-112.32 24.256a32 32 0 0 1-34.432-15.36L79.68 659.2a32 32 0 0 1 4.032-37.504l77.12-85.248a357 357 0 0 1 0-48.896l-77.12-85.248A32 32 0 0 1 79.68 364.8l88.704-153.6a32 32 0 0 1 34.432-15.296l112.32 24.256c13.568-9.152 27.776-17.408 42.56-24.64l35.2-109.312A32 32 0 0 1 423.232 64H600.64zm-23.424 64H446.72l-36.352 113.088l-24.512 11.968a294 294 0 0 0-34.816 20.096l-22.656 15.36l-116.224-25.088l-65.28 113.152l79.68 88.192l-1.92 27.136a293 293 0 0 0 0 40.192l1.92 27.136l-79.808 88.192l65.344 113.152l116.224-25.024l22.656 15.296a294 294 0 0 0 34.816 20.096l24.512 11.968L446.72 896h130.688l36.48-113.152l24.448-11.904a288 288 0 0 0 34.752-20.096l22.592-15.296l116.288 25.024l65.28-113.152l-79.744-88.192l1.92-27.136a293 293 0 0 0 0-40.256l-1.92-27.136l79.808-88.128l-65.344-113.152l-116.288 24.96l-22.592-15.232a288 288 0 0 0-34.752-20.096l-24.448-11.904L577.344 128zM512 320a192 192 0 1 1 0 384a192 192 0 0 1 0-384m0 64a128 128 0 1 0 0 256a128 128 0 0 0 0-256"/></svg>', Ya = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 2H2v16h16v-1H8v-5H3V2zm0 11v4h4v-4H3z"/></svg>', Xa = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M16.98 11L18.5 11L18.5 10L16.98 10C16.86 8.13 16.05 6.44 14.8 5.2L16.88 2.83L16.12 2.17L14.05 4.54C12.79 3.57 11.21 3 9.5 3C5.36 3 2 6.36 2 10.5C2 14.64 5.36 18 9.5 18C13.47 18 16.73 14.91 16.98 11ZM15.98 10C15.86 8.43 15.18 7.01 14.14 5.95L10.6 10L15.98 10ZM13.39 5.29L8.4 11L15.98 11C15.73 14.36 12.92 17 9.5 17C5.91 17 3 14.09 3 10.5C3 6.91 5.91 4 9.5 4C10.96 4 12.31 4.48 13.39 5.29Z"/></svg>', Wa = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="#e75958" d="M22 12H12l5 8.66A10 10 0 0 0 22 12Z"/><path fill="#814dff" d="M17 20.66 12 12 7 20.66A10 10 0 0 0 17 20.66Z"/><path fill="#13b0ce" d="M7 20.66 12 12H2A10 10 0 0 0 7 20.66Z"/><path fill="#4ecd83" d="M2 12H12L7 3.34A10 10 0 0 0 2 12Z"/><path fill="#ffc33f" d="M7 3.34 12 12l5-8.66A10 10 0 0 0 7 3.34Z"/><path fill="#ff9543" d="M17 3.34 12 12H22A10 10 0 0 0 17 3.34Z"/></svg>', Ka = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10 6.5 5.5 11h9L10 6.5Z"/></svg>', _ = {
  /** Zoom-to-extents toolbar icon. */
  zoomExtent: Pa,
  /** Measure-distance toolbar icon. */
  measureDistance: Ha,
  /** Measure-angle toolbar icon. */
  measureAngle: Ua,
  /** Measure-arc-length toolbar icon. */
  measureArc: Da,
  /** Measure-area toolbar icon. */
  measureArea: Oa,
  /** Measure-coordinate toolbar icon. */
  measureCoordinate: Ra,
  /** Clear-measurements toolbar icon. */
  clearMeasurements: Na,
  /** Open layer drawer toolbar icon. */
  layer: Va,
  /** “Show all layers” action icon. */
  layerOn: ja,
  /** “Hide all layers” action icon. */
  layerOff: $a,
  /** Language switch toolbar icon. */
  language: Za,
  /** Measure settings toolbar icon. */
  setting: Ga,
  /** Orthogonal mode toggle icon. */
  orthoMode: Ya,
  /** Polar tracking toggle icon. */
  polarTracking: Xa,
  /** Measure color picker icon. */
  color: Wa,
  /** Collapse toolbar (chevron up). */
  chevronUp: Ka
};
function X(e, t, n) {
  const r = Object.entries(n).map(([a, o]) => `${a}="${$e(o)}"`).join(" ");
  return `<button type="button" class="mlcad-tool-btn" title="${$e(t)}" aria-label="${$e(t)}" ${r}>${e}</button>`;
}
function $e(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
const Ja = 583902, qa = [90, 45, 30, 23, 18, 10, 5];
function Qa(e) {
  return `#${e.toString(16).padStart(6, "0")}`;
}
function on() {
  return `<button type="button" class="mlcad-tool-btn mlcad-lang-btn" id="mlcad-lang-btn" data-i18n-key="toolbar.languageSwitch" data-i18n-attr="title aria-label" title="Switch language" aria-label="Switch language">
            ${_.language}
            <span class="mlcad-lang-badge" id="mlcad-lang-badge">EN</span>
          </button>`;
}
function eo() {
  const e = qa.map(
    (t) => `<button type="button" class="mlcad-tool-btn mlcad-settings-option-btn mlcad-polar-angle-btn" data-polar-ang="${t}" title="${t}°" aria-label="${t}°"><span class="mlcad-settings-option-indicator" aria-hidden="true"></span><span class="mlcad-settings-option-text">${t}°</span></button>`
  ).join("");
  return `
      <div id="mlcad-settings-wrap" hidden>
        <div id="mlcad-settings-strip" role="toolbar" data-i18n-attr="aria-label" data-i18n-key="settings.toolbar" aria-label="Measure settings">
          <button type="button" class="mlcad-tool-btn mlcad-color-btn" id="mlcad-measure-color-btn" data-i18n-key="settings.measureColor" data-i18n-attr="title aria-label" title="Measure color" aria-label="Measure color">
            ${_.color}
          </button>
          <input type="color" id="mlcad-measure-color-input" class="mlcad-color-input" value="${Qa(Ja)}" tabindex="-1" aria-hidden="true" />
          ${X(_.orthoMode, "Orthogonal mode", {
    id: "mlcad-ortho-btn",
    "data-toggle": "ortho",
    "data-i18n-key": "settings.ortho",
    "data-i18n-attr": "title aria-label"
  })}
          ${X(_.polarTracking, "Polar tracking", {
    id: "mlcad-polar-btn",
    "data-toggle": "polar",
    "data-i18n-key": "settings.polar",
    "data-i18n-attr": "title aria-label"
  })}
          ${on()}
        </div>
        <div id="mlcad-polar-angles" role="group" data-i18n-attr="aria-label" data-i18n-key="settings.polarAngles" aria-label="Polar tracking angles" hidden>
          ${e}
        </div>
      </div>`;
}
const to = `
  :root {
    --mlcad-ui-bg: rgba(24, 26, 30, 0.94);
    --mlcad-ui-bg-elevated: rgba(32, 35, 40, 0.98);
    --mlcad-ui-border: rgba(255, 255, 255, 0.1);
    --mlcad-ui-text: #e8eaed;
    --mlcad-ui-muted: #9aa0a6;
    --mlcad-accent: #08e8de;
    --mlcad-accent-active: #1a8cff;
    --mlcad-measure-accent: #08e8de;
    --mlcad-measure-accent-border: rgba(8, 232, 222, 0.45);
    --mlcad-measure-accent-fill: rgba(8, 232, 222, 0.2);
    --mlcad-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
    --mlcad-toolbar-width: 44px;
    --mlcad-drawer-width: 220px;
    --mlcad-drawer-gap: 8px;
    --mlcad-ui-inset: 12px;
    --mlcad-z-chrome: 7;
    --mlcad-z-measure: 5;
  }
  html, body {
    margin: 0; height: 100%; overflow: hidden;
    background: #121418;
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    color: var(--mlcad-ui-text);
  }
  #mlcad-root { position: relative; width: 100%; height: 100%; }
  #mlcad-root canvas {
    display: block;
    width: 100%;
    height: 100%;
    touch-action: none;
  }

  #mlcad-sidebar {
    position: absolute;
    left: var(--mlcad-ui-inset);
    top: 50%;
    z-index: var(--mlcad-z-chrome);
    transform: translateY(-50%);
    display: flex;
    align-items: flex-start;
    gap: var(--mlcad-drawer-gap);
    max-width: calc(100% - 2 * var(--mlcad-ui-inset));
    box-sizing: border-box;
    pointer-events: none;
  }
  #mlcad-sidebar > * { pointer-events: auto; }

  #mlcad-toolbar {
    flex-shrink: 0;
    display: flex; flex-direction: column; gap: 4px;
    padding: 6px;
    background: var(--mlcad-ui-bg);
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 8px;
    box-shadow: var(--mlcad-shadow);
    backdrop-filter: blur(12px);
  }
  .mlcad-tool-btn {
    display: flex; align-items: center; justify-content: center;
    width: var(--mlcad-toolbar-width); height: var(--mlcad-toolbar-width);
    margin: 0; padding: 0;
    border: 1px solid transparent;
    border-radius: 6px;
    background: transparent;
    color: var(--mlcad-ui-text);
    cursor: pointer;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
  }
  .mlcad-tool-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: var(--mlcad-ui-border);
  }
  .mlcad-tool-btn.active {
    background: rgba(26, 140, 255, 0.22);
    border-color: rgba(26, 140, 255, 0.55);
    color: #fff;
  }
  .mlcad-tool-btn svg {
    width: 20px; height: 20px; display: block; flex-shrink: 0;
  }
  #mlcad-toolbar-toggle {
    height: calc(var(--mlcad-toolbar-width) / 2);
    margin-top: -4px;
    margin-bottom: -4px;
    border-radius: 4px;
  }
  #mlcad-toolbar-toggle svg {
    width: calc(var(--mlcad-toolbar-width) / 2);
    height: calc(var(--mlcad-toolbar-width) / 2);
  }
  .mlcad-tool-separator {
    height: 1px;
    margin: 4px 8px;
    background: var(--mlcad-ui-border);
  }
  .mlcad-lang-btn { position: relative; }
  .mlcad-lang-badge {
    position: absolute; right: 3px; bottom: 3px;
    min-width: 14px; height: 14px; padding: 0 3px;
    border-radius: 3px;
    background: rgba(8, 232, 222, 0.2);
    border: 1px solid rgba(8, 232, 222, 0.45);
    color: var(--mlcad-accent);
    font-size: 9px; font-weight: 700; line-height: 12px;
    letter-spacing: -0.02em;
    pointer-events: none;
  }

  #mlcad-layer-drawer {
    flex-shrink: 1;
    min-width: 0;
    width: var(--mlcad-drawer-width);
    max-height: min(420px, calc(100vh - 48px));
    display: flex; flex-direction: column;
    background: var(--mlcad-ui-bg-elevated);
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 8px;
    box-shadow: var(--mlcad-shadow);
    backdrop-filter: blur(12px);
    overflow: hidden;
  }
  #mlcad-layer-drawer[hidden] { display: none; }

  .mlcad-drawer-header {
    display: flex; align-items: center; justify-content: space-between;
    gap: 6px; padding: 8px 10px;
    border-bottom: 1px solid var(--mlcad-ui-border);
    font-size: 13px; font-weight: 600;
  }
  .mlcad-drawer-close {
    width: 28px; height: 28px; padding: 0;
    border: none; border-radius: 4px;
    background: transparent; color: var(--mlcad-ui-muted);
    cursor: pointer; font-size: 18px; line-height: 1;
  }
  .mlcad-drawer-close:hover {
    background: rgba(255, 255, 255, 0.08); color: var(--mlcad-ui-text);
  }

  .mlcad-layer-actions {
    display: flex; gap: 4px; padding: 6px 8px;
    border-bottom: 1px solid var(--mlcad-ui-border);
  }
  .mlcad-layer-action-btn {
    flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    min-height: 30px; padding: 4px 8px;
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 5px;
    background: rgba(255, 255, 255, 0.04);
    color: var(--mlcad-ui-text);
    font-size: 12px; cursor: pointer;
  }
  .mlcad-layer-action-btn:hover { background: rgba(255, 255, 255, 0.1); }
  .mlcad-layer-action-btn svg { width: 14px; height: 14px; flex-shrink: 0; }

  #mlcad-layer-list {
    flex: 1; overflow: auto; padding: 4px 0;
  }
  .mlcad-layer-item {
    display: grid;
    grid-template-columns: auto auto 1fr auto;
    align-items: center; gap: 6px;
    padding: 5px 8px;
    font-size: 12px; cursor: pointer;
  }
  .mlcad-layer-item:hover { background: rgba(255, 255, 255, 0.05); }
  .mlcad-layer-item input { margin: 0; cursor: pointer; }
  .mlcad-layer-swatch {
    width: 12px; height: 12px; border-radius: 2px;
    border: 1px solid rgba(255, 255, 255, 0.28);
  }
  .mlcad-layer-name {
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .mlcad-layer-zoom {
    display: flex; align-items: center; justify-content: center;
    width: 22px; height: 22px; padding: 0;
    border: 1px solid transparent; border-radius: 4px;
    background: transparent; color: var(--mlcad-ui-muted);
    cursor: pointer;
  }
  .mlcad-layer-zoom svg {
    width: 14px; height: 14px; display: block;
  }
  .mlcad-layer-zoom:hover:not(:disabled) {
    color: var(--mlcad-accent);
    border-color: var(--mlcad-ui-border);
    background: rgba(255, 255, 255, 0.06);
  }
  .mlcad-layer-zoom:disabled { opacity: 0.35; cursor: not-allowed; }

  #mlcad-status-bar {
    position: absolute; left: 12px; right: 12px; bottom: 10px; z-index: var(--mlcad-z-chrome);
    display: flex; align-items: center; min-height: 28px; padding: 0 12px;
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 6px;
    background: var(--mlcad-ui-bg);
    color: var(--mlcad-ui-muted);
    font-size: 12px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(10px);
    pointer-events: none;
  }

  #mlcad-sidebar.mlcad-sidebar--collapsed #mlcad-settings-wrap,
  #mlcad-sidebar.mlcad-sidebar--collapsed #mlcad-layer-drawer {
    display: none !important;
  }
  #mlcad-sidebar.mlcad-sidebar--collapsed #mlcad-toolbar .mlcad-tool-btn:not(#mlcad-toolbar-toggle) {
    display: none;
  }
  #mlcad-sidebar.mlcad-sidebar--collapsed #mlcad-toolbar .mlcad-tool-separator {
    display: none;
  }

  #mlcad-settings-wrap {
    flex-shrink: 0;
    min-width: 0;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: var(--mlcad-drawer-gap);
  }
  #mlcad-settings-wrap[hidden] { display: none; }

  #mlcad-settings-strip {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: 6px;
    background: var(--mlcad-ui-bg);
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 8px;
    box-shadow: var(--mlcad-shadow);
    backdrop-filter: blur(12px);
  }

  #mlcad-polar-angles {
    flex-shrink: 0;
    display: inline-flex;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: 6px;
    max-width: min(280px, calc(100vw - 2 * var(--mlcad-ui-inset) - 3 * var(--mlcad-toolbar-width) - 3 * var(--mlcad-drawer-gap)));
    background: var(--mlcad-ui-bg);
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 8px;
    box-shadow: var(--mlcad-shadow);
    backdrop-filter: blur(12px);
  }
  #mlcad-polar-angles[hidden] { display: none; }

  .mlcad-color-input {
    position: absolute;
    width: 0;
    height: 0;
    opacity: 0;
    pointer-events: none;
  }
  .mlcad-settings-option-btn {
    width: 100%;
    box-sizing: border-box;
    height: var(--mlcad-toolbar-width);
    justify-content: flex-start;
    gap: 8px;
    padding: 0 10px;
    font-size: 11px;
    font-weight: 500;
  }
  .mlcad-settings-option-indicator {
    flex-shrink: 0;
    width: 10px;
    height: 10px;
    border: 1px solid var(--mlcad-ui-muted);
    border-radius: 2px;
    box-sizing: border-box;
    transition: background 0.15s ease, border-color 0.15s ease;
  }
  .mlcad-settings-option-btn.active .mlcad-settings-option-indicator {
    background: var(--mlcad-accent);
    border-color: var(--mlcad-accent);
  }
  .mlcad-settings-option-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    pointer-events: none;
    line-height: 1.2;
  }

  #mlcad-measure-overlays {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: var(--mlcad-z-measure);
    overflow: hidden;
  }
  .mlcad-measure-canvas {
    position: absolute;
    left: 0;
    top: 0;
    pointer-events: none;
  }
  .mlcad-measure-dot {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--mlcad-measure-accent);
    border: 2px solid rgba(255, 255, 255, 0.9);
    box-sizing: border-box;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .mlcad-measure-badge {
    position: absolute;
    padding: 3px 10px;
    border-radius: 14px;
    background: var(--mlcad-ui-bg-elevated);
    border: 1px solid var(--mlcad-measure-accent-border);
    color: var(--mlcad-measure-accent);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    transform: translate(-50%, -50%);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
    pointer-events: none;
  }
  .mlcad-measure-badge--coordinate {
    transform: translate(-50%, calc(-50% - 16px));
  }
  .mlcad-measure-dot.mlcad-measure-selected {
    border-color: #ffd54f;
    box-shadow: 0 0 0 2px rgba(255, 213, 79, 0.55);
  }
  .mlcad-measure-badge.mlcad-measure-selected {
    border-color: rgba(255, 213, 79, 0.75);
    color: #ffd54f;
  }
  .mlcad-measure-canvas.mlcad-measure-selected {
    filter: drop-shadow(0 0 3px #ffd54f);
  }
  .mlcad-measure-live-label {
    position: absolute;
    pointer-events: none;
    color: var(--mlcad-measure-accent);
    font-size: 12px;
    font-weight: 600;
    text-shadow: 0 0 4px #000, 0 1px 3px #000;
    transform: translate(-50%, -120%);
    display: none;
  }
  #mlcad-loading {
    position: fixed; inset: 0; z-index: 100;
    display: flex; align-items: center; justify-content: center;
    background: #121418;
    transition: opacity 0.35s ease, visibility 0.35s ease;
  }
  #mlcad-loading.mlcad-loading--done {
    opacity: 0; visibility: hidden; pointer-events: none;
  }
  .mlcad-loading-spinner {
    width: 48px; height: 48px; box-sizing: border-box;
    border: 3px solid rgba(255, 255, 255, 0.12);
    border-top-color: var(--mlcad-accent);
    border-radius: 50%;
    animation: mlcad-spin 0.85s linear infinite;
  }
  @keyframes mlcad-spin { to { transform: rotate(360deg); } }

  @media (max-width: ${Nn}px) {
    :root {
      --mlcad-drawer-width: min(200px, calc(100vw - 2 * var(--mlcad-ui-inset) - var(--mlcad-toolbar-width) - var(--mlcad-drawer-gap)));
      --mlcad-ui-inset: 8px;
    }
    #mlcad-sidebar {
      left: var(--mlcad-ui-inset);
      right: var(--mlcad-ui-inset);
      width: auto;
    }
    #mlcad-layer-drawer {
      margin-left: auto;
      max-width: calc(100vw - 2 * var(--mlcad-ui-inset) - var(--mlcad-toolbar-width) - var(--mlcad-drawer-gap));
    }
    .mlcad-layer-action-btn {
      min-height: 28px;
      padding: 3px 6px;
      font-size: 11px;
      gap: 4px;
    }
    .mlcad-layer-action-btn svg { width: 12px; height: 12px; }
    .mlcad-layer-zoom {
      width: 20px;
      height: 20px;
    }
    .mlcad-layer-zoom svg {
      width: 12px;
      height: 12px;
    }
  }
`;
function no(e, t = "measure") {
  const n = t === "measure" ? ro() : "", r = t === "measure" ? ao() : "", a = t === "view" ? on() : "";
  return `
  <div id="mlcad-loading" aria-hidden="true" style="background:${e}">
    <div class="mlcad-loading-spinner"></div>
  </div>
  <div id="mlcad-root">
    <aside id="mlcad-sidebar">
      <nav id="mlcad-toolbar" data-i18n-attr="aria-label" data-i18n-key="toolbar.viewerTools" aria-label="Viewer tools">
        ${X(_.zoomExtent, "Zoom extents", {
    "data-action": "fit",
    "data-i18n-key": "toolbar.zoomExtents",
    "data-i18n-attr": "title aria-label"
  })}
        ${t === "measure" ? Pt() : ""}
        ${n}
        ${t === "measure" ? Pt() : ""}
        ${X(_.layer, "Layers", {
    id: "mlcad-layers-btn",
    "aria-haspopup": "dialog",
    "aria-expanded": "false",
    "data-i18n-key": "toolbar.layers",
    "data-i18n-attr": "title aria-label"
  })}
        ${r}
        ${a}
        ${X(_.chevronUp, "Collapse toolbar", {
    id: "mlcad-toolbar-toggle",
    "aria-expanded": "true",
    "data-i18n-key": "toolbar.collapse",
    "data-i18n-attr": "title aria-label"
  })}
      </nav>
      ${t === "measure" ? eo() : ""}
      <div id="mlcad-layer-drawer" role="dialog" data-i18n-attr="aria-label" data-i18n-key="layers.title" aria-label="Layers" hidden>
        <div class="mlcad-drawer-header">
          <span data-i18n-key="layers.title" data-i18n-text>Layers</span>
          <button type="button" class="mlcad-drawer-close" id="mlcad-layer-close" data-i18n-key="layers.close" data-i18n-attr="aria-label" aria-label="Close layers">×</button>
        </div>
        <div class="mlcad-layer-actions">
          <button type="button" class="mlcad-layer-action-btn" id="mlcad-layer-show-all">
            ${_.layerOn}<span data-i18n-key="layers.showAll" data-i18n-text>Show all</span>
          </button>
          <button type="button" class="mlcad-layer-action-btn" id="mlcad-layer-hide-all">
            ${_.layerOff}<span data-i18n-key="layers.hideAll" data-i18n-text>Hide all</span>
          </button>
        </div>
        <div id="mlcad-layer-list"></div>
      </div>
    </aside>
    ${t === "measure" ? '<footer id="mlcad-status-bar" aria-live="polite"></footer>' : ""}
  </div>`;
}
function Pt() {
  return '<div class="mlcad-tool-separator" aria-hidden="true"></div>';
}
function ro() {
  return `
        ${X(_.measureDistance, "Measure distance", {
    "data-action": "measure",
    "data-measure-mode": "distance",
    "data-i18n-key": "toolbar.measureDistance",
    "data-i18n-attr": "title aria-label"
  })}
        ${X(_.measureAngle, "Measure angle", {
    "data-action": "measure",
    "data-measure-mode": "angle",
    "data-i18n-key": "toolbar.measureAngle",
    "data-i18n-attr": "title aria-label"
  })}
        ${X(_.measureArc, "Measure arc length", {
    "data-action": "measure",
    "data-measure-mode": "arc",
    "data-i18n-key": "toolbar.measureArc",
    "data-i18n-attr": "title aria-label"
  })}
        ${X(_.measureArea, "Measure area", {
    "data-action": "measure",
    "data-measure-mode": "area",
    "data-i18n-key": "toolbar.measureArea",
    "data-i18n-attr": "title aria-label"
  })}
        ${X(
    _.measureCoordinate,
    "Measure coordinates",
    {
      "data-action": "measure",
      "data-measure-mode": "coordinate",
      "data-i18n-key": "toolbar.measureCoordinate",
      "data-i18n-attr": "title aria-label"
    }
  )}
        ${X(
    _.clearMeasurements,
    "Clear measurements",
    {
      "data-action": "clear-measurements",
      "data-i18n-key": "toolbar.clearMeasurements",
      "data-i18n-attr": "title aria-label"
    }
  )}`;
}
function ao() {
  return X(_.setting, "Measure settings", {
    id: "mlcad-settings-btn",
    "aria-haspopup": "true",
    "aria-expanded": "false",
    "data-i18n-key": "toolbar.settings",
    "data-i18n-attr": "title aria-label"
  });
}
function Ht(e, t) {
  const n = t.title ?? e.meta.title ?? "CAD Drawing", r = zr(e), a = t.viewerRuntime, o = Tr(), i = r.compression, s = `#${e.meta.background.toString(16).padStart(6, "0")}`, l = bt(e.meta.locale) ?? "en", c = e.meta.viewerMode ?? "measure";
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="generator" content="mlightcad-cad-html-plugin" />
  <title>${oo(n)}</title>
  <style>${to}</style>
</head>
<body>
${no(s, c)}
  <script id="mlcad-snapshot" type="${o}+${i};base64">${r.payload}<\/script>
  <script>${io(a)}<\/script>
</body>
</html>`;
}
function oo(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function io(e) {
  return e.replace(/<\/script/gi, "<\\/script");
}
const so = 400;
function fe(e = {}) {
  return {
    exportInvisibleLayers: e.exportInvisibleLayers !== !1,
    initialView: e.initialView ?? "fit",
    viewerMode: e.viewerMode ?? "measure"
  };
}
function lo(e) {
  const t = e.activeLayoutView, n = t.center, r = t.trCamera.zoom, a = Math.max(t.height, 1), o = r * (2 * so) / a;
  return {
    centerX: n.x,
    centerY: n.y,
    zoom: o
  };
}
function co() {
  return {
    minX: 0,
    minY: 0,
    maxX: 0,
    maxY: 0,
    valid: !1
  };
}
function uo(e, t, n) {
  if (t.length < 3) return;
  const r = n[0], a = n[1];
  for (let o = 0; o + 2 < t.length; o += 3) {
    const i = St(t[o], r), s = St(t[o + 1], a);
    e.valid ? (i < e.minX && (e.minX = i), i > e.maxX && (e.maxX = i), s < e.minY && (e.minY = s), s > e.maxY && (e.maxY = s)) : (e.minX = e.maxX = i, e.minY = e.maxY = s, e.valid = !0);
  }
}
function Ut(e, t) {
  uo(e, t.positions, t.offset);
}
function fo(e) {
  return e.valid ? {
    minX: e.minX,
    minY: e.minY,
    maxX: e.maxX,
    maxY: e.maxY
  } : null;
}
function go(e, t) {
  const n = co();
  for (const r of e)
    Ut(n, r);
  for (const r of t)
    Ut(n, r);
  return fo(n);
}
class ho {
  /**
   * Builds a snapshot synchronously in one pass.
   *
   * Prefer {@link buildAsync} for interactive export so the UI can stay responsive.
   *
   * @param scene - Current renderer scene (layouts, layers, active layout).
   * @param database - Open drawing database used for layout names and metadata.
   * @param options - Optional title, background, and locale overrides.
   * @returns A complete v1 snapshot ready for `packHtml`.
   */
  build(t, n, r = {}) {
    return this.buildSync(t, n, r);
  }
  /**
   * Builds a snapshot incrementally, yielding to the main thread between layouts.
   *
   * Geometry is collected per layout layer so a busy indicator can repaint
   * during large drawings.
   *
   * @param scene - Current renderer scene (layouts, layers, active layout).
   * @param database - Open drawing database used for layout names and metadata.
   * @param options - Optional title, background, and locale overrides.
   * @returns A complete v1 snapshot ready for `packHtml`.
   */
  async buildAsync(t, n, r = {}) {
    await K();
    const a = r.exportInvisibleLayers !== !1, o = a ? void 0 : (c) => ue(t, c, a), i = zt(n, {
      title: r.title,
      background: r.background
    }), s = [];
    t.layers.forEach((c) => {
      ue(t, c.name, a) && s.push({
        name: c.name,
        color: c.color.RGB ?? 16777215,
        visible: !c.isOff && !c.isFrozen
      });
    });
    const l = [];
    for (const [c, d] of t.layouts) {
      const u = [], f = [];
      for (const [, g] of d.layers) {
        if (!ue(t, g.name, a))
          continue;
        const p = Et(g.internalObject);
        u.push(...p.lineBatches), f.push(...p.meshBatches), await K();
      }
      l.push({
        btrId: c,
        name: Rt(n, c),
        isModelSpace: c === t.modelSpaceBtrId,
        lineBatches: u,
        meshBatches: f,
        osnap: Ot(r) ? It(n, c, { includeLayer: o }) : void 0
      }), await K();
    }
    return {
      version: ie,
      meta: Dt(
        i,
        r,
        l,
        t.activeLayoutBtrId || t.modelSpaceBtrId
      ),
      layers: s,
      layouts: l,
      activeLayoutBtrId: t.activeLayoutBtrId || t.modelSpaceBtrId
    };
  }
  /**
   * Synchronous implementation shared by {@link build} and {@link buildAsync}.
   *
   * @param scene - Current renderer scene.
   * @param database - Open drawing database.
   * @param options - Snapshot overrides.
   * @returns A complete v1 snapshot.
   */
  buildSync(t, n, r) {
    const a = r.exportInvisibleLayers !== !1, o = a ? void 0 : (c) => ue(t, c, a), i = zt(n, {
      title: r.title,
      background: r.background
    }), s = [];
    t.layers.forEach((c) => {
      ue(t, c.name, a) && s.push({
        name: c.name,
        color: c.color.RGB ?? 16777215,
        visible: !c.isOff && !c.isFrozen
      });
    });
    const l = [];
    return t.layouts.forEach((c, d) => {
      const u = [], f = [];
      for (const [, g] of c.layers) {
        if (!ue(t, g.name, a))
          continue;
        const p = Et(g.internalObject);
        u.push(...p.lineBatches), f.push(...p.meshBatches);
      }
      l.push({
        btrId: d,
        name: Rt(n, d),
        isModelSpace: d === t.modelSpaceBtrId,
        lineBatches: u,
        meshBatches: f,
        osnap: Ot(r) ? It(n, d, { includeLayer: o }) : void 0
      });
    }), {
      version: ie,
      meta: Dt(
        i,
        r,
        l,
        t.activeLayoutBtrId || t.modelSpaceBtrId
      ),
      layers: s,
      layouts: l,
      activeLayoutBtrId: t.activeLayoutBtrId || t.modelSpaceBtrId
    };
  }
}
function Dt(e, t, n, r) {
  const a = n.find((s) => s.btrId === r) ?? n[0], o = a ? go(a.lineBatches, a.meshBatches) : null, i = t.initialView ?? "fit";
  return {
    title: e.title,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    extents: e.extents,
    viewExtents: o ?? void 0,
    units: e.units,
    background: e.background,
    locale: t.locale ?? A.currentLocale,
    initialView: i,
    viewState: i === "current" ? t.viewState : void 0,
    viewerMode: t.viewerMode ?? "measure"
  };
}
function Ot(e) {
  return (e.viewerMode ?? "measure") === "measure";
}
function ue(e, t, n) {
  if (n)
    return !0;
  const r = e.layers.get(t);
  return r ? !r.isOff && !r.isFrozen : !0;
}
function Rt(e, t) {
  for (const n of e.tables.blockTable.newIterator())
    if (n.objectId === t)
      return n.name;
  return t;
}
const mo = "./viewer-runtime.iife.js";
class po {
  constructor() {
    this._snapshotBuilder = new ho();
  }
  /**
   * Prepares the active 2D view for HTML snapshot export.
   *
   * Ensures drawable entities skipped during interactive viewing (for example on
   * off layers) are converted into the scene. Converted geometry remains in the
   * live scene after export completes.
   */
  async prepareAcTrView2dForHtmlExport(t, n = {}) {
    if (!t || !("cadScene" in t) || !t.cadScene)
      throw new Error(
        "CAD scene is not available. Open a drawing before exporting to HTML."
      );
    if (!(t instanceof Vn))
      throw new Error(
        "HTML export requires a 2D CAD view. Open a drawing before exporting."
      );
    const r = fe(n);
    return await t.ensureEntitiesConvertedForExport({
      includeInvisibleLayers: r.exportInvisibleLayers
    }), await K(), t;
  }
  /**
   * Exports the document currently open in {@link AcApDocManager}.
   *
   * @param fileName - Optional base name for the download (without extension).
   *   When omitted, the active document's `fileName` is used. A `.html` suffix
   *   is always applied; `.dwg` / `.dxf` suffixes on the input are stripped.
   * @param options - Export options such as invisible-layer inclusion and initial view.
   * @param view - Optional view to export from. Defaults to the active view.
   * @returns Resolves when packaging and download complete.
   */
  async convert(t, n = {}, r) {
    const a = Ae.instance, o = fe(n);
    await a.withBusyIndicator(async () => {
      await K();
      const i = a.curDocument, s = await this.prepareAcTrView2dForHtmlExport(
        r ?? a.curView,
        o
      ), l = t || i.fileName || i.docTitle, c = await this._snapshotBuilder.buildAsync(
        s.cadScene,
        i.database,
        {
          title: jn(l),
          background: s.backgroundColor,
          exportInvisibleLayers: o.exportInvisibleLayers,
          initialView: o.initialView,
          viewerMode: o.viewerMode,
          viewState: o.initialView === "current" ? lo(s) : void 0
        }
      );
      await K();
      const d = await this.loadViewerRuntime(
        a.htmlViewerRuntimeUrl
      );
      await K();
      const u = Ht(c, {
        title: c.meta.title,
        viewerRuntime: d
      });
      await K(), this.downloadHtml(u, $n(l, "html"));
    });
  }
  /**
   * Packages a pre-built snapshot into HTML and downloads it.
   *
   * Skips scene collection; useful for tests, CLI tooling, or re-exporting a
   * snapshot produced elsewhere.
   *
   * @param snapshot - Complete v1 snapshot to embed in the HTML.
   * @param downloadName - File name passed to the browser download API (should
   *   include the `.html` extension).
   * @returns Resolves when packaging and download complete.
   */
  async packSnapshot(t, n) {
    const r = Ae.instance;
    await r.withBusyIndicator(async () => {
      await K();
      const a = await this.loadViewerRuntime(
        r.htmlViewerRuntimeUrl
      );
      await K();
      const o = Ht(t, {
        title: t.meta.title,
        viewerRuntime: a
      });
      await K(), this.downloadHtml(o, n);
    });
  }
  /**
   * Fetches the offline viewer runtime as source text for inlining.
   *
   * @param url - Absolute or relative URL of `viewer-runtime.iife.js`. When
   *   omitted, {@link DEFAULT_RUNTIME_URL} is used.
   * @returns The runtime script body as a string.
   * @throws If the HTTP response is not OK (missing build artifact, CORS, etc.).
   */
  async loadViewerRuntime(t) {
    const n = t != null ? String(t) : mo, r = await fetch(n);
    if (!r.ok)
      throw new Error(
        `Failed to load HTML viewer runtime from "${n}" (${r.status}). Build @mlightcad/cad-html-plugin and copy viewer-runtime.iife.js to your app assets.`
      );
    return r.text();
  }
  /**
   * Triggers a client-side download of the generated HTML string.
   *
   * @param content - Full HTML document text.
   * @param downloadName - Value for the anchor `download` attribute.
   */
  downloadHtml(t, n) {
    const r = new Blob([t], { type: "text/html;charset=utf-8" }), a = URL.createObjectURL(r), o = document.createElement("a");
    o.href = a, o.download = n, document.body.appendChild(o), o.click(), document.body.removeChild(o), window.setTimeout(() => URL.revokeObjectURL(a), 6e4);
  }
}
class vo extends Zn {
  /**
   * Runs the HTML export workflow for the drawing in `context`.
   *
   * @param context - Active application context used for prompts and export.
   * @returns Resolves when the HTML file has been generated and the download
   *   has been initiated, or rejects if runtime loading or packaging fails.
   */
  async execute(t) {
    const n = await this.promptOptions();
    if (!n)
      return;
    await new po().convert(
      t.doc.fileName || t.doc.docTitle,
      n,
      t.view
    );
  }
  async promptOptions() {
    const t = await this.promptExportInvisibleLayers();
    if (t === void 0)
      return;
    const n = await this.promptInitialView();
    if (n === void 0)
      return;
    const r = await this.promptViewerMode();
    if (r !== void 0)
      return fe({
        exportInvisibleLayers: t,
        initialView: n,
        viewerMode: r
      });
  }
  async promptExportInvisibleLayers() {
    const t = fe(), n = new He(
      A.t("jig.chtml.exportInvisibleLayers")
    );
    n.allowNone = !0;
    const r = n.keywords.add(
      A.t("jig.chtml.keywords.yes.display"),
      A.t("jig.chtml.keywords.yes.global"),
      A.t("jig.chtml.keywords.yes.local")
    ), a = n.keywords.add(
      A.t("jig.chtml.keywords.no.display"),
      A.t("jig.chtml.keywords.no.global"),
      A.t("jig.chtml.keywords.no.local")
    );
    n.keywords.default = t.exportInvisibleLayers ? r : a;
    const o = await Ae.instance.editor.getKeywords(n);
    if (o.status !== G.Cancel) {
      if (o.status === G.None)
        return t.exportInvisibleLayers;
      if (o.status === G.OK || o.status === G.Keyword)
        return o.stringResult ? o.stringResult === "Yes" : t.exportInvisibleLayers;
    }
  }
  async promptInitialView() {
    const t = fe(), n = new He(
      A.t("jig.chtml.initialView")
    );
    n.allowNone = !0;
    const r = n.keywords.add(
      A.t("jig.chtml.keywords.extents.display"),
      A.t("jig.chtml.keywords.extents.global"),
      A.t("jig.chtml.keywords.extents.local")
    ), a = n.keywords.add(
      A.t("jig.chtml.keywords.current.display"),
      A.t("jig.chtml.keywords.current.global"),
      A.t("jig.chtml.keywords.current.local")
    );
    n.keywords.default = t.initialView === "current" ? a : r;
    const o = await Ae.instance.editor.getKeywords(n);
    if (o.status !== G.Cancel) {
      if (o.status === G.None)
        return t.initialView;
      if (o.status === G.OK || o.status === G.Keyword)
        return o.stringResult ? o.stringResult === "Current" ? "current" : "fit" : t.initialView;
    }
  }
  async promptViewerMode() {
    const t = fe(), n = new He(
      A.t("jig.chtml.viewerMode")
    );
    n.allowNone = !0;
    const r = n.keywords.add(
      A.t("jig.chtml.keywords.view.display"),
      A.t("jig.chtml.keywords.view.global"),
      A.t("jig.chtml.keywords.view.local")
    ), a = n.keywords.add(
      A.t("jig.chtml.keywords.measure.display"),
      A.t("jig.chtml.keywords.measure.global"),
      A.t("jig.chtml.keywords.measure.local")
    );
    n.keywords.default = t.viewerMode === "view" ? r : a;
    const o = await Ae.instance.editor.getKeywords(n);
    if (o.status !== G.Cancel) {
      if (o.status === G.None)
        return t.viewerMode;
      if (o.status === G.OK || o.status === G.Keyword)
        return o.stringResult ? o.stringResult === "View" ? "view" : "measure" : t.viewerMode;
    }
  }
}
const wo = "1.5.9", bo = {
  version: wo
};
class yo {
  constructor() {
    this.name = "HtmlPlugin", this.version = bo.version, this.description = "HTML export (-chtml) command", this.registeredCommands = [];
  }
  /**
   * Registers the `-chtml` system command (command-line, no dialog).
   *
   * @param _context - Application context (unused)
   * @param commandManager - Command stack used to register the HTML export command
   */
  onLoad(t, n) {
    const r = Gn.SYSTEMT_COMMAND_GROUP_NAME, a = new vo();
    n.addCommand(r, "-chtml", "-chtml", a), this.registeredCommands.push({ group: r, name: "-chtml" }), n.lookupGlobalCmd("chtml") || (n.addCommand(r, "chtml", "chtml", a), this.registeredCommands.push({ group: r, name: "chtml" }));
  }
  /**
   * Removes commands registered in {@link onLoad}.
   *
   * @param _context - Application context (unused)
   * @param commandManager - Command stack used to unregister the HTML export command
   */
  onUnload(t, n) {
    for (const r of this.registeredCommands)
      n.removeCmd(r.group, r.name);
    this.registeredCommands = [];
  }
}
async function To() {
  return new yo();
}
const Io = "viewer-runtime.iife.js";
export {
  Lo as ACEX_DEFAULT_OSNAP_MODES,
  mr as ACEX_SNAPSHOT_COMPRESSION,
  ie as ACEX_SNAPSHOT_VERSION,
  vo as AcApExportHtmlCmd,
  po as AcApHtmlConvertor,
  ho as AcApHtmlSnapshotBuilder,
  zo as AcExHtmlI18n,
  _o as HTML_PLUGIN_NAME,
  Po as HTML_PLUGIN_TRIGGERS,
  Io as HTML_VIEWER_RUNTIME_FILE,
  It as buildOsnapCatalog,
  zt as buildViewerMetadata,
  lo as captureAcApHtmlViewState,
  Ea as circleOrArcToAcGe,
  Et as collectBatchesFromObject3D,
  pr as compressSnapshotBinary,
  To as createHtmlPlugin,
  So as decodeSnapshot,
  br as decodeSnapshotBinary,
  vr as decompressSnapshotBinary,
  Fa as detectAcExHtmlLocale,
  Ba as detectBrowserAcExHtmlLocale,
  za as ellipseToAcGe,
  zr as encodeSnapshot,
  wr as encodeSnapshotBinary,
  $r as exportActiveBatchedLine2Slice,
  mt as exportActiveBatchedSlice,
  Lt as exportBufferGeometrySlice,
  Ht as packHtml,
  Eo as primitiveToAcGeCurve,
  fe as resolveAcApHtmlExportOptions,
  bt as resolveAcExHtmlLocale,
  Tr as snapshotMimeType,
  Ta as splineToAcGe
};
