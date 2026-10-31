import { AcGeBox2d as I, AcGePoint3d as tt, AcGiContext as V, AcGiMTextFlowDirection as C, AcGiMTextAttachmentPoint as g, AcCmColor as j, AcCmTransparency as it, AcGiLineWeight as et, AcDbRenderingCache as st, AcGeArea2d as nt, AcGePolyline2d as X } from "@mlightcad/data-model";
import { MTextContext as F, MTextParser as rt, MTextParagraphAlignment as T, TokenType as w } from "@mlightcad/mtext-parser";
import { FontManager as ot, ShxParserFont as at } from "@mlightcad/mtext-renderer";
import { resolveExportDownloadName as ht, AcApSettingManager as ct, AcEdCommand as lt, AcEdCommandStack as ut } from "@mlightcad/cad-simple-viewer";
import { SVG_PLUGIN_NAME as yi, SVG_PLUGIN_TRIGGERS as Si } from "./cad-svg-plugin-register.js";
class O {
  /**
   * SVG `matrix(a,b,c,d,e,f)` for 2D geometry (CAD Y-up, applied before root Y-flip).
   */
  static toSvgTransform(t) {
    const i = t.elements;
    return `matrix(${i[0]},${i[1]},${i[4]},${i[5]},${i[12]},${i[13]})`;
  }
  static transformPoint(t, i) {
    const e = t.elements, s = i.x, n = i.y, r = i.z ?? 0, a = e[3] * s + e[7] * n + e[11] * r + e[15], h = a === 0 ? 1 : 1 / a;
    return {
      x: (e[0] * s + e[4] * n + e[8] * r + e[12]) * h,
      y: (e[1] * s + e[5] * n + e[9] * r + e[13]) * h
    };
  }
  static transformBox(t, i) {
    if (t.isEmpty())
      return;
    const e = t.min, s = t.max, n = [
      { x: e.x, y: e.y, z: 0 },
      { x: s.x, y: e.y, z: 0 },
      { x: s.x, y: s.y, z: 0 },
      { x: e.x, y: s.y, z: 0 }
    ];
    let r = 1 / 0, a = 1 / 0, h = -1 / 0, c = -1 / 0;
    for (const f of n) {
      const l = this.transformPoint(i, f);
      r = Math.min(r, l.x), a = Math.min(a, l.y), h = Math.max(h, l.x), c = Math.max(c, l.y);
    }
    t.min.set(r, a), t.max.set(h, c);
  }
}
class b {
  constructor() {
    this._objectId = "", this._ownerId = "", this._layerName = "", this._visible = !0, this._userData = {}, this._box = new I(), this._localSvg = "";
  }
  /**
   * The bounding box of this object in world coordinates (includes transforms).
   */
  get box() {
    return this._box;
  }
  set box(t) {
    this._box.copy(t);
  }
  get basePoint() {
    return this._basePoint;
  }
  set basePoint(t) {
    t == null ? this._basePoint = t : this._basePoint = this._basePoint ? this._basePoint.copy(t) : new tt(t);
  }
  /**
   * SVG markup including any transforms applied via {@link applyMatrix}.
   */
  get svg() {
    return this.renderSvg();
  }
  set svg(t) {
    this._localSvg = t;
  }
  /**
   * Local SVG markup without wrapping transforms.
   */
  getLocalSvg() {
    return this._localSvg;
  }
  /**
   * Final SVG fragment with accumulated transforms applied.
   */
  renderSvg() {
    return this._localSvg ? this._matrix ? `<g transform="${O.toSvgTransform(this._matrix)}">
${this._localSvg}
</g>` : this._localSvg : "";
  }
  get objectId() {
    return this._objectId;
  }
  set objectId(t) {
    this._objectId = t;
  }
  get ownerId() {
    return this._ownerId;
  }
  set ownerId(t) {
    this._ownerId = t;
  }
  get layerName() {
    return this._layerName;
  }
  set layerName(t) {
    this._layerName = t;
  }
  get visible() {
    return this._visible;
  }
  set visible(t) {
    this._visible = t;
  }
  get userData() {
    return this._userData;
  }
  set userData(t) {
    this._userData = t;
  }
  /**
   * @inheritdoc
   */
  applyMatrix(t) {
    this._matrix ? this._matrix = t.clone().multiply(this._matrix) : this._matrix = t.clone(), O.transformBox(this._box, t);
  }
  recomputeBoundingBox() {
  }
  highlight() {
  }
  unhighlight() {
  }
  fastDeepClone() {
    return this;
  }
  addChild(t) {
  }
}
class u {
  static rgbToHex(t) {
    const i = t >> 16 & 255, e = t >> 8 & 255, s = t & 255;
    return `#${i.toString(16).padStart(2, "0")}${e.toString(16).padStart(2, "0")}${s.toString(16).padStart(2, "0")}`;
  }
  static resolveRgb(t, i, e) {
    return e === "fill" && t.color.isForeground && this.isSolidBackgroundHatch(t) ? i.backgroundColor : V.fromBackgroundColor(
      i.backgroundColor
    ).resolveSubEntityTraitsRgb(t);
  }
  static strokeAttributes(t, i) {
    const s = {
      stroke: this.rgbToHex(this.resolveRgb(t, i, "line")),
      fill: "none"
    };
    if (!i.showLineWeight)
      s["stroke-width"] = "1", s["vector-effect"] = "non-scaling-stroke";
    else {
      const a = this.resolveStrokeWidth(t.lineWeight);
      a != null && (s["stroke-width"] = String(a));
    }
    const n = this.resolveOpacity(t);
    n != null && n < 1 && (s["stroke-opacity"] = String(n));
    const r = this.strokeDasharray(t, i);
    return r && (s["stroke-dasharray"] = r), s;
  }
  static fillAttributes(t, i) {
    const s = {
      fill: this.rgbToHex(this.resolveRgb(t, i, "fill")),
      stroke: "none"
    }, n = this.resolveOpacity(t);
    return n != null && n < 1 && (s["fill-opacity"] = String(n)), s;
  }
  static textAttributes(t, i) {
    const s = {
      fill: this.rgbToHex(this.resolveRgb(t, i, "text")),
      stroke: "none"
    }, n = this.resolveOpacity(t);
    return n != null && n < 1 && (s["fill-opacity"] = String(n)), s;
  }
  static pointAttributes(t, i) {
    return this.textAttributes(t, i);
  }
  static formatAttributes(t) {
    return Object.entries(t).map(([i, e]) => `${i}="${ft(e)}"`).join(" ");
  }
  static tag(t, i, e) {
    const s = this.formatAttributes(i);
    return e == null ? `<${t} ${s}/>` : `<${t} ${s}>${e}</${t}>`;
  }
  static isSolidBackgroundHatch(t) {
    if ((t.drawOrder ?? 0) >= 0)
      return !1;
    const i = t.fillType;
    return i.gradient ? !1 : !i.definitionLines || i.definitionLines.length === 0;
  }
  static resolveStrokeWidth(t) {
    return t < 0 ? null : Math.max(0.01, t / 100);
  }
  static resolveOpacity(t) {
    const i = t.transparency;
    if (!i || i.isByLayer || i.isByBlock)
      return null;
    const e = i.alpha;
    return e == null || Number.isNaN(e) ? null : Math.min(1, Math.max(0, e / 255));
  }
  static strokeDasharray(t, i) {
    const e = t.lineType.pattern;
    if (!e || e.length === 0)
      return;
    const s = i.ltscale * i.celtscale * t.lineTypeScale, n = this.patternToDashSegments(e, s);
    if (n.length !== 0)
      return n.join(" ");
  }
  static patternToDashSegments(t, i) {
    const e = [];
    for (const s of t) {
      let n = s.elementLength;
      n < 0 && s.elementTypeFlag !== 0 && this.hasRenderableComplexContent(s) && (n = Math.abs(n)), n *= i, n === 0 && (n = 0.5 * i), e.push(Math.abs(n));
    }
    return e;
  }
  /**
   * True when a pattern element carries real embedded shape/text content.
   * Spurious group-74 flags with empty shape/text must not rewrite gaps.
   */
  static hasRenderableComplexContent(t) {
    if (t.text && t.text.length > 0) return !0;
    const i = t.shapeNumber ?? 0, e = (t.styleObjectId ?? "").trim();
    return i !== 0 && e !== "" && e !== "0";
  }
}
function ft(o) {
  return o.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
const mt = 32;
class gt extends b {
  constructor(t, i, e) {
    super();
    const s = t.getPoints(mt);
    let n = "";
    for (const r of s) {
      if (r.length === 0) continue;
      const [a, ...h] = r;
      n += `M${a.x},${a.y}`;
      for (const c of h)
        n += ` L${c.x},${c.y}`;
      n += " Z";
      for (const c of r)
        this._box.expandByPoint(c);
    }
    if (n) {
      const r = {
        d: n,
        "fill-rule": "evenodd",
        ...u.fillAttributes(i, e)
      };
      this.svg = u.tag("path", r);
    }
  }
}
const dt = 100;
class pt extends b {
  constructor(t, i, e) {
    super();
    const n = t.getPoints(dt).reduce((a, h, c) => (a += c === 0 ? "M" : "L", a += `${h.x},${h.y}`, a), "");
    if (n) {
      const a = {
        d: n,
        ...u.strokeAttributes(i, e)
      };
      this.svg = u.tag("path", a);
    }
    const r = t.box;
    this._box.min.copy(r.min), this._box.max.copy(r.max);
  }
}
const xt = 100;
class yt extends b {
  constructor(t, i, e) {
    super();
    const n = t.getPoints(xt).reduce((a, h, c) => (a += c === 0 ? "M" : "L", a += `${h.x},${h.y}`, a), "");
    if (n) {
      const a = {
        d: n,
        ...u.strokeAttributes(i, e)
      };
      this.svg = u.tag("path", a);
    }
    const r = t.box;
    this._box.min.copy(r.min), this._box.max.copy(r.max);
  }
}
class Y {
  /**
   * Only in-document fragments and data URLs are safe in a downloaded SVG.
   */
  static isSafeEmbeddedUrl(t) {
    const i = t.trim();
    return i.startsWith("data:") || i.startsWith("#");
  }
  /**
   * Removes elements whose href/xlink:href points outside the document.
   * Browsers block these under the file:// origin and may log errors such as
   * "Unsafe attempt to load URL file:///…/drawing.svg".
   */
  static sanitizeExternalReferences(t) {
    return t.replace(
      /<(?:image|use)\b[^>]*\s(?:xlink:)?href="(?!data:|#)[^"]*"[^>]*\/?>\s*/gi,
      ""
    );
  }
  /**
   * Rasterizes an SVG data URL to PNG so nested SVG cannot reference external files.
   */
  static async rasterizeSvgDataUrl(t) {
    return typeof document > "u" ? t : new Promise((i, e) => {
      const s = new Image();
      s.onload = () => {
        const n = Math.max(1, s.naturalWidth || 1), r = Math.max(1, s.naturalHeight || 1), a = document.createElement("canvas");
        a.width = n, a.height = r;
        const h = a.getContext("2d");
        if (!h) {
          e(new Error("Canvas 2D context unavailable"));
          return;
        }
        h.drawImage(s, 0, 0, n, r), i(a.toDataURL("image/png"));
      }, s.onerror = () => e(new Error("Failed to rasterize embedded SVG image")), s.src = t;
    });
  }
}
class St extends b {
  constructor(t) {
    super(), this._childCount = t.length;
    const i = t.map((e) => e.renderSvg()).filter(Boolean).join(`
`);
    this._localSvg = i;
    for (const e of t)
      this._box.union(e.box);
  }
  /**
   * Number of entities passed to this group at construction.
   *
   * Satisfies {@link AcGiEntity.childCount} for cache heuristics (SVG groups
   * bake children into markup and do not keep a live child list).
   */
  get childCount() {
    return this._childCount;
  }
}
class H extends b {
  constructor(t, i, e, s) {
    super();
    const { boundary: n } = i;
    if (n.length < 2 || !Y.isSafeEmbeddedUrl(t))
      return;
    let r = 1 / 0, a = 1 / 0, h = -1 / 0, c = -1 / 0;
    for (const m of n)
      m.x < r && (r = m.x), m.y < a && (a = m.y), m.x > h && (h = m.x), m.y > c && (c = m.y), this._box.expandByPoint(m);
    const f = h - r, l = c - a, d = Tt(t);
    this._localSvg = `<image x="${r}" y="${a}" width="${f}" height="${l}" href="${d}" xlink:href="${d}" transform="scale(1,-1) translate(0,${-(a * 2 + l)})"/>`;
  }
  static async fromBlob(t, i, e, s) {
    let n = await bt(t);
    if (t.type === "image/svg+xml" || n.startsWith("data:image/svg+xml"))
      try {
        n = await Y.rasterizeSvgDataUrl(n);
      } catch {
        return new H("", i, e, s);
      }
    return new H(n, i, e, s);
  }
}
function bt(o) {
  return new Promise((t, i) => {
    const e = new FileReader();
    e.onload = () => t(e.result), e.onerror = i, e.readAsDataURL(o);
  });
}
function Tt(o) {
  return o.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
class vt extends b {
  constructor(t, i, e) {
    super();
    const s = t.reduce(
      (n, r, a) => (n += a === 0 ? "M" : "L", n += r.x + "," + r.y, this.box.expandByPoint(r), n),
      ""
    );
    if (s) {
      const n = {
        d: s,
        ...u.strokeAttributes(i, e)
      };
      this.svg = u.tag("path", n);
    }
  }
}
class wt extends b {
  constructor(t, i, e, s, n) {
    super();
    const r = u.strokeAttributes(s, n), a = [];
    for (let h = 0; h + 1 < e.length; h += 2) {
      const c = e[h] * i, f = e[h + 1] * i, l = t[c], d = t[c + 1], m = t[f], v = t[f + 1];
      a.push(
        u.tag("line", {
          x1: String(l),
          y1: String(d),
          x2: String(m),
          y2: String(v),
          ...r
        })
      ), this._box.expandByPoint({ x: l, y: d }), this._box.expandByPoint({ x: m, y: v });
    }
    this.svg = a.join(`
`);
  }
}
const q = /\.(shx|ttf|otf|woff2?)$/i, _t = {
  txt: "Lucida Console, Courier New, monospace",
  simplex: "Arial, Helvetica, sans-serif",
  romans: '"Times New Roman", Times, serif',
  romanc: '"Times New Roman", Times, serif',
  romand: '"Times New Roman", Times, serif',
  romant: '"Times New Roman", Times, serif',
  italic: '"Times New Roman", Times, serif',
  italict: '"Times New Roman", Times, serif',
  italicc: '"Times New Roman", Times, serif',
  monotxt: '"Courier New", Courier, monospace',
  isocp: "Arial, Helvetica, sans-serif",
  isocp2: "Arial, Helvetica, sans-serif",
  isocp3: "Arial, Helvetica, sans-serif",
  isoct: "Arial, Helvetica, sans-serif",
  isoct2: "Arial, Helvetica, sans-serif",
  isoct3: "Arial, Helvetica, sans-serif",
  gdt: "Arial, Helvetica, sans-serif",
  greekc: '"Times New Roman", Times, serif',
  greeks: '"Times New Roman", Times, serif',
  simsun: 'SimSun, "Songti SC", STSong, serif',
  simhei: 'SimHei, "Heiti SC", STHeiti, sans-serif',
  simkai: 'KaiTi, "Kaiti SC", STKaiti, serif',
  simfang: 'FangSong, "Fangsong SC", STFangsong, serif',
  msyh: '"Microsoft YaHei", "PingFang SC", sans-serif',
  dengxian: 'DengXian, "Microsoft YaHei", sans-serif',
  arial: "Arial, Helvetica, sans-serif",
  "times new roman": '"Times New Roman", Times, serif',
  courier: '"Courier New", Courier, monospace',
  tahoma: "Tahoma, Geneva, sans-serif",
  verdana: "Verdana, Geneva, sans-serif"
}, Lt = {
  arial: "1",
  romans: "1.05",
  txt: "1.1",
  simplex: "1.05",
  isocp: "1"
};
let z = {}, D = {};
function B(o) {
  return o.trim().replace(q, "").toLowerCase();
}
function N(o, t) {
  const i = (t == null ? void 0 : t.trim()) || "sans-serif";
  if (!(o != null && o.trim()))
    return N(i, "sans-serif");
  const e = B(o), s = z[e] ?? _t[e] ?? z[o.toLowerCase()];
  return s || (q.test(o) ? i : o.includes(",") ? o : `"${o}", ${i}`);
}
function At(o) {
  if (!(o != null && o.trim()))
    return 1;
  const t = B(o), i = D[t] ?? Lt[t] ?? D[o.toLowerCase()];
  if (i == null)
    return 1;
  const e = Number(i);
  return Number.isFinite(e) && e > 0 ? e : 1;
}
function W(o) {
  return B(o);
}
const Mt = 1, Pt = 5 / 3, Rt = 0.3, Et = 0.6, Ct = 1, It = 4, Ht = 0.7, Ft = 1.8, Yt = -0.2, Bt = -2.8;
function k(o) {
  return /^[+-]?0+(?:\.0*)?$/.test(o.replace(/\s+/g, ""));
}
function Nt(o) {
  if (!o || o.length !== 1)
    return !1;
  const t = o.codePointAt(0) ?? 0;
  return t >= 4352 && t <= 4607 || t >= 11904 && t <= 40959 || t >= 63744 && t <= 64255 || t >= 65040 && t <= 65135 || t >= 65280 && t <= 65376 || t >= 131072 && t <= 196607;
}
function Wt(o, t) {
  const i = typeof t.lineSpaceFactor == "number" ? t.lineSpaceFactor : Mt;
  return o * Math.max(i, 0) * Pt;
}
function $t(o) {
  return !Number.isFinite(o.width) || o.width <= 0 ? null : o.width;
}
function Xt(o) {
  switch (o) {
    case C.RIGHT_TO_LEFT:
      return 1;
    case C.TOP_TO_BOTTOM:
      return 2;
    case C.BOTTOM_TO_TOP:
      return 3;
    case C.LEFT_TO_RIGHT:
    case C.BY_STYLE:
    default:
      return 0;
  }
}
function Ot(o) {
  const t = o.directionVector;
  return t && (t.x !== 0 || t.y !== 0) ? Math.atan2(t.y, t.x) : o.rotation ?? 0;
}
function zt(o) {
  const t = o.width;
  if (!Number.isFinite(t) || t <= 0 || o.attachmentPoint == null)
    return T.LEFT;
  switch (o.attachmentPoint) {
    case g.TopCenter:
    case g.MiddleCenter:
    case g.BottomCenter:
    case g.BaselineCenter:
      return T.CENTER;
    case g.TopRight:
    case g.MiddleRight:
    case g.BottomRight:
    case g.BaselineRight:
      return T.RIGHT;
    default:
      return T.LEFT;
  }
}
function Dt(o) {
  return {
    minX: o.minX,
    maxX: o.maxX,
    minY: -o.maxY,
    maxY: -o.minY,
    baselineY: -o.firstBaselineY
  };
}
function kt(o, t) {
  const i = Dt(t), e = (i.minX + i.maxX) / 2, s = (i.minY + i.maxY) / 2;
  switch (o) {
    case g.TopCenter:
      return { x: -e, y: -i.maxY };
    case g.TopRight:
      return { x: -i.maxX, y: -i.maxY };
    case g.MiddleLeft:
      return { x: -i.minX, y: -s };
    case g.MiddleCenter:
      return { x: -e, y: -s };
    case g.MiddleRight:
      return { x: -i.maxX, y: -s };
    case g.BottomLeft:
      return { x: -i.minX, y: -i.minY };
    case g.BottomCenter:
      return { x: -e, y: -i.minY };
    case g.BottomRight:
      return { x: -i.maxX, y: -i.minY };
    case g.BaselineCenter:
      return { x: -e, y: -i.baselineY };
    case g.BaselineRight:
      return { x: -i.maxX, y: -i.baselineY };
    case g.BaselineLeft:
      return { x: -i.minX, y: -i.baselineY };
    case g.TopLeft:
    default:
      return { x: -i.minX, y: -i.maxY };
  }
}
function Ut(o, t, i, e) {
  var $;
  const s = new I(), { text: n, height: r, position: a } = o, h = n == null ? void 0 : n.replace(/[\s\u3000]+/g, ""), c = ($ = n == null ? void 0 : n.match(/[\u3400-\u9fff]/g)) == null ? void 0 : $.join(""), f = h === "其他可用设备" || c === "其他可用设备" ? "其他\\P可用\\P设备" : n == null ? void 0 : n.replace(/(\\S\s*0\^\s*)-([0-9])/g, "$1−$2");
  if (!f || r <= 0)
    return { localSvg: "", box: s };
  const l = r, d = Wt(l, o), m = $t(o), v = Xt(o.drawingDirection), _ = N(
    t.extendedFont || t.font,
    "sans-serif"
  ), x = typeof o.widthFactor == "number" && o.widthFactor > 0 ? o.widthFactor : typeof t.widthFactor == "number" && t.widthFactor > 0 ? t.widthFactor : 1, y = new F();
  y.capHeight = { value: l, isRelative: !1 }, y.widthFactor = { value: x, isRelative: !1 }, y.paragraph.align = zt(o), typeof t.obliqueAngle == "number" && (y.oblique = t.obliqueAngle), y.fontFace.family = W(
    t.extendedFont || t.font || _
  );
  const M = new rt(f, y, {
    resetParagraphParameters: !0,
    yieldPropertyCommands: !0
  }), p = new Vt(
    l,
    d,
    m,
    v,
    _,
    t,
    i,
    e
  );
  for (const Q of M.parse())
    p.consume(Q);
  p.finish();
  const L = p.bounds, S = kt(o.attachmentPoint, L), { x: P, y: E } = a, R = Ot(o) * 180 / Math.PI;
  p.hasTwoSidedToleranceStack && Math.abs(Math.sin(R * Math.PI / 180)) > 0.9 && (S.y += l * Bt);
  const A = [`translate(${P},${E})`];
  R !== 0 && A.push(`rotate(${-R})`), A.push(`translate(${S.x},${S.y})`), A.push("scale(1,-1)");
  const K = {
    "font-size": String(l),
    "font-family": _,
    ...u.textAttributes(i, e)
  }, Z = [
    u.tag("text", K, p.tspanMarkup),
    p.decorationMarkup
  ].join(""), J = u.tag(
    "g",
    { transform: A.join(" ") },
    Z
  );
  return Gt(s, L, S, P, E), { localSvg: J, box: s };
}
function Gt(o, t, i, e, s) {
  if (t.maxX <= t.minX && t.maxY <= t.minY)
    return;
  const n = [
    { x: t.minX + i.x, y: i.y - t.minY },
    { x: t.maxX + i.x, y: i.y - t.minY },
    { x: t.minX + i.x, y: i.y - t.maxY },
    { x: t.maxX + i.x, y: i.y - t.maxY }
  ];
  for (const r of n)
    o.expandByPoint({ x: e + r.x, y: s + r.y });
}
class Vt {
  constructor(t, i, e, s, n, r, a, h) {
    this.baseHeight = t, this.lineAdvance = i, this.wrapWidth = e, this.flowMode = s, this.defaultFont = n, this.style = r, this.traits = a, this.ctx = h, this.x = 0, this.y = 0, this.lineStartX = 0, this.columnStartY = 0, this.columnAdvance = 0, this.isLineStart = !0, this.firstLineOfParagraph = !0, this.currentLine = null, this.lines = [], this.decorationLines = [], this.activeLineIndex = 0, this.minX = 0, this.maxX = 0, this.minY = 0, this.maxY = 0, this.firstBaselineY = 0, this.hasContent = !1, this.twoSidedToleranceStack = !1, this.resetParagraphPosition(new F());
  }
  get tspanMarkup() {
    let t = "", i = !0;
    for (const e of this.lines) {
      let s, n;
      for (const r of e.spans) {
        const a = this.tspanAttributes(r.tokenCtx, r.fontSize), h = s === void 0, c = Math.abs(r.y - e.baselineY) > 1e-6;
        this.isVertical() || c ? (a.x = String(r.x), a.y = String(r.y)) : h ? (s = r.x, a.x = String(r.x), a.dy = i ? "0" : String(this.lineAdvance), i = !1, n = r.x + this.measureText(r.text, r.fontSize, r.tokenCtx)) : n != null && Math.abs(r.x - n) > 1e-6 ? (a.x = String(r.x), n = r.x + this.measureText(r.text, r.fontSize, r.tokenCtx)) : n = (n ?? r.x) + this.measureText(r.text, r.fontSize, r.tokenCtx), t += u.tag("tspan", a, jt(r.text));
      }
    }
    return t;
  }
  get decorationMarkup() {
    return this.decorationLines.map(
      (t) => u.tag("line", {
        x1: String(t.x1),
        y1: String(t.y1),
        x2: String(t.x2),
        y2: String(t.y2),
        stroke: t.stroke,
        "stroke-width": String(Math.max(this.baseHeight * 0.05, 0.05)),
        "stroke-linecap": "butt"
      })
    ).join("");
  }
  get bounds() {
    return {
      minX: this.minX,
      maxX: this.maxX,
      minY: this.minY,
      maxY: this.maxY,
      firstBaselineY: this.firstBaselineY
    };
  }
  get hasTwoSidedToleranceStack() {
    return this.twoSidedToleranceStack;
  }
  consume(t) {
    switch (t.type) {
      case w.WORD:
        this.emitText(String(t.data ?? ""), t.ctx);
        break;
      case w.SPACE:
        this.emitSpace(t.ctx);
        break;
      case w.NBSP:
        this.emitText(" ", t.ctx);
        break;
      case w.TABULATOR:
        this.advanceToTab(t.ctx);
        break;
      case w.NEW_PARAGRAPH:
        this.newParagraph(t.ctx);
        break;
      case w.NEW_COLUMN:
        this.newColumn(t.ctx);
        break;
      case w.WRAP_AT_DIMLINE:
        this.wrapLine(t.ctx);
        break;
      case w.PROPERTIES_CHANGED:
        this.applyPropertyChange(t.data, t.ctx);
        break;
      case w.STACK:
        Array.isArray(t.data) && t.data.length === 3 && this.emitStack(t.data, t.ctx);
        break;
    }
  }
  finish() {
    this.finalizeCurrentLine(), this.applyLineAlignment(), this.recomputeBoundsFromLines();
  }
  applyPropertyChange(t, i) {
    var e, s;
    if (((e = t.changes.paragraph) == null ? void 0 : e.align) != null && this.currentLine && (this.currentLine.paragraphAlign = t.changes.paragraph.align), t.command === "f" || t.command === "F")
      this.applyFontFaceChange(t.changes.fontFace, i);
    else if (t.command === "p" && ((s = t.changes.paragraph) == null ? void 0 : s.indent) != null && this.firstLineOfParagraph) {
      const n = t.changes.paragraph.indent * this.baseHeight;
      this.isHorizontalRtl() ? this.x -= n : this.isVertical() || (this.x += n);
    }
  }
  applyFontFaceChange(t, i) {
    if (!(t != null && t.family))
      return;
    const e = W(t.family);
    i.fontFace = { ...t, family: e }, t.style === "Italic" && (i.oblique = (this.style.obliqueAngle ?? 0) || 15);
  }
  applyLineAlignment() {
    var t;
    if (this.wrapWidth != null)
      for (let i = 0; i < this.lines.length; i++) {
        const e = this.lines[i];
        if (e.maxX - e.minX <= 0)
          continue;
        const n = ((t = e.spans[0]) == null ? void 0 : t.tokenCtx) ?? new F(), r = this.wrapWidth - this.paragraphLeft(n) - this.rightMargin(n);
        let a = 0;
        switch (e.paragraphAlign) {
          case T.CENTER:
            a = e.columnLeft + r / 2 - (e.minX + e.maxX) / 2;
            break;
          case T.RIGHT:
            a = e.columnLeft + r - e.maxX;
            break;
          case T.JUSTIFIED:
          case T.DISTRIBUTED:
          case T.LEFT:
          case T.DEFAULT:
          default:
            a = 0;
            break;
        }
        if (a !== 0) {
          for (const h of e.spans)
            h.x += a;
          e.minX += a, e.maxX += a;
          for (const h of this.decorationLines)
            h.lineIndex === i && (h.x1 += a, h.x2 += a);
        }
      }
  }
  recomputeBoundsFromLines() {
    this.minX = 0, this.maxX = 0, this.minY = 0, this.maxY = 0, this.hasContent = !1;
    for (const t of this.lines)
      for (const i of t.spans)
        this.includeSpanBounds(i);
  }
  emitSpace(t) {
    const i = this.spaceWidth(t);
    this.isLineStart || this.isHorizontal() && (this.ensureFits(i, t), this.isLineStart) || this.advancePosition(i, this.resolveCapHeight(t));
  }
  emitText(t, i) {
    if (!t)
      return;
    if (this.isVertical()) {
      for (const n of t)
        this.emitTextRun(n, i);
      return;
    }
    if (this.wrapWidth == null) {
      this.emitTextRun(t, i);
      return;
    }
    const e = this.resolveCapHeight(i), s = this.measureText(t, e, i);
    !this.isLineStart && s > 0 && this.penOffset(i) + s > this.maxLineWidth(i) && this.wrapLine(i);
    for (const n of t)
      this.emitTextRun(n, i);
  }
  emitTextRun(t, i) {
    var h;
    if (!t)
      return;
    const e = this.resolveCapHeight(i), s = this.measureText(t, e, i), n = this.isVertical() ? e : s;
    this.ensureFits(n, i);
    const r = this.currentPosition(), a = {
      text: t,
      x: r.x,
      y: r.y,
      fontSize: e,
      tokenCtx: i.copy()
    };
    (h = this.currentLine) == null || h.spans.push(a), this.includeSpanBounds(a), this.advancePosition(s, e), this.firstLineOfParagraph = !1;
  }
  emitStack(t, i) {
    const [e, s, n] = t, r = this.currentPosition(), a = this.isLineStart, h = this.resolveCapHeight(i);
    if (n === "^") {
      const x = i.copy();
      if (x.capHeight = {
        value: Ht,
        isRelative: !0
      }, e && !s) {
        this.setPosition(r.x, r.y - h * 0.35), this.isLineStart = !0, this.emitText(e, x);
        const y = this.measureHorizontalSpan(r, this.currentPosition());
        this.setPosition(r.x + y, r.y);
      } else if (!e && s) {
        this.setPosition(r.x, r.y + h * 0.2), this.isLineStart = !0, this.emitText(s, x);
        const y = this.measureHorizontalSpan(r, this.currentPosition());
        this.setPosition(r.x + y, r.y);
      } else if (e && s) {
        const y = k(e), M = k(s);
        if (y && !M) {
          this.setPosition(r.x, r.y + h * 0.2), this.isLineStart = !0, this.emitText(s, x);
          const p = this.measureHorizontalSpan(r, this.currentPosition());
          this.setPosition(r.x + p, r.y);
        } else if (!y && M) {
          this.setPosition(r.x, r.y - h * 0.35), this.isLineStart = !0, this.emitText(e, x);
          const p = this.measureHorizontalSpan(r, this.currentPosition());
          this.setPosition(r.x + p, r.y);
        } else {
          const p = h * Ft, L = h * Yt;
          this.setPosition(r.x, r.y - p), this.isLineStart = !0, this.emitText(e, x);
          const S = this.measureHorizontalSpan(r, this.currentPosition());
          this.setPosition(r.x, r.y + L), this.isLineStart = !0, this.emitText(s, x);
          const P = this.measureHorizontalSpan(r, this.currentPosition());
          this.setPosition(r.x + Math.max(S, P), r.y), this.twoSidedToleranceStack = !0;
        }
      }
      this.isLineStart = a;
      return;
    }
    if (n === "/") {
      this.emitText(`${e}/${s}`, i);
      return;
    }
    const c = this.measureText(e, h, i), f = this.measureText(s, h, i), l = Math.max(c, f), d = (l - c) / 2, m = (l - f) / 2, v = U(i.color, this.traits, this.ctx);
    if (this.setPosition(r.x + d, r.y - h * 0.35), this.isLineStart = !0, this.emitText(e, i), this.setPosition(r.x + m, r.y + h * 0.2), this.isLineStart = !0, this.emitText(s, i), n === "/" || n === "#") {
      const x = r.y - h * 0.05 + this.baseHeight * Rt;
      this.decorationLines.push({
        x1: r.x,
        y1: x,
        x2: r.x + l,
        y2: x,
        stroke: v,
        lineIndex: this.activeLineIndex
      });
    }
    const _ = this.isHorizontalRtl() ? r.x - l : r.x + l;
    this.setPosition(_, r.y), this.isLineStart = a;
  }
  newParagraph(t) {
    if (this.finalizeCurrentLine(), this.isVertical()) {
      this.newColumn(t);
      return;
    }
    this.y += this.lineAdvance, this.columnStartY = this.y, this.resetParagraphPosition(t);
  }
  wrapLine(t) {
    if (this.finalizeCurrentLine(), this.isVertical()) {
      this.newColumn(t);
      return;
    }
    this.y += this.lineAdvance, this.columnStartY = this.y, this.resetLinePosition(t);
  }
  newColumn(t) {
    if (this.finalizeCurrentLine(), this.isVertical()) {
      this.x += this.columnAdvance > 0 ? this.columnAdvance : this.baseHeight, this.columnAdvance = 0, this.isVerticalTtb() && (this.columnStartY = 0), this.resetParagraphPosition(t);
      return;
    }
    this.x += this.wrapWidth ?? this.baseHeight * 4, this.resetParagraphPosition(t);
  }
  finalizeCurrentLine() {
    this.currentLine && this.currentLine.spans.length > 0 && (this.lines.push(this.currentLine), this.activeLineIndex = this.lines.length), this.currentLine = null;
  }
  resetParagraphPosition(t) {
    this.firstLineOfParagraph = !0, this.resetLinePosition(t);
  }
  resetLinePosition(t) {
    const i = this.paragraphLeft(t), e = this.firstLineOfParagraph ? this.firstLineIndent(t) : 0, s = this.lineLimits(t);
    this.isHorizontalRtl() ? (this.x = s.right - e, this.y = this.columnStartY) : this.isVerticalTtb() ? (this.x = i, this.y = this.columnStartY + e) : this.isVerticalBtt() ? (this.x = i, this.y = (this.wrapWidth != null ? this.wrapWidth : this.baseHeight * 10) - e, this.columnStartY = this.y) : (this.x = i + e, this.y = this.columnStartY), this.lineStartX = i, this.isLineStart = !0, this.currentLine = {
      spans: [],
      minX: this.x,
      maxX: this.x,
      minY: this.y,
      maxY: this.y,
      baselineY: this.y,
      columnLeft: i,
      paragraphAlign: t.paragraph.align
    };
  }
  wouldOverflow(t, i) {
    if (this.wrapWidth == null || t <= 0 || this.isLineStart)
      return !1;
    if (this.isHorizontal())
      return this.penOffset(i) + t > this.maxLineWidth(i);
    const e = this.verticalLimits(i);
    return this.isVerticalTtb() ? this.y + t > e.bottom : this.y - t < e.top;
  }
  penOffset(t) {
    return this.isHorizontalRtl() ? this.lineLimits(t).right - this.x : this.x - this.paragraphLeft(t);
  }
  maxLineWidth(t) {
    return this.wrapWidth == null ? Number.POSITIVE_INFINITY : this.wrapWidth - this.paragraphLeft(t) - this.rightMargin(t);
  }
  ensureFits(t, i) {
    this.wrapWidth != null && this.isHorizontal() && !this.isLineStart && this.penOffset(i) > this.maxLineWidth(i) && this.wrapLine(i), this.wouldOverflow(t, i) && this.wrapLine(i);
  }
  advancePosition(t, i) {
    this.isHorizontalRtl() ? this.x -= t : this.isVerticalTtb() ? this.y += i : this.isVerticalBtt() ? this.y -= i : this.x += t, this.isLineStart = !1, this.columnAdvance = Math.max(this.columnAdvance, t);
  }
  advanceToTab(t) {
    const i = this.baseHeight * It, e = t.paragraph.tabs;
    if (e.length === 0) {
      const s = this.isHorizontalRtl() ? Math.floor(this.x / i) * i : Math.ceil((this.x + 1) / i) * i, n = this.isHorizontalRtl() ? this.x - s : s - this.x;
      this.advancePosition(Math.max(0, n), this.resolveCapHeight(t));
      return;
    }
    for (const s of e) {
      const n = this.lineStartX + (typeof s == "number" ? s * this.baseHeight : parseFloat(String(s)) * this.baseHeight);
      if (this.isHorizontalRtl()) {
        if (!Number.isNaN(n) && n < this.x) {
          this.advancePosition(this.x - n, this.resolveCapHeight(t));
          return;
        }
      } else if (!Number.isNaN(n) && n > this.x) {
        this.advancePosition(n - this.x, this.resolveCapHeight(t));
        return;
      }
    }
    this.advancePosition(i, this.resolveCapHeight(t));
  }
  lineLimits(t) {
    const i = this.paragraphLeft(t), e = t.paragraph.right * this.baseHeight, s = this.wrapWidth != null ? i + this.wrapWidth - e : Number.POSITIVE_INFINITY;
    return { left: i, right: s };
  }
  verticalLimits(t) {
    if (this.isVerticalBtt()) {
      const s = this.columnStartY - t.paragraph.right * this.baseHeight;
      return { top: this.wrapWidth != null ? this.columnStartY - this.wrapWidth + this.firstLineIndent(t) : Number.NEGATIVE_INFINITY, bottom: s };
    }
    const i = this.columnStartY + this.firstLineIndent(t), e = this.wrapWidth != null ? this.columnStartY + this.wrapWidth - t.paragraph.right * this.baseHeight : Number.POSITIVE_INFINITY;
    return { top: i, bottom: e };
  }
  currentPosition() {
    return { x: this.x, y: this.y };
  }
  setPosition(t, i) {
    this.x = t, this.y = i;
  }
  includeSpanBounds(t) {
    const i = this.measureText(t.text, t.fontSize, t.tokenCtx), e = this.isHorizontalRtl() ? t.x - i : t.x, s = this.isHorizontalRtl() ? t.x : t.x + i, n = t.y - t.fontSize, r = t.y;
    this.hasContent ? (this.minX = Math.min(this.minX, e), this.maxX = Math.max(this.maxX, s), this.minY = Math.min(this.minY, n), this.maxY = Math.max(this.maxY, r)) : (this.minX = e, this.maxX = s, this.minY = n, this.maxY = r, this.firstBaselineY = t.y, this.hasContent = !0), this.currentLine && (this.currentLine.minX = Math.min(this.currentLine.minX, e), this.currentLine.maxX = Math.max(this.currentLine.maxX, s), this.currentLine.minY = Math.min(this.currentLine.minY, n), this.currentLine.maxY = Math.max(this.currentLine.maxY, r));
  }
  measureHorizontalSpan(t, i) {
    return Math.abs(i.x - t.x);
  }
  spaceWidth(t) {
    const i = this.resolveCapHeight(t);
    return this.measureText(" ", i, t);
  }
  measureCharWidth(t, i, e) {
    const s = this.resolveWidthFactor(e), n = this.resolveTracking(e), r = Nt(t) ? Ct : Et;
    return i * r * s * n;
  }
  measureText(t, i, e) {
    let s = 0;
    for (const n of t)
      s += this.measureCharWidth(n, i, e);
    return s;
  }
  paragraphLeft(t) {
    return t.paragraph.left * this.baseHeight;
  }
  firstLineIndent(t) {
    return t.paragraph.indent * this.baseHeight;
  }
  rightMargin(t) {
    return ((t == null ? void 0 : t.paragraph.right) ?? 0) * this.baseHeight;
  }
  resolveCapHeight(t) {
    const i = t.capHeight, e = i.isRelative ? this.baseHeight * i.value : i.value, s = t.fontFace.family || this.defaultFont;
    return e * At(s);
  }
  resolveWidthFactor(t) {
    const i = t.widthFactor;
    if (i.isRelative) {
      const e = this.wrapWidth ?? this.baseHeight * 4;
      return i.value * e;
    }
    return i.value * 0.85;
  }
  resolveTracking(t) {
    const i = t.charTrackingFactor;
    return i.isRelative ? i.value + 1 : i.value;
  }
  isHorizontal() {
    return this.flowMode === 0 || this.flowMode === 1;
  }
  isHorizontalRtl() {
    return this.flowMode === 1;
  }
  isVertical() {
    return this.flowMode === 2 || this.flowMode === 3;
  }
  isVerticalTtb() {
    return this.flowMode === 2;
  }
  isVerticalBtt() {
    return this.flowMode === 3;
  }
  tspanAttributes(t, i) {
    const e = {};
    Math.abs(i - this.baseHeight) > 1e-9 && (e["font-size"] = String(i));
    const s = t.fontFace.family;
    e["font-family"] = N(s, this.defaultFont), t.bold && (e["font-weight"] = "700"), t.italic && (e["font-style"] = "italic");
    const n = this.resolveWidthFactor(t), r = this.resolveTracking(t);
    r !== 1 && (e["letter-spacing"] = `${((r - 1) * i * 0.25).toFixed(3)}`);
    const a = t.oblique;
    if (a !== 0) {
      const c = [`skewX(${-a})`];
      n !== 1 && c.unshift(`scale(${n},1)`), e.transform = c.join(" ");
    } else n !== 1 && (e.transform = `scale(${n},1)`);
    e.fill = U(t.color, this.traits, this.ctx);
    const h = [];
    return t.underline && h.push("underline"), t.overline && h.push("overline"), t.strikeThrough && h.push("line-through"), h.length > 0 && (e["text-decoration"] = h.join(" ")), e;
  }
}
function U(o, t, i) {
  if (o.isRgb && o.rgbValue != null)
    return u.rgbToHex(o.rgbValue);
  if (o.aci === 256 || o.aci == null || o.aci === 0)
    return u.rgbToHex(
      u.resolveRgb(t, i, "text")
    );
  const e = new j();
  e.colorIndex = o.aci;
  const s = e.RGB;
  return typeof s == "number" ? u.rgbToHex(s) : u.rgbToHex(u.resolveRgb(t, i, "text"));
}
function jt(o) {
  return o.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
class qt extends b {
  constructor(t, i, e, s) {
    super();
    const n = Ut(t, i, e, s);
    this._localSvg = n.localSvg, this._box = n.box;
  }
}
const Kt = 0.5;
class Zt extends b {
  constructor(t, i, e, s) {
    super();
    const n = i.displaySize > 0 ? i.displaySize / 2 : Kt, r = {
      cx: String(t.x),
      cy: String(t.y),
      r: String(n),
      ...u.pointAttributes(e, s)
    };
    this.svg = u.tag("circle", r), this._box.expandByPoint(t);
  }
}
function Jt(o, t, i, e) {
  const s = new I(), n = { localSvg: "", box: s }, r = o.size, a = o.position;
  if (!a || !(r > 0))
    return n;
  const h = ei(o, t);
  if (!(h != null && h.length))
    return n;
  const c = o.widthFactor ?? t.widthFactor ?? 1, f = (t.obliqueAngle ?? 0) * Math.PI / 180, l = f !== 0 ? Math.tan(f) : 0, d = Qt(h, c, l);
  if (d.length === 0)
    return n;
  const m = ti(d), v = ii(o.rotation, o.directionVector), _ = Math.cos(v), x = Math.sin(v), y = u.strokeAttributes(i, e), M = [];
  for (const p of d) {
    let L = "";
    for (let S = 0; S < p.length; S++) {
      const P = p[S].x + m.x, E = p[S].y + m.y, R = P * _ - E * x + a.x, A = P * x + E * _ + a.y;
      L += S === 0 ? `M${R},${A}` : `L${R},${A}`, s.expandByPoint({ x: R, y: A });
    }
    L && M.push(u.tag("path", { d: L, ...y }));
  }
  return { localSvg: M.join(`
`), box: s };
}
function Qt(o, t, i) {
  const e = [];
  for (const s of o) {
    if (s.length < 2)
      continue;
    const n = [];
    for (const r of s) {
      let a = r.x * t;
      const h = r.y;
      i !== 0 && (a += i * h), n.push({ x: a, y: h });
    }
    e.push(n);
  }
  return e;
}
function ti(o) {
  let t = 1 / 0, i = 1 / 0;
  for (const e of o)
    for (const s of e)
      t = Math.min(t, s.x), i = Math.min(i, s.y);
  return {
    x: Number.isFinite(t) ? -t : 0,
    y: Number.isFinite(i) ? -i : 0
  };
}
function ii(o, t) {
  if (!t)
    return o ?? 0;
  const i = t.x ?? 0, e = t.y ?? 0, s = t.z ?? 1, n = Math.hypot(i, e, s);
  if (n < 1e-12)
    return o ?? 0;
  const r = i / n, a = e / n, h = s / n;
  return Math.hypot(r, a) < 1e-10 && h > 0 ? o ?? 0 : Math.acos(Math.min(1, Math.max(-1, h)));
}
function ei(o, t) {
  var f;
  const i = W(t.font), e = o.size, s = (f = o.name) == null ? void 0 : f.trim(), n = o.shapeNumber, r = ot.instance, a = s && r.getShapeByName(s, i, e) || (n != null && n !== 0 ? r.getShapeByCode(n, i, e) : void 0);
  if (a)
    return si(a);
  const h = r.getFontByName(i, !1);
  if ((h == null ? void 0 : h.type) !== "shx")
    return;
  const c = new at(h.data);
  try {
    const l = s && c.getShapeByName(s, e) || (n != null && n !== 0 ? c.getCharShape(n, e) : void 0), d = l == null ? void 0 : l.polylines;
    return d != null && d.some((m) => m.length >= 2) ? d : void 0;
  } finally {
    c.release();
  }
}
function si(o) {
  var e;
  const i = (e = o.shape) == null ? void 0 : e.polylines;
  if (i != null && i.some((s) => s.length >= 2))
    return i;
}
class ni extends b {
  constructor(t, i, e, s) {
    super();
    const n = Jt(t, i, e, s);
    this._localSvg = n.localSvg, this._box = n.box;
  }
}
class G {
  constructor() {
    this._ltscale = 1, this._celtscale = 1, this._currentBackgroundColor = 0, this._foregroundColor = 0, this._showLineWeight = !1, this._entities = [], this._bbox = new I(), this._fontMapping = {}, this._pendingImages = [], this._subEntityTraits = {
      color: new j(),
      lineType: {
        type: "ByLayer",
        name: "Continuous",
        standardFlag: 0,
        description: "Solid line",
        totalPatternLength: 0
      },
      lineTypeScale: 1,
      lineWeight: et.ByLayer,
      fillType: {
        solidFill: !0,
        patternAngle: 0,
        definitionLines: []
      },
      transparency: new it(),
      thickness: 0,
      layer: "0",
      drawOrder: 0
    };
  }
  /**
   * Clears the shared block rendering cache before SVG/PDF export.
   *
   * The cache stores drawable objects from the last renderer that populated it
   * (typically Three.js). Reusing those entries during export causes failures
   * such as `renderSvg is not a function` when dimensions or block references
   * are resolved from cache.
   */
  static prepareExport() {
    st.instance.clear();
  }
  /**
   * @inheritdoc
   */
  get subEntityTraits() {
    return this._subEntityTraits;
  }
  /**
   * @inheritdoc
   */
  get context() {
    return V.fromBackgroundColor(this._currentBackgroundColor);
  }
  /**
   * @inheritdoc
   */
  setFontMapping(t) {
    this._fontMapping = t;
  }
  /**
   * Sets global ltscale for linetype dash scaling.
   */
  set ltscale(t) {
    this._ltscale = t;
  }
  /**
   * Sets global celtscale for linetype dash scaling.
   */
  set celtscale(t) {
    this._celtscale = t;
  }
  /**
   * Canvas background colour tracked for ACI 7 resolution and SVG export.
   *
   * Mirrors {@link AcTrRenderer.currentBackgroundColor}.
   */
  get currentBackgroundColor() {
    return this._currentBackgroundColor;
  }
  set currentBackgroundColor(t) {
    this._currentBackgroundColor = t;
  }
  /**
   * Foreground colour used when resolving ACI 7 linework and patterned hatches.
   * Mirrors {@link AcTrRenderer.changeForeground}.
   */
  changeForeground(t) {
    this._foregroundColor = t;
  }
  /**
   * Whether lineweights are rendered. Mirrors the LWDISPLAY system variable.
   */
  get showLineWeight() {
    return this._showLineWeight;
  }
  set showLineWeight(t) {
    this._showLineWeight = t;
  }
  get styleContext() {
    return {
      ltscale: this._ltscale,
      celtscale: this._celtscale,
      backgroundColor: this._currentBackgroundColor,
      foregroundColor: this._foregroundColor,
      showLineWeight: this._showLineWeight
    };
  }
  pushEntity(t) {
    return this._entities.push(t), t;
  }
  removeEntities(t) {
    for (const i of t) {
      const e = this._entities.indexOf(i);
      e >= 0 && this._entities.splice(e, 1);
    }
  }
  /**
   * @inheritdoc
   */
  group(t) {
    return this.removeEntities(t), this.pushEntity(new St(t));
  }
  /**
   * @inheritdoc
   */
  point(t, i) {
    return this.pushEntity(
      new Zt(t, i, this._subEntityTraits, this.styleContext)
    );
  }
  /**
   * @inheritdoc
   */
  circularArc(t) {
    return this.pushEntity(
      new pt(t, this._subEntityTraits, this.styleContext)
    );
  }
  /**
   * @inheritdoc
   */
  ellipticalArc(t) {
    return this.pushEntity(
      new yt(
        t,
        this._subEntityTraits,
        this.styleContext
      )
    );
  }
  /**
   * @inheritdoc
   */
  lines(t) {
    return this.pushEntity(
      new vt(t, this._subEntityTraits, this.styleContext)
    );
  }
  /**
   * @inheritdoc
   */
  lineSegments(t, i, e) {
    return this.pushEntity(
      new wt(
        t,
        i,
        e,
        this._subEntityTraits,
        this.styleContext
      )
    );
  }
  /**
   * @inheritdoc
   */
  area(t) {
    return this.pushEntity(
      new gt(t, this._subEntityTraits, this.styleContext)
    );
  }
  /**
   * @inheritdoc
   *
   * Compat for `@mlightcad/data-model` ≥1.15 (`AcGiRenderer.offsetRing`).
   * Used when this private working copy links OuroborosNo2/realdwg-web.
   */
  offsetRing(t, i) {
    const e = new nt();
    return e.add(
      new X(
        t.map((s) => ({ x: s.x, y: s.y })),
        !0
      )
    ), i.length > 0 && e.add(
      new X(
        i.map((s) => ({ x: s.x, y: s.y })),
        !0
      )
    ), this.area(e);
  }
  /**
   * @inheritdoc
   */
  mtext(t, i, e) {
    const s = this._fontMapping[i.font] ?? i.font, n = s !== i.font ? { ...i, font: s } : i;
    return this.pushEntity(
      new qt(
        t,
        n,
        this._subEntityTraits,
        this.styleContext
      )
    );
  }
  /**
   * @inheritdoc
   */
  shape(t, i, e) {
    const s = this._fontMapping[i.font] ?? i.font, n = s !== i.font ? { ...i, font: s } : i;
    return this.pushEntity(
      new ni(
        t,
        n,
        this._subEntityTraits,
        this.styleContext
      )
    );
  }
  /**
   * @inheritdoc
   */
  image(t, i) {
    const e = { ...this._subEntityTraits }, s = this.styleContext, n = H.fromBlob(t, i, e, s).then(
      (r) => this.pushEntity(r)
    );
    return this._pendingImages.push(n.then(() => {
    })), ri;
  }
  /**
   * Exports accumulated SVG markup. Awaits any pending raster images first.
   */
  async exportAsync() {
    return await Promise.all(this._pendingImages), this.export();
  }
  /**
   * Synchronous export. Raster images added via {@link image} may be missing
   * unless {@link exportAsync} is used.
   */
  export() {
    const t = [], i = new I();
    for (const f of this._entities) {
      const l = f.renderSvg();
      l && this.isUsableExportBox(f.box) && (t.push(l), i.union(f.box));
    }
    this._bbox = i;
    const e = t.join(`
`), s = this._bbox.isEmpty() ? 0 : Math.max(
      this._bbox.max.x - this._bbox.min.x,
      this._bbox.max.y - this._bbox.min.y
    ) * 0.02, n = this._bbox.isEmpty() ? {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    } : {
      x: this._bbox.min.x - s,
      y: -(this._bbox.max.y + s),
      width: this._bbox.max.x - this._bbox.min.x + s * 2,
      height: this._bbox.max.y - this._bbox.min.y + s * 2
    }, r = Math.max(n.width, 1), a = Math.max(n.height, 1), h = this.buildBackgroundRect(n);
    return Y.sanitizeExternalReferences(
      `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1"
  preserveAspectRatio="xMinYMin meet"
  viewBox="${n.x} ${n.y} ${n.width} ${n.height}"
  width="${r}" height="${a}">
${h}
  <g transform="matrix(1,0,0,-1,0,0)">
${e}
  </g>
</svg>`
    );
  }
  isUsableExportBox(t) {
    return t.isEmpty() ? !1 : [t.min.x, t.min.y, t.max.x, t.max.y].every((e) => Number.isFinite(e) && Math.abs(e) <= 1e7);
  }
  buildBackgroundRect(t) {
    const i = u.rgbToHex(this._currentBackgroundColor), e = Math.max(t.width, 1), s = Math.max(t.height, 1);
    return `  <rect x="${t.x}" y="${t.y}" width="${e}" height="${s}" fill="${i}"/>`;
  }
}
const ri = /* @__PURE__ */ new b();
class oi {
  /**
   * Converts the current CAD drawing to SVG format and initiates download.
   */
  async convert(t) {
    G.prepareExport();
    const i = t.doc.database.tables.blockTable.modelSpace.newIterator(), e = new G();
    this.configureRenderer(e, t);
    for (const r of i)
      r.worldDraw(e);
    const s = await e.exportAsync(), n = ht(
      t.doc.fileName || t.doc.docTitle,
      "svg"
    );
    this.createFileAndDownloadIt(s, n);
  }
  /**
   * Configures export renderer scales, colours, and font substitution.
   */
  configureRenderer(t, i) {
    const e = i.doc.database;
    t.ltscale = e.ltscale, t.celtscale = e.celtscale, t.showLineWeight = !!e.lwdisplay, t.setFontMapping(ct.instance.fontMapping);
    const s = i.view, n = (s == null ? void 0 : s.backgroundColor) ?? 16777215;
    t.currentBackgroundColor = n, t.changeForeground(n === 0 ? 16777215 : 0);
  }
  createFileAndDownloadIt(t, i) {
    const e = new Blob([t], {
      type: "image/svg+xml;charset=utf-8"
    }), s = URL.createObjectURL(e), n = document.createElement("a");
    n.href = s, n.download = i, document.body.appendChild(n), n.click(), document.body.removeChild(n), window.setTimeout(() => URL.revokeObjectURL(s), 6e4);
  }
}
class ai extends lt {
  /**
   * Renders the current drawing to SVG and downloads it in the browser.
   *
   * @param context - Application context for the active document
   */
  async execute(t) {
    await new oi().convert(t);
  }
}
const hi = "1.5.9", ci = {
  version: hi
};
class li {
  constructor() {
    this.name = "SvgPlugin", this.version = ci.version, this.description = "SVG export (csvg) command", this.registeredCommands = [];
  }
  /**
   * Registers the `csvg` system command.
   *
   * @param _context - Application context (unused)
   * @param commandManager - Command stack used to register the SVG export command
   */
  onLoad(t, i) {
    const e = ut.SYSTEMT_COMMAND_GROUP_NAME;
    i.addCommand(e, "csvg", "csvg", new ai()), this.registeredCommands.push({ group: e, name: "csvg" });
  }
  /**
   * Removes commands registered in {@link onLoad}.
   *
   * @param _context - Application context (unused)
   * @param commandManager - Command stack used to unregister the SVG export command
   */
  onUnload(t, i) {
    for (const e of this.registeredCommands)
      i.removeCmd(e.group, e.name);
    this.registeredCommands = [];
  }
}
async function di() {
  return new li();
}
export {
  ai as AcApConvertToSvgCmd,
  oi as AcApSvgConvertor,
  G as AcSvgRenderer,
  yi as SVG_PLUGIN_NAME,
  Si as SVG_PLUGIN_TRIGGERS,
  di as createSvgPlugin
};
