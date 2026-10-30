import { ACGI_PAPER_SPACE_BACKGROUND as _e, AcGiContext as et, AcCmColor as ue, acgiForegroundColorForBackground as ee, AcCmTransparency as Lt, AcGiLineWeight as ye, AcGePoint3d as Ni, log as G, AcGeGeometryUtil as Vi, deepClone as $e, acgiResolveSubEntityTraitsRgbFromBackground as Oi, AcGePoint2d as W, AcGeVector2d as ie, AcGeBox2d as Ae, ACGI_MODEL_SPACE_BACKGROUND as Ui, acgiIsLightBackground as Wi, ACGI_DARK_THEME_FOREGROUND as Hi, ACGI_LIGHT_THEME_FOREGROUND as $i, AcCmEventManager as tt, AcGeArea2d as ji, AcGePolyline2d as Tt } from "@mlightcad/data-model";
import * as h from "three";
import { LineSegments2 as O } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry as V } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { MTextColor as je, FontManager as N, ShxParserFont as Xi, createDefaultColorSettings as we, UnifiedRenderer as Ft, DefaultFontLoader as Yi } from "@mlightcad/mtext-renderer";
import { LineMaterial as Z } from "three/examples/jsm/lines/LineMaterial.js";
import { mergeGeometries as dt } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PolyBool as Ki, GeometryEpsilon as Zi } from "@velipso/polybool";
import { CSS2DObject as Qi } from "three/examples/jsm/renderers/CSS2DRenderer.js";
import { OrbitControls as qi } from "three/examples/jsm/controls/OrbitControls";
const mi = 1e6;
function Ji(o) {
  return o == null ? !1 : Math.max(
    Math.abs(o.x),
    Math.abs(o.y),
    Math.abs(o.z ?? 0)
  ) >= mi;
}
function pi(o, e) {
  return Math.max(
    Math.abs(e.x - o.x),
    Math.abs(e.y - o.y),
    Math.abs(e.z - o.z)
  );
}
function en(o, e, t = mi) {
  return pi(o, e) >= t;
}
function yi(o, e) {
  return o == null || !en(o, e);
}
function Or(o) {
  if (o.length === 0)
    return;
  let e = 1 / 0, t = 1 / 0, i = 1 / 0, n = -1 / 0, r = -1 / 0, s = -1 / 0;
  for (const a of o)
    e = Math.min(e, a.x), t = Math.min(t, a.y), i = Math.min(i, a.z ?? 0), n = Math.max(n, a.x), r = Math.max(r, a.y), s = Math.max(s, a.z ?? 0);
  return {
    x: (e + n) / 2,
    y: (t + r) / 2,
    z: (i + s) / 2
  };
}
function ft(o) {
  if (o.isEmpty())
    return;
  const e = o.getCenter(nn);
  return {
    x: e.x,
    y: e.y,
    z: e.z
  };
}
const tn = {
  resolveDrawMode() {
    return "batch";
  }
}, Ur = {
  resolveDrawMode() {
    return "unbatch";
  }
}, Wr = {
  resolveDrawMode(o) {
    const e = o.anchor ?? o.position;
    return Ji(e) ? "unbatch" : "batch";
  }
}, nn = /* @__PURE__ */ new h.Vector3(), z = [
  0.5,
  0,
  0,
  0.48429158056431554,
  -0.1243449435824274,
  0,
  0.4381533400219318,
  -0.24087683705085766,
  0,
  0.3644843137107058,
  -0.3422735529643443,
  0,
  0.2679133974894983,
  -0.42216396275100754,
  0,
  0.15450849718747373,
  -0.47552825814757677,
  0,
  0.03139525976465676,
  -0.4990133642141358,
  0,
  -0.09369065729286241,
  -0.4911436253643443,
  0,
  -0.21288964578253636,
  -0.45241352623300973,
  0,
  -0.3187119948743449,
  -0.3852566213878946,
  0,
  -0.40450849718747367,
  -0.2938926261462366,
  0,
  -0.4648882429441257,
  -0.18406227634233907,
  0,
  -0.4960573506572389,
  -0.06266661678215227,
  0,
  -0.49605735065723894,
  0.06266661678215214,
  0,
  -0.4648882429441256,
  0.18406227634233915,
  0,
  -0.4045084971874738,
  0.2938926261462365,
  0,
  -0.31871199487434476,
  0.3852566213878947,
  0,
  -0.21288964578253608,
  0.4524135262330099,
  0,
  -0.09369065729286231,
  0.49114362536434436,
  0,
  0.031395259764656416,
  0.4990133642141358,
  0,
  0.15450849718747361,
  0.4755282581475768,
  0,
  0.267913397489498,
  0.42216396275100776,
  0,
  0.3644843137107056,
  0.3422735529643445,
  0,
  0.4381533400219318,
  0.24087683705085766,
  0,
  0.4842915805643155,
  0.12434494358242767,
  0,
  0.5,
  0,
  0
], R = [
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
  14,
  14,
  15,
  15,
  16,
  16,
  17,
  17,
  18,
  18,
  19,
  19,
  20,
  20,
  21,
  21,
  22,
  22,
  23,
  23,
  24,
  24,
  25
], rn = /* @__PURE__ */ new Map([
  [
    2,
    {
      position: new Float32Array([-1, 0, 0, 1, 0, 0, 0, -1, 0, 0, 1, 0]),
      indices: new Uint16Array([0, 1, 2, 3])
    }
  ],
  [
    3,
    {
      position: new Float32Array([
        -Math.SQRT1_2,
        Math.SQRT1_2,
        0,
        Math.SQRT1_2,
        -Math.SQRT1_2,
        0,
        -Math.SQRT1_2,
        -Math.SQRT1_2,
        0,
        Math.SQRT1_2,
        Math.SQRT1_2,
        0
      ]),
      indices: new Uint16Array([0, 1, 2, 3])
    }
  ],
  [
    4,
    {
      position: new Float32Array([0, 0, 0, 0, 0.5, 0]),
      indices: new Uint16Array([0, 1, 2, 3])
    }
  ],
  [
    32,
    {
      position: new Float32Array(z),
      indices: new Uint16Array(R)
    }
  ],
  [
    33,
    {
      position: new Float32Array(z),
      indices: new Uint16Array(R)
    }
  ],
  [
    34,
    {
      position: new Float32Array([
        ...z,
        -1,
        0,
        0,
        1,
        0,
        0,
        0,
        -1,
        0,
        0,
        1,
        0
      ]),
      indices: new Uint16Array([...R, 26, 27, 28, 29])
    }
  ],
  [
    35,
    {
      position: new Float32Array([
        ...z,
        -Math.SQRT1_2,
        Math.SQRT1_2,
        0,
        Math.SQRT1_2,
        -Math.SQRT1_2,
        0,
        -Math.SQRT1_2,
        -Math.SQRT1_2,
        0,
        Math.SQRT1_2,
        Math.SQRT1_2,
        0
      ]),
      indices: new Uint16Array([...R, 26, 27, 28, 29])
    }
  ],
  [
    36,
    {
      position: new Float32Array([...z, 0, 0, 0, 0, 0.5, 0]),
      indices: new Uint16Array([...R, 26, 27])
    }
  ],
  [
    64,
    {
      position: new Float32Array([
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0,
        -0.5,
        0.5,
        0
      ]),
      indices: new Uint16Array([0, 1, 1, 2, 2, 3, 3, 4])
    }
  ],
  [
    65,
    {
      position: new Float32Array([
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0,
        -0.5,
        0.5,
        0
      ]),
      indices: new Uint16Array([0, 1, 1, 2, 2, 3, 3, 4])
    }
  ],
  [
    66,
    {
      position: new Float32Array([
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0,
        -0.5,
        0.5,
        0,
        -1,
        0,
        0,
        1,
        0,
        0,
        0,
        -1,
        0,
        0,
        1,
        0
      ]),
      indices: new Uint16Array([0, 1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8])
    }
  ],
  [
    67,
    {
      position: new Float32Array([
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0,
        -Math.SQRT1_2,
        Math.SQRT1_2,
        0,
        Math.SQRT1_2,
        -Math.SQRT1_2,
        0,
        -Math.SQRT1_2,
        -Math.SQRT1_2,
        0,
        Math.SQRT1_2,
        Math.SQRT1_2,
        0
      ]),
      indices: new Uint16Array([0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 6, 7])
    }
  ],
  [
    68,
    {
      position: new Float32Array([
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0,
        -0.5,
        0.5,
        0,
        0,
        0,
        0,
        0,
        0.5,
        0
      ]),
      indices: new Uint16Array([0, 1, 1, 2, 2, 3, 3, 4, 5, 6])
    }
  ],
  [
    96,
    {
      position: new Float32Array([
        ...z,
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0
      ]),
      indices: new Uint16Array([
        ...R,
        26,
        27,
        27,
        28,
        28,
        29,
        29,
        26
      ])
    }
  ],
  [
    97,
    {
      position: new Float32Array([
        ...z,
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0,
        -0.5,
        0.5,
        0
      ]),
      indices: new Uint16Array([
        ...R,
        26,
        27,
        27,
        28,
        28,
        29,
        29,
        30
      ])
    }
  ],
  [
    98,
    {
      position: new Float32Array([
        ...z,
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0,
        -0.5,
        0.5,
        0,
        -1,
        0,
        0,
        1,
        0,
        0,
        0,
        -1,
        0,
        0,
        1,
        0
      ]),
      indices: new Uint16Array([
        ...R,
        26,
        27,
        27,
        28,
        28,
        29,
        29,
        30,
        31,
        32,
        33,
        34
      ])
    }
  ],
  [
    99,
    {
      position: new Float32Array([
        ...z,
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0,
        -Math.SQRT1_2,
        Math.SQRT1_2,
        0,
        Math.SQRT1_2,
        -Math.SQRT1_2,
        0,
        -Math.SQRT1_2,
        -Math.SQRT1_2,
        0,
        Math.SQRT1_2,
        Math.SQRT1_2,
        0
      ]),
      indices: new Uint16Array([
        ...R,
        26,
        27,
        27,
        28,
        28,
        29,
        29,
        26,
        30,
        31,
        32,
        33
      ])
    }
  ],
  [
    100,
    {
      position: new Float32Array([
        ...z,
        -0.5,
        0.5,
        0,
        0.5,
        0.5,
        0,
        0.5,
        -0.5,
        0,
        -0.5,
        -0.5,
        0,
        -0.5,
        0.5,
        0,
        0,
        0,
        0,
        0,
        0.5,
        0
      ]),
      indices: new Uint16Array([
        ...R,
        26,
        27,
        27,
        28,
        28,
        29,
        29,
        30,
        31,
        32
      ])
    }
  ]
]);
class K {
  constructor() {
    this._symbols = this.initialize();
  }
  static get instance() {
    return K._instance || (K._instance = new K()), K._instance;
  }
  /**
   * Return true if showing one point using THREE.Points
   */
  isShowPoint(e = null) {
    return e == null || e == 0 || e == 32 || e == 64 || e == 96;
  }
  create(e = null, t = { x: 0, y: 0, z: 0 }) {
    const i = {};
    if (e == null || e == 0)
      i.point = new h.BufferGeometry().setFromPoints([Et]);
    else if (e != 1) {
      const n = this._symbols.get(e);
      if (n == null)
        throw new Error(
          `[AcTrPointSymbolCreator] Invalid point type value: '${e}'!`
        );
      i.line = n.clone(), (e == 32 || e == 64 || e == 96) && (i.point = new h.BufferGeometry().setFromPoints([
        Et
      ]));
    }
    return i;
  }
  initialize() {
    const e = /* @__PURE__ */ new Map();
    return rn.forEach((t, i) => {
      const n = new h.BufferGeometry();
      n.setAttribute(
        "position",
        new h.BufferAttribute(t.position, 3)
      ), n.setIndex(new h.BufferAttribute(t.indices, 1)), e.set(i, n);
    }), e;
  }
}
const Et = /* @__PURE__ */ new h.Vector3(0, 0, 0);
function Hr(o) {
  return o;
}
function A(o) {
  return o.userData;
}
function de(o, e) {
  Object.assign(A(o), e);
}
function it(o) {
  return o.isByLayerColor === !0 || o.isByLayerLineType === !0 || o.isByLayerLineWeight === !0 || o.isByLayerTransparency === !0;
}
function Dt(o) {
  return A(o).isByLayerColor === !0;
}
function Be(o, e, t) {
  const i = A(o);
  return i.layer !== e && t !== e ? !1 : i.isByLayerColor === !0 ? !0 : i.isForeground === !0 ? !1 : it(i);
}
const k = /* @__PURE__ */ new h.Vector3(), ae = /* @__PURE__ */ new h.Vector3();
class x {
  /**
   * Release memeory occupied by buffer geometry
   * @param geometry
   */
  static release(e) {
    e.index = null, e.attributes = {};
  }
  /**
   * Convert an indexed geometry to a non-indexed geometry. Can be used for dashed line style.
   */
  static toNonIndexed(e) {
    if (!e.index)
      return e;
    const t = new h.BufferGeometry(), i = e.index;
    for (const n in e.attributes)
      t.setAttribute(
        n,
        x.createGeometryAttributeByIndex(
          e.attributes[n],
          i
        )
      );
    return t;
  }
  static createGeometryAttributeByIndex(e, t) {
    const i = t.count, n = e.itemSize, r = e.array.constructor, s = new r(i * n);
    for (let a = 0; a < i; a++) {
      const l = t.getX(a) * n;
      for (let u = 0; u < n; u++)
        s[a * n + u] = e.array[l + u];
    }
    return new h.BufferAttribute(s, n, e.normalized);
  }
  /**
   * Converts InterleavedBufferAttribute to BufferAttribute, because mergeGeometries doesn't support InterleavedBufferAttribute.
   * If it is supported by Three.js one day, we should remove this method.
   */
  static tryConvertInterleavedBufferAttributes(e) {
    !e || !e.attributes || Object.keys(e.attributes).forEach((t) => {
      const i = e.attributes[t];
      if (i instanceof h.InterleavedBufferAttribute) {
        const n = i.clone();
        e.attributes[t] = n;
      }
    });
  }
  static createBufferGeometryByPoints(e) {
    const t = new h.BufferGeometry(), i = new Float32Array(e.length * 3), n = new Uint16Array((e.length - 1) * 2);
    return e.forEach((r, s) => {
      let a = s * 3;
      i[a] = r.x, i[a + 1] = r.y, i[a + 2] = r.z, s > 0 && (a = (s - 1) * 2, n[a] = s - 1, n[a + 1] = s);
    }), t.setAttribute(
      "position",
      new h.Float32BufferAttribute(i, 3)
    ), t.setIndex(new h.Uint16BufferAttribute(n, 1)), t;
  }
  /**
   * Rebuilds `lineDistance` for non-indexed {@link THREE.LineSegments} geometry.
   *
   * Uses only complete vertex pairs so the attribute length always matches
   * `position.count`. Call after sanitizing or rebasing segment positions.
   */
  static recomputeLineDistanceForLineSegments(e, t) {
    let i = e.getAttribute(
      "position"
    );
    if (!i || i.count < 2) {
      e.deleteAttribute("lineDistance");
      return;
    }
    const n = i.count - i.count % 2;
    if (n === 0) {
      e.deleteAttribute("lineDistance");
      return;
    }
    if (n < i.count) {
      const s = new Float32Array(n * i.itemSize);
      s.set(
        i.array.subarray(
          0,
          s.length
        )
      ), e.setAttribute(
        "position",
        new h.BufferAttribute(s, i.itemSize)
      ), i = e.getAttribute(
        "position"
      );
    }
    const r = new Float32Array(n);
    for (let s = 0; s < n; s += 2)
      t ? (k.fromBufferAttribute(i, s).applyMatrix4(t), ae.fromBufferAttribute(i, s + 1).applyMatrix4(t)) : (k.fromBufferAttribute(i, s), ae.fromBufferAttribute(i, s + 1)), r[s] = s === 0 ? 0 : r[s - 1], r[s + 1] = r[s] + k.distanceTo(ae);
    e.setAttribute(
      "lineDistance",
      new h.Float32BufferAttribute(r, 1)
    );
  }
  // Calculates line distances in world space
  static computeLineDistance(e) {
    const t = e.isLineSegments === !0;
    let i = e.geometry;
    const n = e.matrixWorld;
    if (i.index && (i = x.toNonIndexed(i)), i.index === null) {
      const r = i.attributes.position;
      if (!r || r.count === 0)
        return;
      if (t)
        x.recomputeLineDistanceForLineSegments(
          i,
          n
        );
      else {
        const s = [];
        s[0] = 0;
        for (let a = 1, c = r.count; a < c; a++)
          k.fromBufferAttribute(r, a - 1).applyMatrix4(n), ae.fromBufferAttribute(r, a).applyMatrix4(n), s[a] = s[a - 1], s[a] += k.distanceTo(ae);
        i.setAttribute(
          "lineDistance",
          new h.Float32BufferAttribute(s, 1)
        );
      }
      e.geometry.dispose(), e.geometry = i;
    }
  }
  static computeLineDistances(e) {
    e.traverse((t) => {
      let i = t;
      i.isLine && i.material instanceof h.ShaderMaterial && this.computeLineDistance(i);
    });
  }
  /**
   * Apply translation and rotation around z-axis to 2d points in the specified buffer geometry
   * @param geometry Input buffer geoemtry to apply translation and rotation
   * @param translation Input translation to apply
   * @param rotationZ Input roatation (in radians) around z-axis to apply
   * @param scale Input scale factor
   */
  static apply2dTransform(e, t, i = 0, n = 1) {
    const r = e.attributes.position, s = r.itemSize, a = r.array;
    if (i != 0) {
      const c = Math.cos(i), l = Math.sin(i);
      for (let u = 0; u < a.length; u += s) {
        const d = a[u], f = a[u + 1], g = d * c - f * l, m = d * l + f * c;
        a[u] = g * n + t.x, a[u + 1] = m * n + t.y;
      }
    } else
      for (let c = 0; c < a.length; c += s)
        a[c] = a[c] * n + t.x, a[c + 1] += a[c + 1] * n + t.y;
    return r.needsUpdate = !0, e;
  }
  /**
   * Apply translation and rotation to 2d points in the specified buffer geometry
   * @param geometry Input buffer geoemtry to apply translation and rotation
   * @param translation Input translation to apply
   * @param rotation Input roatation (in radians) around x-axis, y-axis, and z-axis
   */
  static apply3dTransform(e, t, i) {
    const n = e.attributes.position, r = n.itemSize, s = n.array, a = Math.cos(i.x), c = Math.sin(i.x), l = Math.cos(i.y), u = Math.sin(i.y), d = Math.cos(i.z), f = Math.sin(i.z);
    for (let g = 0; g < s.length; g += r) {
      let m = s[g], p = s[g + 1], y = s[g + 2], b = p * a - y * c, B = p * c + y * a;
      p = b, y = B;
      let C = m * l + y * u;
      B = -m * u + y * l, m = C, y = B, C = m * d - p * f, b = m * f + p * d, m = C, p = b, s[g] = m + t.x, s[g + 1] = p + t.y, s[g + 2] = y + t.z;
    }
    return n.needsUpdate = !0, e;
  }
  /**
   * Returns true when all coordinates of a 3D point are finite.
   */
  static isFinitePoint(e) {
    return !!e && Number.isFinite(e.x) && Number.isFinite(e.y) && Number.isFinite(e.z ?? 0);
  }
  /**
   * Returns true when every value in the geometry position attribute is finite.
   */
  static hasFinitePositions(e) {
    const t = e == null ? void 0 : e.getAttribute("position");
    if (!t || t.count === 0)
      return !0;
    const i = t.array;
    for (let n = 0; n < i.length; n++)
      if (!Number.isFinite(i[n]))
        return !1;
    return !0;
  }
  /**
   * Computes a bounding box only when position data is finite.
   *
   * Returns null for invalid geometry instead of letting THREE.js warn on NaN
   * inputs during CAD file conversion.
   */
  static safeComputeBoundingBox(e, t) {
    if (!x.hasFinitePositions(e))
      return e.boundingBox = null, null;
    t && (e.boundingBox = t), e.computeBoundingBox();
    const i = e.boundingBox;
    return !i || !Number.isFinite(i.min.x) || !Number.isFinite(i.min.y) || !Number.isFinite(i.min.z) || !Number.isFinite(i.max.x) || !Number.isFinite(i.max.y) || !Number.isFinite(i.max.z) ? (e.boundingBox = null, null) : i;
  }
  /**
   * Computes a bounding sphere only when position data is finite.
   *
   * Returns null for invalid geometry instead of letting THREE.js warn on NaN
   * inputs during CAD file conversion.
   */
  static safeComputeBoundingSphere(e, t) {
    const i = x.safeComputeBoundingBox(e);
    if (!i)
      return e.boundingSphere = null, null;
    const n = t ?? new h.Sphere();
    return i.getBoundingSphere(n), e.boundingSphere = n, n;
  }
  /**
   * Drops indexed primitives that reference vertices with non-finite coordinates.
   *
   * @returns `true` when at least one primitive remains.
   */
  static sanitizeGeometryPositions(e, t = 2) {
    const i = e.getAttribute("position");
    if (!i || i.count === 0)
      return !1;
    if (x.hasFinitePositions(e))
      return !0;
    const n = (c) => {
      const l = c * i.itemSize;
      for (let u = 0; u < i.itemSize; u++)
        if (!Number.isFinite(i.array[l + u]))
          return !1;
      return !0;
    }, r = e.getIndex();
    if (!r) {
      if (e.hasAttribute("lineDistance")) {
        const u = [];
        for (let d = 0; d + 1 < i.count; d += 2) {
          if (!n(d) || !n(d + 1))
            continue;
          const f = d * i.itemSize, g = (d + 1) * i.itemSize;
          for (let m = 0; m < i.itemSize; m++)
            u.push(i.array[f + m]);
          for (let m = 0; m < i.itemSize; m++)
            u.push(i.array[g + m]);
        }
        return u.length === 0 ? !1 : (e.setAttribute(
          "position",
          new h.Float32BufferAttribute(u, i.itemSize)
        ), x.recomputeLineDistanceForLineSegments(e), !0);
      }
      const c = [];
      for (let u = 0; u < i.count; u++)
        n(u) && c.push(u);
      if (c.length === 0)
        return !1;
      const l = new Float32Array(c.length * i.itemSize);
      return c.forEach((u, d) => {
        const f = u * i.itemSize, g = d * i.itemSize;
        for (let m = 0; m < i.itemSize; m++)
          l[g + m] = i.array[f + m];
      }), e.setAttribute(
        "position",
        new h.BufferAttribute(l, i.itemSize)
      ), !0;
    }
    const s = [];
    for (let c = 0; c + t <= r.count; c += t) {
      let l = !0;
      for (let u = 0; u < t; u++)
        if (!n(r.getX(c + u))) {
          l = !1;
          break;
        }
      if (l)
        for (let u = 0; u < t; u++)
          s.push(r.getX(c + u));
    }
    if (s.length === 0)
      return !1;
    const a = s.some((c) => c > 65535) ? Uint32Array : Uint16Array;
    return e.setIndex(
      new h.BufferAttribute(new a(s), 1)
    ), !0;
  }
  /**
   * Applies a matrix to geometry positions without triggering THREE.js NaN
   * bounding-box warnings on corrupt CAD vertex data.
   *
   * @returns `false` when no finite positions remain after sanitization.
   */
  static safeApplyMatrix4(e, t, i = 2) {
    if (e.boundingBox = null, e.boundingSphere = null, !x.sanitizeGeometryPositions(e, i))
      return !1;
    const n = e.getAttribute("position");
    for (let r = 0; r < n.count; r++)
      k.fromBufferAttribute(n, r), k.applyMatrix4(t), n.setXYZ(r, k.x, k.y, k.z);
    return n.needsUpdate = !0, !0;
  }
}
class xe {
  static getExtension(e) {
    return e.substring(e.lastIndexOf(".") + 1);
  }
  /**
   * Estimates the memory size of an object in bytes.
   * @param {any} obj - The object to estimate.
   * @returns {number} Estimated size in bytes.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static estimateObjectSize(e) {
    const t = /* @__PURE__ */ new WeakSet();
    function i(n) {
      if (n == null) return 0;
      const r = typeof n;
      if (r === "boolean") return 4;
      if (r === "number") return 8;
      if (r === "string") return n.length * 2;
      if (r === "symbol" || r === "function" || t.has(n)) return 0;
      if (t.add(n), Array.isArray(n))
        return n.map(i).reduce((s, a) => s + a, 0);
      if (r === "object") {
        let s = 0;
        for (const a in n)
          Object.prototype.hasOwnProperty.call(n, a) && (s += a.length * 2, s += i(n[a]));
        return s;
      }
      return 0;
    }
    return i(e);
  }
  static getFileName(e) {
    return e.split("/").pop();
  }
  static getFileNameWithoutExtension(e) {
    const t = xe.getFileName(e);
    if (t) {
      const i = t.lastIndexOf(".");
      return i === -1 ? t : t.substring(0, i);
    }
    return e;
  }
}
function xi(o, e) {
  return o === "0" ? e : o;
}
function T(o) {
  return o.userData;
}
function gt(o) {
  return o.userData;
}
function w(o) {
  return T(o);
}
function Pt(o, e, t) {
  return e[o.id] ?? (t != null ? e[t] : void 0);
}
function Le(o, e) {
  if (Array.isArray(e)) {
    if (new Set(e.map((i) => i.id)).size === 1) {
      o.styleMaterialId = e[0].id;
      return;
    }
    delete o.styleMaterialId;
    return;
  }
  o.styleMaterialId = e.id;
}
function sn(o, e) {
  const t = w(o), i = o.material;
  if (Array.isArray(i)) {
    o.material = i.map((r) => {
      const s = Pt(
        r,
        e,
        t.styleMaterialId
      );
      return s && s !== r ? s : r;
    }), Le(t, o.material);
    return;
  }
  const n = Pt(
    i,
    e,
    t.styleMaterialId
  );
  n && n !== i && (o.material = n, Le(t, n));
}
function Te(o) {
  return T(o);
}
function on(o) {
  return T(o);
}
function an(o) {
  return T(o);
}
function zt(o) {
  const e = o;
  return e.userData.highlightOverlayGroup = !0, e;
}
function $r(o) {
  let e = o;
  for (; e; ) {
    if (an(e).highlightOverlayGroup)
      return !0;
    e = e.parent;
  }
  return !1;
}
function jr(o) {
  return !(Te(o).objectId == null || T(o).layerName != null && o.children.length > 0);
}
function Xr(o) {
  if (!("material" in o))
    return;
  const e = T(o).originalMaterial;
  return e ?? o.material;
}
function bi(o) {
  if (o.children.length !== 1)
    return o;
  const e = o.children[0];
  return e instanceof h.Mesh || e instanceof h.Line || e instanceof h.LineSegments ? o : e;
}
function _i(o, e) {
  const t = T(o), i = w(e);
  t.useSplitTranslation && (i.useSplitTranslation = !0), t.noBatch && (i.noBatch = !0);
  const n = Math.min(o.children.length, e.children.length);
  for (let r = 0; r < n; r++)
    _i(o.children[r], e.children[r]);
}
class I {
  /**
   * Builds {@link ColorSettings} from entity traits produced by `worldDraw`.
   *
   * Uses {@link AcGiContext.resolveSubEntityTraitsRgb} with the layout background so ByLayer /
   * ByBlock branches and ACI 7 stay correct on light paper backgrounds.
   */
  static buildColorSettingsFromTraits(e, t = _e) {
    const i = et.fromBackgroundColor(t), n = this.normalizeEntityColor(e.color), r = i.resolveSubEntityTraitsRgb({ ...e, color: n });
    return {
      layer: e.layer,
      color: this.toMTextColor(n),
      byLayerColor: r,
      byBlockColor: r
    };
  }
  /**
   * Snapshot entity traits needed to rebuild text materials after the mtext
   * renderer finishes layout (especially in worker + reconstruct paths).
   */
  static snapshotEntityTraits(e) {
    return {
      color: this.normalizeEntityColor(e.color),
      layer: e.layer
    };
  }
  /** Clones a text-entity traits snapshot for storage on scene drawables. */
  static cloneEntityTraits(e) {
    return {
      color: e.color.clone(),
      layer: e.layer
    };
  }
  /** Stores a text traits snapshot on one drawable for later rematerialization. */
  static storeTextEntityTraitsOnDrawable(e, t) {
    w(e).textEntityTraits = I.cloneEntityTraits(t);
  }
  /**
   * Rebinds only text materials that lost CAD colour semantics (ACI-7 foreground
   * tracking, INSERT layer inherit). Inline `\C` segments keep their own materials.
   */
  static rematerializeTextHierarchy(e, t, i) {
    const n = {
      ...Q.createDefaultTraits(),
      color: t.color,
      layer: t.layer,
      drawOrder: 0
    }, r = i.getMTextFillMaterial(n), s = i.getLineMaterial(n, !0);
    e.traverse((a) => {
      if (!("material" in a))
        return;
      const c = a, l = I.resolveTextMaterialKind(c);
      if (l == null)
        return;
      const u = Array.isArray(c.material) ? c.material : [c.material], d = I.readGlyphMTextColor(c);
      u.some(
        (g) => I.shouldRematerializeMaterial(
          g,
          t,
          i,
          d
        )
      ) && (l === "fill" ? c.material = r : c.material = s);
    });
  }
  /**
   * Copies worldDraw colour data into a real {@link AcCmColor}.
   *
   * Tests and legacy call sites may pass partial trait stubs instead of a
   * cloned {@link AcCmColor} instance.
   */
  static normalizeEntityColor(e) {
    if (e instanceof ue)
      return e.clone();
    const t = new ue();
    if (typeof e == "number")
      return e === 7 ? t.setForeground() : e === 256 ? t.setByLayer() : e === 0 ? t.setByBlock() : t.colorIndex = e, t;
    if (e && typeof e == "object") {
      const i = e;
      return i.isForeground ? t.setForeground() : i.isByLayer ? t.setByLayer() : i.isByBlock ? t.setByBlock() : typeof i.colorIndex == "number" ? i.colorIndex === 7 ? t.setForeground() : t.colorIndex = i.colorIndex : typeof i.RGB == "number" && t.setRGBValue(i.RGB), t;
    }
    return t;
  }
  static shouldRematerializeMaterial(e, t, i, n) {
    const r = A(e);
    if (t.color.isForeground) {
      if (r.isForeground === !0)
        return !1;
      const u = n == null ? void 0 : n.aci;
      if (typeof u == "number" && u !== 7 && u !== 0 && u !== 256)
        return !1;
      if (n != null && n.isRgb && typeof n.rgbValue == "number") {
        const d = ee(
          i.currentBackgroundColor
        );
        if (n.rgbValue !== d)
          return !1;
      }
      return r.isByLayerColor === !0 || u === 7 || u === 0 || u === 256 || n != null && n.isRgb && n.rgbValue === ee(
        i.currentBackgroundColor
      ) ? !0 : !(r.isByLayerColor == null && r.isForeground == null && r.materialKey == null);
    }
    if (r.isByLayerColor === !0 && r.layer != null && r.layer !== t.layer)
      return !0;
    const s = i.currentBackgroundColor, c = et.fromBackgroundColor(s).resolveSubEntityTraitsRgb({
      ...Q.createDefaultTraits(),
      color: t.color,
      layer: t.layer
    });
    return !!(I.getMaterialDisplayRgb(e) === _e && c !== _e && r.isForeground !== !0 && (t.color.isByLayer || t.color.isByBlock) || t.color.isByLayer && r.isByLayerColor === !0 || t.color.isByLayer && r.isByLayerColor !== !1 && r.isForeground !== !0 && (r.layer == null || r.layer === t.layer));
  }
  /** Reads reconstruct-time segment colour from a glyph drawable, if present. */
  static readGlyphMTextColor(e) {
    var r;
    const t = (r = e.userData) == null ? void 0 : r.mtextColor;
    if (!t)
      return null;
    if (t instanceof je)
      return t;
    if (typeof t != "object")
      return null;
    const i = t, n = new je();
    return typeof i.rgbValue == "number" ? (n.rgbValue = i.rgbValue, n) : typeof i._rgbValue == "number" ? (n.rgbValue = i._rgbValue, n) : typeof i.aci == "number" ? (n.aci = i.aci, n) : typeof i._aci == "number" ? (n.aci = i._aci, n) : null;
  }
  static getMaterialDisplayRgb(e) {
    var n, r;
    if (e instanceof h.MeshBasicMaterial || e instanceof h.LineBasicMaterial)
      return e.color.getHex();
    const i = (r = (n = e.uniforms) == null ? void 0 : n.u_color) == null ? void 0 : r.value;
    if (i instanceof h.Color)
      return i.getHex();
  }
  /**
   * Classifies drawable text leaves by Three.js `type` string instead of
   * `instanceof` so materials apply even when multiple Three.js copies exist.
   */
  static resolveTextMaterialKind(e) {
    switch (e.type) {
      case "Mesh":
        return "fill";
      case "Line":
      case "LineSegments":
      case "LineLoop":
        return "line";
      default:
        return;
    }
  }
  static toAcCmColor(e) {
    const t = new ue();
    return e ? e.isRgb && typeof e.rgbValue == "number" ? (t.setRGBValue(e.rgbValue), t) : (typeof e.aci == "number" && (e.aci === 256 ? t.setByLayer() : e.aci === 0 ? t.setByBlock() : e.aci === 7 ? t.setForeground() : t.colorIndex = e.aci), t) : t;
  }
  static toMTextColor(e) {
    const t = new je();
    if (!e)
      return t;
    if (e.isByLayer)
      return t.aci = 256, t;
    if (e.isByBlock)
      return t.aci = 0, t;
    if (e.isForeground)
      return t.aci = 7, t;
    if (e.isByACI && typeof e.colorIndex == "number")
      return t.aci = e.colorIndex, t;
    const i = e.RGB;
    return typeof i == "number" && (t.rgbValue = i), t;
  }
  static resolveRgbColor(e, t = _e) {
    const { color: i, byBlockColor: n, byLayerColor: r } = e;
    if (i.isRgb && typeof i.rgbValue == "number")
      return i.rgbValue;
    if (i.aci === 0)
      return n;
    if (i.aci === 256 || i.aci == null)
      return r;
    if (i.aci === 7)
      return ee(t);
    const s = new ue();
    s.colorIndex = i.aci;
    const a = s.RGB;
    return typeof a == "number" ? a : r;
  }
}
class Q {
  static createDefaultTraits() {
    return {
      color: new ue(),
      lineType: {
        type: "ByLayer",
        name: "Continuous",
        standardFlag: 0,
        description: "Solid line",
        totalPatternLength: 0
      },
      lineTypeScale: 1,
      lineWeight: ye.ByLayer,
      fillType: {
        solidFill: !0,
        patternAngle: 0,
        definitionLines: []
      },
      transparency: new Lt(),
      thickness: 0,
      layer: "0",
      drawOrder: 0
    };
  }
  static createTraitsForMText(e, t) {
    return {
      color: I.toAcCmColor(e.color),
      lineType: {
        type: "ByLayer",
        name: "Continuous",
        standardFlag: 0,
        description: "Solid line",
        totalPatternLength: 0
      },
      lineTypeScale: 1,
      lineWeight: ye.ByLayer,
      fillType: {
        solidFill: !0,
        patternAngle: 0,
        definitionLines: []
      },
      transparency: new Lt(),
      thickness: 0,
      layer: e.layer ?? "0",
      drawOrder: 0
    };
  }
}
const ke = new h.Color(583902), mt = new h.Color(6750200);
class F {
  /**
   * Clone given material(s)
   */
  static cloneMaterial(e) {
    if (!e)
      return e;
    if (Array.isArray(e)) {
      const t = [];
      return e.forEach((i) => {
        t.push(this.cloneSingleMaterial(i));
      }), t;
    }
    return this.cloneSingleMaterial(e);
  }
  static setMaterialColor(e, t = ke) {
    if (Array.isArray(e)) {
      e.forEach((i) => this.setMaterialColor(i, t));
      return;
    }
    this.hasColorProperty(e) && (e.color.set(t), this.hasEmissiveProperty(e) && e.emissive.set(t)), this.hasUniformsProperty(e) && (e.uniforms.u_color && e.uniforms.u_color.value.set(t), e.uniforms.u_startColor && e.uniforms.u_startColor.value.set(t), e.uniforms.u_endColor && e.uniforms.u_endColor.value.set(t));
  }
  static hasColorProperty(e) {
    return "color" in e && e.color instanceof h.Color;
  }
  static hasEmissiveProperty(e) {
    return "emissive" in e && e.emissive instanceof h.Color;
  }
  static hasUniformsProperty(e) {
    return "uniforms" in e && e.uniforms !== void 0;
  }
  static cloneSingleMaterial(e) {
    const t = e.clone();
    return this.resetRuntimeShaderState(t), t;
  }
  /**
   * Cloned highlight materials must not inherit runtime-only shader state from
   * the source instance, otherwise the clone can keep using stale RTE shader
   * uniforms/program keys bound to another render object.
   */
  static resetRuntimeShaderState(e) {
    const t = gt(e);
    delete t.relativeToEyePatchVersion, delete t.relativeToEyeCompiledShader, delete t.batchHighlightPatched, delete t.batchHighlightUniforms, e.onBeforeCompile = h.Material.prototype.onBeforeCompile, e.customProgramCacheKey = h.Material.prototype.customProgramCacheKey, e.needsUpdate = !0;
  }
}
const cn = /\.(shx|ttf|otf|woff2?)$/i, Rt = {
  name: "",
  standardFlag: 0,
  fixedTextHeight: 0,
  widthFactor: 1,
  obliqueAngle: 0,
  textGenerationFlag: 0,
  lastHeight: 0,
  font: "",
  bigFont: "",
  extendedFont: ""
};
function ln(o) {
  return o.trim().replace(cn, "").toLowerCase();
}
function wi(o) {
  var i;
  const e = (i = o.name) == null ? void 0 : i.trim();
  if (e) {
    const n = Number(e);
    return Number.isInteger(n) && n !== 0 && String(n) === e ? { byCode: n } : { byName: e };
  }
  const t = o.shapeNumber;
  return t != null && t !== 0 ? { byCode: t } : {};
}
function kt(o, e) {
  const t = ln(e), i = o.size, { byName: n, byCode: r } = wi(o), s = N.instance;
  if (n ? s.getShapeByName(n, t, i) : r != null ? s.getShapeByCode(r, t, i) : void 0)
    return !0;
  const c = s.getFontByName(t, !1);
  if ((c == null ? void 0 : c.type) !== "shx")
    return !1;
  const l = new Xi(c.data);
  try {
    const u = n ? l.getShapeByName(n, i) : r != null ? l.getCharShape(r, i) : void 0, d = u == null ? void 0 : u.polylines;
    return !!(d != null && d.some((f) => f.length >= 2));
  } finally {
    l.release();
  }
}
function hn(o, e, t) {
  var n;
  if (e != null) {
    const r = (n = e.font) == null ? void 0 : n.trim();
    if (r && kt(o, r))
      return { ...e };
  }
  const i = t.database;
  if (!i)
    return { ...Rt };
  for (const r of i.tables.textStyleTable.shapeFiles) {
    const s = r.fileName || r.textStyle.font;
    if (s && kt(o, s))
      return { ...r.textStyle };
  }
  return { ...Rt };
}
class Bi {
  static createMatrix4(e) {
    const t = e.elements;
    return new h.Matrix4(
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
}
function Mi(o) {
  let e = o;
  for (; e; ) {
    if (e.visible === !1)
      return !1;
    e = e.parent;
  }
  return !0;
}
var Si = /* @__PURE__ */ ((o) => (o[o.None = 0] = "None", o[o.Active = 1] = "Active", o[o.Visible = 2] = "Visible", o))(Si || {});
const un = 3;
function P(o) {
  return (o & 1) !== 0;
}
function J(o) {
  return (o & 1) !== 0 && (o & 2) !== 0;
}
function dn(o, e) {
  return e ? o | 2 : o & -3;
}
function fn(o, e) {
  return o - e;
}
function nt(o, e, t = 0) {
  const i = e.itemSize;
  if (o.isInterleavedBufferAttribute || o.array.constructor !== e.array.constructor) {
    const n = o.count;
    for (let r = 0; r < n; r++)
      for (let s = 0; s < i; s++)
        e.setComponent(r + t, s, o.getComponent(r, s));
  } else {
    const n = o.count * i;
    e.array.set(
      o.array.subarray(0, n),
      t * i
    );
  }
  e.needsUpdate = !0;
}
function te(o, e) {
  if (o.constructor !== e.constructor) {
    const t = Math.min(o.length, e.length);
    for (let i = 0; i < t; i++)
      e[i] = o[i];
  } else {
    const t = Math.min(o.length, e.length);
    e.set(new o.constructor(o.buffer, 0, t));
  }
}
class pt {
  /**
   * Applies one visibility transition to the slot draw buffers.
   */
  apply(e, t, i) {
    return i ? this.restore(e, t) : this.collapse(e, t);
  }
  /**
   * Copies one typed-array slice for snapshot storage.
   */
  copyTypedArraySlice(e, t, i) {
    const n = e.constructor, r = new n(i);
    return r.set(e.subarray(t, t + i)), r;
  }
}
function rt(o) {
  return o.getAttribute("instanceStart") && o.getAttribute("instanceEnd") ? "line2" : o.getIndex() ? "indexed" : "vertex";
}
class gn extends pt {
  collapse(e, t) {
    const i = e.getIndex();
    if (!i || t.indexStart == null || t.indexStart < 0)
      return !1;
    const n = i.array, r = t.indexStart, s = t.indexCount ?? 0;
    if (s <= 0)
      return !1;
    const a = t.vertexStart;
    t.hiddenDrawSnapshot || (t.hiddenDrawSnapshot = {
      indices: this.copyTypedArraySlice(n, r, s)
    });
    for (let c = r; c < r + s; c++)
      n[c] = a;
    return i.needsUpdate = !0, !0;
  }
  restore(e, t) {
    var r;
    const i = (r = t.hiddenDrawSnapshot) == null ? void 0 : r.indices, n = e.getIndex();
    return !i || !n || t.indexStart == null || t.indexStart < 0 ? !1 : (n.array.set(i, t.indexStart), n.needsUpdate = !0, delete t.hiddenDrawSnapshot, !0);
  }
}
class mn extends pt {
  collapse(e, t) {
    const i = e.getAttribute("instanceStart"), n = e.getAttribute("instanceEnd");
    if (!i || !n || t.vertexCount <= 0)
      return !1;
    const r = i.array, s = n.array, a = t.vertexStart, c = t.vertexCount;
    t.hiddenDrawSnapshot || (t.hiddenDrawSnapshot = {
      instanceStart: r.slice(
        a * 3,
        (a + c) * 3
      ),
      instanceEnd: s.slice(
        a * 3,
        (a + c) * 3
      )
    });
    for (let l = a; l < a + c; l++) {
      const u = l * 3;
      s[u] = r[u], s[u + 1] = r[u + 1], s[u + 2] = r[u + 2];
    }
    return n.needsUpdate = !0, !0;
  }
  restore(e, t) {
    const i = t.hiddenDrawSnapshot, n = e.getAttribute("instanceStart"), r = e.getAttribute("instanceEnd");
    if (!(i != null && i.instanceStart) || !i.instanceEnd || !n || !r)
      return !1;
    const s = t.vertexStart;
    return n.array.set(i.instanceStart, s * 3), r.array.set(i.instanceEnd, s * 3), n.needsUpdate = !0, r.needsUpdate = !0, delete t.hiddenDrawSnapshot, !0;
  }
}
class pn extends pt {
  collapse(e, t) {
    const i = e.getAttribute("position");
    if (!i || t.vertexCount <= 0)
      return !1;
    const n = i.array, r = i.itemSize, s = t.vertexStart, a = t.vertexCount, c = s * r;
    if (t.hiddenDrawSnapshot || (t.hiddenDrawSnapshot = {
      positions: n.slice(c, c + a * r)
    }), a === 1)
      for (let l = 0; l < r; l++)
        n[c + l] = Number.NaN;
    else {
      const l = n[c], u = n[c + 1], d = n[c + 2];
      for (let f = s; f < s + a; f++) {
        const g = f * r;
        n[g] = l, n[g + 1] = u, n[g + 2] = d;
      }
    }
    return i.needsUpdate = !0, !0;
  }
  restore(e, t) {
    var a;
    const i = (a = t.hiddenDrawSnapshot) == null ? void 0 : a.positions, n = e.getAttribute("position");
    if (!i || !n || t.vertexCount <= 0)
      return !1;
    const r = n.array, s = n.itemSize;
    return r.set(i, t.vertexStart * s), n.needsUpdate = !0, delete t.hiddenDrawSnapshot, !0;
  }
}
const ge = class ge {
  /**
   * Collapses or restores packed GPU geometry for one batch slot.
   */
  static apply(e, t, i, n = rt(e)) {
    return P(t.flags) ? ge.strategies[n].apply(
      e,
      t,
      i
    ) : !1;
  }
  /**
   * Resolves the strategy instance for one packed geometry layout.
   */
  static getStrategy(e, t) {
    const i = t ?? rt(e);
    return ge.strategies[i];
  }
};
ge.strategies = {
  indexed: new gn(),
  vertex: new pn(),
  line2: new mn()
};
let st = ge;
function yt(o, e, t, i) {
  return st.apply(o, e, t, i);
}
function Ge(o, e) {
  const t = rt(o);
  for (const i of e)
    P(i.flags) && (delete i.hiddenDrawSnapshot, J(i.flags) || yt(o, i, !1, t));
}
const ne = "slotId";
function xt(o, e) {
  const t = o.getAttribute(ne);
  if (t) {
    if (t.count >= e)
      return t;
    const n = new h.Float32BufferAttribute(e, 1);
    return n.array.set(t.array.subarray(0, t.count)), o.setAttribute(ne, n), n;
  }
  const i = new h.Float32BufferAttribute(e, 1);
  return o.setAttribute(ne, i), i;
}
function Ci(o, e, t, i) {
  if (t <= 0)
    return;
  const n = xt(o, e + t);
  n.array.fill(i, e, e + t), n.addUpdateRange(e, t), n.needsUpdate = !0;
}
const Xe = 4096;
function Ye(o) {
  const e = Math.max(o, 1);
  if (e <= Xe)
    return { width: e, height: 1 };
  const t = Xe, i = Math.ceil(e / t);
  if (i > Xe)
    throw new Error(
      `AcTrBatchHighlightState: slot count ${e} exceeds highlight mask capacity.`
    );
  return { width: t, height: i };
}
class yn {
  constructor() {
    this.selectedMask = new Uint8Array(0), this.hoveredMask = new Uint8Array(0), this.maskTexture = null, this.maskTextureWidth = 0, this.maskTextureHeight = 0, this.dirty = !1, this.addressableSlotCount = 0;
  }
  /**
   * Returns the number of slots the mask texture must cover for correct UV
   * lookups from any packed geometry in the batch.
   */
  getTextureSlotCount() {
    return Math.max(
      this.selectedMask.length,
      this.hoveredMask.length,
      this.addressableSlotCount,
      1
    );
  }
  /**
   * Grows CPU mask arrays when the batch needs to address more geometry slots.
   *
   * @param slotCount - Minimum number of slots that must be addressable.
   */
  ensureCapacity(e) {
    if (e <= this.selectedMask.length)
      return;
    const t = Math.max(e, this.selectedMask.length * 2, 16), i = new Uint8Array(t), n = new Uint8Array(t);
    i.set(this.selectedMask), n.set(this.hoveredMask), this.selectedMask = i, this.hoveredMask = n;
  }
  /**
   * Records how many geometry slots may appear in packed vertex attributes.
   *
   * Ensures the uploaded mask texture is large enough that unhighlighted slots
   * sample zero rather than clamping to a highlighted edge texel.
   *
   * @param slotCount - One plus the highest geometry slot id in the batch.
   */
  setAddressableSlotCount(e) {
    if (e <= this.addressableSlotCount)
      return;
    const t = Ye(this.getTextureSlotCount());
    this.addressableSlotCount = e, this.ensureCapacity(e);
    const i = Ye(this.getTextureSlotCount());
    this.maskTexture != null && (t.width !== i.width || t.height !== i.height) && (this.dirty = !0);
  }
  /**
   * Sets or clears one highlight flag for a geometry slot.
   *
   * @param slotId - Packed geometry slot index within the batch.
   * @param kind - Whether to update selection or hover state.
   * @param enabled - `true` to highlight the slot, `false` to clear it.
   * @returns `true` when the mask value changed.
   */
  setHighlight(e, t, i) {
    this.ensureCapacity(e + 1);
    const n = t === "select" ? this.selectedMask : this.hoveredMask, r = i ? 1 : 0;
    return n[e] === r ? !1 : (n[e] = r, this.dirty = !0, !0);
  }
  /**
   * Clears both selection and hover flags for one geometry slot.
   *
   * @param slotId - Packed geometry slot index within the batch.
   * @returns `true` when either mask channel changed.
   */
  clearSlot(e) {
    let t = !1;
    return this.selectedMask[e] && (this.selectedMask[e] = 0, t = !0), this.hoveredMask[e] && (this.hoveredMask[e] = 0, t = !0), t && (this.dirty = !0), t;
  }
  /**
   * Clears all selection and hover flags owned by this batch.
   *
   * @returns `true` when any mask data existed before clearing.
   */
  clearAll() {
    return this.hasAnyHighlight() ? (this.selectedMask.fill(0), this.hoveredMask.fill(0), this.dirty = !0, !0) : !1;
  }
  /**
   * Returns whether any geometry slot is currently selected or hovered.
   *
   * @returns `true` when at least one slot has a non-zero mask value.
   */
  hasAnyHighlight() {
    for (let e = 0; e < this.selectedMask.length; e++)
      if (this.selectedMask[e] || this.hoveredMask[e])
        return !0;
    return !1;
  }
  /**
   * Uploads CPU mask arrays into {@link maskTexture}, reallocating when layout
   * dimensions change.
   *
   * @param force - When `true`, rebuilds the texture even if {@link dirty} is false.
   * @returns The mask texture bound by batch highlight shaders.
   */
  uploadMaskTexture(e = !1) {
    var s;
    if (!e && !this.dirty && this.maskTexture != null)
      return this.maskTexture;
    const t = this.getTextureSlotCount(), { width: i, height: n } = Ye(t), r = new Uint8Array(i * n * 4);
    for (let a = 0; a < t; a++) {
      const c = a % i, u = (Math.floor(a / i) * i + c) * 4;
      r[u] = this.selectedMask[a] ? 255 : 0, r[u + 1] = this.hoveredMask[a] ? 255 : 0;
    }
    return this.maskTexture == null || this.maskTextureWidth !== i || this.maskTextureHeight !== n ? ((s = this.maskTexture) == null || s.dispose(), this.maskTexture = new h.DataTexture(
      r,
      i,
      n,
      h.RGBAFormat
    ), this.maskTexture.minFilter = h.NearestFilter, this.maskTexture.magFilter = h.NearestFilter, this.maskTexture.needsUpdate = !0, this.maskTextureWidth = i, this.maskTextureHeight = n) : (this.maskTexture.image.data = r, this.maskTexture.needsUpdate = !0), this.dirty = !1, this.maskTexture;
  }
  /**
   * Returns the pixel dimensions of the current highlight mask texture.
   *
   * @returns Width and height, each at least `1`.
   */
  getMaskTextureDimensions() {
    return {
      width: Math.max(this.maskTextureWidth, 1),
      height: Math.max(this.maskTextureHeight, 1)
    };
  }
}
const xn = (
  /* glsl */
  `
uniform sampler2D u_highlightMask;
uniform vec2 u_highlightMaskSize;
uniform vec3 u_highlightSelectColor;
uniform vec3 u_highlightHoverColor;
varying float vBatchSlotId;

vec3 applyBatchHighlight(vec3 color) {
  if (u_highlightMaskSize.x <= 0.0 || u_highlightMaskSize.y <= 0.0) {
    return color;
  }
  vec2 maskUv = vec2(
    (mod(vBatchSlotId, u_highlightMaskSize.x) + 0.5) / u_highlightMaskSize.x,
    (floor(vBatchSlotId / u_highlightMaskSize.x) + 0.5) / u_highlightMaskSize.y
  );
  vec4 mask = texture2D(u_highlightMask, maskUv);
  if (mask.r > 0.5) {
    return u_highlightSelectColor;
  }
  if (mask.g > 0.5) {
    return u_highlightHoverColor;
  }
  return color;
}
`
), bn = /* @__PURE__ */ (() => {
  const o = new h.DataTexture(
    new Uint8Array(4),
    1,
    1,
    h.RGBAFormat
  );
  return o.minFilter = h.NearestFilter, o.magFilter = h.NearestFilter, o.needsUpdate = !0, o;
})(), Gt = /* @__PURE__ */ new Set(), be = /* @__PURE__ */ new WeakMap();
function ot(o) {
  const e = be.get(o);
  if (!e) return;
  o.material === e.isolated && (o.material = e.source), (Array.isArray(e.isolated) ? e.isolated : [e.isolated]).forEach((i) => i.dispose()), be.delete(o);
}
function _n(o, e) {
  let t = be.get(o);
  if (t && o.material !== t.isolated && (ot(o), t = void 0), !e.hasAnyHighlight()) {
    ot(o);
    return;
  }
  if (!t) {
    const i = o.material, n = (s) => {
      const a = s.clone();
      return a.onBeforeCompile = s.onBeforeCompile, a.customProgramCacheKey = s.customProgramCacheKey, delete a.userData.batchHighlightUniforms, delete a.userData.batchHighlightPatched, a;
    }, r = Array.isArray(i) ? i.map(n) : n(i);
    t = { source: i, isolated: r }, be.set(o, t), o.material = r;
  }
  Ii(t.isolated, e);
}
function wn() {
  return {
    u_highlightMask: { value: bn },
    u_highlightMaskSize: { value: new h.Vector2(1, 1) },
    u_highlightSelectColor: { value: ke.clone() },
    u_highlightHoverColor: { value: mt.clone() }
  };
}
function vi(o) {
  const e = gt(o);
  return e.batchHighlightUniforms || (e.batchHighlightUniforms = wn()), e.batchHighlightUniforms;
}
function Nt(o) {
  if (o.includes("vBatchSlotId"))
    return o;
  let e = o;
  return e.includes("#include <common>") ? e = e.replace(
    "#include <common>",
    `#include <common>
attribute float slotId;
varying float vBatchSlotId;`
  ) : e = `attribute float slotId;
varying float vBatchSlotId;
${e}`, e.includes("#include <begin_vertex>") ? e.replace(
    "#include <begin_vertex>",
    `#include <begin_vertex>
vBatchSlotId = slotId;`
  ) : e.includes("void main() {") ? e.replace(
    "void main() {",
    `void main() {
vBatchSlotId = slotId;`
  ) : e;
}
function Vt(o) {
  if (o.includes("applyBatchHighlight(gl_FragColor.rgb)") || o.includes("applyBatchHighlight(diffuseColor.rgb)"))
    return { source: o, injected: !0 };
  const e = o.includes("applyBatchHighlight") ? o : xn + o, t = "gl_FragColor.rgb = applyBatchHighlight(gl_FragColor.rgb);";
  return e.includes("#include <dithering_fragment>") ? {
    source: e.replace(
      "#include <dithering_fragment>",
      `${t}
#include <dithering_fragment>`
    ),
    injected: !0
  } : e.includes("#include <colorspace_fragment>") ? {
    source: e.split("#include <colorspace_fragment>").join(
      `${t}
#include <colorspace_fragment>`
    ),
    injected: !0
  } : e.includes("#include <tonemapping_fragment>") ? {
    source: e.replace(
      "#include <tonemapping_fragment>",
      `${t}
#include <tonemapping_fragment>`
    ),
    injected: !0
  } : e.includes("gl_FragColor = vec4( diffuseColor.rgb, alpha );") ? {
    source: e.replace(
      "gl_FragColor = vec4( diffuseColor.rgb, alpha );",
      "gl_FragColor = vec4( applyBatchHighlight(diffuseColor.rgb), alpha );"
    ),
    injected: !0
  } : e.includes("gl_FragColor = vec4( diffuseColor.rgb, opacity );") ? {
    source: e.replace(
      "gl_FragColor = vec4( diffuseColor.rgb, opacity );",
      "gl_FragColor = vec4( applyBatchHighlight(diffuseColor.rgb), opacity );"
    ),
    injected: !0
  } : { source: o, injected: !1 };
}
function Ot(o) {
  var t;
  if (typeof process < "u" && ((t = process.env) == null ? void 0 : t.NODE_ENV) === "production")
    return;
  const e = o.type;
  Gt.has(e) || (Gt.add(e), console.warn(
    `[AcTrBatchHighlight] Could not inject highlight shader for material type "${e}". Highlight tinting may be skipped.`
  ));
}
function Bn(o, e) {
  o.uniforms.u_highlightMask = e.u_highlightMask, o.uniforms.u_highlightMaskSize = e.u_highlightMaskSize, o.uniforms.u_highlightSelectColor = e.u_highlightSelectColor, o.uniforms.u_highlightHoverColor = e.u_highlightHoverColor;
}
function Ut(o, e) {
  o instanceof h.ShaderMaterial && (o.uniforms.u_highlightMask = e.u_highlightMask, o.uniforms.u_highlightMaskSize = e.u_highlightMaskSize, o.uniforms.u_highlightSelectColor = e.u_highlightSelectColor, o.uniforms.u_highlightHoverColor = e.u_highlightHoverColor);
}
function Mn(o) {
  o.needsUpdate = !0, o instanceof h.ShaderMaterial && (o.uniformsNeedUpdate = !0);
}
function Sn(o) {
  const e = gt(o), t = vi(o);
  if (!e.batchHighlightPatched) {
    if (e.batchHighlightPatched = !0, o instanceof h.ShaderMaterial) {
      o.vertexShader = Nt(o.vertexShader);
      const i = Vt(o.fragmentShader);
      o.fragmentShader = i.source, i.injected || Ot(o);
    } else {
      const i = o.onBeforeCompile;
      o.onBeforeCompile = (r, s) => {
        i == null || i.call(o, r, s), Bn(r, t), r.vertexShader = Nt(r.vertexShader);
        const a = Vt(r.fragmentShader);
        r.fragmentShader = a.source, a.injected || Ot(o);
      };
      const n = o.customProgramCacheKey;
      o.customProgramCacheKey = () => `${n.call(o)}|batchHighlight`;
    }
    Ut(o, t), Mn(o);
    return;
  }
  Ut(o, t);
}
function Ii(o, e) {
  const t = Array.isArray(o) ? o : [o], i = e.uploadMaskTexture();
  for (const n of t) {
    Sn(n);
    const r = vi(n);
    r.u_highlightMask.value = i;
    const s = e.getMaskTextureDimensions();
    r.u_highlightMaskSize.value.set(s.width, s.height), r.u_highlightSelectColor.value.copy(ke), r.u_highlightHoverColor.value.copy(mt), n instanceof h.ShaderMaterial && (n.uniformsNeedUpdate = !0);
  }
}
function Ke(o, e) {
  const t = o.userData;
  if (t.batchHighlightRendererInstalled)
    return;
  t.batchHighlightRendererInstalled = !0;
  const i = o.onBeforeRender;
  o.onBeforeRender = (n, r, s, a, c, l) => {
    i == null || i.call(o, n, r, s, a, c, l), !(!c || !be.has(o)) && Ii(c, e);
  };
}
function Cn(o) {
  const e = o.length;
  let t = 0;
  return e > 0 && (t = xe.estimateObjectSize(o[0])), {
    count: e,
    size: e * t
  };
}
function bt(o, e, t, i) {
  for (const n in e.attributes) {
    if (n === ne)
      continue;
    const r = e.getAttribute(n), { array: s, itemSize: a, normalized: c } = r, l = new s.constructor(t * a), u = new h.BufferAttribute(
      l,
      a,
      c
    );
    o.setAttribute(n, u);
  }
  if (xt(o, t), i != null && e.getIndex() !== null) {
    const n = t > 65535 ? new Uint32Array(i) : new Uint16Array(i);
    o.setIndex(new h.BufferAttribute(n, 1));
  }
}
function _t(o, e, t, i) {
  if (i && !!e.getIndex() != !!o.getIndex())
    throw new Error(
      `${t}: All geometries must consistently have "index".`
    );
  for (const n in o.attributes) {
    if (n === ne)
      continue;
    if (!e.hasAttribute(n))
      throw new Error(
        `${t}: Added geometry missing "${n}". All geometries must have consistent attributes.`
      );
    const r = e.getAttribute(n), s = o.getAttribute(n);
    if (r.itemSize !== s.itemSize || r.normalized !== s.normalized)
      throw new Error(
        `${t}: All attributes must have a consistent itemSize and normalized value.`
      );
  }
}
function Ne(o, e, t, i) {
  let n, r = t;
  return o.length > 0 ? (o.sort(fn), n = o.shift(), e[n] = i) : (n = t, r++, e.push(i)), { geometryId: n, geometryCount: r };
}
function re(o, e) {
  return o === -1 ? e : o;
}
function Ve() {
  return {
    boundingBox: null,
    flags: un
  };
}
function Oe(o) {
  const {
    typeName: e,
    maxVertexCount: t,
    vertexStart: i,
    reservedVertexCount: n,
    maxIndexCount: r,
    indexStart: s = -1,
    reservedIndexCount: a = 0
  } = o;
  if (r != null && s !== -1 && s + a > r || i + n > t)
    throw new Error(
      `${e}: Reserved space request exceeds the maximum buffer size.`
    );
}
function se(o) {
  const { currentMaxCount: e, nextStart: t, requiredCount: i, growthFactor: n } = o, r = t + i;
  return r <= e ? e : Math.ceil(r * n);
}
function vn(o, e, t) {
  return o >= e.length || !P(e[o].flags) ? !1 : (e[o].flags = Si.None, t.push(o), !0);
}
function In(o, e, t) {
  if (o < 0 || o >= e.length || !P(e[o].flags))
    throw new Error(
      `${t}: Invalid geometryId ${o}. Geometry is either out of range or has been deleted.`
    );
}
function An(o, e, t, i) {
  for (const n in o.attributes) {
    if (n === ne)
      continue;
    const r = e.getAttribute(n), s = o.getAttribute(
      n
    );
    nt(r, s, t);
    const a = r.itemSize;
    for (let c = r.count, l = i; c < l; c++) {
      const u = t + c;
      for (let d = 0; d < a; d++)
        s.setComponent(u, d, 0);
    }
    s.needsUpdate = !0, s.addUpdateRange(
      t * a,
      i * a
    );
  }
}
function Ln(o, e, t, i, n) {
  const r = o.getIndex(), s = e.getIndex();
  if (!(!r || !s)) {
    for (let a = 0; a < s.count; a++)
      r.setX(i + a, t + s.getX(a));
    for (let a = s.count, c = n; a < c; a++)
      r.setX(i + a, t);
    r.needsUpdate = !0, r.addUpdateRange(i, n);
  }
}
function wt(o, e, t, i, n) {
  const r = e.getIndex() !== null, s = t.getIndex();
  if (r && s && s.count > o.reservedIndexCount || t.attributes.position.count > o.reservedVertexCount)
    throw new Error(
      `${i}: Reserved space not large enough for provided geometry.`
    );
  const a = o.vertexStart, c = o.reservedVertexCount;
  if (o.vertexCount = t.getAttribute("position").count, An(
    e,
    t,
    a,
    c
  ), r && s) {
    const l = o;
    l.indexCount = s.count, Ln(
      e,
      t,
      a,
      l.indexStart,
      l.reservedIndexCount
    );
  }
  o.boundingBox = null, P(o.flags) && (delete o.hiddenDrawSnapshot, J(o.flags) || yt(
    e,
    o,
    !1
  )), Ci(e, a, c, n);
}
function Tn(o, e) {
  const t = o ?? new h.Box3();
  t.makeEmpty();
  for (let i = 0, n = e.length; i < n; i++) {
    const r = e[i];
    P(r.flags) && r.boundingBox != null && t.union(r.boundingBox);
  }
  return t;
}
function Fn(o, e, t) {
  const i = o ?? new h.Sphere();
  i.makeEmpty();
  const n = new h.Sphere();
  for (let r = 0, s = e.length; r < s; r++)
    P(e[r].flags) && (t(r, n), i.union(n));
  return i;
}
function En(o, e, t) {
  o.material = t, o.geometry.index = e.index, o.geometry.attributes = e.attributes, o.geometry.boundingBox === null && (o.geometry.boundingBox = new h.Box3()), o.geometry.boundingSphere === null && (o.geometry.boundingSphere = new h.Sphere());
}
function Dn(o, e, t, i, n) {
  o.geometry.setDrawRange(e, t), o.geometry.boundingBox.copy(i), o.geometry.boundingSphere.copy(n);
}
function Pn(o) {
  o.geometry.index = null, o.geometry.attributes = {}, o.geometry.setDrawRange(0, 1 / 0);
}
function Ue(o, e) {
  return class extends o {
    constructor() {
      super(...arguments), this.boundingBox = null, this.boundingSphere = null, this._geometryInfo = [], this._availableGeometryIds = [], this._geometryCount = 0, this._raycastObject = e.createObject(), this._batchIntersects = [], this._box = new h.Box3(), this._sphere = new h.Sphere(), this._vector = new h.Vector3(), this._typedBatchIntersects = this._batchIntersects, this._highlightState = new yn();
    }
    /**
     * Estimated memory footprint and slot count of `_geometryInfo` records.
     *
     * @returns Mapping statistics from {@link getMappingStats}.
     */
    get mappingStats() {
      return Cn(this._geometryInfo);
    }
    /**
     * Validates that `geometryId` refers to an active, in-range geometry slot.
     *
     * @param geometryId - Slot index to validate.
     * @throws {Error} When the id is invalid or the slot has been deleted.
     */
    validateGeometryId(i) {
      In(i, this._geometryInfo, e.typeName);
    }
    /**
     * Returns the geometry-info record for one active slot.
     *
     * @param geometryId - Slot index to query.
     * @returns The mapping record describing buffer offsets and entity metadata.
     * @throws {Error} When the id is invalid or the slot has been deleted.
     */
    getGeometryRangeAt(i) {
      return this.validateGeometryId(i), this._geometryInfo[i];
    }
    /**
     * Recomputes the aggregate bounding box from all active sub-geometries.
     *
     * @returns This instance for chaining.
     */
    computeBoundingBox() {
      this.boundingBox = Tn(
        this.boundingBox,
        this._geometryInfo
      );
    }
    /**
     * Unions axis-aligned bounds of every active, visible packed geometry slot
     * into `target`. Uses lazily computed per-slot boxes derived from batch
     * vertex buffers (not entity-level metadata boxes).
     */
    unionActiveVisibleBoundingBoxInto(i, n) {
      const r = this;
      r.updateMatrixWorld(!0);
      for (let s = 0; s < this._geometryCount; s++) {
        const a = this._geometryInfo[s];
        if (!P(a.flags) || !J(a.flags) || n != null && n.excludeObjectIds && a.objectId && n.excludeObjectIds.has(a.objectId) || n != null && n.includeObjectIds && a.objectId && !n.includeObjectIds.has(a.objectId))
          continue;
        this.getBoundingBoxAt(
          s,
          this._box
        ) && (this._box.applyMatrix4(r.matrixWorld), i.union(this._box));
      }
    }
    /**
     * Recomputes the aggregate bounding sphere from all active sub-geometries.
     *
     * @returns This instance for chaining.
     */
    computeBoundingSphere() {
      this.boundingSphere = Fn(
        this.boundingSphere,
        this._geometryInfo,
        (i, n) => this.getBoundingSphereAt(i, n)
      );
    }
    /**
     * Sets per-slot visibility without removing geometry from the batch buffer.
     *
     * Invisible slots are skipped during raycasting and draw-time collapse keeps
     * packed geometry in place until deleted and optimized.
     *
     * @param geometryId - Slot index to update.
     * @param value - Desired visibility flag.
     * @returns This instance for chaining.
     * @throws {Error} When the id is invalid or the slot has been deleted.
     */
    setVisibleAt(i, n) {
      if (this.validateGeometryId(i), J(this._geometryInfo[i].flags) === n)
        return this;
      const r = this._geometryInfo[i];
      return yt(
        this.geometry,
        r,
        n
      ) && (r.flags = dn(r.flags, n)), this;
    }
    /**
     * Returns the visibility flag for one geometry slot.
     *
     * @param geometryId - Slot index to query.
     * @returns `true` when the slot is visible.
     * @throws {Error} When the id is invalid or the slot has been deleted.
     */
    getVisibleAt(i) {
      return this.validateGeometryId(i), J(this._geometryInfo[i].flags);
    }
    /**
     * Marks one geometry slot as selected or hovered without copying geometry.
     *
     * @param geometryId - Slot index within the batch container.
     * @param kind - Whether to update selection or hover state.
     * @param enabled - `true` to highlight the slot, `false` to clear it.
     * @returns `true` when the slot mask changed.
     */
    setHighlightAt(i, n, r) {
      try {
        this.validateGeometryId(i);
      } catch {
        return !1;
      }
      const s = this._highlightState.setHighlight(
        i,
        n,
        r
      );
      return s && Ke(this, this._highlightState), s;
    }
    /**
     * Uploads the batch highlight mask texture after bulk selection updates.
     *
     * @returns This instance for chaining.
     */
    flushHighlightMask() {
      return this._highlightState.setAddressableSlotCount(this._geometryInfo.length), this._highlightState.dirty && this._highlightState.uploadMaskTexture(), _n(this, this._highlightState), this;
    }
    /**
     * Clears highlight state for one geometry slot.
     *
     * @param geometryId - Slot index whose selection and hover flags are cleared.
     * @returns This instance for chaining.
     */
    clearHighlightSlot(i) {
      return this._highlightState.clearSlot(i) && Ke(this, this._highlightState), this;
    }
    /**
     * Clears all highlight state owned by this batch.
     *
     * @returns This instance for chaining.
     */
    clearHighlightState() {
      return this._highlightState.clearAll() && Ke(this, this._highlightState), this;
    }
    /**
     * Soft-deletes one geometry slot and registers its id for reuse.
     *
     * Does not compact buffer memory; call `optimize()` on the concrete batch
     * class to reclaim gaps.
     *
     * @param geometryId - Slot index to delete.
     * @returns This instance for chaining.
     */
    deleteGeometry(i) {
      return vn(
        i,
        this._geometryInfo,
        this._availableGeometryIds
      ) ? (this.clearHighlightSlot(i), this) : this;
    }
    /**
     * Creates a standalone THREE object view of one batched sub-geometry.
     *
     * The returned object shares buffer references with the batch and is
     * configured with the correct draw range and bounds for inspection or
     * isolated rendering.
     *
     * @param batchId - Geometry slot index.
     * @returns A new THREE object representing only the requested sub-geometry.
     */
    getObjectAt(i) {
      const n = e.createObject();
      this._initializeRaycastObject(n);
      const r = this._geometryInfo[i], { start: s, count: a } = e.getDrawRange(this, r);
      return this._setRaycastObjectInfo(n, i, s, a), n;
    }
    /**
     * Raycasts one batched sub-geometry and appends hits to `intersects`.
     *
     * Initializes and tears down temporary raycast bindings around the call.
     *
     * @param geometryId - Slot index to test.
     * @param raycaster - Configured THREE.js raycaster.
     * @param intersects - Output array populated with intersection records
     *   extended by optional `batchId` and `objectId` fields.
     */
    intersectWith(i, n, r) {
      this._initializeRaycastObject(this._raycastObject), this._intersectWith(i, n, r), this._resetRaycastObjectInfo(this._raycastObject);
    }
    /**
     * Raycasts all active, visible sub-geometries in this batch.
     *
     * Implements the standard THREE.js `raycast` entry point for batched objects.
     *
     * @param raycaster - Configured THREE.js raycaster.
     * @param intersects - Output array populated with intersection records.
     */
    raycast(i, n) {
      this._initializeRaycastObject(this._raycastObject);
      for (let r = 0, s = this._geometryInfo.length; r < s; r++)
        this._intersectWith(r, i, n);
      this._resetRaycastObjectInfo(this._raycastObject);
    }
    /**
     * Disposes packed GPU buffers held by this batch object.
     *
     * @returns This instance for chaining.
     */
    dispose() {
      var i;
      return ot(this), (i = this._highlightState.maskTexture) == null || i.dispose(), this.geometry.dispose(), this;
    }
    /**
     * Synchronizes world transform and shared buffer bindings on a raycast object.
     *
     * @param raycastObject - Temporary object to configure before raycasting.
     */
    _initializeRaycastObject(i) {
      En(i, this.geometry, this.material), i.position.copy(this.position), i.quaternion.copy(this.quaternion), i.scale.copy(this.scale), i.updateMatrix(), i.updateMatrixWorld(!0);
    }
    /**
     * Applies draw range and per-slot bounds to a raycast object.
     *
     * @param raycastObject - Temporary object to configure.
     * @param index - Geometry slot index whose bounds are copied.
     * @param start - Draw-range start offset within the packed buffer.
     * @param count - Draw-range length.
     */
    _setRaycastObjectInfo(i, n, r, s) {
      const a = this;
      a.getBoundingBoxAt(n, this._box), a.getBoundingSphereAt(n, this._sphere), Dn(i, r, s, this._box, this._sphere);
    }
    /**
     * Clears temporary raycast bindings after a sub-pass completes.
     *
     * @param raycastObject - Temporary object to reset.
     */
    _resetRaycastObjectInfo(i) {
      Pn(i);
    }
    /**
     * Performs ray intersection for one geometry slot.
     *
     * Skips inactive or invisible slots. When `bboxIntersectionCheck` is set on
     * the slot, tests against the world-space bounding box only; otherwise
     * delegates to the underlying THREE.js primitive raycast on the sub-range.
     *
     * Subclasses such as {@link AcTrBatchedLine} may override to add fallback logic.
     *
     * @param geometryId - Slot index to test.
     * @param raycaster - Configured THREE.js raycaster.
     * @param intersects - Output array populated with intersection records.
     */
    _intersectWith(i, n, r) {
      const s = this._geometryInfo[i];
      if (J(s.flags))
        if (s.bboxIntersectionCheck) {
          if (this.getBoundingBoxAt(i, this._box), this._box.applyMatrix4(this.matrixWorld), n.ray.intersectBox(this._box, this._vector)) {
            const a = n.ray.origin.distanceTo(this._vector);
            r.push({
              distance: a,
              point: this._vector.clone(),
              object: this,
              face: null,
              faceIndex: void 0,
              uv: void 0,
              batchId: i,
              objectId: s.objectId
            });
          }
        } else {
          const { start: a, count: c } = e.getDrawRange(this, s);
          this._setRaycastObjectInfo(
            this._raycastObject,
            i,
            a,
            c
          ), this._raycastObject.raycast(n, this._batchIntersects);
          for (let l = 0, u = this._typedBatchIntersects.length; l < u; l++) {
            const d = this._typedBatchIntersects[l];
            d.object = this, d.batchId = i, d.objectId = s.objectId, r.push(d);
          }
          this._batchIntersects.length = 0;
        }
    }
  };
}
const Wt = /* @__PURE__ */ new h.Box3(), zn = /* @__PURE__ */ new h.Vector3(), Rn = Ue(
  h.LineSegments,
  {
    typeName: "AcTrBatchedLine",
    createObject: () => new h.LineSegments(),
    getDrawRange: (o, e) => o.geometry.index != null ? { start: e.indexStart, count: e.indexCount } : { start: e.vertexStart, count: e.vertexCount }
  }
), me = class me extends Rn {
  /**
   * Creates a new line batch with preallocated buffer capacities.
   *
   * @param maxVertexCount - Initial vertex capacity; defaults to `1000`.
   * @param maxIndexCount - Initial index capacity; defaults to `maxVertexCount * 2`.
   * @param material - Optional shared material for all sub-geometries in this batch.
   */
  constructor(e = 1e3, t = e * 2, i) {
    super(new h.BufferGeometry(), i), this._nextIndexStart = 0, this._nextVertexStart = 0, this._geometryInitialized = !1, this.frustumCulled = !1, this._maxVertexCount = e, this._maxIndexCount = t;
  }
  /**
   * Total number of geometry ids ever allocated in this batch.
   *
   * Includes deleted slots until {@link optimize} compacts the id space.
   *
   * @returns Current `_geometryCount` value.
   */
  get geometryCount() {
    return this._geometryCount;
  }
  /**
   * Number of unused vertex slots remaining before the next buffer resize.
   *
   * @returns Remaining vertex capacity (`maxVertexCount - nextVertexStart`).
   */
  get unusedVertexCount() {
    return this._maxVertexCount - this._nextVertexStart;
  }
  /**
   * Number of unused index entries remaining before the next buffer resize.
   *
   * @returns Remaining index capacity (`maxIndexCount - nextIndexStart`).
   */
  get unusedIndexCount() {
    return this._maxIndexCount - this._nextIndexStart;
  }
  /** World-space origin used when rebasing packed vertex data, if established. */
  get origin() {
    return this._origin;
  }
  /**
   * Allocates packed attribute/index buffers on first geometry insertion.
   *
   * @param reference - First (or representative) geometry defining batch layout.
   */
  _initializeGeometry(e) {
    this._geometryInitialized === !1 && (bt(
      this.geometry,
      e,
      this._maxVertexCount,
      this._maxIndexCount
    ), this._geometryInitialized = !0);
  }
  /**
   * Ensures the incoming geometry matches the batch attribute/index contract.
   *
   * @param geometry - Candidate geometry to append or update.
   * @throws {Error} When layout is incompatible with the existing batch.
   */
  _validateGeometry(e) {
    _t(this.geometry, e, "AcTrBatchedLine", !0);
  }
  /**
   * Grows vertex and/or index buffer capacity when the next append would overflow.
   *
   * @param geometry - Incoming geometry whose counts drive the growth calculation.
   */
  _resizeSpaceIfNeeded(e) {
    const t = e.getIndex(), i = t == null ? this._maxIndexCount : se({
      currentMaxCount: this._maxIndexCount,
      nextStart: this._nextIndexStart,
      requiredCount: t.count,
      growthFactor: me.GROWTH_FACTOR
    }), n = e.getAttribute("position"), r = n == null ? this._maxVertexCount : se({
      currentMaxCount: this._maxVertexCount,
      nextStart: this._nextVertexStart,
      requiredCount: n.count,
      growthFactor: me.GROWTH_FACTOR
    });
    (i > this._maxIndexCount || r > this._maxVertexCount) && this.setGeometrySize(r, i);
  }
  /**
   * Clears all packed geometry ranges and resets internal cursor state.
   *
   * Disposes GPU buffers, clears geometry-info records, resets the batch origin
   * and world position, and marks buffers as uninitialized for the next insert.
   */
  reset() {
    this.boundingBox = null, this.boundingSphere = null, this._geometryInfo = [], this._availableGeometryIds = [], this._nextIndexStart = 0, this._nextVertexStart = 0, this._geometryCount = 0, this._geometryInfo.length = 0, this._origin = void 0, this.position.set(0, 0, 0), this._geometryInitialized = !1, this.geometry.dispose();
  }
  /**
   * Returns per-geometry user metadata for all allocated slots.
   *
   * Used when rebuilding point-symbol line geometry after a display-mode change.
   *
   * @returns Array of {@link AcTrBatchGeometryUserData} extracted from geometry-info records.
   */
  getUserData() {
    const e = [];
    return this._geometryInfo.forEach((i) => {
      e.push({
        position: i.position,
        objectId: i.objectId,
        bboxIntersectionCheck: i.bboxIntersectionCheck
      });
    }), e;
  }
  /**
   * Rebuilds point-symbol batched line geometry for a new point display mode.
   *
   * Backs up entity metadata via {@link getUserData}, clears the batch with
   * {@link reset}, then recreates line geometries from stored point positions
   * using {@link AcTrPointSymbolCreator}.
   *
   * @param displayMode - Point style mode passed to the symbol creator.
   */
  resetGeometry(e) {
    const t = this.getUserData();
    this.reset();
    const i = K.instance;
    t.forEach((n) => {
      if (n.position) {
        const r = i.create(e);
        if (r.line) {
          const s = new h.Vector3(
            n.position.x,
            n.position.y,
            n.position.z ?? 0
          ), a = this.addGeometry(
            r.line,
            -1,
            -1,
            s
          );
          this.setGeometryInfo(a, n);
        }
      }
    });
  }
  /**
   * Appends one line geometry into the packed vertex/index buffers.
   *
   * Rebases vertices to the batch origin, reserves a geometry id, and copies
   * attribute/index data into the shared buffers.
   *
   * @param geometry - Source line geometry to pack. Mutated in place (rebase).
   * @param reservedVertexCount - Reserved vertex span for in-place updates; `-1` uses actual count.
   * @param reservedIndexCount - Reserved index span for in-place updates; `-1` uses actual count.
   * @param worldOffset - World-space offset applied before rebasing to the batch origin.
   * @returns The assigned geometry id for subsequent updates and metadata binding.
   * @throws {Error} When reserved space exceeds buffer capacity or layout is incompatible.
   */
  addGeometry(e, t = -1, i = -1, n = new h.Vector3()) {
    this.rebaseGeometryInPlace(e, n), this._initializeGeometry(e), this._validateGeometry(e), this._resizeSpaceIfNeeded(e);
    const r = e.getAttribute("position").count, s = e.getIndex(), a = {
      // geometry information
      vertexStart: this._nextVertexStart,
      vertexCount: -1,
      reservedVertexCount: re(
        t,
        r
      ),
      indexStart: s ? this._nextIndexStart : -1,
      indexCount: -1,
      reservedIndexCount: s ? re(i, s.count) : 0,
      // state
      ...Ve()
    };
    Oe({
      typeName: "AcTrBatchedLine",
      maxVertexCount: this._maxVertexCount,
      vertexStart: a.vertexStart,
      reservedVertexCount: a.reservedVertexCount,
      maxIndexCount: this._maxIndexCount,
      indexStart: a.indexStart,
      reservedIndexCount: a.reservedIndexCount
    });
    const { geometryId: c, geometryCount: l } = Ne(
      this._availableGeometryIds,
      this._geometryInfo,
      this._geometryCount,
      a
    );
    return this._geometryCount = l, this.setGeometryAt(c, e), this._nextIndexStart = a.indexStart + a.reservedIndexCount, this._nextVertexStart = a.vertexStart + a.reservedVertexCount, this._syncDrawRange(), c;
  }
  /**
   * Rebases geometry vertex positions into the batch's local coordinate frame.
   *
   * @param geometry - Geometry whose `position` attribute is mutated in place.
   * @param worldOffset - World-space placement offset for the geometry.
   */
  rebaseGeometryInPlace(e, t) {
    const i = e.getAttribute("position");
    if (!i) return;
    if (!this._origin) {
      x.safeComputeBoundingBox(e);
      const s = e.boundingBox ? e.boundingBox.getCenter(new h.Vector3()) : new h.Vector3();
      this._origin = s.add(t.clone()), this.position.copy(this._origin);
    }
    const n = this._origin;
    if (!n) return;
    const r = i.array;
    if (r instanceof Float32Array) {
      for (let s = 0; s < r.length; s += 3)
        r[s] = r[s] + t.x - n.x, r[s + 1] = r[s + 1] + t.y - n.y, r[s + 2] = r[s + 2] + t.z - n.z;
      i.needsUpdate = !0;
      return;
    }
    for (let s = 0; s < i.count; s++)
      i.setXYZ(
        s,
        i.getX(s) + t.x - n.x,
        i.getY(s) + t.y - n.y,
        i.getZ(s) + t.z - n.z
      );
    i.needsUpdate = !0;
  }
  /**
   * Assigns entity metadata for one packed geometry id.
   *
   * Copies optional point `position` in addition to object id and bbox hit-test flag.
   *
   * @param geometryId - Target slot index returned by {@link addGeometry}.
   * @param userData - Entity metadata including optional source point position.
   * @throws {Error} When `geometryId` is out of range.
   */
  setGeometryInfo(e, t) {
    if (e >= this._geometryCount)
      throw new Error("AcTrBatchedLine: Maximum geometry count reached.");
    const i = this._geometryInfo[e], n = t.position;
    n && (i.position = { ...n }), i.objectId = t.objectId, i.bboxIntersectionCheck = t.bboxIntersectionCheck;
  }
  /**
   * Rewrites geometry payload for one existing packed geometry id.
   *
   * @param geometryId - Target slot index.
   * @param geometry - New geometry payload to copy into the packed buffers.
   * @returns The same `geometryId` for chaining.
   * @throws {Error} When the id is out of range, layout is incompatible, or
   *   the source exceeds reserved capacity.
   */
  setGeometryAt(e, t) {
    if (e >= this._geometryCount)
      throw new Error("AcTrBatchedLine: Maximum geometry count reached.");
    this._validateGeometry(t);
    const i = this.geometry, n = this._geometryInfo[e];
    return wt(
      n,
      i,
      t,
      "AcTrBatchedLine",
      e
    ), e;
  }
  /**
   * Compacts active geometry ranges to reclaim gaps left by deletions.
   *
   * Unlike {@link AcTrBatchedMesh.optimize}, advances cursors by **reserved**
   * spans so in-place updates retain their preallocated slot sizes.
   *
   * @returns This instance for chaining.
   */
  optimize() {
    const e = this.geometry, t = e.index !== null, i = e.attributes, n = e.index;
    let r = 0, s = 0;
    const a = this._geometryInfo.map((c, l) => ({ info: c, id: l })).filter((c) => P(c.info.flags)).sort((c, l) => c.info.vertexStart - l.info.vertexStart);
    for (const { info: c } of a) {
      const l = c.vertexCount, u = t ? c.indexCount : 0, d = c.vertexStart, f = r, g = f - d;
      if (g !== 0 && l > 0)
        for (const m in i) {
          const p = i[m], { array: y, itemSize: b } = p;
          y.copyWithin(
            f * b,
            d * b,
            (d + l) * b
          ), p.addUpdateRange(f * b, l * b), p.needsUpdate = !0;
        }
      if (t && n && u > 0) {
        const m = c.indexStart, p = s, y = n.array;
        if (g !== 0)
          for (let b = m; b < m + u; b++)
            y[b] += g;
        m !== p && y.copyWithin(
          p,
          m,
          m + u
        ), n.addUpdateRange(p, u), n.needsUpdate = !0, c.indexStart = p;
      }
      c.vertexStart = f, r += c.reservedVertexCount, s += c.reservedIndexCount;
    }
    if (t && n) {
      const c = n.array;
      for (let l = s; l < c.length; l++)
        c[l] = 0;
      n.needsUpdate = !0;
    }
    return t ? e.setDrawRange(0, s) : e.setDrawRange(0, r), this._nextVertexStart = r, this._nextIndexStart = s, this._syncDrawRange(), this._availableGeometryIds.length = 0, Ge(e, this._geometryInfo), this;
  }
  /**
   * Returns cached axis-aligned bounds for one geometry id.
   *
   * @param geometryId - Slot index to query.
   * @param target - Reusable {@link THREE.Box3} that receives the result.
   * @returns `target` when the id is valid, otherwise `null`.
   */
  getBoundingBoxAt(e, t) {
    if (e >= this._geometryCount)
      return null;
    const i = this.geometry, n = this._geometryInfo[e];
    if (n.boundingBox === null) {
      const r = new h.Box3(), s = i.index, a = i.attributes.position, { start: c, count: l } = s != null ? { start: n.indexStart, count: n.indexCount } : { start: n.vertexStart, count: n.vertexCount };
      for (let u = c, d = c + l; u < d; u++) {
        let f = u;
        s && (f = s.getX(f)), r.expandByPoint(zn.fromBufferAttribute(a, f));
      }
      n.boundingBox = r;
    }
    return t.copy(n.boundingBox), t;
  }
  /**
   * Returns cached bounding sphere for one geometry id.
   *
   * @param geometryId - Slot index to query.
   * @param target - Reusable {@link THREE.Sphere} that receives the result.
   * @returns `target` when the id is valid, otherwise `null`.
   */
  getBoundingSphereAt(e, t) {
    return e >= this._geometryCount ? null : (this.getBoundingBoxAt(e, Wt), Wt.getBoundingSphere(t), t);
  }
  /**
   * Returns the geometry-info record for one slot after validation.
   *
   * @param geometryId - Slot index to query.
   * @returns The internal {@link AcTrBatchedGeometryInfo} record.
   * @throws {Error} When the id is invalid or the slot has been deleted.
   */
  getGeometryAt(e) {
    return this.validateGeometryId(e), this._geometryInfo[e];
  }
  /**
   * Resizes packed geometry buffers while preserving existing data.
   *
   * @param maxVertexCount - New vertex capacity.
   * @param maxIndexCount - New index capacity.
   */
  setGeometrySize(e, t) {
    const i = this.geometry;
    i.dispose(), this._maxVertexCount = e, this._maxIndexCount = t, this._geometryInitialized && (this._geometryInitialized = !1, this.geometry = new h.BufferGeometry(), this._initializeGeometry(i));
    const n = this.geometry;
    i.index && te(i.index.array, n.index.array);
    for (const r in i.attributes)
      te(
        i.attributes[r].array,
        n.attributes[r].array
      );
    this._syncDrawRange();
  }
  /**
   * Creates a standalone line object for one batched sub-geometry.
   *
   * Overrides the mixin implementation to copy the batch world position so
   * isolated line views align with rebased vertex data.
   *
   * @param batchId - Geometry slot index.
   * @returns A {@link THREE.LineSegments} view of the sub-geometry.
   */
  getObjectAt(e) {
    const t = super.getObjectAt(e);
    return t.position.copy(this.position), t;
  }
  /**
   * Configures a temporary raycast object with the batch world position.
   *
   * Ensures line ray tests occur in the same coordinate frame as rebased vertices.
   *
   * @param raycastObject - Temporary object prepared for raycasting.
   */
  _initializeRaycastObject(e) {
    super._initializeRaycastObject(e), e.position.copy(this.position), e.updateMatrixWorld(!0);
  }
  /**
   * Keeps `geometry.drawRange` in sync with the packed active data extent.
   */
  _syncDrawRange() {
    const e = this.geometry;
    e.index ? e.setDrawRange(0, this._nextIndexStart) : e.setDrawRange(0, this._nextVertexStart);
  }
  /**
   * Deep-copies batched line state from another instance.
   *
   * @param source - Batch instance to copy from.
   * @returns This instance for chaining.
   */
  copy(e) {
    var t;
    return super.copy(e), this.geometry = e.geometry.clone(), this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this._geometryInfo = e._geometryInfo.map((i) => ({
      ...i,
      boundingBox: i.boundingBox !== null ? i.boundingBox.clone() : null
    })), this._maxVertexCount = e._maxVertexCount, this._maxIndexCount = e._maxIndexCount, this._geometryInitialized = e._geometryInitialized, this._geometryCount = e._geometryCount, this._origin = (t = e._origin) == null ? void 0 : t.clone(), this;
  }
};
me.GROWTH_FACTOR = 1.25;
let Fe = me;
const ce = /* @__PURE__ */ new h.Box3(), Me = /* @__PURE__ */ new h.Vector3(), kn = /* @__PURE__ */ new h.Vector3(), Ht = /* @__PURE__ */ new h.Vector3(), $t = /* @__PURE__ */ new h.Vector3(), jt = /* @__PURE__ */ new h.Vector3(), Xt = /* @__PURE__ */ new h.Vector3(), le = [], j = /* @__PURE__ */ new O(
  new V()
), Gn = Ue(O, {
  typeName: "AcTrBatchedLine2",
  createObject: () => new O(new V()),
  getDrawRange: (o, e) => ({
    start: e.vertexStart,
    count: e.vertexCount
  })
}), ze = class ze extends Gn {
  constructor(e = 1e3, t) {
    super(new V(), t), this._nextSegmentStart = 0, this._geometryInitialized = !1, this.frustumCulled = !1, this._maxSegmentCount = e;
  }
  get geometryCount() {
    return this._geometryCount;
  }
  get unusedSegmentCount() {
    return this._maxSegmentCount - this._nextSegmentStart;
  }
  /** World-space origin used when rebasing packed segment data, if established. */
  get origin() {
    return this._origin;
  }
  _initializeGeometry(e) {
    this._geometryInitialized || (this.geometry.setPositions(
      new Float32Array(this._maxSegmentCount * 6)
    ), xt(this.geometry, this._maxSegmentCount), this._copyStaticAttributes(e), this._geometryInitialized = !0);
  }
  _copyStaticAttributes(e, t = this.geometry) {
    const i = t, n = e.getIndex();
    n && i.setIndex(n.clone());
    for (const r in e.attributes)
      r === "instanceStart" || r === "instanceEnd" || r === "slotId" || i.setAttribute(r, e.getAttribute(r).clone());
  }
  _validateGeometry(e) {
    const t = e.getAttribute("instanceStart"), i = e.getAttribute("instanceEnd");
    if (!t || !i)
      throw new Error(
        'AcTrBatchedLine2: Geometry must have "instanceStart" and "instanceEnd" attributes.'
      );
    if (t.itemSize !== 3 || i.itemSize !== 3 || t.count !== i.count)
      throw new Error(
        "AcTrBatchedLine2: Invalid line segment attributes. Expected matching vec3 instanceStart/instanceEnd."
      );
  }
  _resizeSpaceIfNeeded(e) {
    const t = e.getAttribute("instanceStart").count, i = se({
      currentMaxCount: this._maxSegmentCount,
      nextStart: this._nextSegmentStart,
      requiredCount: t,
      growthFactor: ze.GROWTH_FACTOR
    });
    i > this._maxSegmentCount && this.setGeometrySize(i);
  }
  /**
   * Resets batched state and releases current geometry buffers.
   */
  reset() {
    this.boundingBox = null, this.boundingSphere = null, this._geometryInfo = [], this._availableGeometryIds = [], this._nextSegmentStart = 0, this._geometryCount = 0, this._origin = void 0, this.position.set(0, 0, 0), this._geometryInitialized = !1, this.geometry.dispose();
  }
  /**
   * Appends one source line-segment geometry into the packed segment buffer.
   */
  addGeometry(e, t = -1, i = new h.Vector3()) {
    this.rebaseGeometryInPlace(e, i), this._initializeGeometry(e), this._validateGeometry(e), this._resizeSpaceIfNeeded(e);
    const n = e.getAttribute("instanceStart").count, r = {
      vertexStart: this._nextSegmentStart,
      vertexCount: -1,
      reservedVertexCount: re(
        t,
        n
      ),
      ...Ve()
    };
    Oe({
      typeName: "AcTrBatchedLine2",
      maxVertexCount: this._maxSegmentCount,
      vertexStart: r.vertexStart,
      reservedVertexCount: r.reservedVertexCount
    });
    const { geometryId: s, geometryCount: a } = Ne(
      this._availableGeometryIds,
      this._geometryInfo,
      this._geometryCount,
      r
    );
    return this._geometryCount = a, this.setGeometryAt(s, e), this._nextSegmentStart = r.vertexStart + r.reservedVertexCount, this._syncDrawRange(), s;
  }
  rebaseGeometryInPlace(e, t) {
    const i = e.getAttribute("instanceStart"), n = e.getAttribute("instanceEnd");
    if (!i || !n)
      return;
    if (!this._origin) {
      x.safeComputeBoundingBox(e);
      const s = e.boundingBox ? e.boundingBox.getCenter(new h.Vector3()) : new h.Vector3();
      this._origin = s.add(t.clone()), this.position.copy(this._origin);
    }
    const r = this._origin;
    if (r) {
      for (let s = 0; s < i.count; s++)
        i.setXYZ(
          s,
          i.getX(s) + t.x - r.x,
          i.getY(s) + t.y - r.y,
          i.getZ(s) + t.z - r.z
        ), n.setXYZ(
          s,
          n.getX(s) + t.x - r.x,
          n.getY(s) + t.y - r.y,
          n.getZ(s) + t.z - r.z
        );
      i.needsUpdate = !0, n.needsUpdate = !0;
    }
  }
  /**
   * Assigns entity metadata for a packed geometry id.
   */
  setGeometryInfo(e, t) {
    if (e >= this._geometryCount)
      throw new Error("AcTrBatchedLine2: Maximum geometry count reached.");
    const i = this._geometryInfo[e];
    i.objectId = t.objectId, i.bboxIntersectionCheck = t.bboxIntersectionCheck;
  }
  /**
   * Rewrites segment data for an existing packed geometry id.
   */
  setGeometryAt(e, t) {
    if (e >= this._geometryCount)
      throw new Error("AcTrBatchedLine2: Maximum geometry count reached.");
    this._validateGeometry(t);
    const i = this._geometryInfo[e], n = t.getAttribute("instanceStart").count;
    if (n > i.reservedVertexCount)
      throw new Error(
        "AcTrBatchedLine2: Reserved space not large enough for provided geometry."
      );
    const r = this.geometry.getAttribute("instanceStart"), s = this.geometry.getAttribute("instanceEnd"), a = t.getAttribute("instanceStart"), c = t.getAttribute("instanceEnd"), l = i.vertexStart;
    nt(a, r, l), nt(c, s, l);
    for (let u = n, d = i.reservedVertexCount; u < d; u++) {
      const f = l + u;
      for (let g = 0; g < 3; g++)
        r.setComponent(f, g, 0), s.setComponent(f, g, 0);
    }
    return r.needsUpdate = !0, s.needsUpdate = !0, i.vertexCount = n, i.boundingBox = null, Ci(
      this.geometry,
      l,
      i.reservedVertexCount,
      e
    ), e;
  }
  /**
   * Compacts active segment ranges to remove holes left by deletions.
   */
  optimize() {
    const e = this._getPackedSegmentArray();
    let t = 0;
    const i = this._geometryInfo.map((s, a) => ({ info: s, id: a })).filter((s) => P(s.info.flags)).sort((s, a) => s.info.vertexStart - a.info.vertexStart);
    for (const { info: s } of i) {
      const a = s.vertexStart, c = s.reservedVertexCount;
      if (a !== t) {
        e.copyWithin(
          t * 6,
          a * 6,
          (a + c) * 6
        );
        const l = this.geometry.getAttribute("slotId");
        l && (l.array.copyWithin(
          t,
          a,
          a + c
        ), l.addUpdateRange(t, c), l.needsUpdate = !0);
      }
      s.vertexStart = t, t += c;
    }
    for (let s = t * 6, a = e.length; s < a; s++)
      e[s] = 0;
    this._nextSegmentStart = t, this._syncDrawRange(), this._availableGeometryIds.length = 0;
    const n = this.geometry.getAttribute("instanceStart"), r = this.geometry.getAttribute("instanceEnd");
    return n.needsUpdate = !0, r.needsUpdate = !0, Ge(this.geometry, this._geometryInfo), this;
  }
  /**
   * Returns cached per-geometry bounds, computing lazily when missing.
   */
  getBoundingBoxAt(e, t) {
    if (e >= this._geometryCount)
      return null;
    const i = this._geometryInfo[e];
    if (i.boundingBox === null) {
      const n = new h.Box3(), r = this.geometry.getAttribute("instanceStart"), s = this.geometry.getAttribute("instanceEnd");
      for (let a = i.vertexStart, c = i.vertexStart + i.vertexCount; a < c; a++)
        n.expandByPoint(Me.fromBufferAttribute(r, a)), n.expandByPoint(kn.fromBufferAttribute(s, a));
      i.boundingBox = n;
    }
    return t.copy(i.boundingBox), t;
  }
  /**
   * Returns per-geometry bounding sphere derived from cached bounding box.
   */
  getBoundingSphereAt(e, t) {
    return e >= this._geometryCount ? null : (this.getBoundingBoxAt(e, ce), ce.getBoundingSphere(t), t);
  }
  getGeometryAt(e) {
    return this.validateGeometryId(e), this._geometryInfo[e];
  }
  /**
   * Resizes packed segment capacity while preserving existing segment data.
   */
  setGeometrySize(e) {
    const t = this.geometry, i = this._getPackedSegmentArray();
    this._maxSegmentCount = e, this.geometry = new V(), this.geometry.setPositions(
      new Float32Array(e * 6)
    );
    const n = this._getPackedSegmentArray();
    te(i, n), this._copyStaticAttributes(t), this._geometryInitialized = !0, this._syncDrawRange(), t.dispose();
  }
  /**
   * Builds a standalone `LineSegments2` object for one packed geometry id.
   */
  getObjectAt(e) {
    const t = this._geometryInfo[e], i = this._createSubGeometry(
      t.vertexStart,
      t.vertexCount,
      !0
    ), n = new O(i, this.material);
    return n.position.copy(this.position), n.updateMatrix(), n.updateMatrixWorld(!0), this.getBoundingBoxAt(
      e,
      n.geometry.boundingBox ?? new h.Box3()
    ), this.getBoundingSphereAt(
      e,
      n.geometry.boundingSphere ?? new h.Sphere()
    ), n;
  }
  /**
   * Raycasts one packed geometry id.
   */
  intersectWith(e, t, i) {
    this._intersectWith(e, t, i);
  }
  /**
   * Raycasts all packed geometry ids.
   */
  raycast(e, t) {
    for (let i = 0, n = this._geometryInfo.length; i < n; i++)
      this._intersectWith(i, e, t);
  }
  /**
   * Deep-copies packed geometry state and bounds.
   */
  copy(e) {
    var t;
    return super.copy(e), this.geometry = e.geometry.clone(), this.boundingBox = e.boundingBox ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere ? e.boundingSphere.clone() : null, this._geometryInfo = e._geometryInfo.map((i) => ({
      ...i,
      boundingBox: i.boundingBox ? i.boundingBox.clone() : null
    })), this._maxSegmentCount = e._maxSegmentCount, this._geometryCount = e._geometryCount, this._nextSegmentStart = e._nextSegmentStart, this._geometryInitialized = e._geometryInitialized, this._origin = (t = e._origin) == null ? void 0 : t.clone(), this;
  }
  /**
   * Disposes packed geometry resources.
   */
  dispose() {
    return this.geometry.dispose(), this;
  }
  /**
   * Internal raycast implementation for one packed geometry id.
   */
  _intersectWith(e, t, i) {
    const n = this._geometryInfo[e];
    if (!J(n.flags))
      return;
    if (n.bboxIntersectionCheck) {
      if (this.getBoundingBoxAt(e, ce), ce.applyMatrix4(this.matrixWorld), t.ray.intersectBox(ce, Me)) {
        const s = t.ray.origin.distanceTo(Me);
        i.push({
          distance: s,
          point: Me.clone(),
          object: this,
          face: null,
          faceIndex: void 0,
          uv: void 0,
          batchId: e,
          objectId: n.objectId
        });
      }
      return;
    }
    const r = this._createSubGeometry(
      n.vertexStart,
      n.vertexCount,
      !1
    );
    if (j.geometry = r, j.material = this.material, j.position.copy(this.position), j.quaternion.copy(this.quaternion), j.scale.copy(this.scale), j.updateMatrix(), j.updateMatrixWorld(!0), j.raycast(t, le), le.length === 0) {
      this._intersectSegmentsWithLineThreshold(
        r,
        // Use the batch world matrix (includes ancestors). `_raycastObject` is
        // detached and only mirrors local TRS, so its matrixWorld is wrong when
        // the batch sits under a transformed parent.
        this.matrixWorld,
        t,
        e,
        n.objectId,
        i
      ), r.dispose();
      return;
    }
    for (let s = 0, a = le.length; s < a; s++) {
      const c = le[s];
      c.batchId = e, c.objectId = n.objectId, c.object = this, i.push(c);
    }
    le.length = 0, r.dispose();
  }
  /**
   * Picks against packed segments using `raycaster.params.Line.threshold` (WCS).
   *
   * Used when {@link LineSegments2.raycast} misses because it only considers
   * pixel linewidth. Matches {@link THREE.Line} segment-distance semantics so
   * clicks inside a hollow shape's bounding box do not count as hits.
   */
  _intersectSegmentsWithLineThreshold(e, t, i, n, r, s) {
    var f;
    const a = ((f = i.params.Line) == null ? void 0 : f.threshold) ?? 0;
    if (!(a > 0))
      return;
    const c = e.getAttribute("instanceStart"), l = e.getAttribute("instanceEnd");
    if (!c || !l)
      return;
    const u = a * a, d = s;
    for (let g = 0, m = c.count; g < m; g++) {
      if (Ht.fromBufferAttribute(c, g).applyMatrix4(t), $t.fromBufferAttribute(l, g).applyMatrix4(t), i.ray.distanceSqToSegment(
        Ht,
        $t,
        jt,
        Xt
      ) > u)
        continue;
      const y = i.ray.origin.distanceTo(jt);
      y < i.near || y > i.far || d.push({
        distance: y,
        point: Xt.clone(),
        object: this,
        face: null,
        faceIndex: g,
        uv: void 0,
        batchId: n,
        objectId: r
      });
    }
  }
  /**
   * Creates a temporary sub-geometry view/copy for raycast/highlight purposes.
   */
  _createSubGeometry(e, t, i) {
    const n = this._getPackedSegmentArray(), r = i ? n.slice(e * 6, (e + t) * 6) : n.subarray(e * 6, (e + t) * 6), s = new V();
    return s.setPositions(r), this._copyStaticAttributes(this.geometry, s), s;
  }
  /**
   * Returns packed segment array `[sx,sy,sz, ex,ey,ez, ...]`.
   */
  _getPackedSegmentArray() {
    var r;
    const e = this.geometry.getAttribute("instanceStart");
    if ("data" in e && ((r = e.data) != null && r.array))
      return e.data.array;
    const t = this.geometry.getAttribute("instanceEnd"), i = e.count, n = new Float32Array(i * 6);
    for (let s = 0, a = 0; s < i; s++)
      n[a++] = e.getComponent(s, 0), n[a++] = e.getComponent(s, 1), n[a++] = e.getComponent(s, 2), n[a++] = t.getComponent(s, 0), n[a++] = t.getComponent(s, 1), n[a++] = t.getComponent(s, 2);
    return n;
  }
  /**
   * Synchronizes rendered instance count with active packed segment range.
   */
  _syncDrawRange() {
    this.geometry.instanceCount = this._nextSegmentStart;
  }
};
ze.GROWTH_FACTOR = 1.25;
let fe = ze;
const Yt = /* @__PURE__ */ new h.Box3(), Nn = /* @__PURE__ */ new h.Vector3(), Vn = Ue(
  h.Mesh,
  {
    typeName: "AcTrBatchedMesh",
    createObject: () => new h.Mesh(),
    getDrawRange: (o, e) => o.geometry.index != null ? { start: e.indexStart, count: e.indexCount } : { start: e.vertexStart, count: e.vertexCount }
  }
), pe = class pe extends Vn {
  /**
   * Creates a new mesh batch with preallocated buffer capacities.
   *
   * @param maxVertexCount - Initial vertex capacity; defaults to `1000`.
   * @param maxIndexCount - Initial index capacity; defaults to `maxVertexCount * 2`.
   * @param material - Optional shared material for all sub-geometries in this batch.
   */
  constructor(e = 1e3, t = e * 2, i) {
    super(new h.BufferGeometry(), i), this._nextIndexStart = 0, this._nextVertexStart = 0, this._geometryInitialized = !1, this.frustumCulled = !1, this._maxVertexCount = e, this._maxIndexCount = t;
  }
  /**
   * Number of unused vertex slots remaining before the next buffer resize.
   *
   * @returns Remaining vertex capacity (`maxVertexCount - nextVertexStart`).
   */
  get unusedVertexCount() {
    return this._maxVertexCount - this._nextVertexStart;
  }
  /**
   * Number of unused index entries remaining before the next buffer resize.
   *
   * @returns Remaining index capacity (`maxIndexCount - nextIndexStart`).
   */
  get unusedIndexCount() {
    return this._maxIndexCount - this._nextIndexStart;
  }
  /** World-space origin used when rebasing packed vertex data, if established. */
  get origin() {
    return this._origin;
  }
  /**
   * Allocates packed attribute/index buffers on first geometry insertion.
   *
   * Uses the incoming geometry as a layout reference for attribute names and types.
   *
   * @param reference - First (or representative) geometry defining batch layout.
   */
  _initializeGeometry(e) {
    this._geometryInitialized === !1 && (bt(
      this.geometry,
      e,
      this._maxVertexCount,
      this._maxIndexCount
    ), this._geometryInitialized = !0);
  }
  /**
   * Ensures the incoming geometry matches the batch attribute/index contract.
   *
   * @param geometry - Candidate geometry to append or update.
   * @throws {Error} When layout is incompatible with the existing batch.
   */
  _validateGeometry(e) {
    _t(this.geometry, e, "AcTrBatchedMesh", !0);
  }
  /**
   * Grows vertex and/or index buffer capacity when the next append would overflow.
   *
   * Applies {@link AcTrBatchedMesh.GROWTH_FACTOR} via {@link growCapacityIfNeeded}.
   *
   * @param geometry - Incoming geometry whose counts drive the growth calculation.
   */
  _resizeSpaceIfNeeded(e) {
    const t = e.getIndex(), i = t == null ? this._maxIndexCount : se({
      currentMaxCount: this._maxIndexCount,
      nextStart: this._nextIndexStart,
      requiredCount: t.count,
      growthFactor: pe.GROWTH_FACTOR
    }), n = e.getAttribute("position"), r = n == null ? this._maxVertexCount : se({
      currentMaxCount: this._maxVertexCount,
      nextStart: this._nextVertexStart,
      requiredCount: n.count,
      growthFactor: pe.GROWTH_FACTOR
    });
    (i > this._maxIndexCount || r > this._maxVertexCount) && this.setGeometrySize(r, i);
  }
  /**
   * Appends one mesh geometry into the packed vertex/index buffers.
   *
   * Rebases vertex positions relative to the batch origin, strips `uv` and
   * `normal` attributes to save memory, reserves a geometry id, and copies
   * attribute/index data into the shared buffers.
   *
   * @param geometry - Source mesh geometry to pack. Mutated in place (rebase, attribute removal).
   * @param reservedVertexCount - Reserved vertex span for in-place updates; `-1` uses actual count.
   * @param reservedIndexCount - Reserved index span for in-place updates; `-1` uses actual count.
   * @param worldOffset - World-space offset applied before rebasing to the batch origin.
   * @returns The assigned geometry id for subsequent updates and metadata binding.
   * @throws {Error} When reserved space exceeds buffer capacity or layout is incompatible.
   */
  addGeometry(e, t = -1, i = -1, n = new h.Vector3()) {
    this.rebaseGeometryInPlace(e, n), e.hasAttribute("uv") && e.deleteAttribute("uv"), e.hasAttribute("normal") && e.deleteAttribute("normal"), this._initializeGeometry(e), this._validateGeometry(e), this._resizeSpaceIfNeeded(e);
    const r = e.getAttribute("position").count, s = e.getIndex(), a = {
      // geometry information
      vertexStart: this._nextVertexStart,
      vertexCount: -1,
      reservedVertexCount: re(
        t,
        r
      ),
      indexStart: s ? this._nextIndexStart : -1,
      indexCount: -1,
      reservedIndexCount: s ? re(i, s.count) : 0,
      // state
      ...Ve()
    };
    Oe({
      typeName: "AcTrBatchedMesh",
      maxVertexCount: this._maxVertexCount,
      vertexStart: a.vertexStart,
      reservedVertexCount: a.reservedVertexCount,
      maxIndexCount: this._maxIndexCount,
      indexStart: a.indexStart,
      reservedIndexCount: a.reservedIndexCount
    });
    const { geometryId: c, geometryCount: l } = Ne(
      this._availableGeometryIds,
      this._geometryInfo,
      this._geometryCount,
      a
    );
    return this._geometryCount = l, this.setGeometryAt(c, e), this._nextIndexStart = a.indexStart + a.reservedIndexCount, this._nextVertexStart = a.vertexStart + a.reservedVertexCount, this._syncDrawRange(), c;
  }
  /**
   * Rebases geometry vertex positions into the batch's local coordinate frame.
   *
   * On the first call, establishes `_origin` from the geometry bounding-box
   * center plus `worldOffset` and sets the batch object's world position.
   * Subsequent vertices are translated by `worldOffset - origin`.
   *
   * @param geometry - Geometry whose `position` attribute is mutated in place.
   * @param worldOffset - World-space placement offset for the geometry.
   */
  rebaseGeometryInPlace(e, t) {
    const i = e.getAttribute("position");
    if (!i)
      return;
    if (!this._origin) {
      x.safeComputeBoundingBox(e);
      const s = e.boundingBox ? e.boundingBox.getCenter(new h.Vector3()) : new h.Vector3();
      this._origin = s.add(t.clone()), this.position.copy(this._origin);
    }
    const n = this._origin;
    if (!n)
      return;
    const r = i.array;
    if (r instanceof Float32Array) {
      for (let s = 0; s < r.length; s += 3)
        r[s] = r[s] + t.x - n.x, r[s + 1] = r[s + 1] + t.y - n.y, r[s + 2] = r[s + 2] + t.z - n.z;
      i.needsUpdate = !0;
      return;
    }
    for (let s = 0; s < i.count; s++)
      i.setXYZ(
        s,
        i.getX(s) + t.x - n.x,
        i.getY(s) + t.y - n.y,
        i.getZ(s) + t.z - n.z
      );
    i.needsUpdate = !0;
  }
  /**
   * Assigns entity metadata for one packed geometry id.
   *
   * Metadata is copied into the internal geometry-info record and surfaced on
   * raycast intersections via `objectId`.
   *
   * @param geometryId - Target slot index returned by {@link addGeometry}.
   * @param userData - Entity metadata (object id, bbox-only hit test flag, etc.).
   * @throws {Error} When `geometryId` is out of range.
   */
  setGeometryInfo(e, t) {
    if (e >= this._geometryCount)
      throw new Error("AcTrBatchedMesh: Maximum geometry count reached.");
    const i = this._geometryInfo[e];
    i.objectId = t.objectId, i.bboxIntersectionCheck = t.bboxIntersectionCheck;
  }
  /**
   * Rewrites geometry payload for one existing packed geometry id.
   *
   * Source geometry must fit within the slot's originally reserved vertex/index
   * span. Cached bounds for the slot are invalidated.
   *
   * @param geometryId - Target slot index.
   * @param geometry - New geometry payload to copy into the packed buffers.
   * @returns The same `geometryId` for chaining.
   * @throws {Error} When the id is out of range, layout is incompatible, or
   *   the source exceeds reserved capacity.
   */
  setGeometryAt(e, t) {
    if (e >= this._geometryCount)
      throw new Error("AcTrBatchedMesh: Maximum geometry count reached.");
    this._validateGeometry(t);
    const i = this.geometry, n = this._geometryInfo[e];
    return wt(
      n,
      i,
      t,
      "AcTrBatchedMesh",
      e
    ), e;
  }
  /**
   * Compacts active geometry ranges to reclaim gaps left by deletions.
   *
   * Moves vertex attributes and remaps indices so active slots are contiguous
   * at the start of the packed buffers. Updates internal cursors, draw range,
   * and clears the reusable-id pool.
   *
   * @returns This instance for chaining.
   */
  optimize() {
    const e = this.geometry, t = e.index !== null, i = e.attributes, n = e.index;
    let r = 0, s = 0;
    const a = this._geometryInfo.map((c, l) => ({ info: c, i: l })).filter((c) => P(c.info.flags)).sort((c, l) => c.info.vertexStart - l.info.vertexStart);
    for (const { info: c } of a) {
      const l = c.vertexCount, u = t ? c.indexCount : 0, d = c.vertexStart, f = c.indexStart;
      if (d !== r) {
        for (const g in i) {
          const m = i[g], { array: p, itemSize: y } = m;
          p.copyWithin(
            r * y,
            d * y,
            (d + l) * y
          ), m.addUpdateRange(
            r * y,
            l * y
          ), m.needsUpdate = !0;
        }
        c.vertexStart = r;
      }
      if (t && n && f !== s) {
        const g = n.array, m = r - d;
        for (let p = 0; p < u; p++)
          g[s + p] = g[f + p] + m;
        n.addUpdateRange(s, u), n.needsUpdate = !0, c.indexStart = s;
      }
      r += l, s += u;
    }
    if (t && n) {
      const c = n.array;
      for (let l = s, u = c.length; l < u; l++)
        c[l] = 0;
      n.needsUpdate = !0;
    }
    return this._nextVertexStart = r, this._nextIndexStart = s, this._syncDrawRange(), this._availableGeometryIds.length = 0, Ge(e, this._geometryInfo), this;
  }
  /**
   * Returns cached axis-aligned bounds for one geometry id.
   *
   * Computes bounds lazily from packed buffer data on first access and caches
   * the result on the geometry-info record.
   *
   * @param geometryId - Slot index to query.
   * @param target - Reusable {@link THREE.Box3} that receives the result.
   * @returns `target` when the id is valid, otherwise `null`.
   */
  getBoundingBoxAt(e, t) {
    if (e >= this._geometryCount)
      return null;
    const i = this.geometry, n = this._geometryInfo[e];
    if (n.boundingBox === null) {
      const r = new h.Box3(), s = i.index, a = i.attributes.position, { start: c, count: l } = s != null ? { start: n.indexStart, count: n.indexCount } : { start: n.vertexStart, count: n.vertexCount };
      for (let u = c, d = c + l; u < d; u++) {
        let f = u;
        s && (f = s.getX(f)), r.expandByPoint(Nn.fromBufferAttribute(a, f));
      }
      n.boundingBox = r;
    }
    return t.copy(n.boundingBox), t;
  }
  /**
   * Returns cached bounding sphere for one geometry id.
   *
   * Derived from {@link getBoundingBoxAt} on first access.
   *
   * @param geometryId - Slot index to query.
   * @param target - Reusable {@link THREE.Sphere} that receives the result.
   * @returns `target` when the id is valid, otherwise `null`.
   */
  getBoundingSphereAt(e, t) {
    return e >= this._geometryCount ? null : (this.getBoundingBoxAt(e, Yt), Yt.getBoundingSphere(t), t);
  }
  /**
   * Resizes packed geometry buffers while preserving existing data.
   *
   * Disposes the previous {@link THREE.BufferGeometry}, allocates larger
   * attribute/index arrays, and copies existing buffer contents.
   *
   * @param maxVertexCount - New vertex capacity.
   * @param maxIndexCount - New index capacity.
   */
  setGeometrySize(e, t) {
    const i = this.geometry;
    i.dispose(), this._maxVertexCount = e, this._maxIndexCount = t, this._geometryInitialized && (this._geometryInitialized = !1, this.geometry = new h.BufferGeometry(), this._initializeGeometry(i));
    const n = this.geometry;
    i.index && te(i.index.array, n.index.array);
    for (const r in i.attributes)
      te(
        i.attributes[r].array,
        n.attributes[r].array
      );
    this._syncDrawRange();
  }
  /**
   * Keeps `geometry.drawRange` in sync with the packed active data extent.
   *
   * Uses index count when indexed, otherwise vertex count. Call after
   * `addGeometry`, `optimize`, or `setGeometrySize`.
   */
  _syncDrawRange() {
    const e = this.geometry;
    e.index ? e.setDrawRange(0, this._nextIndexStart) : e.setDrawRange(0, this._nextVertexStart);
  }
  /**
   * Deep-copies batched mesh state from another instance.
   *
   * Clones geometry, aggregate bounds, geometry-info records (including cached
   * per-slot boxes), capacity cursors, and the batch origin.
   *
   * @param source - Batch instance to copy from.
   * @returns This instance for chaining.
   */
  copy(e) {
    var t;
    return super.copy(e), this.geometry = e.geometry.clone(), this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this._geometryInfo = e._geometryInfo.map((i) => ({
      ...i,
      boundingBox: i.boundingBox !== null ? i.boundingBox.clone() : null
    })), this._maxVertexCount = e._maxVertexCount, this._maxIndexCount = e._maxIndexCount, this._geometryInitialized = e._geometryInitialized, this._geometryCount = e._geometryCount, this._origin = (t = e._origin) == null ? void 0 : t.clone(), this;
  }
};
pe.GROWTH_FACTOR = 1.25;
let Ee = pe;
const Kt = /* @__PURE__ */ new h.Box3(), On = /* @__PURE__ */ new h.Vector3(), Un = Ue(
  h.Points,
  {
    typeName: "AcTrBatchedPoint",
    createObject: () => new h.Points(),
    getDrawRange: (o, e) => ({
      start: e.vertexStart,
      count: e.vertexCount
    })
  }
), Re = class Re extends Un {
  /**
   * Creates a new point batch with preallocated vertex capacity.
   *
   * @param maxVertexCount - Initial vertex capacity; defaults to `1000`.
   * @param material - Optional shared material for all sub-geometries in this batch.
   */
  constructor(e = 1e3, t) {
    super(new h.BufferGeometry(), t), this._nextVertexStart = 0, this._geometryInitialized = !1, this.frustumCulled = !1, this._maxVertexCount = e;
  }
  /**
   * Total number of geometry ids ever allocated in this batch.
   *
   * @returns Current `_geometryCount` value.
   */
  get geometryCount() {
    return this._geometryCount;
  }
  /**
   * Number of unused vertex slots remaining before the next buffer resize.
   *
   * @returns Remaining vertex capacity (`maxVertexCount - nextVertexStart`).
   */
  get unusedVertexCount() {
    return this._maxVertexCount - this._nextVertexStart;
  }
  /** World-space origin used when rebasing packed vertex data, if established. */
  get origin() {
    return this._origin;
  }
  /**
   * Allocates packed attribute buffers on first geometry insertion.
   *
   * Point batches are non-indexed; `maxIndexCount` is passed as `null`.
   *
   * @param reference - First (or representative) geometry defining batch layout.
   */
  _initializeGeometry(e) {
    this._geometryInitialized === !1 && (bt(this.geometry, e, this._maxVertexCount, null), this._geometryInitialized = !0);
  }
  /**
   * Ensures the incoming geometry matches the batch attribute layout.
   *
   * Index buffers are not required or validated for point batches.
   *
   * @param geometry - Candidate geometry to append or update.
   * @throws {Error} When attribute layout is incompatible with the existing batch.
   */
  _validateGeometry(e) {
    _t(this.geometry, e, "AcTrBatchedPoint", !1);
  }
  /**
   * Grows vertex buffer capacity when the next append would overflow.
   *
   * @param geometry - Incoming geometry whose vertex count drives the growth calculation.
   */
  _resizeSpaceIfNeeded(e) {
    const t = e.getAttribute("position"), i = t == null ? this._maxVertexCount : se({
      currentMaxCount: this._maxVertexCount,
      nextStart: this._nextVertexStart,
      requiredCount: t.count,
      growthFactor: Re.GROWTH_FACTOR
    });
    i > this._maxVertexCount && this.setGeometrySize(i);
  }
  /**
   * Clears all packed point ranges and resets internal cursor state.
   *
   * Disposes GPU buffers, clears geometry-info records, resets the batch origin
   * and world position, and marks buffers as uninitialized for the next insert.
   */
  reset() {
    this.boundingBox = null, this.boundingSphere = null, this._geometryInfo = [], this._availableGeometryIds = [], this._nextVertexStart = 0, this._geometryCount = 0, this._geometryInfo.length = 0, this._origin = void 0, this.position.set(0, 0, 0), this._geometryInitialized = !1, this.geometry.dispose();
  }
  /**
   * Appends one point geometry into the packed vertex buffer.
   *
   * Rebases vertices to the batch origin, reserves a geometry id, and copies
   * attribute data into the shared buffer.
   *
   * @param geometry - Source point geometry to pack. Mutated in place (rebase).
   * @param reservedVertexCount - Reserved vertex span for in-place updates; `-1` uses actual count.
   * @param worldOffset - World-space offset applied before rebasing to the batch origin.
   * @returns The assigned geometry id for subsequent updates and metadata binding.
   * @throws {Error} When reserved space exceeds buffer capacity or layout is incompatible.
   */
  addGeometry(e, t = -1, i = new h.Vector3()) {
    this.rebaseGeometryInPlace(e, i), this._initializeGeometry(e), this._validateGeometry(e), this._resizeSpaceIfNeeded(e);
    const n = e.getAttribute("position").count, r = {
      // geometry information
      vertexStart: this._nextVertexStart,
      vertexCount: -1,
      reservedVertexCount: re(
        t,
        n
      ),
      // state
      ...Ve()
    };
    Oe({
      typeName: "AcTrBatchedPoint",
      maxVertexCount: this._maxVertexCount,
      vertexStart: r.vertexStart,
      reservedVertexCount: r.reservedVertexCount
    });
    const { geometryId: s, geometryCount: a } = Ne(
      this._availableGeometryIds,
      this._geometryInfo,
      this._geometryCount,
      r
    );
    return this._geometryCount = a, this.setGeometryAt(s, e), this._nextVertexStart = r.vertexStart + r.reservedVertexCount, this.geometry.setDrawRange(0, this._nextVertexStart), this._syncDrawRange(), s;
  }
  /**
   * Rebases geometry vertex positions into the batch's local coordinate frame.
   *
   * @param geometry - Geometry whose `position` attribute is mutated in place.
   * @param worldOffset - World-space placement offset for the geometry.
   */
  rebaseGeometryInPlace(e, t) {
    const i = e.getAttribute("position");
    if (!i)
      return;
    if (!this._origin) {
      x.safeComputeBoundingBox(e);
      const s = e.boundingBox ? e.boundingBox.getCenter(new h.Vector3()) : new h.Vector3();
      this._origin = s.add(t.clone()), this.position.copy(this._origin);
    }
    const n = this._origin;
    if (!n)
      return;
    const r = i.array;
    if (r instanceof Float32Array) {
      for (let s = 0; s < r.length; s += 3)
        r[s] = r[s] + t.x - n.x, r[s + 1] = r[s + 1] + t.y - n.y, r[s + 2] = r[s + 2] + t.z - n.z;
      i.needsUpdate = !0;
      return;
    }
    for (let s = 0; s < i.count; s++)
      i.setXYZ(
        s,
        i.getX(s) + t.x - n.x,
        i.getY(s) + t.y - n.y,
        i.getZ(s) + t.z - n.z
      );
    i.needsUpdate = !0;
  }
  /**
   * Assigns entity metadata for one packed geometry id.
   *
   * Copies optional source point `position` for symbol regeneration workflows.
   *
   * @param geometryId - Target slot index returned by {@link addGeometry}.
   * @param userData - Entity metadata including optional source point position.
   * @throws {Error} When `geometryId` is out of range.
   */
  setGeometryInfo(e, t) {
    if (e >= this._geometryCount)
      throw new Error("AcTrBatchedPoint: Maximum geometry count reached.");
    const i = this._geometryInfo[e], n = t.position;
    n && (i.position = { ...n }), i.objectId = t.objectId, i.bboxIntersectionCheck = t.bboxIntersectionCheck;
  }
  /**
   * Rewrites geometry payload for one existing packed geometry id.
   *
   * @param geometryId - Target slot index.
   * @param geometry - New geometry payload to copy into the packed buffers.
   * @returns The same `geometryId` for chaining.
   * @throws {Error} When the id is out of range, layout is incompatible, or
   *   the source exceeds reserved capacity.
   */
  setGeometryAt(e, t) {
    if (e >= this._geometryCount)
      throw new Error("AcTrBatchedPoint: Maximum geometry count reached.");
    this._validateGeometry(t);
    const i = this.geometry, n = this._geometryInfo[e];
    return wt(
      n,
      i,
      t,
      "AcTrBatchedPoint",
      e
    ), e;
  }
  /**
   * Compacts active geometry ranges to reclaim gaps left by deletions.
   *
   * Moves vertex attributes so active slots are contiguous. Advances cursors by
   * **reserved** vertex spans to preserve in-place update capacity.
   *
   * @returns This instance for chaining.
   */
  optimize() {
    let e = 0;
    const t = this.geometry, i = this._geometryInfo, n = i.map((r, s) => s).filter((r) => P(i[r].flags)).sort(
      (r, s) => i[r].vertexStart - i[s].vertexStart
    );
    for (let r = 0; r < n.length; r++) {
      const s = n[r], a = i[s], c = a.vertexStart, l = a.reservedVertexCount;
      if (c !== e) {
        for (const u in t.attributes) {
          const d = t.attributes[u], { array: f, itemSize: g } = d;
          f.copyWithin(
            e * g,
            c * g,
            (c + l) * g
          ), d.addUpdateRange(e * g, l * g), d.needsUpdate = !0;
        }
        a.vertexStart = e;
      }
      e += l;
    }
    return this._nextVertexStart = e, this._syncDrawRange(), this._availableGeometryIds.length = 0, Ge(t, i), this;
  }
  /**
   * Returns cached axis-aligned bounds for one geometry id.
   *
   * Iterates the slot's vertex range in the non-indexed position buffer.
   *
   * @param geometryId - Slot index to query.
   * @param target - Reusable {@link THREE.Box3} that receives the result.
   * @returns `target` when the id is valid, otherwise `null`.
   */
  getBoundingBoxAt(e, t) {
    if (e >= this._geometryCount)
      return null;
    const i = this.geometry, n = this._geometryInfo[e];
    if (n.boundingBox === null) {
      const r = new h.Box3(), s = i.index, a = i.attributes.position;
      for (let c = n.vertexStart, l = n.vertexStart + n.vertexCount; c < l; c++) {
        let u = c;
        s && (u = s.getX(u)), r.expandByPoint(On.fromBufferAttribute(a, u));
      }
      n.boundingBox = r;
    }
    return t.copy(n.boundingBox), t;
  }
  /**
   * Returns cached bounding sphere for one geometry id.
   *
   * @param geometryId - Slot index to query.
   * @param target - Reusable {@link THREE.Sphere} that receives the result.
   * @returns `target` when the id is valid, otherwise `null`.
   */
  getBoundingSphereAt(e, t) {
    return e >= this._geometryCount ? null : (this.getBoundingBoxAt(e, Kt), Kt.getBoundingSphere(t), t);
  }
  /**
   * Returns the geometry-info record for one slot after validation.
   *
   * @param geometryId - Slot index to query.
   * @returns The internal {@link AcTrBatchedGeometryInfo} record.
   * @throws {Error} When the id is invalid or the slot has been deleted.
   */
  getGeometryAt(e) {
    return this.validateGeometryId(e), this._geometryInfo[e];
  }
  /**
   * Resizes packed point buffers while preserving existing data.
   *
   * @param maxVertexCount - New vertex capacity.
   */
  setGeometrySize(e) {
    const t = this.geometry;
    t.dispose(), this._maxVertexCount = e, this._geometryInitialized && (this._geometryInitialized = !1, this.geometry = new h.BufferGeometry(), this._initializeGeometry(t));
    const i = this.geometry;
    t.index && te(t.index.array, i.index.array);
    for (const n in t.attributes)
      te(
        t.attributes[n].array,
        i.attributes[n].array
      );
    this._syncDrawRange();
  }
  /**
   * Keeps `geometry.drawRange` in sync with the packed active vertex extent.
   *
   * Call after `addGeometry`, `optimize`, or `setGeometrySize`.
   */
  _syncDrawRange() {
    this.geometry.setDrawRange(0, this._nextVertexStart);
  }
  /**
   * Deep-copies batched point state from another instance.
   *
   * @param source - Batch instance to copy from.
   * @returns This instance for chaining.
   */
  copy(e) {
    var t;
    return super.copy(e), this.geometry = e.geometry.clone(), this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this._geometryInfo = e._geometryInfo.map((i) => ({
      ...i,
      boundingBox: i.boundingBox !== null ? i.boundingBox.clone() : null
    })), this._maxVertexCount = e._maxVertexCount, this._geometryInitialized = e._geometryInitialized, this._geometryCount = e._geometryCount, this._origin = (t = e._origin) == null ? void 0 : t.clone(), this;
  }
};
Re.GROWTH_FACTOR = 1.25;
let De = Re;
const _ = class _ extends h.Group {
  /**
   * Creates an empty batched group with highlight and unbatched child containers.
   */
  constructor() {
    super(), this._unbatchedSelectedIds = /* @__PURE__ */ new Set(), this._unbatchedHoveredIds = /* @__PURE__ */ new Set(), this._pointBatches = /* @__PURE__ */ new Map(), this._pointSymbolBatches = /* @__PURE__ */ new Map(), this._lineBatches = /* @__PURE__ */ new Map(), this._lineWithIndexBatches = /* @__PURE__ */ new Map(), this._line2Batches = /* @__PURE__ */ new Map(), this._meshBatches = /* @__PURE__ */ new Map(), this._meshWithIndexBatches = /* @__PURE__ */ new Map(), this._entitiesMap = /* @__PURE__ */ new Map(), this._unbatchedEntities = /* @__PURE__ */ new Map(), this._unbatchedObjects = new h.Group(), this._selectedObjects = zt(new h.Group()), this._hoverObjects = zt(new h.Group()), this.add(this._unbatchedObjects), this.add(this._selectedObjects), this.add(this._hoverObjects);
  }
  /**
   * The number of entities stored in this batched group
   */
  get entityCount() {
    return this._entitiesMap.size;
  }
  /**
   * The statistics data of this batched group
   */
  get stats() {
    const e = this.getUnbatchedStats(), t = {
      summary: {
        entityCount: this._entitiesMap.size,
        totalGeometrySize: 0,
        totalMappingSize: 0
      },
      mesh: {
        indexed: {
          count: this.countBatchContainers(this._meshWithIndexBatches),
          geometrySize: this.getBatchedGeometrySize(this._meshWithIndexBatches),
          mappingSize: this.getBatchedGeometryMappingSize(
            this._meshWithIndexBatches
          )
        },
        nonIndexed: {
          count: this.countBatchContainers(this._meshBatches),
          geometrySize: this.getBatchedGeometrySize(this._meshBatches),
          mappingSize: this.getBatchedGeometryMappingSize(this._meshBatches)
        }
      },
      line: {
        indexed: {
          count: this.countBatchContainers(this._lineWithIndexBatches),
          geometrySize: this.getBatchedGeometrySize(this._lineWithIndexBatches),
          mappingSize: this.getBatchedGeometryMappingSize(
            this._lineWithIndexBatches
          )
        },
        nonIndexed: {
          count: this.countBatchContainers(this._lineBatches) + this.countBatchContainers(this._line2Batches),
          geometrySize: this.getBatchedGeometrySize(this._lineBatches) + this.getBatchedGeometrySize(this._line2Batches),
          mappingSize: this.getBatchedGeometryMappingSize(this._lineBatches) + this.getBatchedGeometryMappingSize(this._line2Batches)
        }
      },
      point: {
        indexed: {
          count: this.countBatchContainers(this._pointSymbolBatches),
          geometrySize: this.getBatchedGeometrySize(this._pointSymbolBatches),
          mappingSize: this.getBatchedGeometryMappingSize(
            this._pointSymbolBatches
          )
        },
        nonIndexed: {
          count: this.countBatchContainers(this._pointBatches),
          geometrySize: this.getBatchedGeometrySize(this._pointBatches),
          mappingSize: this.getBatchedGeometryMappingSize(this._pointBatches)
        }
      },
      unbatched: e
    };
    return t.summary.totalGeometrySize = t.line.indexed.geometrySize + t.line.nonIndexed.geometrySize + t.mesh.indexed.geometrySize + t.mesh.nonIndexed.geometrySize + t.point.indexed.geometrySize + t.point.nonIndexed.geometrySize + t.unbatched.geometrySize, t.summary.totalMappingSize = t.line.indexed.mappingSize + t.line.nonIndexed.mappingSize + t.mesh.indexed.mappingSize + t.mesh.nonIndexed.mappingSize + t.point.indexed.mappingSize + t.point.nonIndexed.mappingSize, t;
  }
  /**
   * Rebuilds point-symbol batches for a new point display mode.
   */
  rerenderPoints(e) {
    const i = K.instance.create(e);
    i.line && this._pointSymbolBatches.forEach((r) => {
      r.forEach((s) => {
        s.resetGeometry(e);
      });
    });
    const n = i.point != null;
    this._pointBatches.forEach((r) => {
      r.forEach((s) => {
        s.visible = n;
      });
    });
  }
  /**
   * Computes axis-aligned bounds from packed batch vertex data and visible
   * unbatched drawables. Prefer this over entity-level bounding boxes when
   * framing the view — it reflects what is actually rendered in GPU buffers.
   */
  computeBoundingBox(e = new h.Box3(), t) {
    e.makeEmpty();
    const i = new h.Box3(), n = (r) => {
      r.forEach((s) => {
        s.forEach((a) => {
          a.unionActiveVisibleBoundingBoxInto(e, t);
        });
      });
    };
    return n(this._lineBatches), n(this._lineWithIndexBatches), n(this._line2Batches), n(this._meshBatches), n(this._meshWithIndexBatches), n(this._pointBatches), n(this._pointSymbolBatches), this._unbatchedEntities.forEach((r, s) => {
      var a;
      if (!((a = t == null ? void 0 : t.excludeObjectIds) != null && a.has(s)) && !(t != null && t.includeObjectIds && !t.includeObjectIds.has(s)))
        for (const c of r)
          c.visible !== !1 && this.unionUnbatchedObjectBounds(c, e, i);
    }), e;
  }
  /**
   * Clears all batched/unbatched data and disposes owned resources.
   */
  clear() {
    return this.groups.forEach((e) => {
      e.forEach((t) => {
        t.forEach((i) => {
          i.dispose(), i.removeFromParent();
        });
      }), e.clear();
    }), this.clearHighlightGroup(this._selectedObjects), this.clearHighlightGroup(this._hoverObjects), this._unbatchedObjects.children.forEach((e) => {
      this.disposeObject(e);
    }), this._unbatchedObjects.clear(), this._unbatchedEntities.clear(), this._unbatchedSelectedIds.clear(), this._unbatchedHoveredIds.clear(), this._entitiesMap.clear(), this;
  }
  /**
   * Update material of batch objects
   * @param oldId - Id of the old material associated with batch objects
   * @param material - The new material associated with the batch object
   */
  updateMaterial(e, t) {
    for (const i of this.groups) {
      const n = i.get(e);
      if (n) {
        for (const r of n)
          r.material = t, r.flushHighlightMask();
        if (t.id !== e) {
          i.delete(e);
          const r = i.get(t.id);
          r ? r.push(...n) : i.set(t.id, n);
        }
      }
    }
    this._unbatchedObjects.traverse((i) => {
      if (!("material" in i)) return;
      const n = w(i);
      n.styleMaterialId === e && (i.material = t, n.styleMaterialId = t.id);
    });
  }
  /**
   * Refreshes batched and unbatched drawables after a layer-table style change.
   *
   * Runs one unbatched-object traversal for text refresh, cache id patching, and
   * layer-bound remapping instead of scanning the full batched geometry tree.
   */
  syncAppearanceFromRecord(e, t, i, n, r, s) {
    this.rebindBatchedMaterialsForLayer(
      e,
      t,
      r,
      s
    ), this._unbatchedObjects.traverse((a) => {
      const c = a.refreshTextMaterials;
      if (typeof c == "function" && c.call(a, t), !("material" in a))
        return;
      const l = a;
      n && sn(l, i), this.rebindUnbatchedDrawableMaterial(
        l,
        e,
        t,
        r,
        s
      );
    }), s && this.rematerializeLayerTextDrawables(e, s, t);
  }
  /**
   * Rebinds layer-bound batch materials after a layer-table style change.
   *
   * Batched MTEXT/TEXT glyphs and cloned unbatched drawables may not share the
   * same material instance as the style-manager cache entry updated by
   * {@link AcTrStyleManager.updateLayerMaterial}.
   */
  rebindMaterialsForLayer(e, t, i, n) {
    this.rebindBatchedMaterialsForLayer(
      e,
      t,
      i,
      n
    ), this._unbatchedObjects.traverse((r) => {
      "material" in r && this.rebindUnbatchedDrawableMaterial(
        r,
        e,
        t,
        i,
        n
      );
    });
  }
  rebindBatchedMaterialsForLayer(e, t, i, n) {
    var s;
    const r = /* @__PURE__ */ new Map();
    for (const a of this.groups)
      for (const c of [...a.keys()]) {
        const l = a.get(c), u = (s = l == null ? void 0 : l[0]) == null ? void 0 : s.material;
        if (!u || r.has(c) || !Be(u, e, e))
          continue;
        const d = this.resolveLayerBoundMaterial(
          u,
          e,
          t,
          i,
          n,
          e
        );
        if (d) {
          if (d === u) {
            this.refreshLayerBoundMaterialColor(u, t, n);
            continue;
          }
          r.set(c, d), this.updateMaterial(c, d);
        }
      }
  }
  rebindUnbatchedDrawableMaterial(e, t, i, n, r) {
    const a = e.userData.layerName ?? t, c = w(e), l = (f) => {
      if (!Be(f, t, a))
        return f;
      const g = this.resolveLayerBoundMaterial(
        f,
        t,
        i,
        n,
        r,
        a
      );
      return g ? g === f ? (this.refreshLayerBoundMaterialColor(f, i, r), f) : g : f;
    }, u = e.material;
    if (Array.isArray(u)) {
      e.material = u.map(l), Le(c, e.material);
      return;
    }
    const d = l(u);
    d !== u && (e.material = d, Le(c, d));
  }
  /**
   * Rebinds MTEXT/TEXT glyph materials under unbatched placement roots.
   *
   * Entity wrappers are not kept in the scene tree after batching, so layer
   * colour updates must rematerialize the cloned glyph subtrees directly.
   */
  rematerializeLayerTextDrawables(e, t, i) {
    var n;
    for (const r of this._unbatchedObjects.children) {
      const s = w(r).textEntityTraits;
      s == null || s.layer !== e || I.rematerializeTextHierarchy(
        r,
        I.cloneEntityTraits(s),
        t
      );
    }
    if (i != null && i.color)
      for (const r of this.groups)
        for (const s of [...r.keys()]) {
          const a = r.get(s), c = (n = a == null ? void 0 : a[0]) == null ? void 0 : n.material;
          !c || !Be(c, e, e) || this.refreshLayerBoundMaterialColor(c, i, t);
        }
  }
  resolveLayerBoundMaterial(e, t, i, n, r, s) {
    const a = n(e, t, i);
    if (a)
      return a;
    if (r)
      return this.resolveLayerBoundReplacement(
        e,
        t,
        r,
        s ?? t
      );
  }
  resolveLayerBoundReplacement(e, t, i, n) {
    if (!Be(e, t, n) || !Dt(e))
      return;
    const r = A(e), s = Q.createDefaultTraits();
    return s.layer = t, s.color.setByLayer(), s.drawOrder = r.drawOrder ?? 0, r.drawOrder === 0 && r.isForeground !== !0 ? i.getMTextFillMaterial(s) : i.getLineMaterial(s, !0);
  }
  refreshLayerBoundMaterialColor(e, t, i) {
    var a, c;
    if (!Dt(e)) return;
    const n = ((a = t.color) == null ? void 0 : a.isForeground) === !0;
    if (de(e, { isForeground: n }), n && !i)
      return;
    const r = n && i ? ee(i.currentBackgroundColor) : (c = t.color) == null ? void 0 : c.RGB;
    typeof r != "number" || this.getMaterialDisplayRgb(e) === r || F.setMaterialColor(e, new h.Color(r));
  }
  getMaterialDisplayRgb(e) {
    var n, r;
    if (e instanceof h.MeshBasicMaterial || e instanceof h.LineBasicMaterial)
      return e.color.getHex();
    const i = (r = (n = e.uniforms) == null ? void 0 : n.u_color) == null ? void 0 : r.value;
    if (i instanceof h.Color)
      return i.getHex();
  }
  /**
   * Return true if this group contains the entity with the specified object id. Otherwise, return false.
   * @param objectId Input the object id of one entity
   * @returns Return true if this group contains the entity with the specified object id. Otherwise,
   * return false.
   */
  hasEntity(e) {
    return this._entitiesMap.has(e) || this._unbatchedEntities.has(e);
  }
  /**
   * Updates visibility for one entity without removing it from batch containers.
   *
   * @param objectId - Entity object id.
   * @param visible - Desired visibility state.
   * @returns `true` when the entity exists in this group.
   */
  setEntityVisible(e, t) {
    const i = this._entitiesMap.get(e), n = this._unbatchedEntities.get(e);
    return !i && !n ? !1 : (i == null || i.forEach((r) => {
      const s = this.getObjectById(
        r.batchedObjectId
      );
      s == null || s.setVisibleAt(r.batchId, t);
    }), n == null || n.forEach((r) => {
      r.visible = t;
    }), t || (this.unselect(e), this.unhover(e)), !0);
  }
  /**
   * Returns the current scene visibility for one entity, or `undefined` when
   * the entity is not present in this group.
   */
  getEntityVisible(e) {
    const t = this._entitiesMap.get(e), i = this._unbatchedEntities.get(e);
    if (!t && !i)
      return;
    let n;
    if (t && t.length > 0 && (n = t.every((r) => this.getBatchItemVisible(r))), i && i.length > 0) {
      const r = i.some((s) => s.visible);
      n = (n === void 0 || n) && r;
    }
    return n;
  }
  /**
   * Adds one converted entity into batch/unbatched containers.
   */
  addEntity(e) {
    if (e.visible === !1)
      return;
    const t = e.objectId, i = e.visible;
    let n = this._entitiesMap.get(t);
    n || (n = [], this._entitiesMap.set(t, n));
    const s = this._unbatchedEntities.get(t) ?? [];
    let a = !1;
    const c = e.styleManager;
    e.updateMatrixWorld(!0);
    const l = (u) => {
      if (!Mi(u))
        return;
      const d = w(u), f = !!d.bboxIntersectionCheck;
      if (d.noBatch) {
        const g = this.cloneUnbatchedObject(u);
        g.visible = i && u.visible, w(g).bboxIntersectionCheck = f, this._unbatchedObjects.add(g), s.push(g), a = !0;
        return;
      }
      if (u instanceof O) {
        const g = this.addLine2(u, {
          objectId: t,
          bboxIntersectionCheck: f
        });
        g && (n.push(g), this.applyBatchSlotVisibility(g, i && u.visible));
        return;
      }
      if (u instanceof h.LineSegments) {
        const g = this.addLine(u, {
          position: d.position,
          objectId: t,
          bboxIntersectionCheck: f
        });
        g && (n.push(g), this.applyBatchSlotVisibility(g, i && u.visible));
      } else if (u instanceof h.Mesh) {
        const g = this.addMesh(
          u,
          {
            objectId: t,
            bboxIntersectionCheck: f
          },
          c
        );
        g && (n.push(g), this.applyBatchSlotVisibility(g, i && u.visible));
      } else if (u instanceof h.Points) {
        const g = this.addPoint(u, {
          objectId: t,
          bboxIntersectionCheck: f
        });
        g && (n.push(g), this.applyBatchSlotVisibility(g, i && u.visible));
      }
      for (const g of u.children)
        l(g);
    };
    l(e), a && this._unbatchedEntities.set(t, s);
  }
  /**
   * Appends pre-built indexed/non-indexed line geometry directly into a line
   * batch without creating a temporary {@link THREE.LineSegments} / `AcTrLine`.
   *
   * Geometry must already be in local coordinates relative to `worldOffset`
   * (bbox-center rebase). This method mutates the geometry during rebase into
   * the batch origin; the caller must dispose it afterward.
   *
   * @returns `false` when `visible` is false or append fails.
   */
  appendLineGeometry(e, t, i, n) {
    if (n.visible === !1)
      return !1;
    const s = e.getIndex() !== null ? this._lineWithIndexBatches : this._lineBatches, a = this.resolveOriginBatch(
      s,
      t.id,
      i,
      () => new Fe(
        _.INITIAL_LINE_VERTEX_CAPACITY,
        _.INITIAL_LINE_INDEX_CAPACITY,
        t
      )
    );
    e.hasAttribute("lineDistance") && x.recomputeLineDistanceForLineSegments(e);
    const c = a.addGeometry(e, -1, -1, i);
    a.setGeometryInfo(c, { objectId: n.objectId });
    const l = {
      batchedObjectId: a.id,
      batchId: c
    };
    return this.registerDirectAppend(n.objectId, l, !0), !0;
  }
  /**
   * Appends pre-built fat-line geometry directly into a `LineSegments2` batch
   * without creating a temporary {@link LineSegments2} / `AcTrLine`.
   *
   * Geometry must already be in local coordinates relative to `worldOffset`.
   * The caller must dispose the geometry afterward.
   *
   * @returns `false` when `visible` is false or append fails.
   */
  appendLine2Geometry(e, t, i, n) {
    if (n.visible === !1)
      return !1;
    const r = this.resolveOriginBatch(
      this._line2Batches,
      t.id,
      i,
      () => new fe(
        _.INITIAL_LINE_VERTEX_CAPACITY,
        t
      )
    ), s = r.addGeometry(e, -1, i);
    r.setGeometryInfo(s, { objectId: n.objectId });
    const a = {
      batchedObjectId: r.id,
      batchId: s
    };
    return this.registerDirectAppend(n.objectId, a, !0), !0;
  }
  /**
   * Appends pre-built point geometry directly into a point batch without
   * creating a temporary {@link THREE.Points} / {@link AcTrPoint}.
   *
   * Geometry must already be in local coordinates relative to `worldOffset`.
   * The caller must dispose the geometry afterward.
   */
  appendPointGeometry(e, t, i, n) {
    if (n.visible === !1)
      return !1;
    const r = this.resolveOriginBatch(
      this._pointBatches,
      t.id,
      i,
      () => new De(
        _.INITIAL_POINT_VERTEX_CAPACITY,
        t
      )
    ), s = r.addGeometry(e, -1, i);
    r.setGeometryInfo(s, {
      objectId: n.objectId,
      bboxIntersectionCheck: !0,
      position: n.position
    });
    const a = {
      batchedObjectId: r.id,
      batchId: s
    };
    return this.registerDirectAppend(n.objectId, a, !0), !0;
  }
  /**
   * Appends pre-built mesh geometry directly into a mesh batch without
   * creating a temporary {@link THREE.Mesh} / {@link AcTrPolygon}.
   *
   * Geometry must already be in local coordinates relative to `worldOffset`.
   * The caller must dispose the geometry afterward.
   */
  appendMeshGeometry(e, t, i, n) {
    if (n.visible === !1)
      return !1;
    const s = e.getIndex() !== null ? this._meshWithIndexBatches : this._meshBatches, a = this.resolveOriginBatch(
      s,
      t.id,
      i,
      () => {
        const d = A(t).drawOrder ?? 0, f = new Ee(
          _.INITIAL_MESH_VERTEX_CAPACITY,
          _.INITIAL_MESH_INDEX_CAPACITY,
          t
        );
        return f.renderOrder = d, f;
      }
    ), c = a.addGeometry(e, -1, -1, i);
    a.setGeometryInfo(c, { objectId: n.objectId });
    const l = {
      batchedObjectId: a.id,
      batchId: c
    };
    return this.registerDirectAppend(n.objectId, l, !0), !0;
  }
  /**
   * Records a direct-append slot in `_entitiesMap` and applies visibility.
   */
  registerDirectAppend(e, t, i) {
    let n = this._entitiesMap.get(e);
    n || (n = [], this._entitiesMap.set(e, n)), n.push(t), this.applyBatchSlotVisibility(t, i);
  }
  /**
   * Removes one entity from batch/unbatched containers.
   */
  removeEntity(e) {
    let t = !1;
    const i = this._entitiesMap.get(e);
    if (i) {
      const r = /* @__PURE__ */ new Map();
      for (let s = 0, a = i.length; s < a; s++) {
        const c = i[s], l = this.getObjectById(
          c.batchedObjectId
        );
        l && (l.deleteGeometry(c.batchId), r.set(c.batchedObjectId, l), t = !0);
      }
      r.forEach((s) => s.optimize()), this.unselect(e), this.unhover(e), this._entitiesMap.delete(e);
    }
    const n = this._unbatchedEntities.get(e);
    return n && (this.unselect(e), this.unhover(e), n.forEach((r) => {
      this.disposeObject(r), this._unbatchedObjects.remove(r);
    }), this._unbatchedEntities.delete(e), t = !0), t;
  }
  /**
   * Return true if the object with the specified object id is intersected with the ray by using raycast.
   * @param objectId  Input object id of object to check for intersection with the ray.
   * @param raycaster Input raycaster to check intersection
   */
  isIntersectWith(e, t) {
    const n = this._entitiesMap.get(e);
    if (n) {
      const s = [];
      for (let a = 0, c = n.length; a < c; a++) {
        const l = n[a], u = this.getObjectById(
          l.batchedObjectId
        );
        if (u && (u.intersectWith(l.batchId, t, s), s.length > 0))
          return !0;
      }
    }
    const r = this._unbatchedEntities.get(e);
    if (r) {
      for (let s = 0; s < r.length; s++)
        if (this.isUnbatchedDrawableIntersecting(r[s], t))
          return !0;
    }
    return !1;
  }
  /**
   * Adds hover highlight for one entity id.
   *
   * @param objectId - Database object id to hover.
   */
  hover(e) {
    this.setEntityHighlight([e], "hover", !0);
  }
  /**
   * Removes hover highlight for one entity id.
   *
   * @param objectId - Database object id to unhover.
   */
  unhover(e) {
    this.setEntityHighlight([e], "hover", !1);
  }
  /**
   * Adds selection highlight for one entity id.
   *
   * @param objectId - Database object id to select.
   */
  select(e) {
    this.setEntityHighlight([e], "select", !0);
  }
  /**
   * Removes selection highlight for one entity id.
   *
   * @param objectId - Database object id to unselect.
   */
  unselect(e) {
    this.setEntityHighlight([e], "select", !1);
  }
  /**
   * Adds hover highlight for many entity ids with one mask flush pass.
   *
   * @param objectIds - Database object ids to hover.
   */
  hoverMany(e) {
    this.setEntityHighlight(e, "hover", !0);
  }
  /**
   * Removes hover highlight for many entity ids with one mask flush pass.
   *
   * @param objectIds - Database object ids to unhover.
   */
  unhoverMany(e) {
    this.setEntityHighlight(e, "hover", !1);
  }
  /**
   * Adds selection highlight for many entity ids with one mask flush pass.
   *
   * @param objectIds - Database object ids to select.
   */
  selectMany(e) {
    this.setEntityHighlight(e, "select", !0);
  }
  /**
   * Removes selection highlight for many entity ids with one mask flush pass.
   *
   * @param objectIds - Database object ids to unselect.
   */
  unselectMany(e) {
    this.setEntityHighlight(e, "select", !1);
  }
  /**
   * Applies or clears batched/unbatched highlight state for entity ids.
   *
   * @param objectIds - Database object ids whose highlight state should change.
   * @param kind - Whether to update selection or hover state.
   * @param enabled - `true` to highlight the entities, `false` to clear them.
   */
  setEntityHighlight(e, t, i) {
    if (e.length === 0)
      return;
    const n = /* @__PURE__ */ new Set();
    for (const r of e) {
      const s = this._entitiesMap.get(r);
      s == null || s.forEach((c) => {
        const l = this.getObjectById(
          c.batchedObjectId
        );
        l && l.setHighlightAt(c.batchId, t, i) && n.add(l);
      });
      const a = this._unbatchedEntities.get(r);
      if (a) {
        t === "select" ? i ? this._unbatchedSelectedIds.add(r) : this._unbatchedSelectedIds.delete(r) : i ? this._unbatchedHoveredIds.add(r) : this._unbatchedHoveredIds.delete(r);
        for (const c of a)
          this.refreshUnbatchedHighlight(c, r);
      }
    }
    n.forEach((r) => r.flushHighlightMask());
  }
  /**
   * Applies the effective unbatched highlight material for one entity id.
   *
   * Selection takes precedence over hover, matching batched slot-mask behavior.
   *
   * @param object - Root of an unbatched drawable subtree.
   * @param objectId - Database object id owning the drawable subtree.
   */
  refreshUnbatchedHighlight(e, t) {
    if (this._unbatchedSelectedIds.has(t)) {
      this.applyUnbatchedHighlightMaterial(e, "select");
      return;
    }
    if (this._unbatchedHoveredIds.has(t)) {
      this.applyUnbatchedHighlightMaterial(e, "hover");
      return;
    }
    this.unhighlightUnbatchedObject(e);
  }
  /**
   * Recursively swaps unbatched drawables to shared highlight materials.
   *
   * @param object - Root of an unbatched drawable subtree.
   * @param kind - Whether to apply selection or hover tinting.
   */
  applyUnbatchedHighlightMaterial(e, t) {
    if ("material" in e) {
      const i = e.material, n = T(e);
      n.originalMaterial == null && (n.originalMaterial = i), e.material = this.getSharedHighlightMaterial(i, t);
      return;
    }
    for (const i of e.children)
      this.applyUnbatchedHighlightMaterial(i, t);
  }
  /**
   * Restores original materials on one unbatched drawable subtree.
   *
   * @param object - Root of an unbatched drawable subtree.
   */
  unhighlightUnbatchedObject(e) {
    if ("material" in e) {
      const t = T(e);
      t.originalMaterial != null && (e.material = t.originalMaterial, delete t.originalMaterial);
      return;
    }
    for (const t of e.children)
      this.unhighlightUnbatchedObject(t);
  }
  /**
   * Returns one cached highlight material per source material and highlight kind.
   *
   * @param material - Source material or material array from an unbatched drawable.
   * @param kind - Whether to tint for selection or hover.
   * @returns Highlight material clone suitable for in-place tinting.
   */
  getSharedHighlightMaterial(e, t) {
    if (Array.isArray(e))
      return e.map(
        (s) => this.getSharedHighlightMaterial(s, t)
      );
    let i = _.sharedHighlightMaterialsBySource.get(e);
    i || (i = /* @__PURE__ */ new Map(), _.sharedHighlightMaterialsBySource.set(e, i), e.addEventListener(
      "dispose",
      _.onSourceMaterialDisposed
    ));
    const n = i.get(t);
    if (n)
      return n;
    const r = F.cloneMaterial(e);
    return Array.isArray(r) || (F.setMaterialColor(
      r,
      t === "hover" ? mt : ke
    ), i.set(t, r)), r;
  }
  /**
   * Disposes cached highlight clones when a source unbatched material is disposed.
   *
   * @param source - Source material whose highlight clones should be released.
   */
  static releaseSharedHighlightMaterials(e) {
    const t = _.sharedHighlightMaterialsBySource.get(e);
    t && (t.forEach((i) => i.dispose()), _.sharedHighlightMaterialsBySource.delete(e));
  }
  /**
   * Builds a standalone preview subset for the specified entity ids.
   *
   * Extracts batched slots via {@link AcTrBatchedLine.getObjectAt} and clones
   * unbatched drawables without re-running entity conversion.
   *
   * @param entityIds - Database object ids to include in the preview subset.
   * @param options - Optional preview style and slot limits.
   * @returns A group containing preview drawables, or `null` when nothing matched.
   */
  createPreviewSubset(e, t) {
    if (e.length === 0)
      return null;
    const i = (t == null ? void 0 : t.maxSlots) ?? 1e4, n = (t == null ? void 0 : t.missingEntity) ?? "fail", r = new h.Group();
    r.name = "PreviewSubset", r.userData.previewSubsetGroup = !0;
    let s = 0;
    for (const a of e) {
      if (s >= i)
        return at(r), null;
      const c = this.appendEntityOverlayDrawables(a, r, {
        maxSlots: i - s,
        mode: "preview",
        previewStyle: (t == null ? void 0 : t.style) ?? "normal"
      });
      if (c === 0) {
        if (n === "skip")
          continue;
        return at(r), null;
      }
      s += c;
    }
    return s > 0 ? r : null;
  }
  /**
   * Returns all batch maps managed by this group.
   */
  get groups() {
    return [
      this._lineBatches,
      this._lineWithIndexBatches,
      this._line2Batches,
      this._meshBatches,
      this._meshWithIndexBatches,
      this._pointBatches,
      this._pointSymbolBatches
    ];
  }
  /**
   * Removes batched slot-mask or unbatched material highlight for one entity id.
   *
   * @param objectId - Database object id whose highlight should be cleared.
   * @param containerGroup - Legacy overlay group that maps to select or hover state.
   */
  unhighlight(e, t) {
    if (t === this._selectedObjects) {
      this.unselect(e);
      return;
    }
    t === this._hoverObjects && this.unhover(e);
  }
  /**
   * Appends batched or unbatched drawables for one entity into an overlay group.
   *
   * @param objectId - Database object id whose drawables should be extracted
   * @param containerGroup - Overlay group receiving cloned or extracted drawables
   * @param options - Slot limit, overlay mode, and optional preview style
   * @returns Number of drawables appended
   */
  appendEntityOverlayDrawables(e, t, i) {
    let n = 0;
    const r = this._entitiesMap.get(e);
    if (r && n < i.maxSlots) {
      const a = Math.min(r.length, i.maxSlots);
      for (let c = 0; c < a; c++) {
        const l = r[c], u = this.getObjectById(l.batchedObjectId);
        if (!u || !this.hasBatchObjectAt(u))
          continue;
        const d = u.getObjectAt(l.batchId);
        this.copyHighlightMetadata(u, d), i.mode === "highlight" ? this.applyHighlightMaterial(d) : this.applyPreviewMaterial(d, i.previewStyle ?? "normal");
        const f = Te(d);
        f.objectId = e, f.disposeGeometryOnRemove = u instanceof fe, f.previewDrawable = i.mode === "preview", t.add(d), n++;
      }
    }
    const s = this._unbatchedEntities.get(e);
    if (s && n < i.maxSlots) {
      const a = Math.min(s.length, i.maxSlots - n);
      for (let c = 0; c < a; c++) {
        const l = s[c], u = l.clone();
        this.copyHighlightMetadata(l, u), i.mode === "highlight" ? this.applyHighlightMaterial(u) : this.applyPreviewMaterial(
          u,
          i.previewStyle ?? "normal"
        );
        const d = Te(u);
        d.objectId = e, d.previewDrawable = i.mode === "preview", t.add(u), n++;
      }
    }
    return n;
  }
  /**
   * Returns true when a batch container exposes per-slot object extraction.
   *
   * @param batchedObject - Batch container candidate for drawable extraction
   */
  hasBatchObjectAt(e) {
    return typeof e.getObjectAt == "function";
  }
  /**
   * Clones materials for preview drawables without applying highlight tint.
   *
   * @param object - Drawable node or subtree root to receive cloned materials
   * @param _style - Reserved preview line style; dashed rendering is best-effort
   */
  applyPreviewMaterial(e, t) {
    this.hasMaterial(e) && (e.material = F.cloneMaterial(e.material)), e.children.forEach((i) => this.applyPreviewMaterial(i, t));
  }
  /**
   * Recursively clones and recolors materials on a highlight object subtree.
   */
  applyHighlightMaterial(e) {
    if (this.hasMaterial(e)) {
      const t = F.cloneMaterial(e.material);
      F.setMaterialColor(t), e.material = t;
    }
    e.children.forEach((t) => this.applyHighlightMaterial(t));
  }
  /**
   * Copies highlight-related user-data flags from source to target object.
   */
  copyHighlightMetadata(e, t) {
    _i(e, t);
  }
  /**
   * Applies entity-level visibility to one batched geometry slot.
   *
   * Batched geometry defaults to visible; DXF group code 60 and AcDbEntity
   * visibility must be reflected per slot so invisible entities are not drawn.
   */
  applyBatchSlotVisibility(e, t) {
    const i = this.getObjectById(e.batchedObjectId);
    i == null || i.setVisibleAt(e.batchId, t);
  }
  /**
   * Returns visibility state for one batched geometry slot.
   */
  getBatchItemVisible(e) {
    const t = this.getObjectById(e.batchedObjectId);
    return (t == null ? void 0 : t.getVisibleAt(e.batchId)) ?? !1;
  }
  /**
   * Adds one `THREE.LineSegments` object into matching line batch.
   */
  addLine(e, t) {
    const i = e.material, n = this.getMatchedLineBatches(e), r = new h.Vector3().setFromMatrixPosition(
      e.matrixWorld
    ), s = this.resolveOriginBatch(
      n,
      i.id,
      r,
      () => new Fe(
        _.INITIAL_LINE_VERTEX_CAPACITY,
        _.INITIAL_LINE_INDEX_CAPACITY,
        i
      )
    ), a = e.geometry.clone(), c = e.matrixWorld.clone();
    if (c.setPosition(0, 0, 0), !x.safeApplyMatrix4(a, c, 2))
      return a.dispose(), null;
    a.hasAttribute("lineDistance") && x.recomputeLineDistanceForLineSegments(a);
    const l = s.addGeometry(a, -1, -1, r);
    return s.setGeometryInfo(l, t), a.dispose(), {
      batchedObjectId: s.id,
      batchId: l
    };
  }
  /**
   * Adds one `LineSegments2` object into wide-line batch.
   */
  addLine2(e, t) {
    const i = e.material, n = new h.Vector3().setFromMatrixPosition(
      e.matrixWorld
    ), r = this.resolveOriginBatch(
      this._line2Batches,
      i.id,
      n,
      () => new fe(
        _.INITIAL_LINE_VERTEX_CAPACITY,
        i
      )
    ), s = e.matrixWorld.clone();
    s.setPosition(0, 0, 0);
    const a = this.cloneLineSegments2Geometry(
      e,
      s
    );
    if (!a)
      return null;
    const c = r.addGeometry(a, -1, n);
    return r.setGeometryInfo(c, t), a.dispose(), {
      batchedObjectId: r.id,
      batchId: c
    };
  }
  /**
   * Adds one `THREE.Mesh` object into matching mesh batch.
   *
   * When the mesh's world transform has a negative determinant (mirrored
   * block reference), the triangle winding is reversed and `FrontSide`
   * culling would discard the fill.  In that case we swap to a
   * `BackSide` variant of the same material — zero fillrate overhead,
   * and the mesh lands in a separate batch keyed by the variant's id.
   *
   * Lines and points are unaffected by face culling and do not need
   * this treatment.
   *
   * **Static-transform assumption:** this check runs once when the mesh
   * enters the batch.  If a future feature mutates transforms after
   * batching (live edit, animation), this check will not re-run.
   */
  addMesh(e, t, i) {
    let n = e.material;
    e.matrixWorld.determinant() < 0 && (n = i.getBackSideVariant(n), e.material = n);
    const r = this.getMatchedMeshBatches(e), s = new h.Vector3().setFromMatrixPosition(
      e.matrixWorld
    ), a = this.resolveOriginBatch(
      r,
      n.id,
      s,
      () => {
        const f = A(n).drawOrder ?? 0, g = new Ee(
          _.INITIAL_MESH_VERTEX_CAPACITY,
          _.INITIAL_MESH_INDEX_CAPACITY,
          n
        );
        return g.renderOrder = f, g;
      }
    ), c = e.geometry.clone(), l = e.matrixWorld.clone();
    if (l.setPosition(0, 0, 0), !x.safeApplyMatrix4(c, l, 3))
      return c.dispose(), null;
    const u = a.addGeometry(c, -1, -1, s);
    return a.setGeometryInfo(u, t), c.dispose(), {
      batchedObjectId: a.id,
      batchId: u
    };
  }
  /**
   * Adds one `THREE.Points` object into matching point batch.
   */
  addPoint(e, t) {
    const i = e.material, n = new h.Vector3().setFromMatrixPosition(
      e.matrixWorld
    ), r = this.resolveOriginBatch(
      this._pointBatches,
      i.id,
      n,
      () => {
        const l = new De(
          _.INITIAL_POINT_VERTEX_CAPACITY,
          i
        );
        return l.visible = e.visible, l;
      }
    ), s = e.geometry.clone(), a = e.matrixWorld.clone();
    if (a.setPosition(0, 0, 0), !x.safeApplyMatrix4(s, a, 2))
      return s.dispose(), null;
    const c = r.addGeometry(s, -1, n);
    return r.setGeometryInfo(c, t), s.dispose(), {
      batchedObjectId: r.id,
      batchId: c
    };
  }
  /**
   * Resolves an existing batch container for one material and world offset, or
   * creates a new container when every existing origin is too far away.
   *
   * When multiple containers are eligible, picks the one whose established
   * origin is closest to `worldOffset` so rebased vertex magnitudes stay small.
   */
  resolveOriginBatch(e, t, i, n) {
    let r = e.get(t);
    r == null && (r = [], e.set(t, r));
    let s, a = 1 / 0;
    for (const l of r) {
      if (!yi(l.origin, i))
        continue;
      const u = l.origin;
      if (u == null)
        return l;
      const d = pi(u, i);
      d < a && (a = d, s = l);
    }
    if (s)
      return s;
    const c = n();
    return r.push(c), this.add(c), c;
  }
  /**
   * Counts batch containers across all material keys in one batch map.
   */
  countBatchContainers(e) {
    let t = 0;
    return e.forEach((i) => {
      t += i.length;
    }), t;
  }
  /**
   * Estimates geometry memory size for all objects in one batch map.
   */
  getBatchedGeometrySize(e) {
    let t = 0;
    return e.forEach((i) => {
      i.forEach((n) => {
        t += this.getGeometrySize(n);
      });
    }), t;
  }
  /**
   * Estimates mapping metadata memory size for all objects in one batch map.
   */
  getBatchedGeometryMappingSize(e) {
    let t = 0;
    return e.forEach((i) => {
      i.forEach((n) => {
        t += n.mappingStats.size;
      });
    }), t;
  }
  /**
   * Resolves matching line batch map by geometry/index mode.
   */
  getMatchedLineBatches(e) {
    if (w(e).isPoint)
      return this._pointSymbolBatches;
    {
      const t = e.geometry.getIndex() !== null;
      let i = this._lineBatches;
      return t && (i = this._lineWithIndexBatches), i;
    }
  }
  /**
   * Resolves matching mesh batch map by geometry/index mode.
   */
  getMatchedMeshBatches(e) {
    const t = e.geometry.getIndex() !== null;
    let i = this._meshBatches;
    return t && (i = this._meshWithIndexBatches), i;
  }
  /**
   * Estimates geometry memory usage for one render object.
   */
  getGeometrySize(e) {
    const t = /* @__PURE__ */ new Set();
    let i = 0;
    if (this.hasGeometry(e)) {
      const n = e.geometry;
      if (Object.keys(n.attributes).forEach((r) => {
        const s = n.attributes[r], a = this.getAttributeArray(s);
        a && !t.has(a.buffer) && (i += a.byteLength, t.add(a.buffer));
      }), n.index) {
        const r = n.index.array;
        t.has(r.buffer) || (i += r.byteLength, t.add(r.buffer));
      }
    }
    return i;
  }
  /**
   * Computes summary stats for objects that were not batched.
   */
  getUnbatchedStats() {
    const e = {
      count: 0,
      geometrySize: 0,
      byType: {
        line: 0,
        mesh: 0,
        point: 0,
        other: 0
      }
    };
    return this._unbatchedObjects.children.forEach((t) => {
      e.count += 1, e.geometrySize += this.getGeometrySize(t), this.isLineObject(t) ? e.byType.line += 1 : t instanceof h.Mesh ? e.byType.mesh += 1 : t instanceof h.Points ? e.byType.point += 1 : e.byType.other += 1;
    }), e;
  }
  /**
   * Clones an unbatched object into world space for group ownership.
   *
   * Leaf drawables keep local geometry buffers and receive the source world
   * transform on the clone root. This preserves precision for entities that
   * rebase vertices around a local origin (lines, wide lines) instead of baking
   * large world coordinates into float32 attributes.
   */
  cloneUnbatchedObject(e) {
    if (this.shouldCloneUnbatchedSubtree(e))
      return this.cloneUnbatchedSubtree(e);
    const t = e.clone();
    if (e.updateMatrixWorld(!0), e.matrixWorld.decompose(D, Se, Ce), t.position.copy(D), t.quaternion.copy(Se), t.scale.copy(Ce), this.hasMaterial(e) && this.hasMaterial(t)) {
      t.material = e.material;
      const i = w(e), n = w(t);
      n.styleMaterialId = i.styleMaterialId ?? this.getMaterialId(e.material), n.bboxIntersectionCheck = i.bboxIntersectionCheck, n.bakedWorldMatrix = e.matrixWorld.toArray(), i.textEntityTraits && (n.textEntityTraits = I.cloneEntityTraits(
        i.textEntityTraits
      ));
    }
    return t.updateMatrix(), t.updateMatrixWorld(!0), this.finalizeUnbatchedLineClone(t), t;
  }
  /**
   * Applies line-specific setup so unbatched wide/basic lines render reliably
   * at large world coordinates (matches batched line frustum-culling behavior).
   */
  finalizeUnbatchedLineClone(e) {
    if (!this.isLineObject(e))
      return;
    e.frustumCulled = !1;
    const t = this.getDrawableGeometry(e);
    t && (x.safeComputeBoundingBox(t), x.safeComputeBoundingSphere(t));
  }
  /**
   * Resolves drawable geometry from supported line/mesh/point object types.
   */
  getDrawableGeometry(e) {
    if (e instanceof O || e instanceof h.Mesh || e instanceof h.LineSegments || e instanceof h.Line || e instanceof h.Points)
      return e.geometry;
  }
  /**
   * Returns true when an unbatched source is a placement root with child drawables.
   */
  shouldCloneUnbatchedSubtree(e) {
    return e.children.length > 0 && !this.hasGeometry(e);
  }
  /**
   * Clones a no-batch placement root together with its render children. MTEXT
   * keeps merged glyph geometry in local space under one insertion transform.
   */
  cloneUnbatchedSubtree(e) {
    const t = e.clone(!0);
    e.updateMatrixWorld(!0), e.matrixWorld.decompose(D, Se, Ce), t.position.copy(D), t.quaternion.copy(Se), t.scale.copy(Ce), t.updateMatrix(), t.updateMatrixWorld(!0);
    const i = w(e), n = w(t);
    return n.bboxIntersectionCheck = i.bboxIntersectionCheck, n.bakedWorldMatrix = e.matrixWorld.toArray(), i.textEntityTraits && (n.textEntityTraits = I.cloneEntityTraits(
      i.textEntityTraits
    )), t.traverse((r) => {
      if (!this.hasMaterial(r))
        return;
      const s = w(r);
      s.styleMaterialId == null && (s.styleMaterialId = this.getMaterialId(
        r.material
      ));
    }), t;
  }
  /**
   * Clones `LineSegments2` geometry and bakes non-translation transforms.
   */
  cloneLineSegments2Geometry(e, t) {
    const i = e.geometry, n = i.getAttribute("instanceStart"), r = i.getAttribute("instanceEnd"), s = n.count, a = [];
    for (let l = 0; l < s; l++)
      D.fromBufferAttribute(n, l).applyMatrix4(t), q.fromBufferAttribute(r, l).applyMatrix4(t), !(!Number.isFinite(D.x) || !Number.isFinite(D.y) || !Number.isFinite(D.z) || !Number.isFinite(q.x) || !Number.isFinite(q.y) || !Number.isFinite(q.z)) && a.push(D.x, D.y, D.z, q.x, q.y, q.z);
    if (a.length < 6)
      return null;
    const c = new V();
    return c.setPositions(new Float32Array(a)), i.hasAttribute("instanceColorStart") && (c.setAttribute(
      "instanceColorStart",
      i.getAttribute("instanceColorStart").clone()
    ), c.setAttribute(
      "instanceColorEnd",
      i.getAttribute("instanceColorEnd").clone()
    )), x.safeComputeBoundingBox(c), x.safeComputeBoundingSphere(c), c;
  }
  /**
   * Recursively disposes one object subtree owned by this group.
   */
  disposeObject(e) {
    e.removeFromParent(), this.hasGeometry(e) && e.geometry.dispose(), e.children.forEach((t) => this.disposeObject(t));
  }
  /**
   * Disposes all highlight children of one highlight container.
   */
  clearHighlightGroup(e) {
    [...e.children].forEach((i) => this.disposeHighlightObject(i)), e.clear();
  }
  /**
   * Disposes highlight object resources (cloned material and optional geometry).
   */
  disposeHighlightObject(e) {
    Bt(e);
  }
  /**
   * Unions world-space bounds from one unbatched drawable or its geometry leaves.
   */
  unionUnbatchedObjectBounds(e, t, i) {
    const n = this.getDrawableGeometry(e);
    if (n) {
      if (x.safeComputeBoundingBox(n), !n.boundingBox)
        return;
      i.copy(n.boundingBox).applyMatrix4(e.matrixWorld), t.union(i);
      return;
    }
    for (const r of e.children)
      r.visible !== !1 && this.unionUnbatchedObjectBounds(r, t, i);
  }
  /**
   * Ray-tests one unbatched drawable, honoring bbox-only pick metadata.
   */
  isUnbatchedDrawableIntersecting(e, t) {
    return w(e).bboxIntersectionCheck ? this.isUnbatchedBboxIntersecting(e, t) : t.intersectObject(e, !0).length > 0;
  }
  /**
   * Tests ray intersection against the world-space bounds of one unbatched drawable.
   */
  isUnbatchedBboxIntersecting(e, t) {
    e.updateMatrixWorld(!0), he.makeEmpty();
    const i = this.getDrawableGeometry(e);
    if (i) {
      if (x.safeComputeBoundingBox(i), !i.boundingBox)
        return !1;
      he.copy(i.boundingBox).applyMatrix4(e.matrixWorld);
    } else if (this.unionUnbatchedObjectBounds(
      e,
      he,
      jn
    ), he.isEmpty())
      return !1;
    return t.ray.intersectBox(he, D) !== null;
  }
  /**
   * Type guard for objects that expose `material`.
   */
  hasMaterial(e) {
    return "material" in e;
  }
  /**
   * Type guard for objects that expose `geometry`.
   */
  hasGeometry(e) {
    return "geometry" in e;
  }
  /**
   * Returns typed array backing one geometry attribute.
   */
  getAttributeArray(e) {
    return "array" in e && e.array ? e.array : "data" in e && e.data && e.data.array ? e.data.array : null;
  }
  /**
   * Returns true when object should be counted as line-like for stats.
   */
  isLineObject(e) {
    return e instanceof h.Line ? !0 : !!e.isLineSegments2;
  }
  /**
   * Gets deterministic material id from single/multi-material values.
   */
  getMaterialId(e) {
    var t;
    return Array.isArray(e) ? ((t = e[0]) == null ? void 0 : t.id) ?? -1 : e.id;
  }
};
_.INITIAL_LINE_VERTEX_CAPACITY = 128, _.INITIAL_LINE_INDEX_CAPACITY = 256, _.INITIAL_MESH_VERTEX_CAPACITY = 128, _.INITIAL_MESH_INDEX_CAPACITY = 256, _.INITIAL_POINT_VERTEX_CAPACITY = 16, _.sharedHighlightMaterialsBySource = /* @__PURE__ */ new WeakMap(), _.onSourceMaterialDisposed = (e) => {
  _.releaseSharedHighlightMaterials(
    e.target
  );
};
let Zt = _;
function at(o) {
  Bt(o);
}
function Bt(o) {
  for (const e of [...o.children])
    Bt(e);
  Wn(o);
}
function Wn(o) {
  if (Hn(o)) {
    const e = o.material;
    Array.isArray(e) ? e.forEach((t) => t.dispose()) : e.dispose();
  }
  $n(o) && Te(o).disposeGeometryOnRemove && o.geometry.dispose();
}
function Hn(o) {
  return "material" in o && o.material != null;
}
function $n(o) {
  return "geometry" in o && o.geometry != null;
}
const D = /* @__PURE__ */ new h.Vector3(), q = /* @__PURE__ */ new h.Vector3(), Se = /* @__PURE__ */ new h.Quaternion(), Ce = /* @__PURE__ */ new h.Vector3(), he = /* @__PURE__ */ new h.Box3(), jn = /* @__PURE__ */ new h.Box3();
class Ai extends h.Object3D {
  constructor(e) {
    super(), this._context = e;
  }
  get renderContext() {
    return this._context;
  }
  get styleManager() {
    return this._context.styleManager;
  }
  /**
   * @inheritdoc
   */
  copy(e, t) {
    return this._context = e._context, super.copy(e, t);
  }
}
class S extends Ai {
  constructor(e) {
    super(e), this._wcsBbox = new h.Box3();
  }
  /**
   * Shared batch/unbatch policy from the owning {@link AcTrRenderContext}.
   */
  get batchDrawPolicy() {
    return this.renderContext.batchDrawPolicy;
  }
  /**
   * Resolves how this entity should enter the scene graph. Subclasses override
   * this to return `'unbatch'` when they cannot batch, or delegate to
   * {@link AcTrBatchDrawPolicy} for coordinate-based rules.
   */
  resolveDrawMode() {
    return "batch";
  }
  /**
   * Axis-aligned bounding box in world (WCS) coordinates.
   *
   * Used for spatial indexing, selection, and raycast fallback. Subclasses must
   * populate this in WCS when geometry is built; {@link applyMatrix} updates it
   * when a block or insert transform is applied.
   */
  get wcsBbox() {
    return this._wcsBbox;
  }
  set wcsBbox(e) {
    this._wcsBbox.copy(e);
  }
  /**
   * JavaScript (and WebGL) use 64‑bit floating point numbers for CPU-side calculations,
   * but GPU shaders typically use 32‑bit floats. A 32-bit float has ~7.2 decimal digits
   * of precision. If passing 64-bit floating vertices data to GPU directly, it will
   * destroy number preciesion.
   *
   * So we adopt a simpler but effective version of the “origin-shift” idea. Recompute
   * geometry using re-centered coordinates and apply offset to its position. The base
   * point is extractly offset value.
   */
  get basePoint() {
    return this._basePoint;
  }
  set basePoint(e) {
    e == null ? this._basePoint = e : this._basePoint = this._basePoint ? this._basePoint.copy(e) : new Ni(e);
  }
  /**
   * @inheritdoc
   */
  get objectId() {
    return this.userData.objectId;
  }
  set objectId(e) {
    this.userData.objectId = e;
  }
  /**
   * @inheritdoc
   */
  get ownerId() {
    return this.userData.ownerId;
  }
  set ownerId(e) {
    this.userData.ownerId = e;
  }
  /**
   * @inheritdoc
   */
  get layerName() {
    return this.userData.layerName;
  }
  set layerName(e) {
    this.userData.layerName = e;
  }
  /**
   * Flattens the descendant hierarchy under `root` so that every leaf render object becomes a
   * direct child of `root`, while keeping the visual result unchanged.
   *
   * The key constraint is that this method must preserve transforms without baking them into
   * leaf geometries. In CAD scenes, vertex coordinates can already be very large, and applying
   * additional parent transforms directly to geometry can further increase their magnitude,
   * which risks precision loss once those coordinates are uploaded to GPU float buffers.
   *
   * To avoid that, the method:
   * 1. Traverses the hierarchy and collects only leaf objects.
   * 2. Computes each leaf's transform relative to `root`.
   * 3. Removes intermediate grouping nodes from the hierarchy.
   * 4. Re-parents each leaf directly under `root`.
   * 5. Restores the previously computed relative transform onto the leaf object itself
   *    (`position`, `quaternion`, `scale`) rather than modifying its geometry data.
   *
   * After flattening:
   * - `root` keeps its own local/world transform unchanged.
   * - intermediate container nodes below `root` are removed.
   * - leaf geometry buffers remain numerically unchanged.
   * - each leaf still renders in the same world-space location as before.
   *
   * @param root The root entity whose descendant hierarchy should be flattened.
   */
  static flattenObject(e) {
    const t = [], i = new h.Vector3(), n = new h.Quaternion(), r = new h.Vector3();
    function s(c, l) {
      l.decompose(i, n, r), c.position.copy(i), c.quaternion.copy(n), c.scale.copy(r), c.updateMatrix();
    }
    function a(c, l) {
      const u = [...c.children];
      for (const d of u) {
        const f = T(c), g = T(d);
        if (f.layerName)
          if (!g.layerName)
            g.layerName = f.layerName;
          else {
            const m = xi(
              g.layerName,
              f.layerName
            );
            m !== g.layerName && (g.layerName === "0" && (g.authoredLayerName = "0"), g.layerName = m);
          }
        d.children.length > 0 ? a(d, l) : (d.updateMatrixWorld(!0), d.visible = Mi(d), t.push({
          object: d,
          relativeMatrix: l.clone().multiply(d.matrixWorld)
        })), c.remove(d);
      }
    }
    e.updateMatrixWorld(!0), a(e, e.matrixWorld.clone().invert());
    for (const c of t) {
      const { object: l, relativeMatrix: u } = c;
      s(l, u), e.add(l);
    }
    e.updateMatrixWorld(!0);
  }
  /**
   * Remove the specified object from its parent and release geometry and material resource used
   * by the object.
   * @param object Input object to dispose
   */
  static disposeObject(e, t = !0) {
    t && e.removeFromParent(), (e instanceof h.Mesh || e instanceof h.Line || e instanceof h.Points) && e.geometry && e.geometry.dispose(), (e instanceof h.Mesh || e instanceof h.Line || e instanceof h.Points) && (Array.isArray(e.material) ? e.material : [e.material]).forEach((n) => {
      var r, s, a, c, l, u, d, f;
      n.dispose(), (r = n.map) == null || r.dispose(), (s = n.envMap) == null || s.dispose(), (a = n.lightMap) == null || a.dispose(), (c = n.bumpMap) == null || c.dispose(), (l = n.normalMap) == null || l.dispose(), (u = n.roughnessMap) == null || u.dispose(), (d = n.metalnessMap) == null || d.dispose(), (f = n.alphaMap) == null || f.dispose();
    }), e.children.forEach((i) => this.disposeObject(i)), "geometry" in e && (e.geometry = null), "material" in e && (e.material = null), e.children = [];
  }
  /**
   * Flatten the hierarchy of this object so that all children are moved to be direct children of
   * this entity. Preserve transformations.
   */
  flatten() {
    S.flattenObject(this);
  }
  /**
   * Marks one drawable or placement container for the unbatched scene path.
   */
  markDrawableUnbatched(e) {
    w(e).noBatch = !0;
  }
  /**
   * Marks every geometry leaf currently under this entity as unbatched.
   *
   * Only render leaves (objects with both geometry and material) are tagged.
   * Entity containers such as {@link AcTrLine} also store a geometry reference
   * for bounds/metadata and must not enter the unbatched clone path themselves.
   */
  markUnbatchedLeaves() {
    this.traverse((e) => {
      !("geometry" in e) || !("material" in e) || !(e.geometry instanceof h.BufferGeometry) || this.markDrawableUnbatched(e);
    });
  }
  finalizeLeafDrawables() {
    this.resolveDrawMode() === "unbatch" && this.markUnbatchedLeaves();
  }
  /**
   * Remove this object from its parent and release geometry and material resource used by this object.
   */
  dispose() {
    S.disposeObject(this);
  }
  /**
   * Builds drawable geometry asynchronously (for example via a worker).
   *
   * Progressive loading uses this path; interactive previews and non-progressive
   * conversion prefer {@link syncDraw}.
   */
  async asyncDraw() {
  }
  /**
   * Builds or refreshes drawable geometry synchronously.
   *
   * Deferred entity types such as MTEXT and block references override this
   * method. The default implementation is a no-op for entities whose geometry
   * is fully produced during worldDraw conversion.
   */
  syncDraw() {
  }
  /**
   * Returns true when drawable child geometry is already attached.
   */
  hasDrawableGeometry() {
    return this.children.length > 0;
  }
  /**
   * Direct child count for {@link AcGiEntity.childCount}.
   *
   * Used by {@link AcDbRenderingCache} to skip {@link compactForInstancing} on
   * tiny block templates. For {@link AcTrGroup}, this is the post-flatten leaf
   * count under this object.
   */
  get childCount() {
    return this.children.length;
  }
  /**
   * @inheritdoc
   */
  addChild(e) {
    this.add(e);
  }
  /**
   * @inheritdoc
   */
  applyMatrix(e) {
    const t = Bi.createMatrix4(e);
    this.applyMatrix4(t), this.updateMatrixWorld(!0), this._wcsBbox.isEmpty() || this._wcsBbox.applyMatrix4(t);
  }
  /**
   * @inheritdoc
   */
  highlight() {
    this.highlightObject(this);
  }
  /**
   * Highlight the specified object.
   */
  highlightObject(e) {
    if ("material" in e) {
      const t = e.material, i = T(e);
      if (i.originalMaterial == null) {
        const n = F.cloneMaterial(t);
        F.setMaterialColor(n), i.originalMaterial = t, e.material = n;
      }
    } else e.children.length > 0 && e.children.forEach((t) => {
      this.highlightObject(t);
    });
  }
  /**
   * @inheritdoc
   */
  unhighlight() {
    this.unhighlightObject(this);
  }
  /**
   * @inheritdoc
   */
  fastDeepClone() {
    const e = new S(this.renderContext);
    return e.copy(this, !1), this.copyGeometry(this, e), e;
  }
  /**
   * @inheritdoc
   */
  copy(e, t) {
    return this.objectId = e.objectId, this.ownerId = e.ownerId, this.layerName = e.layerName, this.wcsBbox = e.wcsBbox, super.copy(e, t);
  }
  /**
   * Clone geometries in the source's direct children and copy them to the target
   * @param source Input the source entity
   * @param target Input the target entity
   */
  copyGeometry(e, t) {
    for (let i = 0; i < e.children.length; i++) {
      const n = e.children[i];
      if (n instanceof S) {
        t.add(n.fastDeepClone());
        continue;
      }
      const r = n.clone(!1);
      "geometry" in r && (r.geometry = r.geometry.clone()), t.add(r);
    }
  }
  /**
   * Unhighlight the specified object
   */
  unhighlightObject(e) {
    if ("material" in e) {
      const t = e.material, i = T(e);
      e.material = i.originalMaterial, delete i.originalMaterial, Array.isArray(t) ? t.forEach((n) => n.dispose()) : t instanceof h.Material && t.dispose();
    } else e.children.length > 0 && e.children.forEach((t) => {
      this.unhighlightObject(t);
    });
  }
  createColorArray(e, t) {
    const i = (e >> 16 & 255) / 256, n = (e >> 8 & 255) / 256, r = (e & 255) / 256, s = new Float32Array(t * 3);
    for (let a = 0, c = 0; a < t; a++)
      s[c] = i, s[c + 1] = n, s[c + 2] = r, c += 3;
    return s;
  }
}
const Xn = 19 / 21, Yn = 31.535195530726 / (63 * 0.7);
function ct(o) {
  if (!Number.isFinite(o.width) || o.width <= 0 || !Number.isFinite(o.height) || o.height <= 0 || (o.rotation ?? 0) !== 0 || ![1, 2, 4, 5, 7, 8].includes(o.attachmentPoint ?? 1) || o.drawingDirection != null && ![1, 5].includes(o.drawingDirection) || o.directionVector != null && (o.directionVector.x <= 0 || o.directionVector.y !== 0 || o.directionVector.z !== 0) || /\\[PpSX]|[\r\n\t]/.test(o.text))
    return;
  let e = 0, t = 0, i = !1, n = "";
  for (; e < o.text.length; ) {
    const a = o.text[e];
    if (a === " ") {
      t++, e++;
      continue;
    }
    if (a === "{" || a === "}") {
      n += a, e++;
      continue;
    }
    const c = o.text.slice(e).match(/^\\(?:[fF][^;]+|[HW][-+\d.eEx]+);/);
    if (c) {
      n += c[0], e += c[0].length, i = !0;
      continue;
    }
    break;
  }
  const r = /^(?: {2,}[^\\{}\s]+| +\d+ *)$/.test(o.text) && o.width >= 1.5 * o.height && [1, 4, 7].includes(o.attachmentPoint ?? 1);
  if (!t || !i && !r || e === o.text.length || o.text[e] === "\\")
    return;
  const s = {
    ...o,
    width: 1 / 0,
    attachmentPoint: 1,
    position: { x: 0, y: 0, z: 0 }
  };
  return [
    { ...s, text: "M" + o.text },
    { ...s, text: "M" + n + o.text.slice(e) }
  ];
}
function Qt(o, e, t) {
  if (!ct(o) || e.length !== 2) return o;
  const i = e.map((c) => c.filter((l) => l.char.trim()));
  if (i.some(
    (c) => c.length < 2 || c[0].char !== "M" || c.some(
      (l) => !l.box || !Number.isFinite(l.box.min.x) || !Number.isFinite(l.box.max.x)
    )
  ) || i[0].map((c) => c.char).join("") !== i[1].map((c) => c.char).join(""))
    return o;
  let n = i[0][1].box.min.x - i[1][1].box.min.x;
  if (!(n > 0)) return o;
  const r = o.text.match(/^( +)(kg|件|条|％|%|\d+) *$/);
  if (r && t && /^fangsong_gb2312$/i.test(t.font) && !t.bigFont && (!t.extendedFont || /^fangsong_gb2312$/i.test(t.extendedFont))) {
    const c = o.widthFactor || t.widthFactor || 1;
    if (!Number.isFinite(c) || c <= 0) return o;
    const l = /^[件条％]$/.test(r[2]) ? Yn : Xn;
    n = r[1].length * o.height * c * l;
  }
  const s = Math.max(...i[0].slice(1).map((c) => c.box.max.x)) - i[0][1].box.min.x;
  if (!(n > 0) || s + n > o.width) return o;
  const a = [2, 5, 8].includes(o.attachmentPoint ?? 1);
  return {
    ...o,
    position: {
      ...o.position,
      x: o.position.x + n * (a ? 0.5 : 1)
    }
  };
}
function lt(o) {
  return /^ +\d+$/.test(o.text) && Number.isFinite(o.width) && o.width > 0 && Number.isFinite(o.height) && o.height > 0 && o.width < 1.5 * o.height && (o.attachmentPoint ?? 1) === 1 && (o.rotation ?? 0) === 0 && (o.drawingDirection == null || [1, 5].includes(o.drawingDirection)) && (o.directionVector == null || o.directionVector.x > 0 && o.directionVector.y === 0 && o.directionVector.z === 0);
}
function qt(o, e) {
  if (!lt(o) || e.map((l) => l.char).join("") !== o.text || e.some(
    (l) => !l.box || !Number.isFinite(l.box.min.x) || !Number.isFinite(l.box.max.x)
  ))
    return o;
  const t = e.filter((l) => l.char === " "), i = e.filter((l) => l.char !== " "), n = Math.min(...t.map((l) => l.box.min.x)), r = Math.max(...t.map((l) => l.box.max.x)), s = Math.min(...i.map((l) => l.box.min.x)), a = Math.max(...i.map((l) => l.box.max.x)), c = o.lineSpaceFactor ?? 1;
  return !Number.isFinite(c) || c <= 0 || r - n > o.width || a - s > o.width || s < r || a < s ? o : a - n <= o.width ? {
    ...o,
    text: o.text.trimStart(),
    position: { ...o.position, x: o.position.x + s - n }
  } : {
    ...o,
    text: o.text.trimStart(),
    position: {
      ...o.position,
      y: o.position.y - o.height * (5 / 3) * c
    }
  };
}
function ht(o) {
  return o.width > 0 && Number.isFinite(o.width) && o.height > 0 && (o.rotation ?? 0) === 0 && [1, 4, 7].includes(o.attachmentPoint ?? 1) && (o.drawingDirection == null || [1, 5].includes(o.drawingDirection)) && !/\\[PpSX]|[\r\n]/.test(o.text) && /[\u3400-\u9fff]/.test(o.text) && /[。，；：！？、）】》」』][}\s]*$/.test(o.text);
}
function Jt(o, e) {
  if (!ht(o) || !e.length) return o;
  const t = e.map((r) => r.box);
  if (t.some(
    (r) => !r || !Number.isFinite(r.min.x) || !Number.isFinite(r.max.x)
  ))
    return o;
  const i = Math.min(...t.map((r) => r.min.x)), n = Math.max(...t.map((r) => r.max.x));
  return i < o.position.x - 1e-6 || n > o.position.x + o.width + 1e-6 ? o : { ...o, width: o.width + 2 * o.height };
}
function Mt(o) {
  return /^(?:\\pxq[clr];)?[0-9]+(?:\.[0-9]+)?(?:°|%%[dD])(?:(?:±|%%[pP])[0-9]+(?:\.[0-9]+)?(?:°|%%[dD]|['′]))?$/.test(
    o
  );
}
function ei(o) {
  const e = /^(?:\\pxq[clr];)?[RrØ⌀Φφ]?[0-9]+(?:\.[0-9]+)?(?:±|%%[pP])[0-9]+(?:\.[0-9]+)?$/.test(
    o.text
  );
  return o.width > 0 && Number.isFinite(o.width) && // Only horizontal MTEXT; native TEXT uses BOTTOM_TO_TOP (4).
  (o.drawingDirection == null || o.drawingDirection === 1 || o.drawingDirection === 5) && (e || Kn(o.text) || Mt(o.text) || /^(?:\\pxq[clr];)?[A-Za-z0-9][A-Za-z0-9._/\-]+$/.test(o.text));
}
function Kn(o) {
  let e = o.replace(/^\\A[012];/, ""), t = 0;
  for (const n of e)
    if (n === "{" && ++t > 1 || n === "}" && --t < 0)
      return !1;
  return t !== 0 || [...e.matchAll(/\\[HW](\d+(?:\.\d+)?|\.\d+)x?;/g)].some((n) => !(Number(n[1]) > 0)) ? !1 : (e = e.replace(/\\[HW](\d+(?:\.\d+)?|\.\d+)x?;/g, "").replace(/[{}]/g, ""), /^\d+(?:\.\d+)?(?:±\d+(?:\.\d+)?)?×\d+(?:\.\d+)?°$/.test(e));
}
function ti(o, e) {
  var l;
  if (!Number.isFinite(e) || e <= o.width)
    return o;
  const t = e + o.height, n = ((o.attachmentPoint ?? 1) - 1) % 3 / 2, r = (l = o.text.match(/^\\pxq([clr]);/)) == null ? void 0 : l[1], a = (n - (r === "r" ? 1 : r === "l" ? 0 : r === "c" ? 0.5 : n)) * (t - o.width), c = o.rotation ?? 0;
  return {
    ...o,
    width: t,
    position: {
      ...o.position,
      x: o.position.x + Math.cos(c) * a,
      y: o.position.y + Math.sin(c) * a
    }
  };
}
function Zn(o) {
  const e = o.match(/^((?:\\A[012];)?\{((?:\\[HW](?:\d+(?:\.\d+)?|\.\d+)x?;)+))([^{}\\]+)(\})$/);
  if (!(!e || !Mt(e[3]) || [...e[2].matchAll(/\\[HW]([\d.]+)x?;/g)].some((i) => !(Number(i[1]) > 0))))
    return e[1] + e[3].replace(/%%d/gi, "°").replace(/%%p/gi, "±") + e[4];
}
function Qn(o) {
  var n;
  const e = ((n = o.match(/^\\px(?:sm\d+(?:\.\d+)?(?:,q[lcrj])?|q[lcrj]);/)) == null ? void 0 : n[0]) ?? "", t = o.slice(e.length);
  if (!/[\u3400-\u9fff]/.test(t) || /[\\{}\r\n]/.test(t) || !/\d%%d/i.test(t))
    return;
  const i = t.replace(/(\d)%%d/gi, "$1°").replace(/(\d)%%p(?=[+-]?\d)/gi, "$1±");
  return i.includes("%%") ? void 0 : e + i;
}
function ii(o) {
  if ((o.drawingDirection == null || [1, 5].includes(o.drawingDirection)) && /%%[dDpP]/.test(o.text)) {
    const t = Mt(o.text) ? o.text.replace(/%%d/gi, "°").replace(/%%p/gi, "±") : /^\d+\/\d+(?:\.\d+)?%%d$/i.test(o.text) ? o.text.replace(/%%d/gi, "°") : Zn(o.text) ?? Qn(o.text);
    t != null && (o = { ...o, text: t });
  }
  const e = o.text.match(/^\\pxsm((?:\d+(?:\.\d*)?|\.\d+));/);
  if (e && !/\\[pPNX]|[\r\n]/.test(o.text.slice(e[0].length))) {
    const t = Number(e[1]);
    if (Number.isFinite(t) && t >= 0.25 && t <= 4)
      return t === o.lineSpaceFactor ? o : { ...o, lineSpaceFactor: t };
  }
  return o;
}
function ni(o) {
  return /^simfang_0(?:\.ttf)?$/i.test(o.font) && /^fangsong_gb2312$/i.test(o.extendedFont ?? "") && !o.bigFont ? { ...o, font: o.extendedFont } : o;
}
const Li = 256 / 179, Ti = /^(?:\\pxsm[\d.]+;)?\{\\W(\d+(?:\.\d+)?);([\u3400-\u9fff\u3001\u3002\uff0c\uff1a\uff1b\uff01\uff1f]+)\}$/, qn = /^\{\\W(\d+(?:\.\d+)?);([\u3400-\u9fff\u3001\u3002\uff0c\uff1a\uff1b\uff01\uff1f0-9.±×°]+)\}$/, Fi = (o) => /[\u3400-\u9fff\u3001\u3002\uff0c\uff1a\uff1b\uff01\uff1f]/.test(o);
function Ei(o) {
  return ["口", ...new Set([...o].filter((e) => !Fi(e)))];
}
function Jn(o) {
  return /\d/.test(o) ? (o === "1" ? 16 : 20) / 21 : o === "." ? 10 / 21 : o === "±" ? 26 / 21 : o === "°" ? 8 / 21 : Li;
}
function Di(o, e) {
  if (!/^fangsong_gb2312$/i.test(e.font) || e.bigFont || e.extendedFont && !/^fangsong_gb2312$/i.test(e.extendedFont) || !(o.height > 0) || !Number.isFinite(o.height) || !(o.width > 0) || !Number.isFinite(o.width) || (o.rotation ?? 0) !== 0 || ![1, 4, 7].includes(o.attachmentPoint ?? 1) || o.drawingDirection != null && ![1, 5].includes(o.drawingDirection) || o.directionVector && (o.directionVector.x <= 0 || o.directionVector.y !== 0 || o.directionVector.z !== 0))
    return;
  const t = o.text.match(qn), i = o.text.match(Ti) ?? (t && /[\u3400-\u9fff]/.test(t[2]) && /\d°/.test(t[2]) ? t : null);
  return i && Number(i[1]) > 0 && Number.isFinite(Number(i[1])) ? i : void 0;
}
function ri(o, e) {
  const t = Di(o, e);
  if (t)
    return {
      ...o,
      text: `{\\W${t[1]};${Ei(t[2]).map((i) => i.repeat(2)).join("")}}`,
      width: 1 / 0,
      attachmentPoint: 1,
      position: { x: 0, y: 0, z: 0 }
    };
}
function si(o, e, t) {
  const i = Di(o, e);
  if (i && !Ti.test(o.text)) {
    const s = Ei(i[2]);
    if (t.length !== s.length * 2) return o;
    const a = /* @__PURE__ */ new Map();
    let c = 0;
    for (let d = 0; d < s.length; d++) {
      const f = s[d], g = t[d * 2], m = t[d * 2 + 1];
      if (g.char !== f || m.char !== f || !g.box || !m.box) return o;
      const p = m.box.min.x - g.box.min.x, y = o.height * Number(i[1]) * Jn(f) / p;
      if (!Number.isFinite(y) || y < 0.2 || y > 1.5) return o;
      if (d === 0) {
        if (y < 0.95 || y > 1.05) return o;
        c = p;
      } else {
        const b = c * (/[0-9.]/.test(f) ? 0.5 : 1);
        if (Math.abs(p / b - 1) > 0.01) return o;
      }
      a.set(f, y);
    }
    let l = "", u = NaN;
    for (const d of i[2]) {
      const f = a.get(Fi(d) ? "口" : d);
      f !== u && (l += `\\T${f};`), l += d, u = f;
    }
    return { ...o, text: `{\\W${i[1]};${l}}` };
  }
  if (!i || t.length !== 2 || t.some((s) => s.char !== "口" || !s.box))
    return o;
  const n = t[1].box.min.x - t[0].box.min.x, r = o.height * Number(i[1]) * Li / n;
  return !Number.isFinite(r) || r < 0.95 || r > 1.05 || Math.abs(r - 1) < 1e-6 ? o : { ...o, text: o.text.replace(/(\\W[\d.]+;)/, `$1\\T${r};`) };
}
const oi = /[\u3400-\u9fff\u3000-\u303f\uff00-\uffef\u2014\u2018\u2019\u201c\u201d]/;
function Pi(o) {
  const e = o.match(/^(\\px(?:sm[\d.]+(?:,q[lcrj])?|q[lcrj]);)/);
  return e ? { prefix: e[1], body: o.slice(e[1].length) } : { prefix: "", body: o };
}
function zi(o) {
  const { body: e } = Pi(o);
  if (!e || /\\[PpTNXtn]|[\r\n]/.test(e)) return;
  const t = e.match(/^\{(\\f[^;]+;)([^\\{}]+)\}$/), i = t ? t[2] : e;
  if (!(!i || /[\\{}]/.test(i) || ![...i].some((r) => oi.test(r)) || [...i].filter((r) => oi.test(r)).length < i.length * 0.5))
    return i;
}
function Pe(o) {
  return !(o.width > 0) || !Number.isFinite(o.width) || !(o.height > 0) || !Number.isFinite(o.height) || (o.rotation ?? 0) !== 0 || ![1, 2, 4, 5, 7, 8].includes(o.attachmentPoint ?? 1) || o.drawingDirection != null && ![1, 5].includes(o.drawingDirection) || o.directionVector != null && (o.directionVector.x <= 0 || o.directionVector.y !== 0 || o.directionVector.z !== 0) ? !1 : zi(o.text) != null;
}
function ai(o) {
  if (Pe(o))
    return {
      ...o,
      width: 1 / 0,
      attachmentPoint: 1,
      position: { x: 0, y: 0, z: 0 }
    };
}
function er(o, e) {
  const t = `\\T${Number(e.toFixed(6))};`, { prefix: i, body: n } = Pi(o), r = n.match(/^\{(\\f[^;]+;)([^\\{}]+)\}$/);
  return r ? `${i}{${r[1]}${t}${r[2]}}` : `${i}${t}${n}`;
}
function ci(o, e) {
  if (!Pe(o) || !e.length) return o;
  const t = zi(o.text);
  if (!t) return o;
  const i = e.filter((c) => c.char.trim());
  if (i.map((c) => c.char).join("") !== t || i.some(
    (c) => !c.box || !Number.isFinite(c.box.min.x) || !Number.isFinite(c.box.max.x)
  ))
    return o;
  const n = Math.min(...i.map((c) => c.box.min.x)), s = Math.max(...i.map((c) => c.box.max.x)) - n;
  if (!(s > o.width * 1.005)) return o;
  const a = o.width / s;
  return a >= 0.55 && a < 0.999 ? { ...o, text: er(o.text, a) } : o;
}
class li {
  constructor(e) {
    this.unsupportedTextStyles = {}, this._styleManager = e;
  }
  getMeshBasicMaterial(e) {
    const t = Q.createTraitsForMText(
      e,
      this._styleManager.currentBackgroundColor
    );
    return this._styleManager.getMTextFillMaterial(t);
  }
  getLineBasicMaterial(e) {
    const t = Q.createTraitsForMText(
      e,
      this._styleManager.currentBackgroundColor
    );
    return this._styleManager.getLineMaterial(t, !0);
  }
}
const U = class U {
  constructor() {
  }
  /**
   * Get the singleton instance of AcTrMTextRenderer
   */
  static getInstance() {
    return U._instance || (U._instance = new U()), U._instance;
  }
  /**
   * Override text renderer's default style manager with cad-viewer's style manager so
   * that cad-viewer's style manager can manage materials used by texts too.
   * @param value - New style manager
   */
  overrideStyleManager(e) {
    if (this._styleManager = e, this._renderer) {
      const t = new li(e);
      this._renderer.setStyleManager(t);
    }
  }
  /**
   * Set URL to load fonts
   * @param value - URL to load fonts
   */
  setFontUrl(e) {
    this._fontUrl = e, this.applyFontUrl();
  }
  /**
   * Set render mode to use by mtext renderer
   * @param mode - Render mode
   */
  setRenderMode(e) {
    this._renderMode = e, this._renderer && (this._renderer.setDefaultMode(e), this.applyFontUrl());
  }
  /**
   * Sets the default text and symbol font fallback chains on the active renderer
   * and syncs them to Web Workers.
   *
   * @param fonts - A preset name, a single font name, or an ordered list of font names
   */
  async setDefaultFonts(e) {
    this._defaultFonts = e, await this.applyDefaultFonts();
  }
  /**
   * Mirrors {@link FontManager.lazyFontLoading} onto the main thread and worker pool.
   */
  async setLazyFontLoading(e) {
    this._lazyFontLoading = e, N.instance.lazyFontLoading = e, await this.applyLazyFontLoading();
  }
  /**
   * When true with lazy loading, {@link asyncRenderMText} / {@link asyncRenderShape}
   * wait for referenced fonts before building glyph geometry.
   */
  async setAwaitFontsBeforeDraw(e) {
    this._awaitFontsBeforeDraw = e, N.instance.awaitFontsBeforeDraw = e, await this.applyAwaitFontsBeforeDraw();
  }
  /**
   * Render MText using the current mode asynchronously
   */
  async asyncRenderMText(e, t, i = we()) {
    if (!this._renderer)
      throw new Error("AcTrMTextRenderer not initialized!");
    t = ni(t), e = ii(e);
    const n = ri(e, t);
    if (n) {
      const a = await this._renderer.asyncRenderMText(
        n,
        t,
        i
      );
      e = si(
        e,
        t,
        a.createLayoutData().chars
      );
    }
    const r = ct(e);
    if (r) {
      const a = await Promise.all(
        r.map(
          (c) => this._renderer.asyncRenderMText(c, t, i)
        )
      );
      e = Qt(
        e,
        a.map((c) => c.createLayoutData().chars),
        t
      );
    } else if (lt(e)) {
      const a = await this._renderer.asyncRenderMText(
        { ...e, width: 1 / 0 },
        t,
        i
      );
      e = qt(
        e,
        a.createLayoutData().chars
      );
    } else if (ht(e)) {
      const a = await this._renderer.asyncRenderMText(
        { ...e, width: 1 / 0 },
        t,
        i
      );
      e = Jt(
        e,
        a.createLayoutData().chars
      );
    } else if (Pe(e)) {
      const a = ai(e), c = await this._renderer.asyncRenderMText(
        a,
        t,
        i
      );
      e = ci(
        e,
        c.createLayoutData().chars
      );
    } else if (ei(e)) {
      const a = await this._renderer.asyncRenderMText(
        { ...e, width: 1 / 0 },
        t,
        i
      );
      e = ti(
        e,
        a.box.max.x - a.box.min.x
      );
    }
    return await this._renderer.asyncRenderMText(
      e,
      t,
      i
    );
  }
  /**
   * Render MText using the current mode synchronously
   */
  syncRenderMText(e, t, i = we()) {
    if (this.ensureRendererCreated(), !this._renderer)
      throw new Error("AcTrMTextRenderer not initialized!");
    t = ni(t), e = ii(e);
    const n = ri(e, t);
    if (n) {
      const a = this._renderer.syncRenderMText(
        n,
        t,
        i
      );
      e = si(
        e,
        t,
        a.createLayoutData().chars
      );
    }
    const r = ct(e);
    if (r) {
      const a = r.map(
        (c) => this._renderer.syncRenderMText(c, t, i)
      );
      e = Qt(
        e,
        a.map((c) => c.createLayoutData().chars),
        t
      );
    } else if (lt(e)) {
      const a = this._renderer.syncRenderMText(
        { ...e, width: 1 / 0 },
        t,
        i
      );
      e = qt(
        e,
        a.createLayoutData().chars
      );
    } else if (ht(e)) {
      const a = this._renderer.syncRenderMText(
        { ...e, width: 1 / 0 },
        t,
        i
      );
      e = Jt(
        e,
        a.createLayoutData().chars
      );
    } else if (Pe(e)) {
      const a = ai(e), c = this._renderer.syncRenderMText(
        a,
        t,
        i
      );
      e = ci(
        e,
        c.createLayoutData().chars
      );
    } else if (ei(e)) {
      const a = this._renderer.syncRenderMText(
        { ...e, width: 1 / 0 },
        t,
        i
      );
      e = ti(
        e,
        a.box.max.x - a.box.min.x
      );
    }
    return this._renderer.syncRenderMText(
      e,
      t,
      i
    );
  }
  async asyncRenderShape(e, t, i = we()) {
    if (!this._renderer)
      throw new Error("AcTrMTextRenderer not initialized!");
    return this._renderer.asyncRenderShape(
      e,
      t,
      i
    );
  }
  syncRenderShape(e, t, i = we()) {
    if (this.ensureRendererCreated(), !this._renderer)
      throw new Error("AcTrMTextRenderer not initialized!");
    return this._renderer.syncRenderShape(
      e,
      t,
      i
    );
  }
  /**
   * Initialize the renderer.
   *
   * When render mode is `main`, the unified renderer is created without
   * eagerly spawning web workers. The worker URL is still stored so worker
   * mode can be enabled later if needed.
   *
   * @param workerUrl - URL to the worker script used when render mode is `worker`
   */
  initialize(e) {
    e !== void 0 && (this._workerUrl = e), this._renderer && (this._renderer.destroy(), this._renderer = void 0);
    const t = this._renderMode ?? "worker", i = this._workerUrl ? { workerUrl: this._workerUrl } : {};
    if (t === "worker") {
      if (!this._workerUrl)
        throw new Error(
          "AcTrMTextRenderer worker URL is required for worker render mode"
        );
      this._renderer = new Ft("worker", i);
    } else
      this._renderer = new Ft("main", i);
    if (this._renderMode && this._renderer.setDefaultMode(this._renderMode), this.applyFontUrl(), this.applyDefaultFonts(), this.applyLazyFontLoading(), this.applyAwaitFontsBeforeDraw(), this._styleManager) {
      const n = new li(this._styleManager);
      this._renderer.setStyleManager(n);
    }
  }
  /**
   * Estimates memory used by mtext-renderer (loaded fonts, caches, workers).
   *
   * Prefers {@link UnifiedRenderer.estimateMemoryUsage} when the renderer is
   * initialized; otherwise falls back to the main-thread {@link FontManager}.
   */
  async estimateMemoryUsage() {
    if (this._renderer)
      return this._renderer.estimateMemoryUsage();
    const e = N.instance.estimateMemoryUsage({ id: "main" });
    return {
      collectedAt: Date.now(),
      totalEstimatedBytes: e.totalEstimatedBytes,
      mainThread: e,
      workers: [],
      indexedDbFontCache: {
        fontCount: 0,
        totalBytes: 0,
        fonts: []
      }
    };
  }
  /**
   * Dispose of the renderer and reset cached configuration.
   */
  dispose() {
    this._renderer && (this._renderer.destroy(), this._renderer = void 0), this._workerUrl = void 0, this._renderMode = void 0, this._defaultFonts = void 0, this._lazyFontLoading = void 0, this._awaitFontsBeforeDraw = void 0;
  }
  /**
   * Dispose and discard the singleton instance.
   */
  static resetInstance() {
    U.getInstance().dispose(), U._instance = null;
  }
  ensureRendererCreated() {
    !this._renderer && this._workerUrl && this.initialize(this._workerUrl);
  }
  applyFontUrl() {
    this._renderer && this._fontUrl && this._renderer.setFontUrl(this._fontUrl);
  }
  async applyDefaultFonts() {
    this._renderer && this._defaultFonts !== void 0 && await this._renderer.setDefaultFonts(this._defaultFonts);
  }
  async applyLazyFontLoading() {
    this._renderer && this._lazyFontLoading !== void 0 && await this._renderer.setLazyFontLoading(this._lazyFontLoading);
  }
  async applyAwaitFontsBeforeDraw() {
    this._renderer && this._awaitFontsBeforeDraw !== void 0 && await this._renderer.setAwaitFontsBeforeDraw(this._awaitFontsBeforeDraw);
  }
};
U._instance = null;
let oe = U;
const hi = /* @__PURE__ */ new h.Box3(), Ze = /* @__PURE__ */ new h.Vector3();
class Ri extends S {
  /**
   * Creates a glyph entity with shared trait and color state.
   *
   * Subclasses must assign entity-specific fields before calling {@link syncDraw}.
   * The base constructor intentionally does not draw so subclass fields are
   * available to {@link renderSync} and {@link describeRenderFailure}.
   *
   * @param context Active renderer context that owns style and batching policy.
   * @param traits CAD sub-entity traits used to resolve color and layer behavior.
   * @param style Resolved text style for the mtext-renderer.
   */
  constructor(e, t, i) {
    super(e), this._style = i, this._entityTraits = I.snapshotEntityTraits(t), this._colorSettings = I.buildColorSettingsFromTraits(
      t,
      e.styleManager.currentBackgroundColor
    );
  }
  /**
   * Reapplies CAD text materials from the stored entity traits snapshot.
   *
   * Called when layer color or background changes so glyph drawables pick up the
   * latest resolved display color without rebuilding geometry.
   *
   * @param layerTraits Optional layer-level trait overrides, typically the owning
   *   layer color when the entity color is BYLAYER.
   */
  refreshTextMaterials(e) {
    if (this._colorSettings = I.buildColorSettingsFromTraits(
      {
        ...Q.createDefaultTraits(),
        color: this._entityTraits.color,
        layer: this._entityTraits.layer
      },
      this.renderContext.styleManager.currentBackgroundColor
    ), e != null && e.color && this._entityTraits.color.isByLayer) {
      const t = e.color.RGB;
      typeof t == "number" && (this._colorSettings.byLayerColor = t);
    }
    I.rematerializeTextHierarchy(
      this,
      this._entityTraits,
      this.renderContext.styleManager
    );
  }
  /**
   * Builds glyph geometry synchronously and attaches it to this entity.
   *
   * No-op when the mtext-renderer has not been initialized yet.
   */
  syncDraw() {
    const e = oe.getInstance();
    if (e)
      try {
        this._rendered = this.renderSync(e), this.attachRendered(this._rendered);
      } catch (t) {
        G.info(
          `Failed to render ${this.describeRenderFailure()} with the following error:
`,
          t
        );
      }
  }
  /**
   * Builds glyph geometry asynchronously and attaches it to this entity.
   *
   * No-op when the mtext-renderer has not been initialized yet.
   */
  async asyncDraw() {
    const e = oe.getInstance();
    if (e)
      try {
        this._rendered = await this.renderAsync(e), this.attachRendered(this._rendered);
      } catch (t) {
        G.info(
          `Failed to render ${this.describeRenderFailure()} with the following error:
`,
          t
        );
      }
  }
  /**
   * Traits snapshot suitable for reconstructing this glyph via its constructor.
   */
  traitsForClone() {
    return {
      ...Q.createDefaultTraits(),
      color: this._entityTraits.color,
      layer: this._entityTraits.layer
    };
  }
  /**
   * Copies shared glyph state after a subclass constructs a typed clone shell.
   */
  copyGlyphIdentity(e) {
    this.copy(e, !1), this._style = { ...e._style }, this._entityTraits = { ...e._entityTraits }, this._colorSettings = { ...e._colorSettings };
  }
  /**
   * Gets intersections between a casted ray and this glyph entity.
   *
   * The mtext renderer provides a logical hit-test when its cached layout is
   * still available. After this entity is flattened for batching, that logical
   * hierarchy may no longer report a hit. In that case we fall back to the
   * entity selection box, which is rebuilt from rendered child geometry in
   * {@link updateSelectionBox}.
   *
   * @param raycaster Raycaster configured by the active view.
   * @param intersects Output array populated with any detected intersections.
   */
  raycast(e, t) {
    var n;
    const i = t.length;
    (n = this._rendered) == null || n.raycast(e, t), !(t.length > i || this.wcsBbox.isEmpty()) && (hi.copy(this.wcsBbox), e.ray.intersectBox(hi, Ze) && t.push({
      distance: e.ray.origin.distanceTo(Ze),
      point: Ze.clone(),
      object: this,
      face: null,
      faceIndex: void 0,
      uv: void 0
    }));
  }
  /**
   * Resolves whether this glyph entity should batch with other drawables.
   *
   * Delegates to {@link AcTrBatchDrawPolicy} using the subclass insertion point.
   *
   * @returns `'batch'` when the entity can share batched geometry, otherwise
   *   `'unbatch'`.
   */
  resolveDrawMode() {
    return this.batchDrawPolicy.resolveDrawMode({
      position: this.getDrawPosition()
    });
  }
  /**
   * Attaches rendered glyph output and prepares it for batching and selection.
   *
   * The mtext renderer can return a nested hierarchy of meshes and line objects.
   * Batched entities flatten that hierarchy so each renderable leaf becomes a
   * direct child of this entity. Unbatched entities keep the renderer root intact
   * and store trait metadata on the drawable for per-object material updates.
   * Every leaf is marked for bounding-box-based intersection because glyph
   * outlines are often too thin for pleasant CAD-style point selection.
   *
   * @param rendered Rendered glyph object returned by the shared mtext-renderer.
   */
  attachRendered(e) {
    this.add(e);
    const t = bi(e);
    this.resolveDrawMode() === "unbatch" ? (this.markDrawableUnbatched(t), I.storeTextEntityTraitsOnDrawable(
      t,
      this._entityTraits
    )) : this.flatten(), I.rematerializeTextHierarchy(
      this,
      this._entityTraits,
      this.renderContext.styleManager
    ), this.removeInvalidGeometryLeaves(), this.traverse((i) => {
      w(i).bboxIntersectionCheck = !0;
    }), this.updateSelectionBox(e);
  }
  /**
   * Rebuilds the entity selection box used by the scene spatial index.
   *
   * The box exposed by the mtext renderer describes its logical layout, including
   * vertical space above baseline-drawn glyphs. The box computed from rendered
   * children tracks visible geometry more closely. Use child geometry as the
   * anchor for selection, then merge the renderer box only when it overlaps the
   * geometry so legitimate spacing is preserved while displaced renderer boxes
   * are ignored.
   *
   * @param rendered Rendered glyph object whose logical box is used as fallback.
   */
  updateSelectionBox(e) {
    const t = this.computeGeometryBox();
    if (t.isEmpty()) {
      this.wcsBbox = e.box;
      return;
    }
    if (!e.box.isEmpty() && e.box.intersectsBox(t)) {
      this.wcsBbox = t.clone().union(e.box);
      return;
    }
    this.wcsBbox = t;
  }
  /**
   * Computes a bounding box from all renderable child geometry.
   *
   * Each child geometry owns a local bounding box. After flattening, child
   * transforms carry placement that used to live in intermediate groups, so
   * each child box is transformed by the child's matrix before being unioned
   * into the result.
   *
   * @returns Bounding box containing all child meshes, lines, and points.
   */
  computeGeometryBox() {
    const e = new h.Box3(), t = new h.Box3();
    return this.updateMatrixWorld(!0), this.traverse((i) => {
      if (!this.hasGeometry(i)) return;
      const n = i.geometry, r = x.safeComputeBoundingBox(n);
      r != null && (i.updateMatrixWorld(!0), t.copy(r).applyMatrix4(i.matrixWorld), e.union(t));
    }), e;
  }
  /**
   * Drops render leaves whose buffer positions contain NaN or Infinity.
   *
   * Degenerate glyph meshes would poison bounding-box aggregation and flood the
   * console with THREE.js warnings during batching.
   */
  removeInvalidGeometryLeaves() {
    var t;
    const e = [];
    this.traverse((i) => {
      this.hasGeometry(i) && (x.hasFinitePositions(i.geometry) || e.push(i));
    });
    for (const i of e)
      (t = i.parent) == null || t.remove(i), this.hasGeometry(i) && i.geometry.dispose();
  }
  /**
   * Type guard for Three.js objects that expose buffer geometry.
   *
   * Glyph render trees may contain plain grouping nodes as well as renderable
   * leaves. This guard keeps bounding-box collection focused on leaves that can
   * contribute visible geometry.
   *
   * @param object Object in the glyph render subtree.
   * @returns `true` when the object is a mesh, line, or point-like render leaf.
   */
  hasGeometry(e) {
    return "geometry" in e && e.geometry instanceof h.BufferGeometry;
  }
}
function Qe(o) {
  return o.filter((e) => Number.isFinite(e.x) && Number.isFinite(e.y)).map((e) => new h.Vector2(e.x, e.y));
}
function tr(o) {
  if (!o)
    return !1;
  const e = o.getAttribute("position");
  return !!e && e.count > 0;
}
class ki extends S {
  constructor(e, t, i) {
    super(i), this._traits = t;
    const n = e.getPoints(100), r = e.buildHierarchy(), s = n.some(
      (l) => l.length >= 3
    ), a = [];
    this.buildHatchGeometry(n, r, a);
    let c;
    if (a.length === 1 ? c = a[0] : a.length > 1 && (c = dt(a) ?? void 0), c && tr(c)) {
      const l = x.safeComputeBoundingBox(c);
      if (!l) {
        G.warn("Skipped hatch fill with invalid geometry coordinates"), c.dispose();
        return;
      }
      this.wcsBbox = l, this.addGradientPositionAttribute(c, t);
      const u = {
        minX: this.wcsBbox.min.x,
        minY: this.wcsBbox.min.y,
        maxX: this.wcsBbox.max.x,
        maxY: this.wcsBbox.max.y
      }, d = this.styleManager.getFillMaterial(
        t,
        void 0,
        u
      ), f = new h.Mesh(c, d);
      this.add(f), this.finalizeLeafDrawables();
    } else s && G.warn("Failed to convert hatch boundaries!");
  }
  resolveDrawMode() {
    return this.isPatternedHatch(this._traits) ? "unbatch" : this.batchDrawPolicy.resolveDrawMode({
      anchor: ft(this.wcsBbox)
    });
  }
  isPatternedHatch(e) {
    var i;
    const t = e.fillType;
    return !t.gradient && !!((i = t.definitionLines) != null && i.length);
  }
  addGradientPositionAttribute(e, t) {
    if (!t.fillType.gradient || !e.boundingBox)
      return;
    const i = e.getAttribute("position");
    if (!i)
      return;
    const n = e.boundingBox, r = (n.min.x + n.max.x) * 0.5, s = (n.min.y + n.max.y) * 0.5, a = Math.max((n.max.x - n.min.x) * 0.5, 1e-9), c = Math.max((n.max.y - n.min.y) * 0.5, 1e-9), l = new Float32Array(i.count * 2);
    for (let u = 0; u < i.count; u++)
      l[u * 2] = (i.getX(u) - r) / a, l[u * 2 + 1] = (i.getY(u) - s) / c;
    e.setAttribute(
      "gradientPosition",
      new h.BufferAttribute(l, 2)
    );
  }
  buildHatchGeometry(e, t, i) {
    if (t.children.length === 0)
      return;
    const n = [], r = /* @__PURE__ */ new Map();
    t.children.forEach((c) => {
      c.children.length === 0 ? n.push(c.index) : r.set(
        c.index,
        c.children.map((l) => l.index)
      );
    });
    const s = (c) => {
      try {
        const l = new h.ShapeGeometry(c);
        if (!x.hasFinitePositions(l)) {
          l.dispose();
          return;
        }
        l.hasAttribute("uv") && l.deleteAttribute("uv"), l.hasAttribute("normal") && l.deleteAttribute("normal"), i.push(l);
      } catch {
        G.warn(
          `Triangulate shape error: ${c.getPoints().map((u) => u.toArray()).toString()}`
        );
      }
    };
    n.forEach((c) => {
      const l = e[c];
      if (l.length < 3)
        return;
      const u = new h.Shape(Qe(l));
      s(u);
    });
    const a = (c) => c.map((l) => l.toArray());
    for (const c of r) {
      const l = e[c[0]];
      if (l.length < 3)
        continue;
      const u = new h.Shape(Qe(l));
      let d = {
        regions: [],
        inverted: !1
      };
      const f = this.findIntersectHole(e, c[1]);
      f.forEach((m) => {
        let p = {
          segments: [],
          inverted: !1
        }, y = 1e-6;
        try {
          m.forEach((b, B) => {
            y = Math.min(e[b][0].relativeEps(), 1e-6);
            const C = new Ki(new Zi(y));
            if (B === 0)
              p = C.segments({
                regions: [a(e[b])],
                inverted: !1
              });
            else {
              const E = C.segments({
                regions: [a(e[b])],
                inverted: !1
              }), $ = C.combine(p, E);
              d = C.polygon(C.selectUnion($)), d.regions.length > 0 ? d.regions.forEach((We) => {
                if (We.length === 0)
                  return;
                const He = We.map(
                  (v) => new h.Vector2(v[0], v[1])
                );
                u.holes.push(new h.Path(He));
              }) : G.warn("mergedHoles.regions is empty!");
            }
          });
        } catch (b) {
          G.warn(`Polybool error: ${b}, epsilon is ${y}`);
        }
      });
      const g = f.flat(2);
      for (let m = 0; m < c[1].length; m++) {
        const p = c[1][m];
        if (!g.includes(p)) {
          const y = e[p];
          if (y.length < 3)
            continue;
          u.holes.push(new h.Path(Qe(y)));
        }
      }
      s(u);
    }
    t.children.forEach((c) => {
      c.children.forEach((l) => {
        this.buildHatchGeometry(e, l, i);
      });
    });
  }
  findIntersectHole(e, t) {
    const i = t.length, n = [];
    for (let r = 0; r < i; r++) {
      const s = e[t[r]];
      let a = !1;
      const c = [];
      for (let l = r + 1; l < i; l++) {
        const u = e[t[l]];
        Vi.isPolygonIntersect(
          s,
          u
        ) && (a = !0, c.push(t[l]));
      }
      a && (c.push(t[r]), n.push(c));
    }
    return n;
  }
}
const St = /* @__PURE__ */ new h.Vector3(), ir = /* @__PURE__ */ new h.MeshBasicMaterial();
function nr(o) {
  return o instanceof h.ShaderMaterial && !(o instanceof Z);
}
function rr(o, e) {
  if (o.length < 2)
    return null;
  const t = or(o), i = o.length, n = ar(o);
  if (e instanceof Z) {
    const c = new Float32Array((i - 1) * 6);
    for (let u = 0, d = 0; u < i - 1; u++) {
      const f = o[u], g = o[u + 1];
      c[d++] = f.x - t.x, c[d++] = f.y - t.y, c[d++] = (f.z ?? 0) - t.z, c[d++] = g.x - t.x, c[d++] = g.y - t.y, c[d++] = (g.z ?? 0) - t.z;
    }
    const l = new V();
    return l.setPositions(c), x.safeComputeBoundingBox(
      l
    ), x.safeComputeBoundingSphere(
      l
    ), {
      kind: "fat",
      geometry: l,
      worldOffset: t,
      wcsBbox: n,
      material: e
    };
  }
  const r = new Float32Array(i * 3), s = i * 2 > 65535 ? new Uint32Array(i * 2) : new Uint16Array(i * 2);
  for (let c = 0, l = 0; c < i; c++) {
    const u = o[c];
    r[l++] = u.x - t.x, r[l++] = u.y - t.y, r[l++] = (u.z ?? 0) - t.z;
  }
  for (let c = 0, l = 0; c < i - 1; c++)
    s[l++] = c, s[l++] = c + 1;
  const a = new h.BufferGeometry();
  return a.setAttribute("position", new h.BufferAttribute(r, 3)), a.setIndex(new h.BufferAttribute(s, 1)), {
    kind: "basic",
    geometry: a,
    worldOffset: t,
    wcsBbox: n,
    material: e
  };
}
function Kr(o, e) {
  const t = new h.Vector3(o.x, o.y, o.z ?? 0), i = new h.BufferGeometry();
  i.setAttribute(
    "position",
    new h.Float32BufferAttribute([0, 0, 0], 3)
  );
  const n = 1e-6, r = o.z ?? 0, s = new h.Box3(
    new h.Vector3(o.x - n, o.y - n, r - n),
    new h.Vector3(o.x + n, o.y + n, r + n)
  );
  return {
    kind: "point",
    geometry: i,
    worldOffset: t,
    wcsBbox: s,
    material: e,
    position: o
  };
}
function Zr(o, e, t) {
  var g;
  const i = e.fillType;
  if (!i.gradient && ((g = i.definitionLines) != null && g.length))
    return null;
  const n = new ki(o, e, t), r = [];
  let s;
  if (n.traverse((m) => {
    m instanceof h.Mesh && m.geometry && (r.push(m.geometry.clone()), !s && m.material instanceof h.Material && (s = m.material));
  }), n.traverse((m) => {
    m instanceof h.Mesh && (m.geometry = new h.BufferGeometry(), m.material = ir);
  }), n.dispose(), r.length === 0)
    return null;
  let a;
  if (r.length === 1)
    a = r[0];
  else {
    const m = dt(r);
    if (!m)
      return r.forEach((p) => p.dispose()), null;
    a = m, r.forEach((p) => p.dispose());
  }
  const c = x.safeComputeBoundingBox(a);
  if (!c || c.isEmpty())
    return a.dispose(), null;
  const l = c.clone(), u = l.getCenter(new h.Vector3());
  sr(a, u);
  const d = {
    minX: l.min.x,
    minY: l.min.y,
    maxX: l.max.x,
    maxY: l.max.y
  }, f = s ?? t.styleManager.getFillMaterial(e, void 0, d);
  return {
    kind: "mesh",
    geometry: a,
    worldOffset: u,
    wcsBbox: l,
    material: f
  };
}
function Qr(o, e, t, i) {
  if (nr(i))
    return null;
  const n = [];
  for (let u = 0; u < t.length; u += 2) {
    const d = t[u], f = t[u + 1];
    d === 0 && f === 0 || n.push(d, f);
  }
  if (n.length < 2)
    return null;
  const r = new h.Box3();
  for (let u = 0; u < o.length; u += e)
    r.expandByPoint(St.set(o[u], o[u + 1], o[u + 2] ?? 0));
  if (r.isEmpty())
    return null;
  const s = r.getCenter(new h.Vector3()), a = r.clone();
  if (i instanceof Z) {
    const u = n.length / 2, d = new Float32Array(u * 6);
    for (let g = 0, m = 0; g < u; g++) {
      const p = n[g * 2], y = n[g * 2 + 1], b = p * e, B = y * e;
      d[m++] = o[b] - s.x, d[m++] = o[b + 1] - s.y, d[m++] = (o[b + 2] ?? 0) - s.z, d[m++] = o[B] - s.x, d[m++] = o[B + 1] - s.y, d[m++] = (o[B + 2] ?? 0) - s.z;
    }
    const f = new V();
    return f.setPositions(d), x.safeComputeBoundingBox(
      f
    ), x.safeComputeBoundingSphere(
      f
    ), {
      kind: "lineFat",
      geometry: f,
      worldOffset: s,
      wcsBbox: a,
      material: i
    };
  }
  const c = new Float32Array(o.length);
  for (let u = 0; u < o.length; u += e)
    c[u] = o[u] - s.x, c[u + 1] = o[u + 1] - s.y, c[u + 2] = (o[u + 2] ?? 0) - s.z;
  const l = new h.BufferGeometry();
  return l.setAttribute(
    "position",
    new h.BufferAttribute(c, e)
  ), l.setIndex(
    new h.BufferAttribute(new Uint16Array(n), 1)
  ), {
    kind: "lineBasic",
    geometry: l,
    worldOffset: s,
    wcsBbox: a,
    material: i
  };
}
function sr(o, e) {
  const t = o.getAttribute("position");
  if (t) {
    for (let i = 0; i < t.count; i++)
      t.setXYZ(
        i,
        t.getX(i) - e.x,
        t.getY(i) - e.y,
        t.getZ(i) - e.z
      );
    t.needsUpdate = !0, x.safeComputeBoundingBox(o), x.safeComputeBoundingSphere(o);
  }
}
function or(o) {
  const e = new h.Box3();
  for (let t = 0; t < o.length; t++) {
    const i = o[t];
    e.expandByPoint(St.set(i.x, i.y, i.z ?? 0));
  }
  return e.getCenter(new h.Vector3());
}
function ar(o) {
  const e = new h.Box3();
  for (let t = 0; t < o.length; t++) {
    const i = o[t];
    e.expandByPoint(St.set(i.x, i.y, i.z ?? 0));
  }
  return e;
}
const qe = /* @__PURE__ */ new h.Vector3(), ve = /* @__PURE__ */ new h.Matrix4(), X = /* @__PURE__ */ new h.Vector3(), Y = /* @__PURE__ */ new h.Vector3(), Je = /* @__PURE__ */ new h.Vector3();
class cr {
  /**
   * Compacts direct drawable children of `group` in place.
   *
   * Skips {@link AcTrEntity} wrappers, `noBatch` / `isPoint` leaves, and
   * invisible objects. Leaves that cannot share a merge key remain as-is.
   *
   * Bake/merge is fail-soft: originals are kept until a merged leaf is
   * successfully created, so geometry is never silently dropped.
   *
   * @param group - Flattened group whose direct children should be compacted.
   */
  static compact(e) {
    e.updateMatrixWorld(!0);
    const t = [...e.children], i = [], n = /* @__PURE__ */ new Map(), r = [];
    for (const s of t) {
      if (!this.isMergeableLeaf(s)) {
        i.push(s);
        continue;
      }
      const a = this.resolveFamily(s);
      if (!a) {
        i.push(s);
        continue;
      }
      const c = s.material;
      if (!c || Array.isArray(c)) {
        i.push(s);
        continue;
      }
      const l = w(s), u = T(s), d = u.layerName ?? "", f = u.authoredLayerName, g = !!l.bboxIntersectionCheck, m = l.styleMaterialId, p = this.hasIndex(s), y = this.attributeSignature(s);
      qe.setFromMatrixPosition(s.matrixWorld);
      const b = this.bucketKey(
        a,
        c.id,
        p,
        y,
        d,
        f,
        g,
        m
      );
      let B = n.get(b);
      B || (B = [], n.set(b, B));
      let C = this.findCompatibleBucket(
        B,
        a,
        c,
        s,
        d,
        f,
        g,
        m,
        qe
      );
      C || (C = {
        family: a,
        material: c,
        hasIndex: p,
        attrSignature: y,
        layerName: d,
        authoredLayerName: f,
        bboxIntersectionCheck: g,
        styleMaterialId: m,
        origin: qe.clone(),
        candidates: [],
        geometries: [],
        line2Positions: a === "line2" ? [] : void 0,
        sources: []
      }, B.push(C), r.push(C)), C.candidates.push(s);
    }
    for (const s of r) {
      if (s.candidates.length < 2) {
        for (const a of s.candidates)
          i.push(a);
        s.candidates.length = 0;
        continue;
      }
      for (const a of s.candidates) {
        let c = !1;
        if (s.family === "line2") {
          const l = this.bakeLine2Positions(
            a,
            s.origin
          );
          l && l.length >= 6 && (this.appendNumbers(s.line2Positions, l), c = !0);
        } else {
          const l = this.bakeStandardGeometry(
            a,
            s.family,
            s.origin
          );
          l && (s.geometries.push(l), c = !0);
        }
        c ? s.sources.push(a) : i.push(a);
      }
      s.candidates.length = 0;
    }
    e.children = [];
    for (const s of t)
      s.parent = null;
    for (const s of i)
      e.add(s);
    for (const s of r) {
      if (s.sources.length === 0)
        continue;
      if (s.sources.length < 2) {
        this.disposeBucketGeometries(s), s.line2Positions = void 0;
        for (const c of s.sources)
          e.add(c);
        s.sources.length = 0;
        continue;
      }
      const a = this.buildMergedLeaf(s);
      if (a) {
        e.add(a);
        for (const c of s.sources)
          this.disposeLeafGeometry(c);
        s.sources.length = 0;
        continue;
      }
      this.disposeBucketGeometries(s), s.line2Positions = void 0;
      for (const c of s.sources)
        e.add(c);
      s.sources.length = 0;
    }
    e.updateMatrixWorld(!0);
  }
  /**
   * Stable non-origin portion of the compact merge key used to index buckets.
   *
   * @param family - Drawable family.
   * @param materialId - {@link THREE.Material.id}.
   * @param hasIndex - Whether source geometries are indexed.
   * @param attrSignature - Attribute layout signature.
   * @param layerName - Effective layer name.
   * @param authoredLayerName - Authored layer before inheritance.
   * @param bboxIntersectionCheck - Pick-mode flag.
   * @param styleMaterialId - Style-manager material id.
   * @returns Map key shared by origin-compatible candidates.
   */
  static bucketKey(e, t, i, n, r, s, a, c) {
    return `${e}|${t}|${i ? 1 : 0}|${n}|${r}|${s ?? ""}|${a ? 1 : 0}|${c ?? ""}`;
  }
  /**
   * Appends `source` into `target` without `push(...source)`, which is slow
   * (and can overflow the argument limit) for large LineSegments2 bakes.
   *
   * @param target - Destination number array.
   * @param source - Values to append.
   */
  static appendNumbers(e, t) {
    for (let i = 0; i < t.length; i++)
      e.push(t[i]);
  }
  /**
   * Returns whether `object` is a mergeable flatten leaf drawable.
   *
   * @param object - Candidate direct child of the group.
   * @returns `true` when the object can enter a compact bucket.
   */
  static isMergeableLeaf(e) {
    if (e instanceof S || e.visible === !1 || !("geometry" in e) || !("material" in e))
      return !1;
    const t = w(e);
    return !(t.noBatch || t.isPoint);
  }
  /**
   * Resolves the drawable family for one leaf, or `null` when unsupported.
   *
   * @param object - Candidate leaf drawable.
   * @returns Family key, or `null` when the object should stay unmerged.
   */
  static resolveFamily(e) {
    return e instanceof O ? "line2" : e instanceof h.LineSegments ? "line" : e instanceof h.Mesh ? "mesh" : e instanceof h.Points ? "points" : null;
  }
  /**
   * Returns whether the leaf geometry carries an index buffer.
   *
   * @param object - Leaf drawable with a {@link THREE.BufferGeometry}.
   * @returns `true` when an index buffer is present.
   */
  static hasIndex(e) {
    const t = e.geometry;
    return (t == null ? void 0 : t.getIndex()) != null;
  }
  /**
   * Builds a stable attribute-layout signature for merge compatibility.
   *
   * @param object - Leaf drawable whose geometry attributes are hashed.
   * @returns Sorted `name:itemSize:normalized` string.
   */
  static attributeSignature(e) {
    const t = e.geometry;
    return t ? Object.keys(t.attributes).sort().map((n) => {
      const r = t.getAttribute(n);
      return `${n}:${r.itemSize}:${r.normalized ? 1 : 0}`;
    }).join("|") : "";
  }
  /**
   * Finds an existing bucket that can accept `object`, preferring the closest
   * compatible origin.
   *
   * @param buckets - Buckets already created for this compact pass.
   * @param family - Drawable family of the candidate.
   * @param material - Material of the candidate.
   * @param object - Candidate leaf (used for index / attribute signature).
   * @param layerName - Effective layer name.
   * @param authoredLayerName - Authored layer before inheritance, if any.
   * @param bboxIntersectionCheck - Pick-mode flag.
   * @param styleMaterialId - Style-manager material id.
   * @param worldOffset - World-space translation of the candidate.
   * @returns Compatible bucket, or `undefined` when a new one is required.
   */
  static findCompatibleBucket(e, t, i, n, r, s, a, c, l) {
    const u = this.hasIndex(n), d = this.attributeSignature(n);
    let f, g = 1 / 0;
    for (const m of e) {
      if (m.family !== t || m.material.id !== i.id || m.hasIndex !== u || m.attrSignature !== d || m.layerName !== r || m.authoredLayerName !== s || m.bboxIntersectionCheck !== a || m.styleMaterialId !== c || !yi(m.origin, l)) continue;
      const p = Math.max(
        Math.abs(l.x - m.origin.x),
        Math.abs(l.y - m.origin.y),
        Math.abs(l.z - m.origin.z)
      );
      p < g && (g = p, f = m);
    }
    return f;
  }
  /**
   * Clones a standard leaf geometry, bakes its local matrix into vertices, and
   * rebases positions relative to `origin`.
   *
   * @param object - Source leaf (`LineSegments` / `Mesh` / `Points`).
   * @param family - Drawable family (selects index stride for sanitizing).
   * @param origin - Bucket origin to subtract from baked positions.
   * @returns Baked geometry, or `null` when the source cannot be sanitized.
   */
  static bakeStandardGeometry(e, t, i) {
    const n = e.geometry;
    if (!n)
      return null;
    const r = n.clone();
    x.tryConvertInterleavedBufferAttributes(r);
    const s = t === "mesh" ? 3 : 2;
    if (!x.safeApplyMatrix4(
      r,
      e.matrix,
      s
    ))
      return r.dispose(), null;
    const a = r.getAttribute("position");
    if (!a)
      return r.dispose(), null;
    for (let c = 0; c < a.count; c++)
      a.setXYZ(
        c,
        a.getX(c) - i.x,
        a.getY(c) - i.y,
        a.getZ(c) - i.z
      );
    return a.needsUpdate = !0, r.hasAttribute("lineDistance") && x.recomputeLineDistanceForLineSegments(r), r;
  }
  /**
   * Bakes {@link LineSegments2} segment endpoints into a flat position array
   * relative to `origin`.
   *
   * @param object - Wide-line leaf.
   * @param origin - Bucket origin to subtract from baked endpoints.
   * @returns Flat `x1,y1,z1,x2,y2,z2,...` array, or `null` when empty/invalid.
   */
  static bakeLine2Positions(e, t) {
    const i = e.geometry, n = i.getAttribute("instanceStart"), r = i.getAttribute("instanceEnd");
    if (!n || !r)
      return null;
    ve.copy(e.matrix), ve.setPosition(0, 0, 0), Je.setFromMatrixPosition(e.matrix);
    const s = [];
    for (let a = 0; a < n.count; a++)
      X.fromBufferAttribute(n, a).applyMatrix4(ve), Y.fromBufferAttribute(r, a).applyMatrix4(ve), X.add(Je).sub(t), Y.add(Je).sub(t), !(!Number.isFinite(X.x) || !Number.isFinite(X.y) || !Number.isFinite(X.z) || !Number.isFinite(Y.x) || !Number.isFinite(Y.y) || !Number.isFinite(Y.z)) && s.push(X.x, X.y, X.z, Y.x, Y.y, Y.z);
    return s.length >= 6 ? s : null;
  }
  /**
   * Builds one merged leaf drawable from a filled bucket.
   *
   * @param bucket - Filled compact bucket.
   * @returns Merged leaf, or `null` when the bucket has no usable geometry
   *   or {@link mergeGeometries} fails.
   */
  static buildMergedLeaf(e) {
    if (e.family === "line2") {
      const n = e.line2Positions;
      if (!n || n.length < 6)
        return null;
      const r = new V();
      r.setPositions(new Float32Array(n)), x.safeComputeBoundingBox(r), x.safeComputeBoundingSphere(r);
      const s = new O(r, e.material);
      return this.applyMergedLeafMetadata(s, e), s;
    }
    if (e.geometries.length === 0)
      return null;
    let t = null;
    if (e.geometries.length === 1)
      t = e.geometries[0], e.geometries.length = 0;
    else {
      for (const n of e.geometries)
        x.tryConvertInterleavedBufferAttributes(n);
      if (t = dt(e.geometries, !1), this.disposeBucketGeometries(e), !t)
        return null;
    }
    x.safeComputeBoundingBox(t), x.safeComputeBoundingSphere(t);
    let i;
    return e.family === "line" ? i = new h.LineSegments(t, e.material) : e.family === "mesh" ? i = new h.Mesh(t, e.material) : i = new h.Points(t, e.material), this.applyMergedLeafMetadata(i, e), i;
  }
  /**
   * Copies layer / pick / style metadata onto a newly created merged leaf and
   * places it at the bucket origin.
   *
   * @param object - Merged leaf drawable.
   * @param bucket - Source bucket providing metadata and origin.
   */
  static applyMergedLeafMetadata(e, t) {
    e.position.copy(t.origin), e.updateMatrix();
    const i = T(e);
    i.layerName = t.layerName, t.authoredLayerName != null && (i.authoredLayerName = t.authoredLayerName);
    const n = w(e);
    t.bboxIntersectionCheck && (n.bboxIntersectionCheck = !0), t.styleMaterialId != null ? n.styleMaterialId = t.styleMaterialId : n.styleMaterialId = t.material.id;
  }
  /**
   * Disposes baked geometries owned by `bucket` and clears the list.
   *
   * @param bucket - Bucket whose temporary geometries should be released.
   */
  static disposeBucketGeometries(e) {
    for (const t of e.geometries)
      t.dispose();
    e.geometries.length = 0;
  }
  /**
   * Disposes the geometry buffer on one leaf without touching its material
   * (materials are shared with the style cache and merged leaves).
   *
   * @param object - Leaf whose geometry should be released.
   */
  static disposeLeafGeometry(e) {
    if ("geometry" in e) {
      const t = e.geometry;
      t == null || t.dispose(), e.geometry = void 0;
    }
  }
}
class L extends S {
  constructor(e, t) {
    super(t), this._wcsChildBoxes = [], this._wcsChildBoxesTemplate = null, this._wcsChildBoxesPendingMatrix = null, this._compacted = !1, this._sourceEntitySpatialMatrices = /* @__PURE__ */ new Map(), this._sourceEntities = [], e.forEach((r) => {
      if (Array.isArray(r)) {
        const s = new S(t);
        this.add(s);
      } else
        this.add(r), this.registerSourceEntities(r);
      this.storeBoxes(r);
    }), this.flatten();
    let i = !1;
    const n = this.children;
    for (let r = 0; r < n.length; ++r) {
      const s = n[r];
      if (s.userData.layerName != null && s.userData.layerName !== "0") {
        i = !0;
        break;
      }
    }
    this._isOnTheSameLayer = !i, this.syncWcsBboxFromChildBoxes();
  }
  get isOnTheSameLayer() {
    return this._isOnTheSameLayer;
  }
  /**
   * Whether {@link compactForInstancing} has compacted drawable leaves and
   * released detached {@link _sourceEntities} shells.
   *
   * When `true`, {@link fastDeepClone} skips deep-cloning source entities and
   * relies on {@link wcsChildBoxes} for spatial indexing.
   */
  get isCompacted() {
    return this._compacted;
  }
  /**
   * Per-child WCS bounding boxes used by the spatial index.
   *
   * Materializes any lazy template (from {@link fastDeepClone}) before
   * returning the live array.
   */
  get wcsChildBoxes() {
    return this.materializeWcsChildBoxes(), this._wcsChildBoxes;
  }
  /**
   * Merges same-material drawable leaves so block-template clones copy far
   * fewer geometries.
   *
   * When {@link FontManager.awaitFontsBeforeDraw} is off, finalizes deferred
   * MTEXT/SHAPE geometry first via {@link syncDraw}. When it is on, empty
   * glyph shells are left for later {@link asyncDraw} (fonts must be awaited
   * before bake).
   *
   * After {@link flatten}, source-entity shells are empty even when their
   * geometry was successfully produced — leaves live under {@link children}.
   * Deferred MTEXT/SHAPE wrappers that still need drawing also remain as
   * {@link AcTrEntity} children, so {@link _sourceEntities} is not required
   * for later clone/sync. Detached source shells are released after compaction
   * (their leaf buffers were already disposed or reparented) so a later
   * {@link dispose} cannot touch dangling geometry aliases. Spatial indexing
   * continues to use {@link wcsChildBoxes}.
   *
   * Must be called before the INSERT {@link applyMatrix} while this group is
   * still at identity.
   */
  compactForInstancing() {
    N.instance.awaitFontsBeforeDraw || this.syncDraw(), cr.compact(this), this.releaseDetachedSourceShells(), this._compacted = !0;
  }
  /**
   * Returns the entities captured in {@link _sourceEntities}.
   *
   * The returned array is the live backing store (not a defensive copy).
   * Treat it as read-only unless you are extending {@link AcTrGroup} itself.
   *
   * @returns Block-definition entities and post-construction attributes that
   *   remain addressable after {@link flatten}, in registration order.
   */
  getSourceEntities() {
    return this._sourceEntities;
  }
  /**
   * Returns the accumulated nested-INSERT transform for one tracked source
   * entity, used when rebuilding {@link wcsChildBoxes}.
   */
  getSourceEntitySpatialMatrix(e) {
    return this._sourceEntitySpatialMatrices.get(e);
  }
  /**
   * Rebuilds {@link wcsChildBoxes} and the aggregate {@link wcsBbox} from
   * current entity geometry.
   *
   * Block-reference conversion through {@link AcDbRenderingCache.draw} may
   * call {@link applyMatrix} while MText/Shape bounds are still empty. An empty
   * {@link THREE.Box3} contains `±Infinity` corners; transforming those values
   * yields `NaN` and breaks spatial-index consistency checks in
   * `AcTrView2d.handleGroup`.
   *
   * This method is intended to run **after** deferred geometry is finished
   * (see {@link syncDraw}). It:
   *
   * 1. Clears {@link _wcsChildBoxes}
   * 2. Recomputes one WCS axis-aligned box per tracked source entity via
   *    {@link appendSourceEntityWcsChildBox}
   * 3. Adds boxes for any {@link AcTrEntity} children still present in the
   *    flattened tree (for example attributes not represented in
   *    {@link _sourceEntities}) via {@link appendTreeEntityWcsChildBox}
   * 4. Re-synchronizes the aggregate {@link wcsBbox} through
   *    {@link syncWcsBboxFromChildBoxes}
   *
   * Coordinate rules:
   *
   * - **Block-definition entities** and **attributes** tracked in
   *   {@link _sourceEntities}: `wcsBbbox` stays in block-local space and is
   *   transformed by this group's active INSERT `matrixWorld` (or the source
   *   entity's local `matrix` when the group is at identity).
   * - **Tree-resident entities** not listed in {@link _sourceEntities}: the
   *   full entity `matrixWorld` is applied to `wcsBbbox`.
   */
  refreshWcsChildBoxesFromChildren() {
    if (this.materializeWcsChildBoxes(), this._wcsChildBoxes.length > 0) {
      this.reconcileDeferredChildBoxes();
      return;
    }
    const e = this._wcsChildBoxes.map((i) => ({ ...i }));
    this._wcsChildBoxes.length = 0, this.updateMatrixWorld(!0);
    const t = new h.Box3();
    for (const i of this._sourceEntities)
      this.appendSourceEntityWcsChildBox(i, t);
    this.children.forEach((i) => {
      i instanceof S && !this._sourceEntities.includes(i) && this.appendTreeEntityWcsChildBox(i, t);
    }), this._wcsChildBoxes.length === 0 && e.length > 0 && e.forEach((i) => this._wcsChildBoxes.push({ ...i })), this.syncWcsBboxFromChildBoxes();
  }
  /**
   * Fills in child boxes for deferred geometry without recomputing boxes that
   * were already populated by {@link storeBoxes} and {@link applyMatrix}.
   */
  reconcileDeferredChildBoxes() {
    this.updateMatrixWorld(!0);
    const e = new h.Box3(), t = new Map(this._wcsChildBoxes.map((i) => [i.id, i]));
    for (const i of this._sourceEntities) {
      const n = t.get(i.objectId);
      if (n && L.isFiniteEntityBox(n))
        continue;
      const r = this.computeSourceEntityWcsChildBox(i, e);
      r && (n ? Object.assign(n, r) : (this._wcsChildBoxes.push(r), t.set(i.objectId, r)));
    }
    this.children.forEach((i) => {
      if (!(i instanceof S) || this._sourceEntities.includes(i))
        return;
      const n = t.get(i.objectId);
      if (n && L.isFiniteEntityBox(n))
        return;
      const r = this.computeTreeEntityWcsChildBox(i, e);
      r && (n ? Object.assign(n, r) : this._wcsChildBoxes.push(r));
    }), this.syncWcsBboxFromChildBoxes();
  }
  /**
   * Finishes deferred geometry for block-definition entities and attributes,
   * then refreshes spatial-index bounds.
   *
   * Block references may contain MTEXT/SHAPE children whose geometry is skipped
   * during construction. This method walks tracked source entities plus any
   * {@link AcTrEntity} children still present after {@link flatten}, and invokes
   * {@link syncDraw} on each entity that has not yet produced drawable children.
   */
  syncDraw() {
    const e = (t) => {
      t.hasDrawableGeometry() || t.syncDraw();
    };
    this.getSourceEntities().forEach(e), this.traverse((t) => {
      t !== this && t instanceof S && (this.getSourceEntities().includes(t) || e(t));
    }), this.refreshWcsChildBoxesFromChildren();
  }
  /**
   * Like {@link syncDraw}, but uses {@link AcTrEntity.asyncDraw} so glyph
   * children can wait for fonts without using the sync fallback path.
   */
  async asyncDraw() {
    const e = [], t = (i) => {
      i.hasDrawableGeometry() || e.push(i.asyncDraw());
    };
    this.getSourceEntities().forEach(t), this.traverse((i) => {
      i !== this && i instanceof S && (this.getSourceEntities().includes(i) || t(i));
    }), e.length > 0 && await Promise.all(e), this.refreshWcsChildBoxesFromChildren();
  }
  /**
   * Block-reference attributes are appended after {@link applyMatrix}
   * (see AcDbRenderingCache.draw). Register their bounds for spatial indexing.
   *
   * Materializes any lazy {@link wcsChildBoxes} template first so
   * {@link storeBoxes} appends onto the live list instead of being wiped by a
   * later materialization.
   *
   * @param entity - Attribute or other child entity to attach.
   */
  addChild(e) {
    super.addChild(e), e.userData.layerName != null && e.userData.layerName !== "0" && (this._isOnTheSameLayer = !1), this.materializeWcsChildBoxes(), this.registerSourceEntities(e), this.storeBoxes(e), this.syncWcsBboxFromChildBoxes();
  }
  /**
   * Applies an INSERT transform to this group and its spatial-index boxes.
   *
   * When child boxes are still lazy ({@link _wcsChildBoxesTemplate}), the
   * matrix is accumulated into {@link _wcsChildBoxesPendingMatrix} and applied
   * during the next materialization so copy+transform happens in one pass.
   *
   * @param matrix - INSERT transform in drawing coordinates.
   */
  applyMatrix(e) {
    const t = Bi.createMatrix4(e);
    this._wcsChildBoxesTemplate ? this._wcsChildBoxesPendingMatrix ? this._wcsChildBoxesPendingMatrix.premultiply(t) : this._wcsChildBoxesPendingMatrix = t.clone() : this._wcsChildBoxes.forEach((i) => {
      L.isFiniteEntityBox(i) && this.applyMatrixToEntityBox(i, t);
    }), this.applyMatrix4(t), this.updateMatrixWorld(!0), this.syncWcsBboxFromChildBoxes();
  }
  /**
   * Copies group metadata for {@link fastDeepClone}.
   *
   * Snapshots child boxes into an immutable template so the next
   * {@link applyMatrix} can materialize copy+transform in one pass. When the
   * source is {@link isCompacted}, source-entity shells are not deep-cloned.
   *
   * @param object - Source group to copy from.
   * @param recursive - Forwarded to {@link THREE.Object3D.copy}; geometry is
   *   copied separately by {@link fastDeepClone}.
   * @returns This group.
   */
  copy(e, t) {
    return this._isOnTheSameLayer = e._isOnTheSameLayer, this._compacted = e._compacted, e.materializeWcsChildBoxes(), this._wcsChildBoxes = [], this._wcsChildBoxesTemplate = e._wcsChildBoxes.map((i) => ({ ...i })), this._wcsChildBoxesPendingMatrix = null, e._compacted ? (this._sourceEntitySpatialMatrices = /* @__PURE__ */ new Map(), this._sourceEntities = []) : (this._sourceEntitySpatialMatrices = /* @__PURE__ */ new Map(), e._sourceEntitySpatialMatrices.forEach((i, n) => {
      this._sourceEntitySpatialMatrices.set(n, i.clone());
    }), this._sourceEntities = e._sourceEntities.map(
      (i) => i.fastDeepClone()
    )), super.copy(e, t);
  }
  /**
   * Returns a clone of this group and its direct drawable children.
   *
   * Geometry buffers are deep-cloned; materials are reused. When
   * {@link isCompacted} is true, detached source-entity shells are not cloned.
   *
   * @returns Independent group instance suitable for one INSERT.
   */
  fastDeepClone() {
    const e = new L([], this.renderContext);
    return e.copy(this, !1), this.copyGeometry(this, e), e;
  }
  /**
   * Materializes {@link _wcsChildBoxes} from a shared template, applying any
   * pending INSERT transform in a single pass.
   *
   * Boxes already present in {@link _wcsChildBoxes} (for example attributes
   * appended while the template was still lazy) are preserved and appended
   * after the template entries.
   */
  materializeWcsChildBoxes() {
    if (!this._wcsChildBoxesTemplate)
      return;
    const e = this._wcsChildBoxesTemplate, t = this._wcsChildBoxesPendingMatrix, i = this._wcsChildBoxes;
    this._wcsChildBoxes = [];
    for (let n = 0; n < e.length; n++) {
      const s = { ...e[n] };
      t && L.isFiniteEntityBox(s) && this.applyMatrixToEntityBox(s, t), this._wcsChildBoxes.push(s);
    }
    for (let n = 0; n < i.length; n++)
      this._wcsChildBoxes.push(i[n]);
    this._wcsChildBoxesTemplate = null, this._wcsChildBoxesPendingMatrix = null;
  }
  /**
   * Drops detached {@link _sourceEntities} shells after compaction.
   *
   * Flattened source shells may still alias geometry buffers that compaction
   * disposed on the leaf drawables. Clearing those aliases (without disposing
   * shared materials) keeps a later {@link dispose} safe. Deferred MTEXT/SHAPE
   * wrappers that remain in {@link children} are left alone.
   */
  releaseDetachedSourceShells() {
    const e = new Set(this.children);
    for (const t of this._sourceEntities)
      e.has(t) || ("geometry" in t && (t.geometry = null), t.children = []);
    this._sourceEntities.length = 0, this._sourceEntitySpatialMatrices.clear();
  }
  /**
   * Releases render resources owned by this group and its tracked source entities.
   *
   * {@link flatten} reparents drawable leaves onto {@link children} and detaches
   * the original {@link AcTrEntity} wrappers listed in {@link _sourceEntities}.
   * The base {@link AcTrEntity.dispose} walk only reaches `children`, so this
   * override first disposes detached source shells (without removing live
   * children) and then delegates to `super.dispose()` for the flattened mesh
   * tree.
   *
   * Entities still present in `children` (for example block-reference
   * attributes appended via {@link addChild}) are intentionally skipped here so
   * they are not released twice.
   */
  dispose() {
    const e = new Set(this.children);
    for (const t of this._sourceEntities)
      e.has(t) || S.disposeObject(t, !1);
    this._sourceEntities.length = 0, super.dispose();
  }
  /**
   * Recomputes the aggregate {@link wcsBbox} as the union of {@link _wcsChildBoxes}.
   *
   * {@link _wcsChildBoxes} is the source of truth for per-child spatial-index
   * bounds. The union taken during construction or via
   * {@link AcTrEntity.wcsBbox.union} can diverge slightly after rotated INSERT
   * transforms or when nested groups contribute mismatched metadata; this
   * method keeps the aggregate box aligned with the child-box list.
   *
   * No-op when {@link _wcsChildBoxes} is empty so an absent child list does
   * not overwrite an existing {@link wcsBbox}.
   *
   * Called from the constructor, {@link addChild}, {@link applyMatrix},
   * {@link refreshWcsChildBoxesFromChildren}, and whenever
   * {@link storeBoxes} ingests new entries.
   */
  syncWcsBboxFromChildBoxes() {
    if (this.materializeWcsChildBoxes(), this._wcsChildBoxes.length === 0)
      return;
    const e = new h.Box3();
    for (const t of this._wcsChildBoxes)
      L.isFiniteEntityBox(t) && e.union(
        new h.Box3(
          new h.Vector3(t.minX, t.minY, 0),
          new h.Vector3(t.maxX, t.maxY, 0)
        )
      );
    this.wcsBbox = e;
  }
  /**
   * Snapshots one block child's axis-aligned bounds into {@link _wcsChildBoxes}.
   *
   * Invoked while assembling a group from block-definition entities (before
   * {@link flatten}) and again when {@link addChild} registers block-reference
   * attributes. Each stored entry pairs an {@link AcDbObjectId} with a 2D WCS
   * or block-local rectangle derived from the child's {@link wcsBbox}.
   *
   * Ingestion rules:
   *
   * - **Nested {@link AcTrGroup}**: copies the inner group's existing
   *   {@link _wcsChildBoxes} entries instead of re-walking geometry, because
   *   the inner list is already normalized to leaf entities.
   * - **Leaf {@link AcTrEntity}**: converted to WCS through
   *   {@link appendSourceEntityWcsChildBox} or
   *   {@link appendTreeEntityWcsChildBox}.
   * - **Empty or non-finite boxes**: skipped via {@link isFiniteEntityBox} so
   *   deferred MText/Shape geometry cannot seed `±Infinity` values that later
   *   become `NaN` during {@link applyMatrix}.
   *
   * @param object - Block-definition entity or nested group whose bounds
   *   should be recorded for spatial indexing.
   */
  storeBoxes(e) {
    if (e instanceof L) {
      e.wcsChildBoxes.forEach((i) => {
        L.isFiniteEntityBox(i) && this._wcsChildBoxes.push({ ...i });
      });
      return;
    }
    if (!(e instanceof S))
      return;
    const t = new h.Box3();
    if (this._sourceEntities.includes(e)) {
      this.appendSourceEntityWcsChildBox(e, t);
      return;
    }
    this.appendTreeEntityWcsChildBox(e, t);
  }
  /**
   * Records leaf entities from a newly added block child into
   * {@link _sourceEntities}.
   *
   * Called from the constructor (before {@link flatten}) and from
   * {@link addChild} when {@link AcDbRenderingCache.draw} attaches attributes.
   *
   * Nested {@link AcTrGroup} instances are flattened into their own
   * {@link _sourceEntities} at construction time; this method copies that
   * inner list rather than storing the nested group wrapper, so outer groups
   * always track drawable leaves only.
   *
   * @param object - Block-definition entity or nested group being registered.
   */
  registerSourceEntities(e) {
    if (e instanceof L) {
      const t = e.layerName;
      if (t)
        for (const r of e.getSourceEntities()) {
          const s = r.layerName;
          if (s == null) continue;
          const a = xi(s, t);
          a !== s && (s === "0" && (r.userData.authoredLayerName = "0"), r.layerName = a);
        }
      const i = e.matrix.clone(), n = new h.Matrix4();
      e.getSourceEntities().forEach((r) => {
        const s = e.getSourceEntitySpatialMatrix(r.objectId) ?? this._sourceEntitySpatialMatrices.get(r.objectId), a = i.clone().multiply(s ?? n);
        this._sourceEntitySpatialMatrices.set(r.objectId, a), this._sourceEntities.push(r);
      });
      return;
    }
    e instanceof S && this._sourceEntities.push(e);
  }
  /**
   * Appends one WCS child box derived from a {@link _sourceEntities} entry.
   *
   * Used for entities detached from the scene graph by {@link flatten}. Their
   * {@link wcsBbox} remains in block-local coordinates until an INSERT
   * transform is applied.
   *
   * Transform selection mirrors the block-reference pipeline:
   *
   * - Tracked source entities keep block-local `wcsBbbox` values even after
   *   {@link applyMatrix}; the active INSERT transform lives on this group's
   *   `matrixWorld`.
   * - When the group is at identity, each source entity's local `matrix` is
   *   applied instead.
   *
   * Entries with an empty or non-finite resulting box are skipped so
   * {@link _wcsChildBoxes} never receives `NaN` extents.
   *
   * @param entity - Tracked source entity whose `wcsBbox` should be converted
   *   to WCS.
   * @param scratch - Reusable {@link THREE.Box3} used to avoid per-entity
   *   allocations during refresh.
   */
  appendSourceEntityWcsChildBox(e, t) {
    const i = this.computeSourceEntityWcsChildBox(e, t);
    i && this._wcsChildBoxes.push(i);
  }
  computeSourceEntityWcsChildBox(e, t) {
    if (e.wcsBbox.isEmpty())
      return;
    t.copy(e.wcsBbox), e.updateMatrixWorld(!0);
    const i = this._sourceEntitySpatialMatrices.get(
      e.objectId
    );
    if (i && !L.isWorldMatrixIdentity(i) ? t.applyMatrix4(i) : L.isWorldMatrixIdentity(this.matrixWorld) && !L.isWorldMatrixIdentity(e.matrix) && t.applyMatrix4(e.matrix), L.isWorldMatrixIdentity(this.matrixWorld) || t.applyMatrix4(this.matrixWorld), !(!Number.isFinite(t.min.x) || !Number.isFinite(t.max.x)))
      return {
        minX: t.min.x,
        minY: t.min.y,
        maxX: t.max.x,
        maxY: t.max.y,
        id: e.objectId
      };
  }
  /**
   * Appends one WCS child box for an {@link AcTrEntity} still present in this
   * group's flattened `children` list.
   *
   * Block-reference **attributes** added through {@link addChild} are tracked
   * in {@link _sourceEntities} with block-local `wcsBbbox` and converted via
   * {@link appendSourceEntityWcsChildBox}. This path covers other
   * {@link AcTrEntity} children still present in the flattened tree.
   *
   * This path is only used when the child is **not** already listed in
   * {@link _sourceEntities}, preventing duplicate spatial-index entries.
   *
   * @param entity - Entity still attached under this group.
   * @param scratch - Reusable {@link THREE.Box3} used to avoid per-entity
   *   allocations during refresh.
   */
  appendTreeEntityWcsChildBox(e, t) {
    const i = this.computeTreeEntityWcsChildBox(e, t);
    i && this._wcsChildBoxes.push(i);
  }
  computeTreeEntityWcsChildBox(e, t) {
    if (!e.wcsBbox.isEmpty() && (e.updateMatrixWorld(!0), t.copy(e.wcsBbox), t.applyMatrix4(e.matrixWorld), !(!Number.isFinite(t.min.x) || !Number.isFinite(t.max.x))))
      return {
        minX: t.min.x,
        minY: t.min.y,
        maxX: t.max.x,
        maxY: t.max.y,
        id: e.objectId
      };
  }
  /**
   * Tests whether a world matrix is effectively identity.
   *
   * {@link appendSourceEntityWcsChildBox} uses this helper to decide whether
   * to apply this group's `matrixWorld` (active INSERT transform) or each
   * source entity's local `matrix` when converting block-local bounds to WCS.
   *
   * Comparison uses a fixed epsilon (`1e-6`) on all 16 matrix elements.
   *
   * @param matrix - World matrix to test, typically `this.matrixWorld`.
   * @returns `true` when the matrix matches identity within tolerance.
   */
  static isWorldMatrixIdentity(e) {
    const t = new h.Matrix4();
    for (let i = 0; i < 16; ++i)
      if (Math.abs(e.elements[i] - t.elements[i]) > 1e-6)
        return !1;
    return !0;
  }
  /**
   * Tests whether a spatial-index child box contains only finite coordinates.
   *
   * Empty or deferred geometry snapshots produce `±Infinity` corners in
   * {@link THREE.Box3}. {@link applyMatrix} and
   * {@link applyMatrixToEntityBox} must ignore those entries; otherwise
   * INSERT transforms propagate `NaN` into {@link _wcsChildBoxes} and the
   * aggregate {@link wcsBbox}.
   *
   * Also used by {@link storeBoxes} and {@link applyMatrix} to filter invalid
   * boxes at ingestion time.
   *
   * @param box - Axis-aligned 2D bounds candidate in WCS or block-local space.
   * @returns `true` when all four corners are finite numbers.
   */
  static isFiniteEntityBox(e) {
    return Number.isFinite(e.minX) && Number.isFinite(e.minY) && Number.isFinite(e.maxX) && Number.isFinite(e.maxY);
  }
  /**
   * Transforms one {@link _wcsChildBoxes} entry by a 3×3 INSERT matrix and
   * writes back a new axis-aligned rectangle.
   *
   * Unlike {@link THREE.Box3.applyMatrix4}, which can expand an AABB after
   * rotation, this helper transforms all four XY corners explicitly and
   * recomputes the tight axis-aligned bounds — matching how block-reference
   * child boxes are expected to behave in the spatial index.
   *
   * The input box is mutated in place. Callers must guard with
   * {@link isFiniteEntityBox} before invoking so invalid snapshots are not
   * propagated.
   *
   * @param box - Child spatial-index rectangle to transform; updated in place.
   * @param matrix - INSERT transform as a {@link THREE.Matrix4}, typically
   *   derived from {@link AcGeMatrix3d} via {@link AcTrMatrixUtil.createMatrix4}.
   */
  applyMatrixToEntityBox(e, t) {
    const i = [
      new h.Vector3(e.minX, e.minY, 0),
      new h.Vector3(e.maxX, e.minY, 0),
      new h.Vector3(e.maxX, e.maxY, 0),
      new h.Vector3(e.minX, e.maxY, 0)
    ];
    for (const c of i)
      c.applyMatrix4(t);
    let n = 1 / 0, r = 1 / 0, s = -1 / 0, a = -1 / 0;
    for (const c of i)
      n = Math.min(n, c.x), r = Math.min(r, c.y), s = Math.max(s, c.x), a = Math.max(a, c.y);
    e.minX = n, e.minY = r, e.maxX = s, e.maxY = a;
  }
}
const lr = "default";
class qr {
  constructor(e) {
    this.scene = e, this.htmlGroup = new h.Group(), this.htmlGroup.name = "Html_Transient_Group", this.scene.add(this.htmlGroup), this.entries = /* @__PURE__ */ new Map();
  }
  /**
   * Add an HTML element anchored at a world-space position.
   *
   * @param id Unique identifier for this entry
   * @param element The HTML element to display
   * @param worldPosition Position in world coordinates
   * @param layer Optional layer name for grouping (default: 'default')
   */
  add(e, t, i, n = lr) {
    this.remove(e);
    const r = new Qi(t);
    r.position.set(
      i.x,
      i.y,
      i.z ?? 0
    ), this.entries.set(e, { object: r, layer: n }), this.htmlGroup.add(r);
  }
  /**
   * Update the world position of an existing entry.
   *
   * @param id The entry identifier
   * @param worldPosition New position in world coordinates
   */
  updatePosition(e, t) {
    const i = this.entries.get(e);
    i && i.object.position.set(
      t.x,
      t.y,
      t.z ?? 0
    );
  }
  /**
   * Remove an entry by ID.
   */
  remove(e) {
    const t = this.entries.get(e);
    t && (this.htmlGroup.remove(t.object), t.object.element.remove(), this.entries.delete(e));
  }
  /**
   * Clear all entries, or only entries on a specific layer.
   *
   * @param layer If provided, only entries on this layer are removed.
   *              If omitted, all entries are removed.
   */
  clear(e) {
    if (e == null) {
      for (const t of this.entries.values())
        this.htmlGroup.remove(t.object), t.object.element.remove();
      this.entries.clear();
    } else
      for (const [t, i] of this.entries)
        i.layer === e && (this.htmlGroup.remove(i.object), i.object.element.remove(), this.entries.delete(t));
  }
  /**
   * Check whether an entry exists.
   */
  has(e) {
    return this.entries.has(e);
  }
  /**
   * Retrieve the HTML element for an entry.
   */
  get(e) {
    var t;
    return (t = this.entries.get(e)) == null ? void 0 : t.object.element;
  }
  /**
   * Show or hide all entries, or only entries on a specific layer.
   *
   * @param visible Whether to show or hide
   * @param layer If provided, only this layer is affected
   */
  setVisible(e, t) {
    if (t == null)
      this.htmlGroup.visible = e;
    else
      for (const i of this.entries.values())
        i.layer === t && (i.object.visible = e);
  }
  /**
   * Destroy the manager and remove all HTML elements.
   */
  dispose() {
    this.clear(), this.scene.remove(this.htmlGroup);
  }
}
class Jr {
  constructor(e) {
    this._baselineMatrices = /* @__PURE__ */ new Map(), this._composedMatrix = new h.Matrix4(), this.scene = e, this.transientGroup = new h.Group(), this.transientGroup.name = "Transient_Object_Group", this.scene.add(this.transientGroup), this.entities = /* @__PURE__ */ new Map();
  }
  /**
   * Clear all transient entities and their GPU resources.
   */
  clear() {
    for (const e of this.entities.values())
      e.dispose();
    this.entities.clear(), this._baselineMatrices.clear(), this.transientGroup.clear();
  }
  /**
   * Add a transient entity. If the ID already exists, the previous one is replaced.
   *
   * @param entity The AcTrEntity to add.
   */
  add(e) {
    const t = e.objectId, i = this.entities.get(t);
    i && (this.transientGroup.remove(i), i.dispose()), this.entities.set(t, e), this._baselineMatrices.set(t, e.matrix.clone()), this.transientGroup.add(e);
  }
  /**
   * Replace an existing transient entity with a new one. The new entity should have the same
   * object id with the old entity.
   */
  update(e) {
    const t = this.entities.get(e.objectId);
    t && (this.transientGroup.remove(t), t.dispose()), this.entities.set(e.objectId, e), this._baselineMatrices.set(e.objectId, e.matrix.clone()), this.transientGroup.add(e);
  }
  /**
   * Remove a transient entity by ID.
   */
  remove(e) {
    const t = this.entities.get(e);
    t && (this.transientGroup.remove(t), S.disposeObject(t), this.entities.delete(e), this._baselineMatrices.delete(e));
  }
  /**
   * Applies world transforms to existing transient entities without reconverting
   * them or replacing GPU resources.
   *
   * Preview jigs pass a delta transform (move, rotate, copy). When the transient
   * already carries a block-reference INSERT matrix, compose
   * `delta * baseline` instead of replacing the baseline so preview geometry
   * stays in WCS.
   */
  applyTransforms(e) {
    let t = !1;
    for (const { id: i, matrix: n } of e) {
      const r = this.entities.get(i);
      if (!r)
        continue;
      const s = this._baselineMatrices.get(i), a = this._composedMatrix.copy(n);
      s && a.multiply(s), !r.matrix.equals(a) && (r.matrix.copy(a), r.matrixAutoUpdate = !1, r.updateMatrixWorld(!0), t = !0);
    }
    return t;
  }
  /**
   * Retrieve a transient entity by ID.
   */
  get(e) {
    return this.entities.get(e);
  }
  /**
   * Check whether a transient entity exists.
   */
  has(e) {
    return this.entities.has(e);
  }
  /**
   * Show or hide all transient objects.
   */
  setVisible(e) {
    this.transientGroup.visible = e;
  }
  /**
   * Destroy the manager and release all GPU resources.
   */
  dispose() {
    this.clear(), this.scene.remove(this.transientGroup);
  }
}
let hr = 0;
class es {
  /**
   * Creates the preview overlay group and attaches it to the scene.
   *
   * @param scene - Scene that owns the preview overlay container
   */
  constructor(e) {
    this.previewGroup = new h.Group(), this.previewGroup.name = "Entity_Preview_Group", e.add(this.previewGroup), this.handles = /* @__PURE__ */ new Map();
  }
  /**
   * Registers one preview overlay and attaches it to the scene.
   *
   * @param root - Preview root group built from batched layer subsets
   * @returns Handle that identifies the overlay for later updates and removal
   */
  add(e) {
    on(e).entityPreviewRoot = !0;
    const t = {
      id: `entity-preview-${++hr}`,
      root: e
    };
    return this.handles.set(t.id, t), this.previewGroup.add(e), t;
  }
  /**
   * Applies a world-space transform to one preview overlay root.
   *
   * @param handleId - Preview handle returned by {@link add}
   * @param matrix - World transform copied onto the overlay root
   * @returns `true` when the handle exists and the transform was applied
   */
  update(e, t) {
    const i = this.handles.get(e);
    return !i || i.root.matrix.equals(t) ? !1 : (i.root.matrix.copy(t), i.root.matrixAutoUpdate = !1, i.root.updateMatrixWorld(!0), !0);
  }
  /**
   * Removes and disposes one preview overlay.
   *
   * @param handleId - Preview handle returned by {@link add}
   * @returns `true` when the handle existed and was removed
   */
  remove(e) {
    const t = this.handles.get(e);
    return t ? (this.previewGroup.remove(t.root), at(t.root), this.handles.delete(e), !0) : !1;
  }
  /**
   * Removes every preview overlay.
   */
  clear() {
    for (const e of [...this.handles.keys()])
      this.remove(e);
  }
  /**
   * Destroys the manager and releases preview resources.
   */
  dispose() {
    this.clear(), this.previewGroup.removeFromParent();
  }
}
const It = class It {
  constructor(e) {
    this.cache = {}, this.keyToTraits = {}, this.options = e;
  }
  /**
   * Returns cache cardinality and a sampled memory estimate for diagnostics.
   */
  getStats() {
    const e = Object.keys(this.cache), t = e.length;
    if (t === 0)
      return { count: 0, estimatedBytes: 0 };
    const i = e[0], n = xe.estimateObjectSize(this.cache[i]), r = xe.estimateObjectSize(
      this.keyToTraits[i]
    );
    return {
      count: t,
      estimatedBytes: (n + r) * t
    };
  }
  /**
   * Returns (or creates) a material matching traits.
   * Subclasses provide buildKey() and createMaterialImpl().
   */
  getMaterial(e, t) {
    const i = this.buildKey(e, t);
    return this.keyToTraits[i] || (this.keyToTraits[i] = this.cloneTraits({
      ...e,
      ...t
    })), this.cache[i] ? this.cache[i] : this.createMaterial(i, e, t);
  }
  /**
   * Updates all materials belonging to a given layer and whose style is
   * partially or fully ByLayer.
   *
   * A material qualifies for replacement if:
   *   metadata.layer === layerName &&
   *   one of {isByLayerColor,isByLayerLineType,isByLayerLineWeight,isByLayerTransparency} is true
   *
   * For each qualifying material:
   * 1. Rebuild merged traits (old traits + new layer-level traits)
   * 2. Compute a NEW material key
   * 3. When the key is unchanged (typical for ByLayer colour-only updates),
   *    refresh the cached material colour in place and keep the same id
   * 4. Otherwise dispose the old material, create a new one, and remap ids
   * 5. Update cache/keyToTraits
   * 6. Return mapping { oldMaterialId → newMaterial }
   */
  updateLayerMaterial(e, t) {
    var n;
    const i = {};
    for (const r of Object.keys(this.cache)) {
      const s = this.cache[r], a = A(s), c = this.keyToTraits[r];
      if (!c) continue;
      const l = this.resolveByLayerBindings(
        c,
        s
      );
      if (!(a.layer === e && (it(a) || it(l) || this.shouldInheritLayerColor(c, l, s)))) continue;
      const d = this.cloneTraits(c);
      this.applyInheritedLayerTraits(
        d,
        t,
        l,
        s
      ), t.layer != null && (d.layer = t.layer);
      const f = this.buildKey(d, d), g = s.id;
      if (f === r) {
        l.isByLayerColor && t.color && this.refreshMaterialResolvedColor(s, t), this.keyToTraits[r] = d, i[g] = s;
        continue;
      }
      s.dispose(), delete this.cache[r], delete this.keyToTraits[r];
      const m = (n = t.color) == null ? void 0 : n.RGB, p = this.createMaterial(
        f,
        d,
        d,
        l,
        typeof m == "number" ? m : void 0,
        t.color
      );
      this.keyToTraits[f] = d, i[g] = p;
    }
    return i;
  }
  /**
   * Changes material color to the specified color if its userData 'isForeground' is true.
   * Generally this function is used to change rendering color of entities whose color is
   * ACI 7.
   * @param color - New rendering color.
   */
  changeForeground(e) {
    for (const t of Object.keys(this.cache)) {
      const i = this.cache[t];
      !(A(i).isForeground === !0) || !this.keyToTraits[t] || F.setMaterialColor(i, new h.Color(e));
    }
  }
  /**
   * Changes material color to the specified color if its userData
   * 'isBackgroundFill' is true — i.e. fills that should fuse with the
   * canvas background instead of carrying an absolute RGB.
   *
   * This path is reserved for fill styles that should track the canvas
   * colour itself rather than the foreground colour. Managers opt in via
   * `shouldTrackBackground`; the default is a no-op.
   *
   * @param color - New rendering color (typically the canvas background).
   */
  changeBackground(e) {
    for (const t of Object.keys(this.cache)) {
      const i = this.cache[t];
      !(A(i).isBackgroundFill === !0) || !this.keyToTraits[t] || F.setMaterialColor(i, new h.Color(e));
    }
  }
  /**
   * Clears all cached materials.
   */
  dispose() {
    Object.values(this.cache).forEach((e) => e.dispose()), this.cache = {}, this.keyToTraits = {};
  }
  /**
   * Returns a `BackSide` variant of the given material.
   *
   * The default implementation returns the material unchanged — only
   * subclasses whose primitives are affected by face culling (i.e.
   * meshes / fills) override this to produce a cached `BackSide` clone.
   *
   * @param material - A material previously obtained from this manager.
   */
  getBackSideVariant(e) {
    return e;
  }
  /**
   * Returns a cached material bound to the specified effective layer.
   *
   * This is primarily used for block contents that are authored on layer `0` but inherit the
   * layer of the INSERT that owns them. The returned material preserves visual traits and
   * cache semantics, but future layer updates will target the effective layer instead of the
   * original source layer.
   *
   * @param material - Existing cached material to bind.
   * @param layerName - Effective layer name that should own the returned material.
   * @returns The layer-bound cached material, or `undefined` when the input material is not owned
   * by this manager.
   */
  getLayerBoundMaterial(e, t, i) {
    var d;
    const r = A(e).materialKey;
    if (!r) return;
    const s = this.keyToTraits[r];
    if (!s) return;
    if (s.layer === t && !i)
      return e;
    const a = {
      ...this.cloneTraits(s),
      layer: t
    }, c = this.resolveByLayerBindings(s, e);
    this.applyInheritedLayerTraits(
      a,
      i,
      c,
      e
    );
    const l = this.buildKey(a, a);
    if (this.cache[l]) {
      const f = this.cache[l];
      return a.color.isByLayer && (i != null && i.color) && A(f).isByLayerColor && this.refreshMaterialResolvedColor(f, i), f;
    }
    this.keyToTraits[l] = a;
    const u = (d = i == null ? void 0 : i.color) == null ? void 0 : d.RGB;
    return this.createMaterial(
      l,
      a,
      a,
      c,
      typeof u == "number" ? u : void 0,
      i == null ? void 0 : i.color
    );
  }
  /**
   * Clones render traits while preserving class-based color/transparency values.
   *
   * {@link deepClone} only copies enumerable fields, so `AcCmColor` /
   * `AcCmTransparency` instances would degrade into plain objects and later
   * resolve to white during material rebuilds.
   */
  cloneTraits(e) {
    var i, n;
    const t = $e(e);
    return (i = e.color) != null && i.clone && (t.color = e.color.clone()), (n = e.transparency) != null && n.clone && (t.transparency = e.transparency.clone()), t;
  }
  /**
   * Applies target-layer traits only to attributes that are actually ByLayer on this entity.
   *
   * This preserves explicit per-entity settings while resolving inherited values during
   * block layer-0 remapping.
   */
  applyInheritedLayerTraits(e, t, i, n) {
    if (!t) return;
    const r = (i == null ? void 0 : i.isByLayerLineType) === !0, s = (i == null ? void 0 : i.isByLayerLineWeight) === !0, a = (i == null ? void 0 : i.isByLayerTransparency) === !0;
    this.shouldInheritLayerColor(e, i, n) && t.color && !e.color.isByLayer && (e.color = t.color.clone()), r && t.lineType && (e.lineType = $e(t.lineType)), s && t.lineWeight != null && (e.lineWeight = t.lineWeight), a && t.transparency && (e.transparency = $e(t.transparency));
  }
  /**
   * Returns whether a cached material should follow live layer colour updates.
   */
  shouldInheritLayerColor(e, t, i) {
    var r, s;
    const n = i ? A(i) : void 0;
    return (t == null ? void 0 : t.isByLayerColor) === !0 || ((r = e.color) == null ? void 0 : r.isByLayer) === !0 || (n == null ? void 0 : n.isByLayerColor) === !0 ? !0 : (n == null ? void 0 : n.isByLayerColor) === !1 ? !!((s = e.color) != null && s.isByLayer) : ((n == null ? void 0 : n.isForeground) === !0, !1);
  }
  /**
   * Resolves ByLayer binding flags from explicit metadata first, then falls back
   * to symbolic traits when metadata is unavailable.
   */
  resolveByLayerBindings(e, t) {
    var r;
    const i = t ? A(t) : void 0, n = ((r = e.transparency) == null ? void 0 : r.isByLayer) === !0;
    return {
      isByLayerColor: (i == null ? void 0 : i.isByLayerColor) === !0 || e.color.isByLayer === !0 && (i == null ? void 0 : i.isForeground) !== !0,
      isByLayerLineType: (i == null ? void 0 : i.isByLayerLineType) ?? e.lineType.type === "ByLayer",
      isByLayerLineWeight: (i == null ? void 0 : i.isByLayerLineWeight) ?? e.lineWeight === ye.ByLayer,
      isByLayerTransparency: (i == null ? void 0 : i.isByLayerTransparency) ?? n
    };
  }
  /**
   * Creates a THREE.js material and stores metadata in userData:
   *   - layer
   *   - isByLayerColor/isByLayerLineType/isByLayerLineWeight/isByLayerTransparency
   *   - isForeground      (inverts with layout background when tracked)
   *   - isBackgroundFill  (follows canvas bg when tracked by manager)
   *   - drawOrder         (batch/render-order tier for same-plane meshes)
   *   - materialKey (cache key, used by getBackSideVariant for reverse lookup)
   *
   * `isForeground` and `isBackgroundFill` are mutually exclusive in
   * practice: the former flips a material to the colour *opposite* the
   * canvas bg (so ACI 7 text stays legible), whereas the latter paints
   * the material with the canvas bg itself. Subclasses enforce the split via
   * `shouldTrackForeground` and `shouldTrackBackground`.
   */
  createMaterial(e, t, i, n, r, s) {
    const a = this.createMaterialImpl(t, i, r), c = this.shouldTrackForeground(t, i) || t.color.isByLayer && (s == null ? void 0 : s.isForeground) === !0 && this.shouldTrackForeground({ ...t, color: s }, i), l = this.shouldTrackBackground(t, i);
    c && F.setMaterialColor(
      a,
      new h.Color(
        ee(this.options.currentBackgroundColor)
      )
    );
    const u = n ?? this.resolveByLayerBindings(t);
    return de(a, {
      layer: t.layer,
      isByLayerColor: u.isByLayerColor,
      isByLayerLineType: u.isByLayerLineType,
      isByLayerLineWeight: u.isByLayerLineWeight,
      isByLayerTransparency: u.isByLayerTransparency,
      isForeground: c,
      isBackgroundFill: l,
      drawOrder: t.drawOrder ?? 0,
      materialKey: e
    }), this.cache[e] = a, a;
  }
  /**
   * Returns whether traits should be cached as layer-scoped instead of entity-scoped.
   *
   * This flag is used for material-key partitioning only; userData stores granular
   * ByLayer flags per trait.
   */
  hasByLayerKeyTraits(e) {
    return e.color.isByLayer || e.lineType.type === "ByLayer";
  }
  /**
   * Whether materials from this manager should follow layout-background
   * ACI-7 inversion (i.e. be flipped by `changeForeground`).
   *
   * The default implementation delegates to `AcCmColor.isForeground`,
   * so lines, points and text glyph fills keep inverting ACI 7 with
   * the theme to preserve legibility (dark stroke on light background
   * / light stroke on dark background).
   *
   * Subclasses can override this to opt a primitive type out of the
   * inversion. `AcTrFillMaterialManager` overrides this and uses
   * `traits.drawOrder` to distinguish text / line-like fills
   * (invert) from hatch fills when needed.
   */
  shouldTrackForeground(e, t) {
    return e.color.isForeground || e.color.isByBlock;
  }
  /**
   * Whether materials from this manager should follow the canvas
   * background colour — i.e. be repainted by `changeBackground` when
   * the theme flips.
   *
   * Default is `false`: lines, points and text glyph fills never fuse
   * with the background — they need to stay visible against it.
   *
   * Managers can override this to opt specific fill styles into
   * background-follow behaviour.
   */
  shouldTrackBackground(e, t) {
    return !1;
  }
  /**
   * Cache-key suffix used to keep different render tiers from sharing
   * the same material instance.
   *
   * This matters for mesh primitives because batching groups by
   * material id. If two entities need different `renderOrder` values,
   * they must not collapse onto the same cached material.
   */
  buildDrawOrderSuffix(e) {
    return e.drawOrder === 0 ? "" : `_draw_${e.drawOrder ?? 0}`;
  }
  /** Resolves trait colour to pixel RGB using the current canvas background. */
  resolveTraitsRgb(e) {
    return Oi(
      e,
      this.options.currentBackgroundColor
    );
  }
  /**
   * Resolves the RGB written into a Three.js material.
   *
   * Cache keys stay symbolic (`color.toString()`), but materials still carry
   * the current layer-table swatch when it is available.
   */
  resolveMaterialRgb(e, t) {
    return e.color.isByLayer && typeof t == "number" ? t : this.resolveTraitsRgb(e);
  }
  /**
   * Builds the colour portion of a material cache key from symbolic CAD colour.
   */
  buildKeyColorSegment(e) {
    return e.color.toString();
  }
  /**
   * Repaints one cached material from resolved layer-table colour.
   *
   * An ACI-7 (foreground) layer colour must not be applied as its raw RGB —
   * that bakes white onto a light canvas (#464). Resolve it against the
   * current background instead, and keep `isForeground` metadata in sync so
   * `changeForeground` flips the material on subsequent background switches.
   */
  refreshMaterialResolvedColor(e, t) {
    const i = t.color;
    if (!i)
      return;
    if (i.isForeground) {
      de(e, { isForeground: !0 }), F.setMaterialColor(
        e,
        new h.Color(
          ee(this.options.currentBackgroundColor)
        )
      );
      return;
    }
    const n = i.RGB;
    typeof n == "number" && (A(e).isForeground === !0 && de(e, { isForeground: !1 }), F.setMaterialColor(e, new h.Color(n)));
  }
};
It.CameraZoomUniform = { value: 1 };
let H = It;
class Gi {
  constructor(e) {
    this._camera = e;
  }
  get position() {
    return this._camera.position;
  }
  get left() {
    return this._camera.left;
  }
  set left(e) {
    this._camera.left = e;
  }
  get right() {
    return this._camera.right;
  }
  set right(e) {
    this._camera.right = e;
  }
  get top() {
    return this._camera.top;
  }
  set top(e) {
    this._camera.top = e;
  }
  get bottom() {
    return this._camera.bottom;
  }
  set bottom(e) {
    this._camera.bottom = e;
  }
  get zoom() {
    return this._camera.zoom;
  }
  set zoom(e) {
    this._camera.zoom = e;
  }
  /**
   * The internal THREE.js camera.
   */
  get internalCamera() {
    return this._camera;
  }
  lookAt(e) {
    this._camera.lookAt(e);
  }
  setRotationFromEuler(e) {
    this._camera.setRotationFromEuler(e);
  }
  updateProjectionMatrix() {
    this._camera.updateProjectionMatrix();
  }
  /**
   * Convert point cooridinate from the screen coordinate system to the world coordinate system.
   * The origin of the screen coordinate system is the left-top corner of the browser.
   * @param point Input point to convert
   * @param width Input width of the browser window
   * @param height Input height of the browser window
   * @returns Return point coordinate in the world coordinate system
   */
  screenToWorld(e, t, i) {
    const n = new h.Vector3(e.x, e.y, 0);
    n.x = e.x / t * 2 - 1, n.y = -(e.y / i) * 2 + 1;
    const r = n.unproject(this._camera);
    return new W(r.x, r.y);
  }
  /**
   * Convert point cooridinate from the world coordinate system to the screen coordinate system.
   * The origin of the screen coordinate system is the left-top corner of the browser.
   * @param point Input point to convert
   * @param width Input width of the browser window
   * @param height Input height of the browser window
   * @returns Return point coordinate in the screen coordinate system
   */
  worldToScreen(e, t, i) {
    const r = new h.Vector3(e.x, e.y, 0).project(this._camera);
    return new W(
      (r.x + 1) / 2 * t,
      (-r.y + 1) / 2 * i
    );
  }
  /**
   * Convert point cooridinate from the world coordinate system to the normalized device coordinate.
   * Bottom-left cooridinate in NDC (Normalized screen coordinate) is (-1, -1) and top-right is (1, 1).
   */
  wcs2Ndc(e, t, i) {
    const n = this.worldToScreen(e, t, i);
    return this.cwcs2Ndc(n, t, i);
  }
  /**
   * Convert point cooridinate from the client window coordinate system to the normalized device coordinate.
   * Bottom-left cooridinate in NDC (Normalized screen coordinate) is (-1, -1) and top-right is (1, 1).
   */
  cwcs2Ndc(e, t, i) {
    return new W(
      e.x / t * 2 - 1,
      -(e.y / i) * 2 + 1
    );
  }
}
class M {
  /**
   * Creates a preview capture bound to one renderer.
   *
   * @param renderer - Renderer used for offscreen capture
   */
  constructor(e) {
    this._renderer = e;
  }
  /**
   * Renders one standalone object subtree to an offscreen canvas.
   *
   * The input should be a detached preview root (for example from
   * {@link AcTrBatchedGroup.createPreviewSubset}) or any other THREE.js object
   * graph that is safe to reparent temporarily. When `object` already belongs to
   * another scene, a deep clone is rendered and disposed afterward.
   *
   * @param object - Entity, block, or preview subset root to render
   * @param options - Output size and optional framing overrides
   * @returns Rendered canvas and framing bounds, or `null` when bounds cannot be resolved
   */
  capture(e, t) {
    var B;
    const i = Math.max(1, Math.round(t.width)), n = Math.max(1, Math.round(t.height)), r = t.margin ?? 1.1, s = M.resolvePreviewBounds(
      e,
      t.bounds,
      r
    );
    if (!s)
      return null;
    const a = this._renderer, c = a.internalRenderer, l = M.saveRendererState(
      a,
      c,
      t
    ), u = t.backgroundColor ?? a.currentBackgroundColor, d = t.backgroundAlpha ?? a.clearAlpha, { drawable: f, ownsClone: g } = M.prepareDrawable(e), m = new h.Scene();
    m.add(f);
    const p = new h.OrthographicCamera(-1, 1, 1, -1, 0.1, 1e3);
    p.position.z = 10, M.fitExportCamera(p, s, i, n);
    let y, b;
    try {
      c.setPixelRatio(1), a.autoClear = !0, t.localLineResolutionOnly || a.updateLineResolution(i, n), a.setClearColor(u, d), M.syncDrawableLineResolution(f, i, n), y = new h.WebGLRenderTarget(i, n, {
        minFilter: h.LinearFilter,
        magFilter: h.LinearFilter,
        format: h.RGBAFormat,
        type: h.UnsignedByteType
      }), c.setRenderTarget(y), c.setViewport(0, 0, i, n), c.setScissorTest(!1), a.render(m, new Gi(p));
      const C = new Uint8Array(i * n * 4);
      c.readRenderTargetPixels(y, 0, 0, i, n, C), b = M.createCanvasFromPixels(
        M.flipPixelsVertically(C, i, n),
        i,
        n
      );
    } finally {
      m.remove(f), g && M.disposeObjectTree(f), y == null || y.dispose(), M.restoreRendererState(a, c, l), (B = t.onRestored) == null || B.call(t);
    }
    return b ? { canvas: b, bounds: s } : null;
  }
  static box3ToBounds2d(e, t = 1.1) {
    return e.isEmpty() || !M.isFiniteBox3(e) ? null : M.expandBox3ToBox2d(e, t);
  }
  /**
   * Computes a 2D axis-aligned bounding box from drawable geometry under `object`.
   *
   * @param object - Root object to measure (preview subset, {@link AcTrGroup}, etc.)
   * @param margin - Margin multiplier applied around the raw bounds
   * @returns Framed bounds, or `null` when no finite geometry is found
   */
  static computeObjectBounds2d(e, t = 1.1) {
    e.updateMatrixWorld(!0);
    const i = new h.Box3(), n = new h.Box3();
    return e.traverse((r) => {
      if (!M.isLeafDrawable(r))
        return;
      const s = r.geometry;
      s && (s.boundingBox || s.computeBoundingBox(), !(!s.boundingBox || !M.isFiniteBox3(s.boundingBox)) && (n.copy(s.boundingBox).applyMatrix4(r.matrixWorld), i.union(n)));
    }), i.isEmpty() || !M.isFiniteBox3(i) ? null : M.expandBox3ToBox2d(i, t);
  }
  /**
   * Computes a 2D axis-aligned bounding box from the full object hierarchy.
   *
   * Use as a fallback when {@link computeObjectBounds2d} finds no leaf drawables.
   *
   * @param object - Root object to measure
   * @param margin - Margin multiplier applied around the raw bounds
   * @returns Framed bounds, or `null` when no finite geometry is found
   */
  static computeObjectBounds2dFromObject(e, t = 1.1) {
    e.updateMatrixWorld(!0);
    const i = new h.Box3().setFromObject(e);
    return i.isEmpty() || !M.isFiniteBox3(i) ? null : M.expandBox3ToBox2d(i, t);
  }
  /**
   * Fits an orthographic camera to a 2D world box using export pixel dimensions.
   *
   * Mirrors {@link AcTrBaseView.applyExportCamera} so offscreen previews use the
   * same framing rules as PNG export.
   *
   * @param camera - Orthographic camera to update in place
   * @param box - World-space bounds to fit
   * @param pixelWidth - Output width in pixels
   * @param pixelHeight - Output height in pixels
   */
  static fitExportCamera(e, t, i, n) {
    const r = new ie();
    t.getSize(r);
    const s = new ie();
    t.getCenter(s);
    const a = Math.max(Math.abs(r.x), Number.EPSILON), c = Math.max(Math.abs(r.y), Number.EPSILON), l = i / Math.max(n, 1), u = n / 2, d = Math.min(
      2 * l * u / a,
      2 * u / c
    );
    e.left = -l * u, e.right = l * u, e.top = u, e.bottom = -u, e.position.set(s.x, s.y, e.position.z), e.zoom = d, e.updateProjectionMatrix();
  }
  /**
   * Resolves the world-space bounds used to frame one preview capture.
   *
   * @param object - Drawable root passed to {@link capture}
   * @param bounds - Optional caller-supplied bounds
   * @param margin - Margin multiplier applied around computed or supplied bounds
   * @returns Framed bounds, or `null` when no finite geometry is found
   */
  static resolvePreviewBounds(e, t, i) {
    let n = t ?? M.computeObjectBounds2d(e, i);
    return n ? (t && i !== 1 && (n = M.expandBox2d(t, i)), n) : null;
  }
  /**
   * Returns a drawable root that is safe to reparent into a temporary scene.
   *
   * @param object - Original drawable root supplied by the caller
   * @returns Drawable root and whether this capture owns a cloned copy
   */
  static prepareDrawable(e) {
    const t = e.parent != null;
    return {
      drawable: t ? e.clone(!0) : e,
      ownsClone: t
    };
  }
  /**
   * Updates wide-line resolution uniforms on one preview drawable subtree.
   *
   * @param object - Preview drawable root rendered offscreen
   * @param width - Output width in pixels
   * @param height - Output height in pixels
   */
  static syncLineMaterialsResolution(e, t, i) {
    M.syncDrawableLineResolution(e, t, i);
  }
  /**
   * Updates wide-line shader resolution on preview-cloned materials only.
   *
   * @param object - Preview drawable root rendered offscreen
   * @param width - Output width in pixels
   * @param height - Output height in pixels
   */
  static syncDrawableLineResolution(e, t, i) {
    const n = new h.Vector2(t, i);
    e.traverse((r) => {
      const s = r.material;
      if (s) {
        if (Array.isArray(s)) {
          s.forEach((a) => {
            a instanceof Z && a.resolution.copy(n);
          });
          return;
        }
        s instanceof Z && s.resolution.copy(n);
      }
    });
  }
  /**
   * Captures renderer and WebGL state before offscreen preview rendering.
   *
   * @param renderer - CAD renderer wrapper whose flags must be restored later
   * @param webgl - Internal THREE.js renderer used for the capture pass
   * @returns Snapshot of values to pass to {@link restoreRendererState}
   */
  static saveRendererState(e, t, i) {
    const n = new h.Color();
    return t.getClearColor(n), {
      pixelRatio: t.getPixelRatio(),
      renderTarget: t.getRenderTarget(),
      scissorTest: t.getScissorTest(),
      viewport: t.getViewport(new h.Vector4()),
      size: t.getSize(new h.Vector2()),
      clearColor: n,
      clearAlpha: t.getClearAlpha(),
      autoClear: e.autoClear,
      cameraZoom: H.CameraZoomUniform.value,
      viewportSize: i.viewportSize,
      localLineResolutionOnly: i.localLineResolutionOnly
    };
  }
  /**
   * Restores renderer and WebGL state after offscreen preview rendering.
   *
   * @param renderer - CAD renderer wrapper whose flags should be restored
   * @param webgl - Internal THREE.js renderer used for the capture pass
   * @param state - Snapshot previously returned by {@link saveRendererState}
   */
  static restoreRendererState(e, t, i) {
    t.setRenderTarget(i.renderTarget), e.setClearColor(i.clearColor.getHex(), i.clearAlpha), e.autoClear = i.autoClear, t.setPixelRatio(i.pixelRatio), i.viewportSize ? e.setSize(i.viewportSize.width, i.viewportSize.height) : i.localLineResolutionOnly || e.updateLineResolution(i.size.x, i.size.y), e.syncCameraZoom(i.cameraZoom), t.setViewport(
      i.viewport.x,
      i.viewport.y,
      i.viewport.z,
      i.viewport.w
    ), t.setScissorTest(i.scissorTest);
  }
  /**
   * Returns true for drawable leaf nodes that should contribute preview bounds.
   *
   * Container entities may also expose placeholder geometry; those are skipped
   * when they already own rendered child drawables.
   *
   * @param child - Candidate node encountered during bounds traversal
   */
  static isLeafDrawable(e) {
    const t = e;
    return !t.geometry || !t.material ? !1 : !e.children.some(
      (i) => !!i.material
    );
  }
  /**
   * Returns true when all XY components of `box` are finite numbers.
   *
   * @param box - Candidate axis-aligned bounds in world space
   */
  static isFiniteBox3(e) {
    return Number.isFinite(e.min.x) && Number.isFinite(e.min.y) && Number.isFinite(e.max.x) && Number.isFinite(e.max.y);
  }
  /**
   * Expands one 3D axis-aligned box into a 2D world box with margin applied.
   *
   * @param box - Source bounds measured from drawable geometry
   * @param margin - Margin multiplier applied around the raw bounds
   */
  static expandBox3ToBox2d(e, t) {
    const i = e.getCenter(new h.Vector3()), n = e.getSize(new h.Vector3()), r = Math.max(Math.abs(n.x), Number.EPSILON) * t / 2, s = Math.max(Math.abs(n.y), Number.EPSILON) * t / 2;
    return new Ae(
      new W(i.x - r, i.y - s),
      new W(i.x + r, i.y + s)
    );
  }
  /**
   * Expands one 2D world box by a margin multiplier around its center.
   *
   * @param box - Source bounds supplied by the caller
   * @param margin - Margin multiplier applied around the raw bounds
   */
  static expandBox2d(e, t) {
    const i = new ie();
    e.getSize(i);
    const n = new ie();
    e.getCenter(n);
    const r = Math.max(Math.abs(i.x), Number.EPSILON) * t / 2, s = Math.max(Math.abs(i.y), Number.EPSILON) * t / 2;
    return new Ae(
      new W(n.x - r, n.y - s),
      new W(n.x + r, n.y + s)
    );
  }
  /**
   * Flips RGBA pixel rows vertically to match browser canvas coordinates.
   *
   * WebGL render targets use a bottom-left origin, while canvas image data uses
   * a top-left origin.
   *
   * @param pixels - Raw RGBA bytes read from a render target
   * @param width - Image width in pixels
   * @param height - Image height in pixels
   */
  static flipPixelsVertically(e, t, i) {
    const n = new Uint8Array(t * i * 4);
    for (let r = 0; r < i; r++) {
      const s = (i - 1 - r) * t * 4, a = r * t * 4;
      n.set(e.subarray(s, s + t * 4), a);
    }
    return n;
  }
  /**
   * Creates a canvas element from vertically oriented RGBA pixel data.
   *
   * @param pixels - RGBA bytes in top-left canvas order
   * @param width - Image width in pixels
   * @param height - Image height in pixels
   */
  static createCanvasFromPixels(e, t, i) {
    const n = document.createElement("canvas");
    n.width = t, n.height = i;
    const r = n.getContext("2d");
    if (!r)
      throw new Error("Failed to acquire 2D canvas context for entity preview");
    const s = r.createImageData(t, i);
    return s.data.set(e), r.putImageData(s, 0, 0), n;
  }
  /**
   * Disposes cloned preview geometry and removes it from the scene graph.
   *
   * @param object - Cloned drawable root created by {@link prepareDrawable}
   */
  static disposeObjectTree(e) {
    e.traverse((t) => {
      var n;
      (n = t.geometry) == null || n.dispose();
    }), e.removeFromParent();
  }
}
class ts extends Yi {
  onFontUrlChanged(e) {
    oe.getInstance().setFontUrl(e);
  }
}
const ur = {
  LINEAR: 0,
  CYLINDER: 1,
  INVCYLINDER: 2,
  SPHERICAL: 3,
  INVSPHERICAL: 4,
  HEMISPHERICAL: 5,
  INVHEMISPHERICAL: 6,
  CURVED: 7,
  INVCURVED: 8
  /* InvCurved */
};
function dr(o, e, t, i = h.FrontSide) {
  const n = new h.Color(
    o.startColor ?? t.getHex()
  ), r = new h.Color(
    o.endColor ?? gr(
      n,
      o.oneColorMode,
      o.shadeTintValue
    )
  ), s = ur[(o.name || "LINEAR").trim().toUpperCase()] ?? 0;
  return fr(
    {
      startColor: n.getHex(),
      endColor: r.getHex(),
      angle: o.angle ?? 0,
      shift: o.shift ?? 0,
      gradientType: s
    },
    i
  );
}
function fr(o, e = h.FrontSide) {
  const t = {
    u_startColor: { value: new h.Color(o.startColor) },
    u_endColor: { value: new h.Color(o.endColor) },
    u_angle: { value: o.angle },
    u_shift: { value: o.shift },
    u_gradientType: { value: o.gradientType }
  }, i = (
    /* glsl */
    `
    attribute vec2 gradientPosition;

    varying vec2 v_gradientPosition;

    #include <clipping_planes_pars_vertex>
    void main() {
      v_gradientPosition = gradientPosition;

      #include <begin_vertex>
      #include <project_vertex>
      #include <clipping_planes_vertex>
    }`
  ), n = (
    /* glsl */
    `
    precision highp float;

    uniform vec3 u_startColor;
    uniform vec3 u_endColor;
    uniform float u_angle;
    uniform float u_shift;
    uniform int u_gradientType;

    varying vec2 v_gradientPosition;

    #include <clipping_planes_pars_fragment>

    const float EPSILON = 1e-6;

    vec2 rotate(vec2 samplePos, float angle) {
      float s = sin(angle);
      float c = cos(angle);
      return vec2(c * samplePos.x - s * samplePos.y, c * samplePos.y + s * samplePos.x);
    }

    float saturate(float value) {
      return clamp(value, 0.0, 1.0);
    }

    float getGradientFactor(vec2 localPos) {
      vec2 shiftedPos = localPos - vec2(clamp(u_shift, -1.0, 1.0), 0.0);
      float linear = saturate(shiftedPos.x * 0.5 + 0.5);
      float cylinder = saturate(1.0 - abs(shiftedPos.x));
      float radial = saturate(length(shiftedPos));
      float curved = smoothstep(0.0, 1.0, linear);
      float hemi = saturate(1.0 - length(shiftedPos - vec2(0.0, -1.0)) * 0.5);

      if (u_gradientType == 1) {
        return cylinder;
      }
      if (u_gradientType == 2) {
        return 1.0 - cylinder;
      }
      if (u_gradientType == 3) {
        return 1.0 - radial;
      }
      if (u_gradientType == 4) {
        return radial;
      }
      if (u_gradientType == 5) {
        return hemi;
      }
      if (u_gradientType == 6) {
        return 1.0 - hemi;
      }
      if (u_gradientType == 7) {
        return curved;
      }
      if (u_gradientType == 8) {
        return 1.0 - curved;
      }
      return linear;
    }

    void main() {
      #include <clipping_planes_fragment>

      vec2 localPos = rotate(v_gradientPosition, -u_angle);
      float factor = saturate(getGradientFactor(localPos));

      gl_FragColor = vec4(mix(u_startColor, u_endColor, factor), 1.0);
      #include <colorspace_fragment>
    }`
  );
  return new h.ShaderMaterial({
    uniforms: t,
    vertexShader: i,
    fragmentShader: n,
    side: e
  });
}
function gr(o, e = !1, t = 0) {
  if (!e)
    return 16777215;
  const i = Math.abs(h.MathUtils.clamp(t, -1, 1)) || 0.5, n = t < 0 ? new h.Color(0) : new h.Color(16777215);
  return o.clone().lerp(n, i).getHex();
}
function ui(o) {
  return o ? {
    minX: Ie(o.minX, 0),
    minY: Ie(o.minY, 0),
    maxX: Ie(o.maxX, 1),
    maxY: Ie(o.maxY, 1)
  } : {
    minX: 0,
    minY: 0,
    maxX: 1,
    maxY: 1
  };
}
function Ie(o, e) {
  return Number.isFinite(o) ? o : e;
}
function mr(o, e, t, i, n = 0, r = h.FrontSide) {
  const s = Math.max(
    2,
    ...o.map((u) => u.dashLengths.length)
  ), a = {
    u_cameraZoom: t,
    u_patternLines: { value: o },
    u_patternAngle: { value: e },
    u_color: { value: i }
  }, c = (
    /*glsl*/
    `
    varying vec3 v_pos;

    #include <clipping_planes_pars_vertex>
    void main() {
        //vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        v_pos = position;

        #include <begin_vertex>
        #include <project_vertex>
        #include <clipping_planes_vertex>
    }`
  ), l = (
    /*glsl*/
    `
    precision highp float;
    uniform mat4 modelMatrix;
    uniform float u_cameraZoom;
    uniform vec3 u_color;
    varying vec3 v_pos;

    struct PatternLine {
        float angle;
        vec2 base;
        vec2 offset;
        float dashLengths[MAX_PATTERN_SEGMENT_COUNT];
        float patternLength;
    };

    uniform PatternLine u_patternLines[${o.length}];
    uniform float u_patternAngle;

    #include <clipping_planes_pars_fragment>

    // Clamp [0..1] range
    #define saturate(a) clamp(a, 0.0, 1.0)

    const float MAX_THICKNESS = 1000.0; // If line thickness exceeds this, use solid fill instead of pattern
    const float EPSILON = 1e-6;

    vec2 getWorldScale() {
        return vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
    }

    // Rotate a 2D point by rotation angle (in radians)
    vec2 rotate(vec2 samplePos, float angle) {
        float s = sin(angle);
        float c = cos(angle);
        return vec2(c * samplePos.x - s * samplePos.y, c * samplePos.y + s * samplePos.x);
    }

    vec2 translate(vec2 samplePosition, vec2 offset) {
        //move sample point in the opposite direction that we want to move shapes in
        return samplePosition - offset;
    }

    vec2 scale(vec2 samplePosition, float scale) {
        return samplePosition / scale;
    }

    // signed distance from point samplePos to infinite line (a->b)
    float sdfLine(vec2 samplePos, vec2 a, vec2 b) {
        vec2 ap = samplePos - a;
        vec2 ab = b - a;
        return abs((ap.x * ab.y) - (ab.x * ap.y)) / max(length(ab), EPSILON);
    }

    // Draw a repeated line pattern in object/world space with smooth anti-aliasing.
    float drawSpaceLine(vec2 samplePos, float distanceBetweenLines, float thick) {
        float dist = sdfLine(samplePos, vec2(0.0, 0.0), vec2(1.0, 0.0));

        // compute fractional distance to nearest repeated line center
        float normalizedDist = dist / max(distanceBetweenLines, EPSILON);
        float lineDistance = abs(fract(normalizedDist + 0.5) - 0.5) * distanceBetweenLines;
        // opacity: 0.0 = don't draw, 1.0 = draw
        float opacity = 1.0 - step(thick, lineDistance);
        return opacity;
    }

    float drawSolidLine(PatternLine patternLine, float thick) {
        vec2 base = patternLine.base;
        vec2 offset = patternLine.offset;
        float distanceBetweenLines = length(offset);

        base = rotate(base, u_patternAngle);
        vec2 samplePos = rotate(v_pos.xy - base, -(patternLine.angle + u_patternAngle));

        return drawSpaceLine(samplePos, distanceBetweenLines, thick);
    }

    int getPatternIndex(PatternLine patternLine, float linePosition, out float distance) {
        if (patternLine.dashLengths.length() < 1 || patternLine.patternLength <= 0.0) {
            return -1;
        }

        // Normalize linePosition to [0, patternLength) range
        float patternRepeat = floor(linePosition / patternLine.patternLength);
        linePosition -= patternLine.patternLength * patternRepeat;

        // Use cumulative sum approach for better precision
        float sum = 0.0;
        #pragma unroll_loop_start
        for (int i = 0; i < patternLine.dashLengths.length(); i++) {
            float segmentLength = abs(patternLine.dashLengths[i]);
            if (linePosition <= sum + segmentLength + EPSILON) {
                distance = linePosition - sum;
                // Clamp distance to avoid negative values due to precision
                distance = max(0.0, distance);
                return i;
            }
            sum += segmentLength;
        }
        #pragma unroll_loop_end

        return -1;
    }

    float drawDashedLine(PatternLine patternLine, float thick){
        float opacity = 0.0; // 0.0 = don't draw, 1.0 = draw
        vec2 base = patternLine.base;
        vec2 offset = patternLine.offset;
        float distanceBetweenLines = abs(offset.y);

        base = rotate(base, u_patternAngle);
        vec2 samplePos = rotate(v_pos.xy - base, -(patternLine.angle + u_patternAngle));

        float offsetX = 0.0;
        if (abs(offset.y) > EPSILON) {
            offsetX = samplePos.y * offset.x / offset.y;
        }
        float linePosition = samplePos.x - offsetX;
        float distance = 0.0;
        int index = getPatternIndex(patternLine, linePosition, distance);
        if (index < 0 || index >= patternLine.dashLengths.length()) {
            return opacity;
        }

        float size = patternLine.dashLengths[index];
        if (size >= 0.0) {
            // Dash segment: draw the line
            opacity = drawSpaceLine(samplePos, distanceBetweenLines, thick);
            // Try to solve the problem caused by the precision after zooming out by drawing a part of the dashed line
        } else if (distance < thick) {
            // Gap segment: draw only if very close to edge (for precision handling)
            opacity = drawSpaceLine(samplePos, distanceBetweenLines, thick);
        }

        return opacity;
    }

    float drawLine(PatternLine patternLine, float thick) {
        float opacity = 0.0;
        if (patternLine.patternLength > 0.0) {
            opacity = drawDashedLine(patternLine, thick);
        } else {
            opacity = drawSolidLine(patternLine, thick);
        }
        return opacity;
    }

    void main() {
        #include <clipping_planes_fragment>

        // Idealy, the thickness of lines in hatch pattern should always be 1 pixel.
        // In Viewer2d, it uses orthographic camera and always in top view,
        // so we adjust thickness by cameraZoom (and also consider worldScale).
        // While 3d view is more complex, it can use perspective camera,
        // its camera position and direction is flexible. We cannot keep line thickness
        // in a fixed pixel any more, and there is no proper way to adjust thickness as camera
        // position changes. So, we need to use a fixed thickness in world coordinates.
#if ${n} > 0
        float thick = float(${n});
#else
        vec2 worldScale = getWorldScale();
        float averageScale = (abs(worldScale.x) + abs(worldScale.y))/2.0;
        // possible size of a pixel
        float thick = (0.7 / averageScale) / u_cameraZoom;
#endif

        if (thick > MAX_THICKNESS) {
            gl_FragColor = vec4(u_color, 1.0);
            #include <colorspace_fragment>
            return;
        }

        float total = 0.0;

#if ${o.length} > 1
        #pragma unroll_loop_start
        for (int i = 0; i < u_patternLines.length(); i++) {
            PatternLine pl = u_patternLines[i];
            float opacity = drawLine(pl, thick);
            total += opacity;
        }
        #pragma unroll_loop_end
#else
        float opacity = drawLine(u_patternLines[0], thick);
        total += opacity;
#endif

        total = saturate(total);
        if (total < 0.001) {
            discard;
        }

        gl_FragColor = vec4(u_color * total, 1.0);
        #include <colorspace_fragment>
    }
    `
  );
  return new h.ShaderMaterial({
    uniforms: a,
    vertexShader: c,
    fragmentShader: l,
    clipping: !0,
    side: r,
    defines: {
      MAX_PATTERN_SEGMENT_COUNT: s
    }
  });
}
class pr extends H {
  /**
   * Returns a `BackSide` variant of the given fill material.
   *
   * The variant is cached under a separate key so that mirrored and
   * non-mirrored fills land in different batches (same draw-call cost
   * per fragment, no `DoubleSide` overhead).
   */
  getBackSideVariant(e) {
    const t = A(e), i = t.materialKey;
    if (!i || t.side === "back") return e;
    const n = this.keyToTraits[i];
    return n ? this.getMaterial(n, { ...n, side: "back" }) : e;
  }
  /**
   * Fill meshes at the linework tier (`drawOrder >= 0`) follow
   * layout-background ACI-7 inversion so content stays legible. This covers
   * MText glyphs and wide polylines — meshes that are rasterized as
   * fill but represent linework.
   *
   * Hatch-tier fills (`drawOrder < 0`, including solid and patterned
   * hatches) also invert with the theme so ACI 7 stays visible against
   * both light and dark canvases, matching AutoCAD model-space behaviour.
   */
  shouldTrackForeground(e, t) {
    var r;
    const i = e.fillType, n = (e.drawOrder ?? 0) < 0 && !i.gradient && (i.solidFill || !!((r = i.definitionLines) != null && r.length));
    return e.color.isForeground && ((e.drawOrder ?? 0) >= 0 || n);
  }
  /**
   * Create either MeshBasicMaterial or hatch shader material
   */
  createMaterialImpl(e, t, i) {
    const n = e.fillType, r = t.side ?? "front", s = r === "back" ? h.BackSide : h.FrontSide, a = this.resolveMaterialRgb(e, i);
    let c;
    return n.gradient ? c = this.createGradientShaderMaterial(
      e,
      a,
      t,
      s
    ) : !n.definitionLines || n.definitionLines.length < 1 ? c = this.createMeshBasicMaterial(a, s) : n.definitionLines.some((l) => !this.isValidDefinitionLine(l)) ? (G.warn(
      "Invalid hatch pattern definition line, fallback to solid fill",
      n
    ), c = this.createMeshBasicMaterial(a, s)) : c = this.createHatchShaderMaterial(e, a, t, s), de(c, {
      side: r
    }), c;
  }
  createGradientShaderMaterial(e, t, i, n) {
    return dr(
      e.fillType.gradient,
      ui(i.gradientBounds),
      new h.Color(t),
      n
    );
  }
  /**
   * Create a hatch shader material and cache it
   */
  createHatchShaderMaterial(e, t, i, n) {
    const r = e.fillType, s = 5e-3, a = 0.05;
    let c = 2;
    r.definitionLines.forEach((g) => {
      c = Math.max(
        g.dashLengths.length,
        c
      );
    });
    let l = 0;
    const u = [], d = new h.Vector2();
    for (const g of r.definitionLines) {
      const m = new h.Vector2(
        g.base.x,
        g.base.y
      ).sub(i.rebaseOffset), p = new h.Vector2(
        g.offset.x,
        g.offset.y
      ).rotateAround(d, -g.angle);
      if (p.y === 0) {
        G.warn("offset.y is zero, skipping pattern line");
        continue;
      }
      const y = g.dashLengths.length;
      let b = !0, B = 0;
      for (let v = 0; v < y; ++v) {
        const At = g.dashLengths[v];
        At > 0 && (b = !1), B += Math.abs(At);
      }
      const C = b ? a : s, E = [];
      let $ = 0;
      for (let v = 0; v < y; ++v)
        E[v] = g.dashLengths[v], E[v] === 0 && (E[v] = C * B), $ += Math.abs(E[v]);
      for (let v = y; v < c; ++v)
        E[v] = 0;
      const He = {
        angle: g.angle,
        base: m,
        offset: p,
        dashLengths: E,
        patternLength: $
      };
      if (l += 4, l += c, l += 4, l > this.options.maxFragmentUniforms) {
        G.warn(
          "There will be warning in fragment shader when number of uniforms exceeds 1024, so extra hatch line patterns are ignored here!"
        );
        break;
      }
      u.push(He);
    }
    const f = mr(
      u,
      r.patternAngle,
      H.CameraZoomUniform,
      new h.Color(t),
      0,
      n
    );
    return f.defines = {
      MAX_PATTERN_SEGMENT_COUNT: c
    }, f;
  }
  createMeshBasicMaterial(e, t) {
    return new h.MeshBasicMaterial({ color: e, side: t });
  }
  /**
   * Build a deterministic caching key based on traits and options.
   *
   * Three partitioning dimensions beyond colour/layer/pattern:
   *
   * - `side`: `'back'` variant goes in a separate key so mirrored
   *   fills don't steal the front-side material of the common path.
   * - `drawOrder`: hatch fills must not share a material instance with
   *   line-like fill meshes (wide polylines, text glyphs) because the
   *   batcher groups by material id and applies one `renderOrder` tier
   *   per batch.
   *
   * All suffixes are appended only when they differ from the default,
   * keeping existing keys stable and avoiding unnecessary cache
   * fragmentation on the common path.
   */
  buildKey(e, t) {
    const i = e.fillType, n = t.side === "back" ? "_back" : "", r = this.buildDrawOrderSuffix(e), s = this.buildKeyColorSegment(e);
    if (i.gradient) {
      const l = i.gradient, u = ui(t.gradientBounds);
      return [
        "gradient",
        e.layer,
        s,
        l.name || "LINEAR",
        l.angle ?? 0,
        l.shift ?? 0,
        l.oneColorMode ? 1 : 0,
        l.shadeTintValue ?? 0,
        l.startColor ?? "",
        l.endColor ?? "",
        u.minX,
        u.minY,
        u.maxX,
        u.maxY,
        n,
        r
      ].join("_");
    }
    if (!i.definitionLines || i.definitionLines.length === 0)
      return `solid_${e.layer}_${s}${n}${r}`;
    const c = i.definitionLines.map((l) => {
      if (!this.isValidDefinitionLine(l))
        return "invalid";
      const u = l.dashLengths.join(","), d = Number.isFinite(l.angle) ? l.angle : 0, f = l.base.x, g = l.base.y, m = l.offset.x, p = l.offset.y;
      return `${u}@${d},${f},${g},${m},${p}`;
    }).join("|");
    return [
      "hatch",
      e.layer,
      s,
      i.patternAngle,
      t.rebaseOffset.x,
      t.rebaseOffset.y,
      c,
      n,
      r
    ].join("_");
  }
  /**
   * Normalizes one hatch pattern definition line in-place and validates it.
   *
   * DXF payloads occasionally contain partial pattern-line records. To keep
   * hatch rendering resilient, this method applies fallback defaults:
   * - `base` missing  -> `{ x: 0, y: 0 }`
   * - `offset` missing -> `{ x: 0, y: 0 }`
   * - `angle` missing  -> `0`
   *
   * `dashLengths` must still be an array; when absent or malformed, the line is
   * considered invalid and the caller can fall back to solid fill rendering.
   *
   * @param line Candidate value read from hatch pattern data.
   * @returns `true` when the line is usable for hatch shader generation.
   */
  isValidDefinitionLine(e) {
    var i, n, r, s;
    if (!e || typeof e != "object") return !1;
    const t = e;
    return Array.isArray(t.dashLengths) ? (t.base = {
      x: this.toFiniteNumber((i = t.base) == null ? void 0 : i.x, 0),
      y: this.toFiniteNumber((n = t.base) == null ? void 0 : n.y, 0)
    }, t.offset = {
      x: this.toFiniteNumber((r = t.offset) == null ? void 0 : r.x, 0),
      y: this.toFiniteNumber((s = t.offset) == null ? void 0 : s.y, 0)
    }, t.angle = this.toFiniteNumber(t.angle, 0), t.dashLengths = t.dashLengths.map(
      (a) => this.toFiniteNumber(a, 0)
    ), !0) : !1;
  }
  toFiniteNumber(e, t = 0) {
    return Number.isFinite(e) ? e : t;
  }
}
class yr {
  /**
   * Creates line shader by given pattern.
   * Note: remember to call line.computeLineDistances() in order to make it work!
   */
  static createLineShaderMaterial(e, t, i, n, r) {
    let s = 0;
    const a = [];
    for (let c = 0; c < e.length; c++) {
      let l = e[c].elementLength;
      l < 0 && e[c].elementTypeFlag !== 0 && (l = Math.abs(l)), l *= i, a[c] = l, s += Math.abs(a[c]);
    }
    for (let c = 0; c < a.length; c++)
      a[c] === 0 && (a[c] = 0.5, s += a[c]);
    return this.createLineShaderMaterialFromScaledPattern(
      a,
      s,
      t,
      n,
      r
    );
  }
  /**
   * Creates a linetype shader from pre-scaled pattern values.
   * Used by HTML export playback where pattern uniforms are serialized directly.
   */
  static createLineShaderMaterialFromScaledPattern(e, t, i, n, r) {
    const s = h.UniformsUtils.merge([
      h.UniformsLib.common,
      {
        pattern: { value: e },
        patternLength: { value: t },
        u_color: { value: new h.Color(i) }
      }
    ]);
    s.u_viewportScale = { value: n }, s.u_cameraZoom = r;
    const a = (
      /*glsl*/
      `
            attribute float lineDistance;
            varying float vLineDistance;

            #include <clipping_planes_pars_vertex>

            void main() {
                vLineDistance = lineDistance;

                #include <begin_vertex>
                #include <project_vertex>
                #include <clipping_planes_vertex>
            }`
    ), c = (
      /*glsl*/
      `
            uniform mat4 modelMatrix;
            uniform vec3 diffuse;
            uniform vec3 u_color;
            uniform float opacity;
            uniform float pattern[${e.length}];
            uniform float patternLength;
            uniform float u_viewportScale;
            uniform float u_cameraZoom;
            varying float vLineDistance;

            #include <clipping_planes_pars_fragment>

            vec2 getWorldScale() {
                return vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
            }

            void main() {

                #include <clipping_planes_fragment>

                // vec2 worldScale = getWorldScale();
                // float averageScale = (abs(worldScale.x) + abs(worldScale.y))/2.0;
                // When zoomed out to a certain extent, it is displayed as a solid line.
                if(patternLength * u_viewportScale * u_cameraZoom/1.5 < 1.0){
                    gl_FragColor = vec4(u_color, opacity);
                    #include <colorspace_fragment>
                    return;
                }

                float pos = mod(vLineDistance, patternLength * u_viewportScale);

                for ( int i = 0; i < ${e.length}; i++ ) {
                    pos = pos - abs(pattern[i] * u_viewportScale);
                    if ( pos < 0.0 ) {
                        if ( pattern[i] > 0.0 ) {
                            gl_FragColor = vec4(u_color, opacity);
                            break;
                        }
                        discard;
                    }
                }
                #include <colorspace_fragment>
            }`
    );
    return new h.ShaderMaterial({
      uniforms: s,
      vertexShader: a,
      fragmentShader: c,
      clipping: !0
    });
  }
}
class xr extends H {
  /**
   * Builds a stable material key from traits.
   * Every key includes the effective layer so layer-scoped updates stay precise.
   */
  buildKey(e, t) {
    const i = this.resolveLineWidth(this.resolveLineWeight(e)), n = this.getMaterialMode(e, t), r = this.buildDrawOrderSuffix(e), s = this.buildKeyColorSegment(e);
    return n === "shader" ? `${e.layer}_${n}_${e.lineType.name}_${s}_${e.lineTypeScale}_${i}${r}` : `${e.layer}_${n}_${s}_${i}${r}`;
  }
  /** Returns true if a shader material is required. */
  isShaderMaterial(e, t) {
    return !!(!t.basicMaterialOnly && e.lineType.pattern && e.lineType.pattern.length > 0);
  }
  getMaterialMode(e, t) {
    return this.isShaderMaterial(e, t) ? "shader" : t.basicMaterialOnly ? "basic" : "fat";
  }
  createMaterialImpl(e, t = {}, i) {
    let n;
    const r = this.resolveMaterialRgb(e, i), s = this.getLineTypeScales(), a = s.ltscale * s.celtscale * e.lineTypeScale;
    if (this.isShaderMaterial(e, t))
      n = yr.createLineShaderMaterial(
        e.lineType.pattern,
        r,
        a,
        this.options.viewportScaleUniform,
        H.CameraZoomUniform
      );
    else if (t.basicMaterialOnly)
      n = new h.LineBasicMaterial({
        color: r
      });
    else {
      const c = new Z({
        color: r,
        linewidth: this.resolveLineWidth(this.resolveLineWeight(e))
      });
      c.resolution.copy(this.options.resolution), n = c;
    }
    return n;
  }
  hasByLayerKeyTraits(e) {
    return super.hasByLayerKeyTraits(e) || e.lineWeight === ye.ByLayer;
  }
  resolveLineWidth(e) {
    return e < 0 ? 1 : Math.max(1, e / 40);
  }
  resolveLineWeight(e) {
    var t, i;
    return e.lineWeight === ye.ByLayer ? ((i = (t = this.options.database) == null ? void 0 : t.tables.layerTable.getAt(e.layer)) == null ? void 0 : i.lineWeight) ?? e.lineWeight : e.lineWeight;
  }
  updateResolution() {
    const e = this.options.resolution;
    Object.values(this.cache).forEach((t) => {
      t instanceof Z && t.resolution.copy(e);
    });
  }
  //References https://knowledge.autodesk.com/support/autocad-lt/learn-explore/caas/CloudHelp/cloudhelp/2020/ENU/AutoCAD-LT/files/GUID-4323BBAD-2757-4E92-B2E4-E0E550BB37CB-htm.html
  getLineTypeScales() {
    return {
      ltscale: this.options.ltscale || 1,
      celtscale: this.options.celtscale || 1
    };
  }
}
class br extends H {
  /**
   * Builds a stable material key from traits.
   */
  buildKey(e, t) {
    const i = t.size ?? 1, n = this.buildDrawOrderSuffix(e), r = this.buildKeyColorSegment(e);
    return `${e.layer}_${r}_${i}${n}`;
  }
  /** Returns true if color is ByLayer. */
  hasByLayerKeyTraits(e) {
    return e.color.isByLayer;
  }
  createMaterialImpl(e, t = {}, i) {
    return new h.PointsMaterial({
      color: this.resolveMaterialRgb(e, i),
      size: t.size
    });
  }
}
class _r {
  constructor() {
    this.options = {
      // cameraZoomUniform: 1.0,
      ltscale: 1,
      celtscale: 1,
      viewportScaleUniform: 1,
      maxFragmentUniforms: 1024,
      resolution: new h.Vector2(1, 1),
      showLineWeight: !1,
      currentBackgroundColor: Ui,
      database: void 0
    }, this.unsupportedTextStyles = {}, this.pointMgr = new br(this.options), this.lineMgr = new xr(this.options), this.fillMgr = new pr(this.options);
  }
  /**
   * Returns a material for point entities.
   *
   * @param size - Point size (default = 2).
   */
  getPointsMaterial(e, t = 2) {
    return this.pointMgr.getMaterial(e, { size: t });
  }
  /**
   * Returns a basic or shader line material depending on the lineType.
   *
   * @param traits - Current entity traits.
   * @param basicMaterialOnly - The flag whether to search and return the basic material only
   */
  getLineMaterial(e, t) {
    const i = !!(e.lineType.pattern && e.lineType.pattern.length > 0), n = !this.options.showLineWeight && !i;
    return this.lineMgr.getMaterial(e, {
      basicMaterialOnly: t || n
    });
  }
  /**
   * Gets whether lineweights are currently displayed.
   */
  get showLineWeight() {
    return this.options.showLineWeight;
  }
  /**
   * Sets whether lineweights are displayed.
   */
  set showLineWeight(e) {
    this.options.showLineWeight = e;
  }
  /**
   * Current canvas background colour tracked by the style manager.
   *
   * See `AcTrStyleManagerOptions.currentBackgroundColor` for the full
   * contract. In short: this is the single source of truth that material
   * managers consult when creating theme-sensitive materials.
   */
  get currentBackgroundColor() {
    return this.options.currentBackgroundColor;
  }
  /**
   * Updates the canvas background colour, repaints background-follow
   * materials, and refreshes ACI-7 foreground inversion to contrast with
   * the new layout background.
   */
  set currentBackgroundColor(e) {
    this.options.currentBackgroundColor = e, this.changeBackground(e), this.repaintForegroundMaterials(ee(e));
  }
  /**
   * Returns the shader hatch material or a mesh fallback.
   *
   * @param traits - Current entity traits.
   * @param rebaseOffset - Offset used to transform pattern origins.
   */
  getFillMaterial(e, t = di, i) {
    return this.fillMgr.getMaterial(e, {
      rebaseOffset: t,
      gradientBounds: i
    });
  }
  /**
   * Returns a fill material for MText glyph geometry.
   *
   * MText glyphs are rendered as mesh fills, so they share the fill
   * manager with hatches and wide polylines. Their distinction now
   * lives on `traits.drawOrder`: normal linework-tier fills stay at
   * `0`, while hatches set `-1` upstream.
   *
   * @param traits - Current entity traits (built via
   *                 `AcTrSubEntityTraitsUtil.createTraitsForMText`).
   * @param rebaseOffset - Offset used to transform pattern origins
   *                       (unused for solid glyph fills, kept for
   *                       API symmetry with `getFillMaterial`).
   */
  getMTextFillMaterial(e, t = di) {
    return this.fillMgr.getMaterial(e, {
      rebaseOffset: t
    });
  }
  /**
   * Returns a `BackSide` variant of the given fill material.
   *
   * Mirrored block references (transforms with negative determinant)
   * reverse triangle winding.  Instead of paying `DoubleSide` for every
   * fill in the scene, the batching layer calls this method only for
   * meshes that actually need it.  The variant is cached so repeated
   * calls for the same material are free.
   *
   * For non-fill materials (lines, points) this is a no-op — those
   * primitives are unaffected by face culling.
   */
  getBackSideVariant(e) {
    return this.fillMgr.getBackSideVariant(e);
  }
  /**
   * Forces all materials that belong to the given layer to update,
   * for traits that use ByLayer color or ByLayer lineType.
   *
   * @param layerName - The name of the layer whose materials need to be updated.
   * @param newTraits - Layer-level traits (color, lineType, etc.) resolved from your layer table.
   * @returns Mapping: oldMaterialId → newMaterial
   */
  updateLayerMaterial(e, t) {
    return {
      ...this.lineMgr.updateLayerMaterial(e, t),
      ...this.pointMgr.updateLayerMaterial(e, t),
      ...this.fillMgr.updateLayerMaterial(e, t)
    };
  }
  /**
   * Returns a cached material bound to an effective layer without changing symbolic traits.
   *
   * This is used when block contents authored on layer `0` inherit the layer of the INSERT that
   * owns them. The returned material keeps the same appearance now, but future layer updates
   * will target the effective layer instead of the source layer.
   *
   * @param material - Existing material used by a rendered object.
   * @param layerName - Effective layer that should own future updates for this material.
   * @param layerTraits - Optional resolved layer traits applied immediately for ByLayer attributes.
   * @returns A cached material bound to the effective layer.
   */
  getLayerBoundMaterial(e, t, i) {
    return this.lineMgr.getLayerBoundMaterial(e, t, i) || this.pointMgr.getLayerBoundMaterial(e, t, i) || this.fillMgr.getLayerBoundMaterial(e, t, i) || e;
  }
  /**
   * Repaints cached ACI-7 / foreground-tracked materials.
   */
  repaintForegroundMaterials(e) {
    this.lineMgr.changeForeground(e), this.pointMgr.changeForeground(e), this.fillMgr.changeForeground(e);
  }
  /**
   * Repaints every material marked as `isBackgroundFill` with the given colour.
   *
   * Point and line managers currently never opt materials into this
   * behaviour, so their delegation is a no-op; keeping it symmetric
   * allows future managers to opt in without touching the callers.
   *
   * @param color - New rendering color (typically the canvas bg).
   */
  changeBackground(e) {
    this.lineMgr.changeBackground(e), this.pointMgr.changeBackground(e), this.fillMgr.changeBackground(e);
  }
  /**
   * Clears all cached materials and releases its memory
   */
  dispose() {
    this.lineMgr.dispose(), this.pointMgr.dispose(), this.fillMgr.dispose();
  }
  /**
   * Returns aggregated material-cache stats for memory diagnostics.
   */
  getStats() {
    const e = this.pointMgr.getStats(), t = this.lineMgr.getStats(), i = this.fillMgr.getStats();
    return {
      point: e,
      line: t,
      fill: i,
      totalCount: e.count + t.count + i.count,
      totalEstimatedBytes: e.estimatedBytes + t.estimatedBytes + i.estimatedBytes
    };
  }
  updateLineResolution(e, t) {
    this.options.resolution.set(e, t), this.lineMgr.updateResolution();
  }
}
const di = /* @__PURE__ */ new h.Vector2(0, 0);
class wr extends et {
  constructor(e = new _r(), t = tn) {
    super(), this._database = void 0, this.database = void 0, this.styleManager = e, this.batchDrawPolicy = t, Object.defineProperty(this, "database", {
      configurable: !0,
      enumerable: !0,
      get: () => this._database,
      set: (i) => {
        this._database = i, this.styleManager.options.database = i;
      }
    });
  }
  /**
   * Refreshes background-dependent fields from the canvas background colour.
   */
  syncBackgroundColor(e) {
    this.backgroundIsDark = !Wi(e), this.foregroundOnDark = Hi, this.foregroundOnLight = $i;
  }
}
class Br extends S {
  constructor(e, t, i) {
    super(i);
    const n = URL.createObjectURL(e), s = new h.TextureLoader().load(
      n,
      () => URL.revokeObjectURL(n),
      void 0,
      () => URL.revokeObjectURL(n)
    );
    s.colorSpace = h.SRGBColorSpace;
    const a = new h.MeshBasicMaterial({
      side: h.DoubleSide,
      map: s
    }), c = new h.Shape(t.boundary), l = new h.ShapeGeometry(c);
    this.generateUVs(l);
    const u = x.safeComputeBoundingBox(l);
    u && (this.wcsBbox = u);
    const d = new h.Mesh(l, a);
    this.add(d), this.finalizeLeafDrawables();
  }
  resolveDrawMode() {
    return "unbatch";
  }
  /**
   * Generate UVs for the specified THREE.ShapeGeometry instance. THREE.ShapeGeometry does not automatically
   * generate UVs. To apply textures, we need to manually generate the UV coordinates for your shape.
   * @param geometry Input geometry to generate UVs
   */
  generateUVs(e) {
    const t = e.attributes.position.array, i = new Float32Array(t.length / 3 * 2), n = Math.min(...t.filter((u, d) => d % 3 === 0)), r = Math.max(...t.filter((u, d) => d % 3 === 0)), s = Math.min(...t.filter((u, d) => d % 3 === 1)), a = Math.max(...t.filter((u, d) => d % 3 === 1)), c = r - n, l = a - s;
    for (let u = 0; u < t.length; u += 3) {
      const d = t[u], f = t[u + 1];
      i[u / 3 * 2] = (d - n) / c, i[u / 3 * 2 + 1] = (f - s) / l;
    }
    e.setAttribute("uv", new h.BufferAttribute(i, 2));
  }
}
class Mr extends S {
  constructor(e, t, i, n = !1) {
    if (super(i), e.length < 2) {
      this.geometry = new h.BufferGeometry();
      return;
    }
    const r = this.styleManager.getLineMaterial(
      t,
      n
    ), s = rr(e, r);
    if (!s) {
      this.geometry = new h.BufferGeometry();
      return;
    }
    if (this.geometry = s.geometry, this.wcsBbox = s.wcsBbox, s.kind === "fat") {
      const c = new O(
        s.geometry,
        r
      );
      c.position.copy(s.worldOffset), w(c).styleMaterialId = r.id, this.add(c), this.finalizeLeafDrawables();
      return;
    }
    const a = new h.LineSegments(
      s.geometry,
      r
    );
    a.position.copy(s.worldOffset), x.computeLineDistances(a), this.add(a), this.finalizeLeafDrawables();
  }
  resolveDrawMode() {
    return this.batchDrawPolicy.resolveDrawMode({
      anchor: ft(this.wcsBbox)
    });
  }
}
class Sr extends S {
  constructor(e, t, i, n, r) {
    super(r);
    const s = this.styleManager.getLineMaterial(n), a = new h.Box3();
    for (let f = 0; f < e.length; f += t)
      a.expandByPoint(Cr.set(e[f], e[f + 1], e[f + 2] ?? 0));
    const c = a.getCenter(new h.Vector3());
    if (s instanceof Z) {
      const f = Math.floor(i.length / 2), g = new Float32Array(f * 6);
      for (let y = 0, b = 0; y < f; y++) {
        const B = i[y * 2], C = i[y * 2 + 1], E = B * t, $ = C * t;
        g[b++] = e[E] - c.x, g[b++] = e[E + 1] - c.y, g[b++] = (e[E + 2] ?? 0) - c.z, g[b++] = e[$] - c.x, g[b++] = e[$ + 1] - c.y, g[b++] = (e[$ + 2] ?? 0) - c.z;
      }
      const m = new V();
      m.setPositions(g), x.safeComputeBoundingBox(
        m
      ), x.safeComputeBoundingSphere(
        m
      ), this.setBoundingBox(
        m,
        c
      );
      const p = new O(m, s);
      p.position.set(c.x, c.y, c.z), w(p).styleMaterialId = s.id, this.add(p), this.finalizeLeafDrawables();
      return;
    }
    const l = new Float32Array(e.length);
    for (let f = 0; f < e.length; f += t)
      l[f] = e[f] - c.x, l[f + 1] = e[f + 1] - c.y, l[f + 2] = (e[f + 2] ?? 0) - c.z;
    const u = new h.BufferGeometry();
    u.setAttribute(
      "position",
      new h.BufferAttribute(l, t)
    ), u.setIndex(new h.BufferAttribute(i, 1)), this.setBoundingBox(u, c);
    const d = new h.LineSegments(u, s);
    d.position.set(c.x, c.y, c.z), x.computeLineDistances(d), this.add(d), this.finalizeLeafDrawables();
  }
  resolveDrawMode() {
    return this.batchDrawPolicy.resolveDrawMode({
      anchor: ft(this.wcsBbox)
    });
  }
  setBoundingBox(e, t) {
    const i = x.safeComputeBoundingBox(e);
    if (!i)
      return;
    const n = i.clone();
    n.translate(t), this.wcsBbox = n;
  }
}
const Cr = /* @__PURE__ */ new h.Vector3();
function vr(o) {
  let e = !1;
  return o.traverse((t) => {
    t.isLine && (e = !0);
  }), e;
}
function fi(o, e) {
  var i;
  const t = (i = e.bigFont) == null ? void 0 : i.trim();
  return !t || !/\.shx$/i.test(t) || o.rotation || !/^[\u3400-\u9fff]+(?: +[\u3400-\u9fff]+)+$/.test(o.text) ? e : { ...e, font: t.replace(/\.shx$/i, "") };
}
function Ir(o, e) {
  const t = o.attachmentPoint;
  return !e && o.drawingDirection === 4 && (t === 10 || t === 11 || t === 12) ? o.height * 0.5 : 0;
}
const Ar = 0.18;
function Lr(o, e) {
  const t = o.attachmentPoint ?? 1;
  return e || !(o.height > 0) || !Number.isFinite(o.height) || (o.rotation ?? 0) !== 0 || ![1, 2, 3].includes(t) || o.drawingDirection === 4 || o.drawingDirection != null && ![1, 5].includes(o.drawingDirection) ? 0 : o.height * Ar;
}
class Ct extends Ri {
  /**
   * Creates an MTEXT display object.
   *
   * @param text MTEXT content and placement from the CAD database.
   * @param traits CAD sub-entity traits used to resolve color and layer behavior.
   * @param style Text style applied by the mtext-renderer.
   * @param context Active renderer context that owns style and batching policy.
   * @param delay When `true`, skips the initial draw so callers can finish setup first.
   */
  constructor(e, t, i, n, r = !1) {
    super(n, t, { ...i }), this._text = e;
  }
  /**
   * Builds renderer input with Z flattened for the 2D plan-view camera.
   *
   * Orthographic views use a narrow near/far band around the camera. MTEXT
   * often carries large DWG elevations while linework/symbols on the same
   * layer may sit at Z=0, so preserving insertion Z would depth-clip glyphs
   * even though the label's XY is inside the viewport.
   *
   * @returns MTEXT payload suitable for the mtext-renderer.
   */
  toPlanViewMTextData() {
    const e = this._text, t = e.position;
    return {
      ...e,
      position: { x: t.x, y: t.y, z: 0 }
    };
  }
  applyNativeTextBaseline(e) {
    const t = vr(e), i = this._text, n = Ir(i, t) + Lr(i, t);
    if (n) {
      const r = bi(e), s = this._text.rotation ?? 0;
      r.position.x += Math.sin(s) * n, r.position.y -= Math.cos(s) * n, r.updateMatrix(), r.updateMatrixWorld(!0);
    }
    return e;
  }
  /**
   * @inheritdoc
   */
  getDrawPosition() {
    return this._text.position;
  }
  /**
   * @inheritdoc
   */
  renderSync(e) {
    return this.applyNativeTextBaseline(
      e.syncRenderMText(
        this.toPlanViewMTextData(),
        fi(this._text, this._style),
        this._colorSettings
      )
    );
  }
  /**
   * @inheritdoc
   */
  async renderAsync(e) {
    const t = await e.asyncRenderMText(
      this.toPlanViewMTextData(),
      fi(this._text, this._style),
      this._colorSettings
    );
    return this.applyNativeTextBaseline(t);
  }
  /**
   * @inheritdoc
   */
  describeRenderFailure() {
    return `mtext '${this._text.text}'`;
  }
  /**
   * Preserves MTEXT payload across INSERT template clones.
   *
   * {@link AcTrEntity.fastDeepClone} would otherwise create a plain
   * {@link AcTrEntity} shell that can no longer {@link asyncDraw} glyphs.
   */
  fastDeepClone() {
    const e = new Ct(
      {
        ...this._text,
        position: { ...this._text.position }
      },
      this.traitsForClone(),
      { ...this._style },
      this.renderContext
    );
    return e.copyGlyphIdentity(this), this.copyGeometry(this, e), e;
  }
}
class vt extends Ri {
  /**
   * Creates a SHAPE display object.
   *
   * @param shape SHAPE definition and placement from the CAD database.
   * @param traits CAD sub-entity traits used to resolve color and layer behavior.
   * @param style Optional text style override; resolved against shape and context when omitted.
   * @param context Active renderer context that owns style and batching policy.
   * @param delay When `true`, skips the initial draw so callers can finish setup first.
   */
  constructor(e, t, i, n, r = !1) {
    super(n, t, hn(e, i, n)), this._shape = e;
  }
  /**
   * Builds renderer input with only the glyph key that should be resolved.
   *
   * Chooses either a non-numeric name or a shape code via
   * {@link resolveShapeGlyphKey}, then clears the unused field so mtext-renderer
   * does not incorrectly fall back between them.
   *
   * @returns SHAPE payload suitable for the mtext-renderer.
   */
  toRenderableShapeData() {
    const e = this._shape, { byName: t, byCode: i } = wi(this._shape);
    return {
      ...e,
      name: t,
      shapeNumber: i
    };
  }
  /**
   * @inheritdoc
   */
  getDrawPosition() {
    return this._shape.position;
  }
  /**
   * @inheritdoc
   */
  renderSync(e) {
    return e.syncRenderShape(
      this.toRenderableShapeData(),
      this._style,
      this._colorSettings
    );
  }
  /**
   * @inheritdoc
   */
  async renderAsync(e) {
    return e.asyncRenderShape(
      this.toRenderableShapeData(),
      this._style,
      this._colorSettings
    );
  }
  /**
   * @inheritdoc
   */
  describeRenderFailure() {
    var t;
    return `shape '${((t = this._shape.name) == null ? void 0 : t.trim()) || String(this._shape.shapeNumber ?? "")}'`;
  }
  /**
   * Preserves SHAPE payload across INSERT template clones.
   *
   * {@link AcTrEntity.fastDeepClone} would otherwise create a plain
   * {@link AcTrEntity} shell that can no longer {@link asyncDraw} glyphs.
   */
  fastDeepClone() {
    const e = new vt(
      {
        ...this._shape,
        position: { ...this._shape.position }
      },
      this.traitsForClone(),
      { ...this._style },
      this.renderContext
    );
    return e.copyGlyphIdentity(this), this.copyGeometry(this, e), e;
  }
}
const gi = /* @__PURE__ */ new h.Vector3();
class Tr extends S {
  constructor(e, t, i, n) {
    super(n), this._point = e;
    const r = K.instance.create(
      i.displayMode
    );
    this.isShowPoint = r.point != null;
    const s = r.point ?? new h.BufferGeometry().setFromPoints([gi.set(0, 0, 0)]);
    this.unionWorldBoundingBox(s, e);
    const a = this.styleManager.getPointsMaterial(t), c = new h.Points(s, a);
    if (c.position.set(e.x, e.y, e.z ?? 0), w(c).bboxIntersectionCheck = !0, c.visible = this.isShowPoint, this.add(c), r.line) {
      const l = r.line;
      this.unionWorldBoundingBox(l, e);
      const u = this.styleManager.getLineMaterial(t, !0), d = new h.LineSegments(l, u);
      d.position.set(e.x, e.y, e.z ?? 0);
      const f = w(d);
      f.bboxIntersectionCheck = !0, f.isPoint = !0, f.position = { x: e.x, y: e.y, z: e.z }, this.add(d);
    }
    this.finalizeLeafDrawables();
  }
  resolveDrawMode() {
    return this.batchDrawPolicy.resolveDrawMode({
      position: this._point
    });
  }
  unionWorldBoundingBox(e, t) {
    const i = x.safeComputeBoundingBox(e);
    if (!i)
      return;
    const n = i.clone();
    n.translate(
      gi.set(t.x, t.y, t.z ?? 0)
    ), this.wcsBbox.union(n);
  }
}
class is {
  constructor(e) {
    this._directCapture = "off", this._capturedDirectPayload = null, this.events = {
      fontNotFound: new tt(),
      fontLoaded: new tt()
    }, this._renderer = e, this._context = new wr();
    const t = e.getSize(new h.Vector2());
    this._context.styleManager.updateLineResolution(t.x, t.y), oe.getInstance().overrideStyleManager(
      this._context.styleManager
    ), N.instance.events.fontNotFound.addEventListener((i) => {
      this.events.fontNotFound.dispatch(i);
    }), N.instance.events.fontLoaded.addEventListener((i) => {
      this.events.fontLoaded.dispatch(i);
    }), this._subEntityTraits = Q.createDefaultTraits();
  }
  /**
   * Starts capturing the next direct-batch draw call from
   * `AcDbEntity.worldDraw` without building full entity geometry.
   *
   * Resets any previous payload and sets the session to `'capturing'`.
   * Call {@link takeDirectCapture} or {@link cancelDirectCapture} to end it.
   */
  beginDirectCapture() {
    this._directCapture = "capturing", this._capturedDirectPayload = null;
  }
  /**
   * Ends the capture session and returns the stored payload when the draw path
   * was a single matching call (`'captured'`).
   *
   * Always clears the session back to `'off'`, including on miss.
   *
   * @returns The captured primitive payload, or `null` when capture missed or
   *   was never started successfully.
   */
  takeDirectCapture() {
    const e = this._directCapture === "captured" ? this._capturedDirectPayload : null;
    return this._directCapture = "off", this._capturedDirectPayload = null, e;
  }
  /**
   * Aborts an in-flight direct capture without returning a payload.
   *
   * Clears both the session state and any stored payload. Prefer this when the
   * caller abandons the fast path before `worldDraw` finishes.
   */
  cancelDirectCapture() {
    this._directCapture = "off", this._capturedDirectPayload = null;
  }
  /**
   * Marks the current capture session as `'missed'` and drops any stored
   * payload.
   *
   * No-op when capture is already `'off'`. Used when a second draw call,
   * unsupported primitive, or empty geometry makes the entity ineligible for
   * direct batching.
   */
  missDirectCapture() {
    this._directCapture !== "off" && (this._directCapture = "missed", this._capturedDirectPayload = null);
  }
  /**
   * Attempts to store `payload` as the sole captured primitive for this
   * session.
   *
   * Succeeds only while the session is `'capturing'` and no payload has been
   * stored yet. Otherwise marks the session as missed via
   * {@link missDirectCapture}.
   *
   * @param payload - Primitive data from the matching draw method.
   * @returns `true` when the payload was stored and the state became
   *   `'captured'`; `false` when the capture was marked missed.
   */
  tryCaptureDirectPayload(e) {
    return this._directCapture !== "capturing" || this._capturedDirectPayload != null ? (this.missDirectCapture(), !1) : (this._capturedDirectPayload = e, this._directCapture = "captured", !0);
  }
  /**
   * @inheritdoc
   */
  get subEntityTraits() {
    return this._subEntityTraits;
  }
  /**
   * Draw-time context for resolving semantic trait colours (for example ACI 7
   * foreground) into pixel RGB values.
   *
   * Derived from {@link currentBackgroundColor} on each read — no separate
   * sync is required when the canvas background changes.
   */
  get context() {
    return this._context.syncBackgroundColor(
      this._context.styleManager.currentBackgroundColor
    ), this._context;
  }
  /**
   * Strategy that decides whether converted entities should batch or stay unbatched.
   */
  get batchDrawPolicy() {
    return this._context.batchDrawPolicy;
  }
  set batchDrawPolicy(e) {
    this._context.batchDrawPolicy = e;
  }
  get autoClear() {
    return this._renderer.autoClear;
  }
  set autoClear(e) {
    this._renderer.autoClear = e;
  }
  get domElement() {
    return this._renderer.domElement;
  }
  setSize(e, t) {
    this._renderer.setSize(e, t), this._context.styleManager.updateLineResolution(e, t);
  }
  /**
   * Updates wide-line shader resolution without resizing the canvas.
   */
  updateLineResolution(e, t) {
    this._context.styleManager.updateLineResolution(e, t);
  }
  /**
   * Syncs shader uniforms that depend on the active camera zoom.
   */
  syncCameraZoom(e) {
    this.updateCameraZoomUniform(e);
  }
  getViewport(e) {
    return this._renderer.getViewport(e);
  }
  setViewport(e, t, i, n) {
    this._renderer.setViewport(e, t, i, n);
  }
  clear() {
    this._renderer.clear();
  }
  clearDepth() {
    this._renderer.clearDepth();
  }
  render(e, t) {
    return this.updateCameraZoomUniform(t.zoom), this._renderer.render(e, t.internalCamera), !1;
  }
  /**
   * Repaints materials explicitly registered as background-follow fills.
   *
   * The current fill manager keeps solid hatches on the foreground path, so
   * this is mostly an extension point for future fill styles.
   *
   * @param color - New background color (typically the canvas bg).
   */
  changeBackground(e) {
    this._context.styleManager.changeBackground(e);
  }
  /**
   * The canvas background colour tracked by the style manager.
   *
   * Reading returns the value last written here (or the default
   * `0x000000`).  Writing both stores the colour on the style manager
   * options (so material managers know the current theme) and repaints
   * every background-follow material already in the cache.
   */
  get currentBackgroundColor() {
    return this._context.styleManager.currentBackgroundColor;
  }
  set currentBackgroundColor(e) {
    this._context.styleManager.currentBackgroundColor = e;
  }
  /** Shared style/material cache used by entity conversion and layer updates. */
  get styleManager() {
    return this._context.styleManager;
  }
  /**
   * Sets the clear color used when clearing the canvas.
   *
   * @param color - Background color as 24-bit hexadecimal RGB number
   * @param alpha - Optional alpha value (0.0 - 1.0)
   */
  setClearColor(e, t) {
    this._renderer.setClearColor(e, t);
  }
  /**
   * Gets the current clear color as a 24-bit hexadecimal RGB number.
   */
  getClearColor() {
    const e = new h.Color();
    return this._renderer.getClearColor(e), e.getHex();
  }
  /**
   * Sets the clear alpha used when clearing the canvas.
   *
   * @param alpha - Alpha value (0.0 - 1.0)
   */
  set clearAlpha(e) {
    this._renderer.setClearAlpha(e);
  }
  /**
   * Gets the current clear alpha value.
   */
  get clearAlpha() {
    return this._renderer.getClearAlpha();
  }
  /**
   * The internal THREE.js webgl renderer
   */
  get internalRenderer() {
    return this._renderer;
  }
  /**
   * @inheritdoc
   */
  setFontMapping(e) {
    N.instance.setFontMapping(e);
  }
  /**
   * Sets global ltscale
   */
  set ltscale(e) {
    this._context.styleManager.options.ltscale = e;
  }
  /**
   * Sets global celtscale
   */
  set celtscale(e) {
    this._context.styleManager.options.celtscale = e;
  }
  /**
   * Fonts list which can't be found
   */
  get missedFonts() {
    return N.instance.missedFonts;
  }
  /**
   * Gets whether entity lineweights are displayed.
   */
  get showLineWeight() {
    return this._context.styleManager.showLineWeight;
  }
  /**
   * Sets whether entity lineweights are displayed.
   *
   * When disabled, line entities are rendered with basic 1px materials.
   */
  set showLineWeight(e) {
    this._context.styleManager.showLineWeight = e;
  }
  updateLayerMaterial(e, t) {
    return this._context.styleManager.updateLayerMaterial(e, t);
  }
  /**
   * Returns one cached material bound to an effective layer while preserving symbolic traits.
   *
   * This is used for block contents that inherit the layer of the INSERT they belong to.
   */
  getLayerBoundMaterial(e, t, i) {
    return this._context.styleManager.getLayerBoundMaterial(
      e,
      t,
      i
    );
  }
  /**
   * Create one empty drawable object
   */
  createObject() {
    return new Ai(this._context);
  }
  /**
   * Create one empty entity
   */
  createEntity() {
    return new S(this._context);
  }
  /**
   * @inheritdoc
   */
  group(e) {
    return this._directCapture !== "off" ? (this.missDirectCapture(), this.createEntity()) : new L(e, this._context);
  }
  /**
   * @inheritdoc
   */
  point(e, t) {
    return this._directCapture !== "off" ? this.tryCaptureDirectPayload({ kind: "point", point: e, style: t }) ? this.createEntity() : this.createEntity() : new Tr(e, this._subEntityTraits, t, this._context);
  }
  /**
   * @inheritdoc
   */
  circularArc(e) {
    return this.linePoints(e.getPoints(100));
  }
  /**
   * @inheritdoc
   */
  ellipticalArc(e) {
    return this.linePoints(e.getPoints(100));
  }
  /**
   * @inheritdoc
   */
  lines(e) {
    return this.linePoints(e);
  }
  /**
   * @inheritdoc
   */
  lineSegments(e, t, i) {
    return this._directCapture !== "off" ? this.tryCaptureDirectPayload({
      kind: "lineSegments",
      array: e,
      itemSize: t,
      indices: i
    }) ? this.createEntity() : this.createEntity() : new Sr(
      e,
      t,
      i,
      this._subEntityTraits,
      this._context
    );
  }
  /**
   * @inheritdoc
   */
  area(e) {
    return this._directCapture !== "off" ? this.tryCaptureDirectPayload({ kind: "area", area: e }) ? this.createEntity() : this.createEntity() : new ki(e, this._subEntityTraits, this._context);
  }
  /**
   * @inheritdoc
   *
   * Compat for `@mlightcad/data-model` ≥1.15 (`AcGiRenderer.offsetRing`).
   * Builds an area with outer + inner loops so wide closed polylines still draw
   * when linked against the OuroborosNo2/realdwg-web fork.
   */
  offsetRing(e, t) {
    const i = new ji();
    return i.add(
      new Tt(
        e.map((n) => ({ x: n.x, y: n.y })),
        !0
      )
    ), t.length > 0 && i.add(
      new Tt(
        t.map((n) => ({ x: n.x, y: n.y })),
        !0
      )
    ), this.area(i);
  }
  /**
   * @inheritdoc
   */
  mtext(e, t, i) {
    return this._directCapture !== "off" ? (this.missDirectCapture(), this.createEntity()) : new Ct(
      e,
      this._subEntityTraits,
      t,
      this._context,
      i
    );
  }
  /**
   * @inheritdoc
   */
  shape(e, t, i) {
    return this._directCapture !== "off" ? (this.missDirectCapture(), this.createEntity()) : new vt(
      e,
      this._subEntityTraits,
      t,
      this._context,
      i
    );
  }
  /**
   * @inheritdoc
   */
  image(e, t) {
    return this._directCapture !== "off" ? (this.missDirectCapture(), this.createEntity()) : new Br(e, t, this._context);
  }
  /**
   * Renders one or more entities (or a block preview root) to an offscreen canvas.
   *
   * Pass a detached preview root such as the group returned by
   * {@link AcTrBatchedGroup.createPreviewSubset} or an {@link AcTrGroup} built
   * for a block definition. When the object is already attached to a scene, a
   * deep clone is rendered internally.
   *
   * @param object - Drawable root to preview
   * @param options - Output size and optional framing overrides
   * @returns Preview canvas and framing bounds, or `null` when bounds cannot be resolved
   *
   * @example
   * ```ts
   * const subset = batchGroup.createPreviewSubset(['line-1', 'arc-2'])
   * if (subset) {
   *   const preview = renderer.renderEntityPreview(subset, { width: 128, height: 128 })
   *   disposePreviewSubset(subset)
   * }
   * ```
   */
  renderEntityPreview(e, t) {
    return new M(this).capture(e, t);
  }
  /**
   * Clears all cached materials and releases its memory
   */
  dispose() {
    this._context.styleManager.dispose(), N.instance.missedFonts = {};
  }
  linePoints(e) {
    return this._directCapture !== "off" ? e.length < 2 ? (this.missDirectCapture(), this.createEntity()) : this.tryCaptureDirectPayload({ kind: "lineStrip", points: e }) ? this.createEntity() : this.createEntity() : e.length < 2 ? this.createEntity() : new Mr(e, this._subEntityTraits, this._context, !1);
  }
  /**
   * Updates camera zoom value for shader materials
   */
  updateCameraZoomUniform(e) {
    H.CameraZoomUniform.value = e;
  }
}
class Fr {
  /**
   * Construct one instance of this class
   * @param renderer Input renderer
   * @param width Input width of this view
   * @param height Input height of this view
   */
  constructor(e, t, i) {
    this.events = {
      viewChanged: new tt()
    }, this._renderer = e, this._width = t, this._height = i, this._frustum = i / 2;
    const n = this.createCamera();
    this._camera = new Gi(n), this._cameraControls = this.createCameraControls(), this._cameraControls.addEventListener("change", () => {
      this.events.viewChanged.dispatch({ view: this });
    }), this._raycaster = new h.Raycaster();
  }
  /**
   * Width of canvas (not width of window) in pixel
   */
  get width() {
    return this._width;
  }
  set width(e) {
    this._width = e;
  }
  /**
   * Height of canvas (not height of window) in pixel
   */
  get height() {
    return this._height;
  }
  set height(e) {
    this._height = e;
  }
  /**
   * The flag whether to enable camera controller
   */
  get enabled() {
    return this._cameraControls.enabled;
  }
  set enabled(e) {
    this._cameraControls.enabled = e;
  }
  /**
   * The center point of the current layout view
   */
  get center() {
    return this._camera.screenToWorld(
      { x: this._width / 2, y: this._height / 2 },
      this._width,
      this._height
    );
  }
  set center(e) {
    this._camera.position.set(e.x, e.y, this._camera.position.z), this._camera.updateProjectionMatrix();
  }
  /**
   * Convert point cooridinate from the screen coordinate system to the world coordinate system.
   * The origin of the screen coordinate system is the left-top corner of the browser.
   * @param point Input point to convert
   * @returns Return point coordinate in the world coordinate system
   */
  screenToWorld(e) {
    return this._camera.screenToWorld(e, this._width, this._height);
  }
  /**
   * Convert point cooridinate from the world coordinate system to the screen coordinate system.
   * The origin of the screen coordinate system is the left-top corner of the browser.
   * @param point Input point to convert
   * @returns Return point coordinate in the screen coordinate system
   */
  worldToScreen(e) {
    return this._camera.worldToScreen(e, this._width, this._height);
  }
  /**
   * Convert one point in the world coorindate system to one bounding box by extending the point with the
   * specified margin in pixel unit.
   * @param margin Input the margin in pixel unit.
   * @returns Return one bounding box
   */
  pointToBox(e, t) {
    const i = this.worldToScreen(e), n = this.screenToWorld({
      x: i.x + t,
      y: i.y + t
    }), r = this.screenToWorld({
      x: i.x - t,
      y: i.y - t
    });
    return new Ae().setFromPoints([n, r]);
  }
  /**
   * Reset ray of raycaster associated with this view by the provided parameters and return
   * the raycaster associated with this view.
   * @param point Input 2D coordinates of the mouse in the world coordinate system.
   * @param threshold Input line and point threshold to check for intersection with the ray.
   * @returns Return the raycaster associated with this view.
   */
  resetRaycaster(e, t) {
    const i = this._camera.wcs2Ndc(e, this._width, this._height);
    return this._raycaster.setFromCamera(
      new h.Vector2(i.x, i.y),
      this._camera.internalCamera
    ), this._raycaster.params.Line.threshold = t, this._raycaster.params.Points.threshold = t, this._raycaster;
  }
  /**
   * The internal THREE camera used by this layout view.
   */
  get internalCamera() {
    return this._camera.internalCamera;
  }
  /**
   * The camera wrapper used by the renderer pipeline.
   */
  get trCamera() {
    return this._camera;
  }
  /**
   * Renders a THREE scene with this view's camera and renderer-side uniforms.
   */
  renderObject(e) {
    this._renderer.render(e, this._camera);
  }
  /**
   * Fits the camera to a world box using export pixel dimensions.
   *
   * Does not update OrbitControls target so interactive pan/zoom stay intact.
   */
  applyExportCamera(e, t, i) {
    M.fitExportCamera(
      this._camera.internalCamera,
      e,
      t,
      i
    );
  }
  zoomTo(e, t = 1.1) {
    const i = new ie();
    e.getSize(i);
    const n = new ie();
    e.getCenter(n);
    const r = Math.max(Math.abs(i.x) * t, Number.EPSILON), s = Math.max(Math.abs(i.y) * t, Number.EPSILON), a = this._width / Math.max(this._height, 1), c = Math.min(
      2 * a * this._frustum / r,
      2 * this._frustum / s
    );
    this.flyTo(n, c), this.updateCameraFrustum();
  }
  /**
   * Moves the current view to the specified 2D point at the given scale.
   *
   * @param point - Target location in world coordinates to fly the view to.
   * @param scale - The optional target zoom scale to apply after the transition.
   * If not specified, the scale will not change.
   */
  flyTo(e, t) {
    const i = new h.Vector3(e.x, e.y, 0);
    this._camera.position.set(e.x, e.y, this._camera.position.z), this._camera.lookAt(i), this._camera.setRotationFromEuler(new h.Euler(0, 0, 0)), this._cameraControls.target = i, t != null && (this._camera.zoom = t), this._camera.updateProjectionMatrix();
  }
  updateCameraFrustum(e, t) {
    const i = (e ?? this._width) / (t ?? this._height);
    this._camera.left = -i * this._frustum, this._camera.right = i * this._frustum, this._camera.top = this._frustum, this._camera.bottom = -this._frustum, this._camera.updateProjectionMatrix(), this._cameraControls.update();
  }
  createCamera() {
    const t = new h.OrthographicCamera(
      -this._width / 2,
      this._width / 2,
      this._height / 2,
      -this._height / 2,
      0.1,
      1e3
    );
    return t.position.set(0, 0, 500), t.up.set(0, 1, 0), t.updateProjectionMatrix(), t;
  }
  createCameraControls() {
    const e = new qi(
      this._camera.internalCamera,
      this._renderer.domElement
    );
    return e.enableDamping = !1, e.autoRotate = !1, e.enableRotate = !1, e.zoomSpeed = 5, e.zoomToCursor = !0, e.minZoom = 1e-4, e.maxZoom = 1e5, e.mouseButtons = {
      MIDDLE: h.MOUSE.PAN
    }, e.touches = {
      ONE: h.TOUCH.PAN,
      TWO: h.TOUCH.DOLLY_PAN
    }, e.update(), e;
  }
}
class ut extends Fr {
  /**
   * Calcuate the bounding box of this viewport in client window coordinate system
   */
  static calculateViewportWindowBox(e, t) {
    const i = t.box, n = new Ae();
    return n.expandByPoint(e.worldToScreen(i.min)), n.expandByPoint(e.worldToScreen(i.max)), n;
  }
  /**
   * Returns `true` when the given viewport represents the **default
   * paper-space viewport** (`*Paper_Space`) — an AutoCAD-internal viewport
   * that exists in every paper-space layout and does not correspond to a
   * user-created viewport.
   *
   * The legacy heuristic was "`number === 1`", but `number` is **not a
   * reliable signal at all** on files parsed by libredwg-web: it reassigns
   * `viewportId` by sorting all VIEWPORT entities on objectId and indexing
   * from 1. This breaks the numeric assumption in **both** directions:
   *
   * - **The default gets `number ≠ 1`** — when the template default's
   *   handle sorts after a real viewport it lands on `2` (or higher). The
   *   old `number === 1` check missed it, so it rendered as a 12×9
   *   (drawing-unit) rectangle that stretched the layout's bounding box,
   *   ruined `zoomToFitDrawing`, and squeezed the real viewports into a
   *   sliver of the canvas.
   * - **A real viewport gets `number === 1`** — when a genuine user
   *   viewport's handle sorts first it receives `number = 1`. The old
   *   shortcut then **false-positived** it and skipped rendering its
   *   content entirely, leaving a large empty area where AutoCAD shows the
   *   viewport's model content (e.g. a large site-plan viewport whose paper
   *   box spans most of the sheet).
   *
   * Because `number` misfires both ways, we rely on structural fingerprints:
   *
   * 1. The default viewport "looks at itself" in paper space, so its
   *    `centerPoint` (paper WCS) coincides with its `viewCenter` (model DCS).
   *    The genuine template default is the `(0,0)-(12,9)` viewport with
   *    `centerPoint == viewCenter == (6,4.5)`.
   * 2. Some LibreDWG parses leave the default's paper `centerPoint` at the
   *    origin `(0,0)` while still storing a sheet-local `viewCenter` and a
   *    1:1 `viewHeight == height` with a zero `viewTarget`. That broken
   *    default must also be filtered: otherwise it draws a large empty
   *    rectangle near the origin and stretches first-visit zoom far away
   *    from the real sheet content.
   *
   * Real user viewports pan/zoom the model (`viewCenter`/`viewTarget` away
   * from the paper rectangle, `viewHeight` unrelated to paper `height`), so
   * they do not match either fingerprint.
   *
   * @param viewport the viewport read from `AcDbViewport.toGiViewport()`
   *                 (or the database entity, which exposes the same
   *                 `centerPoint`/`viewCenter`/`number` properties).
   */
  static isDefaultPaperSpaceViewport(e) {
    if (Math.abs(e.centerPoint.x - e.viewCenter.x) < 1e-6 && Math.abs(e.centerPoint.y - e.viewCenter.y) < 1e-6) return !0;
    if (!(Math.abs(e.centerPoint.x) < 1e-6 && Math.abs(e.centerPoint.y) < 1e-6)) return !1;
    const r = e.height, s = e.viewHeight;
    if (r == null || s == null || !Number.isFinite(r) || !Number.isFinite(s) || Math.abs(s - r) >= 1e-6)
      return !1;
    const a = e.viewTarget;
    return a ? Math.abs(a.x) < 1e-6 && Math.abs(a.y) < 1e-6 : !0;
  }
  /**
   * Construct one instance of this class.
   * @param parentView Input parent view of this viewport view. The parent view contains this viewport view.
   * @param viewport Input the viewport associated with this viewport view.
   * @param renderer Input renderer to draw this viewport view
   */
  constructor(e, t, i) {
    const r = ut.calculateViewportWindowBox(
      e,
      t
    ).size;
    super(i, r.width, r.height), this._parentView = e, this._viewport = t.clone(), this._frustum *= t.height / e.height, this.zoomTo(this._viewport.viewBox), this.enabled = !1;
  }
  /**
   * The viewport associated with this viewport view.
   */
  get viewport() {
    return this._viewport;
  }
  /**
   * Update camera of this viewport
   */
  update() {
    this.zoomTo(this._viewport.viewBox, 1);
  }
  /**
   * Returns true when the given point (in paper-space WCS) lies within the
   * viewport's rectangular border. Used by selection drill-through to
   * decide whether a click should resolve against the model-space content
   * shown through this viewport.
   */
  containsPaperPoint(e) {
    const t = this._viewport.box;
    return e.x >= t.min.x && e.x <= t.max.x && e.y >= t.min.y && e.y <= t.max.y;
  }
  /**
   * Returns true when the given paper-space point is within `tolerance` of
   * the viewport's border (any of the four edges). Used to distinguish the
   * "click on the viewport frame to select it" gesture from the "click
   * inside to drill into model space" gesture. Tolerance is in paper-space
   * WCS units — the caller is responsible for converting from screen
   * pixels (typically via `selectionBoxSize` already in WCS via
   * `pointToBox`).
   */
  isNearPaperBorder(e, t) {
    if (!this.containsPaperPoint(e)) return !1;
    const i = this._viewport.box, n = Math.abs(e.x - i.min.x), r = Math.abs(e.x - i.max.x), s = Math.abs(e.y - i.min.y), a = Math.abs(e.y - i.max.y);
    return Math.min(n, r, s, a) <= t;
  }
  /**
   * Transforms a point from paper-space WCS into the model-space DCS that
   * is visible through this viewport. The mapping is the affine transform
   * defined by:
   *   - `viewport.box`     — the rectangle the viewport occupies in paper
   *   - `viewport.viewBox` — the rectangle of model the viewport shows
   *
   * Note this intentionally ignores the viewport's twist angle (rotation
   * within the viewport): AutoCAD viewports may be rotated, but the
   * current renderer does not support that yet, and adding it here would
   * silently disagree with what the user sees on screen. When twist
   * support lands (`AcDbViewport.twistAngle`), update this transform and
   * the corresponding renderer in lockstep.
   */
  paperPointToModel(e) {
    const t = this._viewport.box, i = this._viewport.viewBox, n = t.max.x - t.min.x, r = t.max.y - t.min.y;
    if (n <= 0 || r <= 0)
      return new W(
        (i.min.x + i.max.x) / 2,
        (i.min.y + i.max.y) / 2
      );
    const s = (e.x - t.min.x) / n, a = (e.y - t.min.y) / r;
    return new W(
      i.min.x + s * (i.max.x - i.min.x),
      i.min.y + a * (i.max.y - i.min.y)
    );
  }
  /**
   * Returns the paper→model scale factor for this viewport (greater than 1
   * means model is "larger" than what paper shows, i.e. the viewport zooms
   * out). Useful to convert a tolerance/hit-radius expressed in paper-space
   * WCS into the equivalent radius in model-space DCS for spatial-index
   * searches.
   */
  get paperToModelScale() {
    const e = this._viewport.box, t = this._viewport.viewBox, i = e.max.x - e.min.x;
    return i <= 0 ? 1 : (t.max.x - t.min.x) / i;
  }
  /**
   * Render the specified scene in this viewport view
   * @param scene Input the scene to render
   */
  render(e) {
    const t = ut.calculateViewportWindowBox(
      this._parentView,
      this._viewport
    );
    if (!t.isEmpty()) {
      const i = t.size.width, n = t.size.height;
      (i !== this._width || n !== this._height) && (this._width = i, this._height = n, this._frustum = n / 2, this.zoomTo(this._viewport.viewBox, 1));
      const r = this._parentView.height - t.min.y - n;
      this._renderer.setViewport(t.min.x, r, i, n), this._renderer.internalRenderer.setScissor(
        t.min.x,
        r,
        i,
        n
      ), this._renderer.internalRenderer.setScissorTest(!0), this._renderer.render(e, this._camera), this._renderer.internalRenderer.setScissorTest(!1);
    }
  }
}
export {
  Fr as AcTrBaseView,
  Zt as AcTrBatchedGroup,
  Fe as AcTrBatchedLine,
  fe as AcTrBatchedLine2,
  Ee as AcTrBatchedMesh,
  De as AcTrBatchedPoint,
  Gi as AcTrCamera,
  S as AcTrEntity,
  M as AcTrEntityPreview,
  ts as AcTrFontLoader,
  Ri as AcTrGlyphEntity,
  L as AcTrGroup,
  qr as AcTrHtmlTransientManager,
  yr as AcTrLinePatternShaders,
  I as AcTrMTextColorUtil,
  oe as AcTrMTextRenderer,
  Bi as AcTrMatrixUtil,
  Ai as AcTrObject,
  es as AcTrPreviewOverlayManager,
  wr as AcTrRenderContext,
  is as AcTrRenderer,
  _r as AcTrStyleManager,
  Jr as AcTrTransientManager,
  ut as AcTrViewportView,
  mi as RTE_REBASE_THRESHOLD,
  tn as alwaysBatchDrawPolicy,
  Ur as alwaysUnbatchDrawPolicy,
  Hr as asAcTrMaterial,
  pi as batchOriginOffsetDistance,
  Zr as buildAreaGeometry,
  rr as buildLineGeometry,
  Qr as buildLineSegmentsGeometry,
  Kr as buildPointGeometry,
  yi as canMergeIntoBatchOrigin,
  dr as createGradientHatchShaderMaterial,
  fr as createGradientHatchShaderMaterialFromUniforms,
  mr as createHatchPatternShaderMaterial,
  Wr as defaultBatchDrawPolicy,
  at as disposePreviewSubset,
  xi as effectiveLayer,
  en as exceedsBatchOriginOffset,
  Dt as followsLayerColor,
  Be as followsLayerStyle,
  A as getMaterialMetadata,
  w as getSceneDrawableUserData,
  it as hasByLayerBinding,
  P as isBatchGeometryActive,
  J as isBatchGeometryVisible,
  nr as isDirectBatchRejectedMaterial,
  jr as isHighlightCloneDrawable,
  $r as isHighlightOverlayDescendant,
  Ji as isLargeWorldCoordinatePoint,
  Mi as isObjectHierarchyVisible,
  zt as markHighlightOverlayGroup,
  sn as patchDrawableMaterialFromCache,
  ft as resolveAnchorFromBox,
  Or as resolveAnchorFromPoints,
  Pt as resolveCachedMaterialRemap,
  Xr as resolveDrawableExportMaterial,
  de as setMaterialMetadata,
  Le as syncStyleMaterialIdFromMaterials
};
