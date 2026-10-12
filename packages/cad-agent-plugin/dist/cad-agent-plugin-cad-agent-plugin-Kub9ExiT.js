import { ref as _t, onMounted as Dl, onUnmounted as jl, computed as Xe, shallowRef as Gd, defineComponent as Hd, watch as $r, openBlock as Te, createElementBlock as Se, normalizeClass as Zn, createElementVNode as J, toDisplayString as Me, unref as ue, createTextVNode as er, withDirectives as Un, vModelSelect as ts, vModelText as Pr, createCommentVNode as It, Fragment as rn, renderList as an, withKeys as Wd, withModifiers as Jd } from "vue";
import { AcApI18n as un, AcApDocManager as We, AcEdOpenMode as Kd, acapRunDatabaseEdit as Yd, AcApEntityPreviewConvertor as Xd, AcTrView2d as Qd, AcEdCommand as ep, AcEdCommandStack as tp } from "@mlightcad/cad-simple-viewer";
import { AcDbLine as np, AcDbCircle as rp, AcDbArc as ap, AcDbPolyline as ns, AcGePoint2d as Sn, AcDbMText as op, AcDbEllipse as sp, AcDbHatch as ip, AcDbDatabase as lp, HATCH_PATTERN_SOLID as rs, AcDbHatchPatternType as up, AcDbHatchStyle as cp, AcDbPoint as dp, AcDbRay as pp, AcDbXline as fp, AcDbSpline as mp, AcGePoint3d as Va, AcGeLoop2d as hp, AcGeLine2d as gp, AcGeTol as yp, accmYieldForPaint as as, log as vp } from "@mlightcad/data-model";
const _p = {
  tab: "Agent",
  title: "CAD Agent",
  settings: "Nastavení",
  clear: "Vymazat",
  close: "Zavřít",
  provider: "Poskytovatel",
  providerDeepseek: "DeepSeek",
  providerDeepseekVl: "DeepSeek VL (vizuální)",
  providerDeepseekVlHint: "Používá vizuální endpoint kompatibilní s OpenAI (výchozí: SiliconFlow). Pro vlastní vLLM nastavte Základní URL na svůj server, např. http://127.0.0.1:8000/v1.",
  providerOpenai: "OpenAI",
  providerAnthropic: "Anthropic",
  providerOpenaiCompatible: "Kompatibilní s OpenAI",
  baseUrl: "Základní URL",
  model: "Model",
  visionModels: "Vizuální modely",
  textModels: "Pouze textové modely",
  customModel: "Vlastní model…",
  customModelName: "Název vlastního modelu",
  modelSupportsVision: "Podporuje obrazový vstup",
  modelTextOnly: "Pouze text — přílohy obrázků zakázány",
  apiKey: "API klíč",
  saveSettings: "Uložit nastavení",
  emptyHint: "Popište, co se má nakreslit, nebo přiložte referenční obrázek (skica, snímek obrazovky, půdorys).",
  toolPrefix: "nástroj",
  inputPlaceholder: "Popište geometrii, kterou chcete vytvořit…",
  attachImage: "Přiložit obrázek",
  removeAttachment: "Odebrat",
  imageAlt: "Přiložený obrázek",
  errorTitle: "Něco se pokazilo",
  dismissError: "Zavřít",
  send: "Odeslat",
  stop: "Zastavit",
  working: "Pracuji…",
  agentMode: "Režim agenta",
  agentModeSimple: "Jednoduchý",
  agentModeHighInference: "Vysoká inference",
  agentModeSimpleHint: "Rychlý — bez ověření snímkem obrazovky po nakreslení.",
  agentModeHighInferenceHint: "Ověří výkres snímkem obrazovky + vizuálním modelem (až 5 kol). Vyžaduje vizuální model.",
  highInferenceRequiresVision: "Režim vysoké inference vyžaduje model s podporou obrazu.",
  verificationTitle: "Ověření výkresu",
  verifying: "Porovnávám snímek výkresu s vaším požadavkem a referenčními obrázky…",
  verificationPassed: "Ověření prošlo — výkres odpovídá požadavku.",
  verificationFailed: "Ověření selhalo — nalezené problémy:",
  verificationSkipped: "Ověření přeskočeno",
  verificationError: "Chyba ověření",
  verificationContinuing: "Pokračuji v optimalizaci výkresu…",
  verificationMaxAttempts: "Ověření neprošlo v rámci maximálního počtu pokusů.",
  referenceImages: "Referenční obrázek(y)",
  drawingScreenshot: "Snímek aktuálního výkresu",
  unsavedSettings: "Před odesíláním zpráv uložte nastavení.",
  missingApiKey: "Před odesíláním zpráv nastavte v nastavení API klíč."
}, zl = {
  tab: "Agent",
  title: "CAD Agent",
  settings: "Settings",
  clear: "Clear",
  close: "Close",
  provider: "Provider",
  providerDeepseek: "DeepSeek",
  providerDeepseekVl: "DeepSeek VL (vision)",
  providerDeepseekVlHint: "Uses an OpenAI-compatible vision endpoint (default: SiliconFlow). For self-hosted vLLM, set Base URL to your server, e.g. http://127.0.0.1:8000/v1.",
  providerOpenai: "OpenAI",
  providerAnthropic: "Anthropic",
  providerOpenaiCompatible: "OpenAI Compatible",
  baseUrl: "Base URL",
  model: "Model",
  visionModels: "Vision models",
  textModels: "Text-only models",
  customModel: "Custom model…",
  customModelName: "Custom model name",
  modelSupportsVision: "Supports image input",
  modelTextOnly: "Text only — image attachments disabled",
  apiKey: "API Key",
  saveSettings: "Save settings",
  emptyHint: "Describe what to draw, or attach a reference image (sketch, screenshot, floor plan).",
  toolPrefix: "tool",
  inputPlaceholder: "Describe the geometry to create…",
  attachImage: "Attach image",
  removeAttachment: "Remove",
  imageAlt: "Attached image",
  errorTitle: "Something went wrong",
  dismissError: "Dismiss",
  send: "Send",
  stop: "Stop",
  working: "Working…",
  agentMode: "Agent mode",
  agentModeSimple: "Simple",
  agentModeHighInference: "High inference",
  agentModeSimpleHint: "Fast — no screenshot verification after drawing.",
  agentModeHighInferenceHint: "Verifies the drawing with screenshot + vision model (up to 5 rounds). Requires a vision model.",
  highInferenceRequiresVision: "High inference mode requires a vision-capable model.",
  verificationTitle: "Drawing verification",
  verifying: "Comparing the drawing screenshot with your request and reference images…",
  verificationPassed: "Verification passed — the drawing matches the request.",
  verificationFailed: "Verification failed — issues found:",
  verificationSkipped: "Verification skipped",
  verificationError: "Verification error",
  verificationContinuing: "Continuing to optimize the drawing…",
  verificationMaxAttempts: "Verification did not pass within the maximum number of attempts.",
  referenceImages: "Reference image(s)",
  drawingScreenshot: "Current drawing screenshot",
  unsavedSettings: "Save settings before sending messages.",
  missingApiKey: "Configure an API key in settings before sending messages."
}, bp = {
  tab: "Ajan",
  title: "CAD Ajanı",
  settings: "Ayarlar",
  clear: "Temizle",
  close: "Kapat",
  provider: "Sağlayıcı",
  providerDeepseek: "DeepSeek",
  providerDeepseekVl: "DeepSeek VL (görsel)",
  providerDeepseekVlHint: "OpenAI uyumlu bir görsel uç nokta kullanır (varsayılan: SiliconFlow). Kendi barındırdığınız vLLM için Taban URL alanını sunucunuza ayarlayın, ör. http://127.0.0.1:8000/v1.",
  providerOpenai: "OpenAI",
  providerAnthropic: "Anthropic",
  providerOpenaiCompatible: "OpenAI Uyumlu",
  baseUrl: "Taban URL",
  model: "Model",
  visionModels: "Görsel modeller",
  textModels: "Yalnızca metin modelleri",
  customModel: "Özel model…",
  customModelName: "Özel model adı",
  modelSupportsVision: "Görsel girişi destekler",
  modelTextOnly: "Yalnızca metin — görsel ekleri devre dışı",
  apiKey: "API Anahtarı",
  saveSettings: "Ayarları kaydet",
  emptyHint: "Çizilecek şeyi tanımlayın veya bir referans görsel ekleyin (kroki, ekran görüntüsü, kat planı).",
  toolPrefix: "araç",
  inputPlaceholder: "Oluşturulacak geometriyi tanımlayın…",
  attachImage: "Görsel ekle",
  removeAttachment: "Kaldır",
  imageAlt: "Eklenen görsel",
  errorTitle: "Bir şeyler ters gitti",
  dismissError: "Kapat",
  send: "Gönder",
  stop: "Durdur",
  working: "Çalışıyor…",
  agentMode: "Ajan modu",
  agentModeSimple: "Basit",
  agentModeHighInference: "Yüksek akıl yürütme",
  agentModeSimpleHint: "Hızlı — çizimden sonra ekran görüntüsü doğrulaması yapılmaz.",
  agentModeHighInferenceHint: "Çizimden sonra ekran görüntüsü + görsel model ile doğrular (en fazla 5 tur). Görsel destekli model gerekir.",
  highInferenceRequiresVision: "Yüksek akıl yürütme modu görsel destekli bir model gerektirir.",
  verificationTitle: "Çizim doğrulaması",
  verifying: "Çizim ekran görüntüsü isteğiniz ve referans görsellerle karşılaştırılıyor…",
  verificationPassed: "Doğrulama başarılı — çizim isteğe uyuyor.",
  verificationFailed: "Doğrulama başarısız — bulunan sorunlar:",
  verificationSkipped: "Doğrulama atlandı",
  verificationError: "Doğrulama hatası",
  verificationContinuing: "Çizim optimize edilmeye devam ediliyor…",
  verificationMaxAttempts: "Maksimum doğrulama denemesi aşıldı, doğrulama geçilemedi.",
  referenceImages: "Referans görsel(ler)",
  drawingScreenshot: "Mevcut çizim ekran görüntüsü",
  unsavedSettings: "Mesaj göndermeden önce ayarları kaydedin.",
  missingApiKey: "Mesaj göndermeden önce ayarlardan bir API anahtarı yapılandırın."
}, wp = {
  tab: "智能助手",
  title: "CAD 智能助手",
  settings: "设置",
  clear: "清空",
  close: "关闭",
  provider: "服务商",
  providerDeepseek: "DeepSeek",
  providerDeepseekVl: "DeepSeek VL（视觉）",
  providerDeepseekVlHint: "使用 OpenAI 兼容的视觉接口（默认：SiliconFlow）。自托管 vLLM 时请将接口地址改为本地服务，例如 http://127.0.0.1:8000/v1。",
  providerOpenai: "OpenAI",
  providerAnthropic: "Anthropic",
  providerOpenaiCompatible: "OpenAI 兼容",
  baseUrl: "接口地址",
  model: "模型",
  visionModels: "视觉模型",
  textModels: "纯文本模型",
  customModel: "自定义模型…",
  customModelName: "自定义模型名称",
  modelSupportsVision: "支持图片输入",
  modelTextOnly: "仅文本 — 已禁用图片附件",
  apiKey: "API 密钥",
  saveSettings: "保存设置",
  emptyHint: "描述要绘制的内容，或附加参考图片（草图、截图、平面图等）。",
  toolPrefix: "工具",
  inputPlaceholder: "描述要创建的几何图形…",
  attachImage: "添加图片",
  removeAttachment: "移除",
  imageAlt: "附加图片",
  errorTitle: "请求出错",
  dismissError: "关闭",
  send: "发送",
  stop: "停止",
  working: "处理中…",
  agentMode: "Agent 模式",
  agentModeSimple: "简单模式",
  agentModeHighInference: "高推理模式",
  agentModeSimpleHint: "速度快 — 生成后不做截图验证。",
  agentModeHighInferenceHint: "生成后用截图 + 视觉模型验证（最多 5 轮）。需使用支持视觉的模型。",
  highInferenceRequiresVision: "高推理模式需要使用支持视觉的模型。",
  verificationTitle: "图纸验证",
  verifying: "正在将图纸截图与您的需求和参考图进行比对…",
  verificationPassed: "验证通过 — 图纸符合需求。",
  verificationFailed: "验证未通过 — 发现以下问题：",
  verificationSkipped: "已跳过验证",
  verificationError: "验证出错",
  verificationContinuing: "继续优化图纸…",
  verificationMaxAttempts: "已达到最大验证次数，仍未通过验证。",
  referenceImages: "参考图片",
  drawingScreenshot: "当前图纸截图",
  unsavedSettings: "请先保存设置后再发送消息。",
  missingApiKey: "请先在设置中配置 API Key 后再发送消息。"
}, xp = "main.toolPalette.agent", kp = {
  en: zl,
  zh: wp,
  tr: bp,
  cs: _p
};
let os = !1;
function cn(e) {
  return {
    main: {
      toolPalette: {
        agent: kp[e]
      }
    }
  };
}
function Ip() {
  os || (un.mergeLocaleMessage("en", cn("en")), un.mergeLocaleMessage("zh", cn("zh")), un.mergeLocaleMessage("tr", cn("tr")), un.mergeLocaleMessage("cs", cn("cs")), os = !0);
}
function VT(e) {
  Ip(), e("en", cn("en")), e("zh", cn("zh")), e("tr", cn("tr")), e("cs", cn("cs"));
}
function pt(e) {
  return un.t(`${xp}.${e}`, { fallback: e });
}
function Tp() {
  return Object.fromEntries(
    Object.keys(zl).map((e) => [e, pt(e)])
  );
}
function Sp() {
  const e = _t(0), t = () => {
    e.value++;
  };
  return Dl(() => {
    un.events.localeChanged.addEventListener(t);
  }), jl(() => {
    un.events.localeChanged.removeEventListener(t);
  }), { labels: Xe(() => (e.value, Tp())), t: (a) => (e.value, pt(a)) };
}
const Zl = "cad-agent-plugin.agent-mode", Ep = "high-inference";
function Cp() {
  try {
    const e = localStorage.getItem(Zl);
    if (e === "simple" || e === "high-inference")
      return e;
  } catch {
  }
  return Ep;
}
function Ap(e) {
  localStorage.setItem(Zl, e);
}
const Op = 1, Ul = "cad-agent-plugin-api-key-v1", Fa = 12, Ba = `enc:v${Op}:`;
function Rp() {
  var t;
  return `${typeof ((t = globalThis.location) == null ? void 0 : t.origin) == "string" ? globalThis.location.origin : "file://"}:${Ul}`;
}
async function ql() {
  const e = new TextEncoder(), t = await crypto.subtle.importKey(
    "raw",
    e.encode(Rp()),
    "PBKDF2",
    !1,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: e.encode(Ul),
      iterations: 1e5,
      hash: "SHA-256"
    },
    t,
    { name: "AES-GCM", length: 256 },
    !1,
    ["encrypt", "decrypt"]
  );
}
function Mp(e) {
  let t = "";
  for (const n of e)
    t += String.fromCharCode(n);
  return btoa(t);
}
function Np(e) {
  const t = atob(e), n = new Uint8Array(t.length);
  for (let r = 0; r < t.length; r++)
    n[r] = t.charCodeAt(r);
  return n;
}
async function $p(e) {
  if (!e)
    return "";
  const t = await ql(), n = crypto.getRandomValues(new Uint8Array(Fa)), r = new TextEncoder().encode(e), a = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: n },
    t,
    r
  ), o = new Uint8Array(n.length + a.byteLength);
  return o.set(n, 0), o.set(new Uint8Array(a), n.length), `${Ba}${Mp(o)}`;
}
async function Pp(e) {
  if (!e)
    return "";
  if (!e.startsWith(Ba))
    return e;
  try {
    const t = await ql(), n = Np(
      e.slice(Ba.length)
    ), r = n.slice(0, Fa), a = n.slice(Fa), o = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: r },
      t,
      a
    );
    return new TextDecoder().decode(o);
  } catch {
    return "";
  }
}
const Ll = "cad-agent-plugin.llm-settings", Vl = {
  openai: {
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini"
  },
  anthropic: {
    baseUrl: "https://api.anthropic.com/v1",
    model: "claude-3-5-haiku-latest"
  },
  "openai-compatible": {
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini"
  },
  deepseek: {
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-v4-flash"
  },
  "deepseek-vl": {
    baseUrl: "https://api.siliconflow.cn/v1",
    model: "deepseek-vl2"
  }
}, wa = {
  provider: "openai-compatible",
  apiKey: "",
  ...Vl["openai-compatible"]
};
function Dp(e) {
  return { ...Vl[e] };
}
async function jp(e) {
  return e.apiKeyEnc ? Pp(e.apiKeyEnc) : typeof e.apiKey == "string" ? e.apiKey : "";
}
async function zp() {
  try {
    const e = localStorage.getItem(Ll);
    if (!e) return { ...wa };
    const t = JSON.parse(e), n = await jp(t);
    return {
      ...wa,
      ...t,
      apiKey: n
    };
  } catch {
    return { ...wa };
  }
}
async function ss(e) {
  const t = e.apiKey ? await $p(e.apiKey) : "", n = {
    provider: e.provider,
    baseUrl: e.baseUrl,
    model: e.model,
    apiKeyEnc: t
  };
  localStorage.setItem(Ll, JSON.stringify(n));
}
const or = "__custom__", Fl = {
  openai: [
    {
      value: "gpt-4o",
      labelEn: "GPT-4o",
      labelZh: "GPT-4o",
      supportsVision: !0
    },
    {
      value: "gpt-4o-mini",
      labelEn: "GPT-4o Mini",
      labelZh: "GPT-4o Mini",
      supportsVision: !0
    },
    {
      value: "gpt-4-turbo",
      labelEn: "GPT-4 Turbo",
      labelZh: "GPT-4 Turbo",
      supportsVision: !0
    },
    {
      value: "gpt-3.5-turbo",
      labelEn: "GPT-3.5 Turbo",
      labelZh: "GPT-3.5 Turbo",
      supportsVision: !1
    }
  ],
  anthropic: [
    {
      value: "claude-3-5-sonnet-latest",
      labelEn: "Claude 3.5 Sonnet",
      labelZh: "Claude 3.5 Sonnet",
      supportsVision: !0
    },
    {
      value: "claude-3-5-haiku-latest",
      labelEn: "Claude 3.5 Haiku",
      labelZh: "Claude 3.5 Haiku",
      supportsVision: !0
    },
    {
      value: "claude-3-opus-latest",
      labelEn: "Claude 3 Opus",
      labelZh: "Claude 3 Opus",
      supportsVision: !0
    }
  ],
  deepseek: [
    {
      value: "deepseek-v4-flash",
      labelEn: "DeepSeek V4 Flash",
      labelZh: "DeepSeek V4 Flash",
      supportsVision: !1
    },
    {
      value: "deepseek-v4-pro",
      labelEn: "DeepSeek V4 Pro",
      labelZh: "DeepSeek V4 Pro",
      supportsVision: !1
    },
    {
      value: "deepseek-chat",
      labelEn: "DeepSeek Chat (legacy)",
      labelZh: "DeepSeek Chat（旧版别名）",
      supportsVision: !1
    },
    {
      value: "deepseek-reasoner",
      labelEn: "DeepSeek Reasoner (legacy)",
      labelZh: "DeepSeek Reasoner（旧版别名）",
      supportsVision: !1
    }
  ],
  "deepseek-vl": [
    {
      value: "deepseek-vl2",
      labelEn: "DeepSeek VL2",
      labelZh: "DeepSeek VL2",
      supportsVision: !0
    },
    {
      value: "deepseek-ai/deepseek-vl2-small",
      labelEn: "DeepSeek VL2 Small",
      labelZh: "DeepSeek VL2 Small",
      supportsVision: !0
    },
    {
      value: "deepseek-ai/deepseek-vl2-tiny",
      labelEn: "DeepSeek VL2 Tiny",
      labelZh: "DeepSeek VL2 Tiny",
      supportsVision: !0
    },
    {
      value: "deepseek-ai/deepseek-vl2",
      labelEn: "DeepSeek VL2 (HuggingFace id)",
      labelZh: "DeepSeek VL2（HuggingFace 路径）",
      supportsVision: !0
    }
  ],
  "openai-compatible": [
    {
      value: "gpt-4o-mini",
      labelEn: "GPT-4o Mini",
      labelZh: "GPT-4o Mini",
      supportsVision: !0
    },
    {
      value: "gpt-4o",
      labelEn: "GPT-4o",
      labelZh: "GPT-4o",
      supportsVision: !0
    },
    {
      value: "gpt-3.5-turbo",
      labelEn: "GPT-3.5 Turbo",
      labelZh: "GPT-3.5 Turbo",
      supportsVision: !1
    }
  ]
}, Zp = [
  /gpt-4o/i,
  /gpt-4-turbo/i,
  /gpt-4-vision/i,
  /claude-3/i,
  /claude-sonnet-4/i,
  /claude-opus-4/i,
  /claude-haiku-4/i,
  /gemini/i,
  /qwen.*vl/i,
  /deepseek-vl/i,
  /glm-4v/i,
  /llava/i,
  /pixtral/i
];
function Bl(e, t) {
  return Fl[e].find((n) => n.value === t);
}
function Up(e, t) {
  const n = Bl(e, t);
  return n ? n.supportsVision : Zp.some((r) => r.test(t));
}
function tr(e, t) {
  return Bl(e, t) ? t : or;
}
function Dr(e, t) {
  return Fl[e].filter(
    (n) => n.supportsVision === t
  );
}
function qp(e, t) {
  return e.provider === t.provider && e.baseUrl === t.baseUrl && e.model === t.model && e.apiKey === t.apiKey;
}
var Gl = "vercel.ai.error", Lp = Symbol.for(Gl), is, ls, de = class Hl extends (ls = Error, is = Lp, ls) {
  /**
   * Creates an AI SDK Error.
   *
   * @param {Object} params - The parameters for creating the error.
   * @param {string} params.name - The name of the error.
   * @param {string} params.message - The error message.
   * @param {unknown} [params.cause] - The underlying cause of the error.
   */
  constructor({
    name: t,
    message: n,
    cause: r
  }) {
    super(n), this[is] = !0, this.name = t, this.cause = r;
  }
  /**
   * Checks if the given error is an AI SDK Error.
   * @param {unknown} error - The error to check.
   * @returns {boolean} True if the error is an AI SDK Error, false otherwise.
   */
  static isInstance(t) {
    return Hl.hasMarker(t, Gl);
  }
  static hasMarker(t, n) {
    const r = Symbol.for(n);
    return t != null && typeof t == "object" && r in t && typeof t[r] == "boolean" && t[r] === !0;
  }
}, Wl = "AI_APICallError", Jl = `vercel.ai.error.${Wl}`, Vp = Symbol.for(Jl), us, cs, tt = class extends (cs = de, us = Vp, cs) {
  constructor({
    message: e,
    url: t,
    requestBodyValues: n,
    statusCode: r,
    responseHeaders: a,
    responseBody: o,
    cause: s,
    isRetryable: i = r != null && (r === 408 || // request timeout
    r === 409 || // conflict
    r === 429 || // too many requests
    r >= 500),
    // server error
    data: u
  }) {
    super({ name: Wl, message: e, cause: s }), this[us] = !0, this.url = t, this.requestBodyValues = n, this.statusCode = r, this.responseHeaders = a, this.responseBody = o, this.isRetryable = i, this.data = u;
  }
  static isInstance(e) {
    return de.hasMarker(e, Jl);
  }
}, Kl = "AI_EmptyResponseBodyError", Yl = `vercel.ai.error.${Kl}`, Fp = Symbol.for(Yl), ds, ps, Bp = class extends (ps = de, ds = Fp, ps) {
  // used in isInstance
  constructor({ message: e = "Empty response body" } = {}) {
    super({ name: Kl, message: e }), this[ds] = !0;
  }
  static isInstance(e) {
    return de.hasMarker(e, Yl);
  }
};
function xr(e) {
  return e == null ? "unknown error" : typeof e == "string" ? e : e instanceof Error ? e.message : JSON.stringify(e);
}
var Xl = "AI_InvalidArgumentError", Ql = `vercel.ai.error.${Xl}`, Gp = Symbol.for(Ql), fs, ms, eu = class extends (ms = de, fs = Gp, ms) {
  constructor({
    message: t,
    cause: n,
    argument: r
  }) {
    super({ name: Xl, message: t, cause: n }), this[fs] = !0, this.argument = r;
  }
  static isInstance(t) {
    return de.hasMarker(t, Ql);
  }
}, tu = "AI_InvalidPromptError", nu = `vercel.ai.error.${tu}`, Hp = Symbol.for(nu), hs, gs, sn = class extends (gs = de, hs = Hp, gs) {
  constructor({
    prompt: e,
    message: t,
    cause: n
  }) {
    super({ name: tu, message: `Invalid prompt: ${t}`, cause: n }), this[hs] = !0, this.prompt = e;
  }
  static isInstance(e) {
    return de.hasMarker(e, nu);
  }
}, ru = "AI_InvalidResponseDataError", au = `vercel.ai.error.${ru}`, Wp = Symbol.for(au), ys, vs, xa = class extends (vs = de, ys = Wp, vs) {
  constructor({
    data: e,
    message: t = `Invalid response data: ${JSON.stringify(e)}.`
  }) {
    super({ name: ru, message: t }), this[ys] = !0, this.data = e;
  }
  static isInstance(e) {
    return de.hasMarker(e, au);
  }
}, ou = "AI_JSONParseError", su = `vercel.ai.error.${ou}`, Jp = Symbol.for(su), _s, bs, pr = class extends (bs = de, _s = Jp, bs) {
  constructor({ text: e, cause: t }) {
    super({
      name: ou,
      message: `JSON parsing failed: Text: ${e}.
Error message: ${xr(t)}`,
      cause: t
    }), this[_s] = !0, this.text = e;
  }
  static isInstance(e) {
    return de.hasMarker(e, su);
  }
}, iu = "AI_LoadAPIKeyError", lu = `vercel.ai.error.${iu}`, Kp = Symbol.for(lu), ws, xs, jr = class extends (xs = de, ws = Kp, xs) {
  // used in isInstance
  constructor({ message: e }) {
    super({ name: iu, message: e }), this[ws] = !0;
  }
  static isInstance(e) {
    return de.hasMarker(e, lu);
  }
}, uu = "AI_NoSuchModelError", cu = `vercel.ai.error.${uu}`, Yp = Symbol.for(cu), ks, Is, Ts = class extends (Is = de, ks = Yp, Is) {
  constructor({
    errorName: e = uu,
    modelId: t,
    modelType: n,
    message: r = `No such ${n}: ${t}`
  }) {
    super({ name: e, message: r }), this[ks] = !0, this.modelId = t, this.modelType = n;
  }
  static isInstance(e) {
    return de.hasMarker(e, cu);
  }
}, du = "AI_TooManyEmbeddingValuesForCallError", pu = `vercel.ai.error.${du}`, Xp = Symbol.for(pu), Ss, Es, Qp = class extends (Es = de, Ss = Xp, Es) {
  constructor(e) {
    super({
      name: du,
      message: `Too many values for a single embedding call. The ${e.provider} model "${e.modelId}" can only embed up to ${e.maxEmbeddingsPerCall} values per call, but ${e.values.length} values were provided.`
    }), this[Ss] = !0, this.provider = e.provider, this.modelId = e.modelId, this.maxEmbeddingsPerCall = e.maxEmbeddingsPerCall, this.values = e.values;
  }
  static isInstance(e) {
    return de.hasMarker(e, pu);
  }
}, fu = "AI_TypeValidationError", mu = `vercel.ai.error.${fu}`, ef = Symbol.for(mu), Cs, As, bt = class Ga extends (As = de, Cs = ef, As) {
  constructor({ value: t, cause: n }) {
    super({
      name: fu,
      message: `Type validation failed: Value: ${JSON.stringify(t)}.
Error message: ${xr(n)}`,
      cause: n
    }), this[Cs] = !0, this.value = t;
  }
  static isInstance(t) {
    return de.hasMarker(t, mu);
  }
  /**
   * Wraps an error into a TypeValidationError.
   * If the cause is already a TypeValidationError with the same value, it returns the cause.
   * Otherwise, it creates a new TypeValidationError.
   *
   * @param {Object} params - The parameters for wrapping the error.
   * @param {unknown} params.value - The value that failed validation.
   * @param {unknown} params.cause - The original error or cause of the validation failure.
   * @returns {TypeValidationError} A TypeValidationError instance.
   */
  static wrap({
    value: t,
    cause: n
  }) {
    return Ga.isInstance(n) && n.value === t ? n : new Ga({ value: t, cause: n });
  }
}, hu = "AI_UnsupportedFunctionalityError", gu = `vercel.ai.error.${hu}`, tf = Symbol.for(gu), Os, Rs, lt = class extends (Rs = de, Os = tf, Rs) {
  constructor({
    functionality: e,
    message: t = `'${e}' functionality not supported.`
  }) {
    super({ name: hu, message: t }), this[Os] = !0, this.functionality = e;
  }
  static isInstance(e) {
    return de.hasMarker(e, gu);
  }
};
function Hr(e) {
  return e === null || typeof e == "string" || typeof e == "number" || typeof e == "boolean" ? !0 : Array.isArray(e) ? e.every(Hr) : typeof e == "object" ? Object.entries(e).every(
    ([t, n]) => typeof t == "string" && Hr(n)
  ) : !1;
}
function Ms(e) {
  return Array.isArray(e) && e.every(Hr);
}
function Wr(e) {
  return e != null && typeof e == "object" && Object.entries(e).every(
    ([t, n]) => typeof t == "string" && Hr(n)
  );
}
class ka extends Error {
  constructor(t, n) {
    super(t), this.name = "ParseError", this.type = n.type, this.field = n.field, this.value = n.value, this.line = n.line;
  }
}
const Ns = 10, nf = 13, In = 32;
function Ia(e) {
}
function rf(e) {
  if (typeof e == "function")
    throw new TypeError(
      "`config` must be an object, got a function instead. Did you mean `createParser({onEvent: fn})`?"
    );
  const { onEvent: t = Ia, onError: n = Ia, onRetry: r = Ia, onComment: a, maxBufferSize: o } = e, s = [];
  let i = 0, u = !0, c, f = "", p = 0, v, g = !1;
  function w(I) {
    if (g)
      throw new Error(
        "Cannot feed parser: it was terminated after exceeding the configured max buffer size. Call `reset()` to resume parsing."
      );
    if (u && (u = !1, I.charCodeAt(0) === 239 && I.charCodeAt(1) === 187 && I.charCodeAt(2) === 191 && (I = I.slice(3))), s.length === 0) {
      const O = T(I);
      O !== "" && (s.push(O), i = O.length), E();
      return;
    }
    if (I.indexOf(`
`) === -1 && I.indexOf("\r") === -1) {
      s.push(I), i += I.length, E();
      return;
    }
    s.push(I);
    const C = s.join("");
    s.length = 0, i = 0;
    const y = T(C);
    y !== "" && (s.push(y), i = y.length), E();
  }
  function E() {
    o !== void 0 && (i + f.length <= o || (g = !0, s.length = 0, i = 0, c = void 0, f = "", p = 0, v = void 0, n(
      new ka(`Buffered data exceeded max buffer size of ${o} characters`, {
        type: "max-buffer-size-exceeded"
      })
    )));
  }
  function T(I) {
    let C = 0;
    if (I.indexOf("\r") === -1) {
      let y = I.indexOf(`
`, C);
      for (; y !== -1; ) {
        if (C === y) {
          p > 0 && t({ id: c, event: v, data: f }), c = void 0, f = "", p = 0, v = void 0, C = y + 1, y = I.indexOf(`
`, C);
          continue;
        }
        const O = I.charCodeAt(C);
        if ($s(I, C, O)) {
          const N = I.charCodeAt(C + 5) === In ? C + 6 : C + 5, z = I.slice(N, y);
          if (p === 0 && I.charCodeAt(y + 1) === Ns) {
            t({ id: c, event: v, data: z }), c = void 0, f = "", v = void 0, C = y + 2, y = I.indexOf(`
`, C);
            continue;
          }
          f = p === 0 ? z : `${f}
${z}`, p++;
        } else Ps(I, C, O) ? v = I.slice(
          I.charCodeAt(C + 6) === In ? C + 7 : C + 6,
          y
        ) || void 0 : h(I, C, y);
        C = y + 1, y = I.indexOf(`
`, C);
      }
      return I.slice(C);
    }
    for (; C < I.length; ) {
      const y = I.indexOf("\r", C), O = I.indexOf(`
`, C);
      let N = -1;
      if (y !== -1 && O !== -1 ? N = y < O ? y : O : y !== -1 ? y === I.length - 1 ? N = -1 : N = y : O !== -1 && (N = O), N === -1)
        break;
      h(I, C, N), C = N + 1, I.charCodeAt(C - 1) === nf && I.charCodeAt(C) === Ns && C++;
    }
    return I.slice(C);
  }
  function h(I, C, y) {
    if (C === y) {
      k();
      return;
    }
    const O = I.charCodeAt(C);
    if ($s(I, C, O)) {
      const U = I.charCodeAt(C + 5) === In ? C + 6 : C + 5, B = I.slice(U, y);
      f = p === 0 ? B : `${f}
${B}`, p++;
      return;
    }
    if (Ps(I, C, O)) {
      v = I.slice(I.charCodeAt(C + 6) === In ? C + 7 : C + 6, y) || void 0;
      return;
    }
    if (O === 105 && I.charCodeAt(C + 1) === 100 && I.charCodeAt(C + 2) === 58) {
      const U = I.slice(I.charCodeAt(C + 3) === In ? C + 4 : C + 3, y);
      c = U.includes("\0") ? void 0 : U;
      return;
    }
    if (O === 58) {
      if (a) {
        const U = I.slice(C, y);
        a(U.slice(I.charCodeAt(C + 1) === In ? 2 : 1));
      }
      return;
    }
    const N = I.slice(C, y), z = N.indexOf(":");
    if (z === -1) {
      b(N, "", N);
      return;
    }
    const Z = N.slice(0, z), te = N.charCodeAt(z + 1) === In ? 2 : 1, P = N.slice(z + te);
    b(Z, P, N);
  }
  function b(I, C, y) {
    switch (I) {
      case "event":
        v = C || void 0;
        break;
      case "data":
        f = p === 0 ? C : `${f}
${C}`, p++;
        break;
      case "id":
        c = C.includes("\0") ? void 0 : C;
        break;
      case "retry":
        /^\d+$/.test(C) ? r(parseInt(C, 10)) : n(
          new ka(`Invalid \`retry\` value: "${C}"`, {
            type: "invalid-retry",
            value: C,
            line: y
          })
        );
        break;
      default:
        n(
          new ka(
            `Unknown field "${I.length > 20 ? `${I.slice(0, 20)}…` : I}"`,
            { type: "unknown-field", field: I, value: C, line: y }
          )
        );
        break;
    }
  }
  function k() {
    p > 0 && t({
      id: c,
      event: v,
      data: f
    }), c = void 0, f = "", p = 0, v = void 0;
  }
  function x(I = {}) {
    if (I.consume && s.length > 0) {
      const C = s.join("");
      h(C, 0, C.length);
    }
    u = !0, c = void 0, f = "", p = 0, v = void 0, s.length = 0, i = 0, g = !1;
  }
  return { feed: w, reset: x };
}
function $s(e, t, n) {
  return n === 100 && e.charCodeAt(t + 1) === 97 && e.charCodeAt(t + 2) === 116 && e.charCodeAt(t + 3) === 97 && e.charCodeAt(t + 4) === 58;
}
function Ps(e, t, n) {
  return n === 101 && e.charCodeAt(t + 1) === 118 && e.charCodeAt(t + 2) === 101 && e.charCodeAt(t + 3) === 110 && e.charCodeAt(t + 4) === 116 && e.charCodeAt(t + 5) === 58;
}
class af extends TransformStream {
  constructor({ onError: t, onRetry: n, onComment: r, maxBufferSize: a } = {}) {
    let o;
    super({
      start(s) {
        o = rf({
          onEvent: (i) => {
            s.enqueue(i);
          },
          onError(i) {
            typeof t == "function" && t(i), (t === "terminate" || i.type === "max-buffer-size-exceeded") && s.error(i);
          },
          onRetry: n,
          onComment: r,
          maxBufferSize: a
        });
      },
      transform(s) {
        o.feed(s);
      }
    });
  }
}
function M(e, t, n) {
  function r(i, u) {
    var c;
    Object.defineProperty(i, "_zod", {
      value: i._zod ?? {},
      enumerable: !1
    }), (c = i._zod).traits ?? (c.traits = /* @__PURE__ */ new Set()), i._zod.traits.add(e), t(i, u);
    for (const f in s.prototype)
      f in i || Object.defineProperty(i, f, { value: s.prototype[f].bind(i) });
    i._zod.constr = s, i._zod.def = u;
  }
  const a = (n == null ? void 0 : n.Parent) ?? Object;
  class o extends a {
  }
  Object.defineProperty(o, "name", { value: e });
  function s(i) {
    var u;
    const c = n != null && n.Parent ? new o() : this;
    r(c, i), (u = c._zod).deferred ?? (u.deferred = []);
    for (const f of c._zod.deferred)
      f();
    return c;
  }
  return Object.defineProperty(s, "init", { value: r }), Object.defineProperty(s, Symbol.hasInstance, {
    value: (i) => {
      var u, c;
      return n != null && n.Parent && i instanceof n.Parent ? !0 : (c = (u = i == null ? void 0 : i._zod) == null ? void 0 : u.traits) == null ? void 0 : c.has(e);
    }
  }), Object.defineProperty(s, "name", { value: e }), s;
}
class fr extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
const yu = {};
function gn(e) {
  return yu;
}
function vu(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, a]) => t.indexOf(+r) === -1).map(([r, a]) => a);
}
function of(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function mo(e) {
  return {
    get value() {
      {
        const t = e();
        return Object.defineProperty(this, "value", { value: t }), t;
      }
    }
  };
}
function ho(e) {
  return e == null;
}
function go(e) {
  const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function sf(e, t) {
  const n = (e.toString().split(".")[1] || "").length, r = (t.toString().split(".")[1] || "").length, a = n > r ? n : r, o = Number.parseInt(e.toFixed(a).replace(".", "")), s = Number.parseInt(t.toFixed(a).replace(".", ""));
  return o % s / 10 ** a;
}
function Pe(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      {
        const r = n();
        return e[t] = r, r;
      }
    },
    set(r) {
      Object.defineProperty(e, t, {
        value: r
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function kr(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function nr(e) {
  return JSON.stringify(e);
}
const _u = Error.captureStackTrace ? Error.captureStackTrace : (...e) => {
};
function Jr(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const lf = mo(() => {
  var e;
  if (typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) != null && e.includes("Cloudflare")))
    return !1;
  try {
    const t = Function;
    return new t(""), !0;
  } catch {
    return !1;
  }
});
function Kr(e) {
  if (Jr(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0)
    return !0;
  const n = t.prototype;
  return !(Jr(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
const uf = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Ir(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function $n(e, t, n) {
  const r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n != null && n.parent) && (r._zod.parent = e), r;
}
function K(e) {
  const t = e;
  if (!t)
    return {};
  if (typeof t == "string")
    return { error: () => t };
  if ((t == null ? void 0 : t.message) !== void 0) {
    if ((t == null ? void 0 : t.error) !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t;
}
function cf(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
const df = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pf(e, t) {
  const n = {}, r = e._zod.def;
  for (const a in t) {
    if (!(a in r.shape))
      throw new Error(`Unrecognized key: "${a}"`);
    t[a] && (n[a] = r.shape[a]);
  }
  return $n(e, {
    ...e._zod.def,
    shape: n,
    checks: []
  });
}
function ff(e, t) {
  const n = { ...e._zod.def.shape }, r = e._zod.def;
  for (const a in t) {
    if (!(a in r.shape))
      throw new Error(`Unrecognized key: "${a}"`);
    t[a] && delete n[a];
  }
  return $n(e, {
    ...e._zod.def,
    shape: n,
    checks: []
  });
}
function mf(e, t) {
  if (!Kr(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = {
    ...e._zod.def,
    get shape() {
      const r = { ...e._zod.def.shape, ...t };
      return kr(this, "shape", r), r;
    },
    checks: []
    // delete existing checks
  };
  return $n(e, n);
}
function hf(e, t) {
  return $n(e, {
    ...e._zod.def,
    get shape() {
      const n = { ...e._zod.def.shape, ...t._zod.def.shape };
      return kr(this, "shape", n), n;
    },
    catchall: t._zod.def.catchall,
    checks: []
    // delete existing checks
  });
}
function gf(e, t, n) {
  const r = t._zod.def.shape, a = { ...r };
  if (n)
    for (const o in n) {
      if (!(o in r))
        throw new Error(`Unrecognized key: "${o}"`);
      n[o] && (a[o] = e ? new e({
        type: "optional",
        innerType: r[o]
      }) : r[o]);
    }
  else
    for (const o in r)
      a[o] = e ? new e({
        type: "optional",
        innerType: r[o]
      }) : r[o];
  return $n(t, {
    ...t._zod.def,
    shape: a,
    checks: []
  });
}
function yf(e, t, n) {
  const r = t._zod.def.shape, a = { ...r };
  if (n)
    for (const o in n) {
      if (!(o in a))
        throw new Error(`Unrecognized key: "${o}"`);
      n[o] && (a[o] = new e({
        type: "nonoptional",
        innerType: r[o]
      }));
    }
  else
    for (const o in r)
      a[o] = new e({
        type: "nonoptional",
        innerType: r[o]
      });
  return $n(t, {
    ...t._zod.def,
    shape: a,
    // optional: [],
    checks: []
  });
}
function ur(e, t = 0) {
  var n;
  for (let r = t; r < e.issues.length; r++)
    if (((n = e.issues[r]) == null ? void 0 : n.continue) !== !0)
      return !0;
  return !1;
}
function dn(e, t) {
  return t.map((n) => {
    var r;
    return (r = n).path ?? (r.path = []), n.path.unshift(e), n;
  });
}
function zr(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.message;
}
function yn(e, t, n) {
  var a, o, s, i, u, c;
  const r = { ...e, path: e.path ?? [] };
  if (!e.message) {
    const f = zr((s = (o = (a = e.inst) == null ? void 0 : a._zod.def) == null ? void 0 : o.error) == null ? void 0 : s.call(o, e)) ?? zr((i = t == null ? void 0 : t.error) == null ? void 0 : i.call(t, e)) ?? zr((u = n.customError) == null ? void 0 : u.call(n, e)) ?? zr((c = n.localeError) == null ? void 0 : c.call(n, e)) ?? "Invalid input";
    r.message = f;
  }
  return delete r.inst, delete r.continue, t != null && t.reportInput || delete r.input, r;
}
function yo(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function mr(...e) {
  const [t, n, r] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: r
  } : { ...t };
}
const bu = (e, t) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: t,
    enumerable: !1
  }), Object.defineProperty(e, "message", {
    get() {
      return JSON.stringify(t, of, 2);
    },
    enumerable: !0
    // configurable: false,
  }), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, wu = M("$ZodError", bu), xu = M("$ZodError", bu, { Parent: Error });
function vf(e, t = (n) => n.message) {
  const n = {}, r = [];
  for (const a of e.issues)
    a.path.length > 0 ? (n[a.path[0]] = n[a.path[0]] || [], n[a.path[0]].push(t(a))) : r.push(t(a));
  return { formErrors: r, fieldErrors: n };
}
function _f(e, t) {
  const n = t || function(o) {
    return o.message;
  }, r = { _errors: [] }, a = (o) => {
    for (const s of o.issues)
      if (s.code === "invalid_union" && s.errors.length)
        s.errors.map((i) => a({ issues: i }));
      else if (s.code === "invalid_key")
        a({ issues: s.issues });
      else if (s.code === "invalid_element")
        a({ issues: s.issues });
      else if (s.path.length === 0)
        r._errors.push(n(s));
      else {
        let i = r, u = 0;
        for (; u < s.path.length; ) {
          const c = s.path[u];
          u === s.path.length - 1 ? (i[c] = i[c] || { _errors: [] }, i[c]._errors.push(n(s))) : i[c] = i[c] || { _errors: [] }, i = i[c], u++;
        }
      }
  };
  return a(e), r;
}
const bf = (e) => (t, n, r, a) => {
  const o = r ? Object.assign(r, { async: !1 }) : { async: !1 }, s = t._zod.run({ value: n, issues: [] }, o);
  if (s instanceof Promise)
    throw new fr();
  if (s.issues.length) {
    const i = new ((a == null ? void 0 : a.Err) ?? e)(s.issues.map((u) => yn(u, o, gn())));
    throw _u(i, a == null ? void 0 : a.callee), i;
  }
  return s.value;
}, wf = (e) => async (t, n, r, a) => {
  const o = r ? Object.assign(r, { async: !0 }) : { async: !0 };
  let s = t._zod.run({ value: n, issues: [] }, o);
  if (s instanceof Promise && (s = await s), s.issues.length) {
    const i = new ((a == null ? void 0 : a.Err) ?? e)(s.issues.map((u) => yn(u, o, gn())));
    throw _u(i, a == null ? void 0 : a.callee), i;
  }
  return s.value;
}, ku = (e) => (t, n, r) => {
  const a = r ? { ...r, async: !1 } : { async: !1 }, o = t._zod.run({ value: n, issues: [] }, a);
  if (o instanceof Promise)
    throw new fr();
  return o.issues.length ? {
    success: !1,
    error: new (e ?? wu)(o.issues.map((s) => yn(s, a, gn())))
  } : { success: !0, data: o.value };
}, xf = /* @__PURE__ */ ku(xu), Iu = (e) => async (t, n, r) => {
  const a = r ? Object.assign(r, { async: !0 }) : { async: !0 };
  let o = t._zod.run({ value: n, issues: [] }, a);
  return o instanceof Promise && (o = await o), o.issues.length ? {
    success: !1,
    error: new e(o.issues.map((s) => yn(s, a, gn())))
  } : { success: !0, data: o.value };
}, kf = /* @__PURE__ */ Iu(xu), If = /^[cC][^\s-]{8,}$/, Tf = /^[0-9a-z]+$/, Sf = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, Ef = /^[0-9a-vA-V]{20}$/, Cf = /^[A-Za-z0-9]{27}$/, Af = /^[a-zA-Z0-9_-]{21}$/, Of = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Rf = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Ds = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/, Mf = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Nf = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function $f() {
  return new RegExp(Nf, "u");
}
const Pf = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Df = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/, jf = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, zf = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Zf = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Tu = /^[A-Za-z0-9_-]*$/, Uf = /^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/, qf = /^\+(?:[0-9]){6,14}[0-9]$/, Su = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", Lf = /* @__PURE__ */ new RegExp(`^${Su}$`);
function Eu(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Vf(e) {
  return new RegExp(`^${Eu(e)}$`);
}
function Ff(e) {
  const t = Eu({ precision: e.precision }), n = ["Z"];
  e.local && n.push(""), e.offset && n.push("([+-]\\d{2}:\\d{2})");
  const r = `${t}(?:${n.join("|")})`;
  return new RegExp(`^${Su}T(?:${r})$`);
}
const Bf = (e) => {
  const t = e ? `[\\s\\S]{${(e == null ? void 0 : e.minimum) ?? 0},${(e == null ? void 0 : e.maximum) ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${t}$`);
}, Gf = /^\d+$/, Hf = /^-?\d+(?:\.\d+)?/i, Wf = /true|false/i, Jf = /null/i, Kf = /^[^A-Z]*$/, Yf = /^[^a-z]*$/, xt = /* @__PURE__ */ M("$ZodCheck", (e, t) => {
  var n;
  e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), Cu = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Au = /* @__PURE__ */ M("$ZodCheckLessThan", (e, t) => {
  xt.init(e, t);
  const n = Cu[typeof t.value];
  e._zod.onattach.push((r) => {
    const a = r._zod.bag, o = (t.inclusive ? a.maximum : a.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    t.value < o && (t.inclusive ? a.maximum = t.value : a.exclusiveMaximum = t.value);
  }), e._zod.check = (r) => {
    (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
      origin: n,
      code: "too_big",
      maximum: t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Ou = /* @__PURE__ */ M("$ZodCheckGreaterThan", (e, t) => {
  xt.init(e, t);
  const n = Cu[typeof t.value];
  e._zod.onattach.push((r) => {
    const a = r._zod.bag, o = (t.inclusive ? a.minimum : a.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    t.value > o && (t.inclusive ? a.minimum = t.value : a.exclusiveMinimum = t.value);
  }), e._zod.check = (r) => {
    (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
      origin: n,
      code: "too_small",
      minimum: t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Xf = /* @__PURE__ */ M("$ZodCheckMultipleOf", (e, t) => {
  xt.init(e, t), e._zod.onattach.push((n) => {
    var r;
    (r = n._zod.bag).multipleOf ?? (r.multipleOf = t.value);
  }), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? n.value % t.value === BigInt(0) : sf(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Qf = /* @__PURE__ */ M("$ZodCheckNumberFormat", (e, t) => {
  var s;
  xt.init(e, t), t.format = t.format || "float64";
  const n = (s = t.format) == null ? void 0 : s.includes("int"), r = n ? "int" : "number", [a, o] = df[t.format];
  e._zod.onattach.push((i) => {
    const u = i._zod.bag;
    u.format = t.format, u.minimum = a, u.maximum = o, n && (u.pattern = Gf);
  }), e._zod.check = (i) => {
    const u = i.value;
    if (n) {
      if (!Number.isInteger(u)) {
        i.issues.push({
          expected: r,
          format: t.format,
          code: "invalid_type",
          input: u,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(u)) {
        u > 0 ? i.issues.push({
          input: u,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          continue: !t.abort
        }) : i.issues.push({
          input: u,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          continue: !t.abort
        });
        return;
      }
    }
    u < a && i.issues.push({
      origin: "number",
      input: u,
      code: "too_small",
      minimum: a,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), u > o && i.issues.push({
      origin: "number",
      input: u,
      code: "too_big",
      maximum: o,
      inst: e
    });
  };
}), em = /* @__PURE__ */ M("$ZodCheckMaxLength", (e, t) => {
  var n;
  xt.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const a = r.value;
    return !ho(a) && a.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const a = r._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    t.maximum < a && (r._zod.bag.maximum = t.maximum);
  }), e._zod.check = (r) => {
    const a = r.value;
    if (a.length <= t.maximum)
      return;
    const s = yo(a);
    r.issues.push({
      origin: s,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: a,
      inst: e,
      continue: !t.abort
    });
  };
}), tm = /* @__PURE__ */ M("$ZodCheckMinLength", (e, t) => {
  var n;
  xt.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const a = r.value;
    return !ho(a) && a.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const a = r._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    t.minimum > a && (r._zod.bag.minimum = t.minimum);
  }), e._zod.check = (r) => {
    const a = r.value;
    if (a.length >= t.minimum)
      return;
    const s = yo(a);
    r.issues.push({
      origin: s,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: a,
      inst: e,
      continue: !t.abort
    });
  };
}), nm = /* @__PURE__ */ M("$ZodCheckLengthEquals", (e, t) => {
  var n;
  xt.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const a = r.value;
    return !ho(a) && a.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const a = r._zod.bag;
    a.minimum = t.length, a.maximum = t.length, a.length = t.length;
  }), e._zod.check = (r) => {
    const a = r.value, o = a.length;
    if (o === t.length)
      return;
    const s = yo(a), i = o > t.length;
    r.issues.push({
      origin: s,
      ...i ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ca = /* @__PURE__ */ M("$ZodCheckStringFormat", (e, t) => {
  var n, r;
  xt.init(e, t), e._zod.onattach.push((a) => {
    const o = a._zod.bag;
    o.format = t.format, t.pattern && (o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(t.pattern));
  }), t.pattern ? (n = e._zod).check ?? (n.check = (a) => {
    t.pattern.lastIndex = 0, !t.pattern.test(a.value) && a.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: a.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (r = e._zod).check ?? (r.check = () => {
  });
}), rm = /* @__PURE__ */ M("$ZodCheckRegex", (e, t) => {
  ca.init(e, t), e._zod.check = (n) => {
    t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: n.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), am = /* @__PURE__ */ M("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Kf), ca.init(e, t);
}), om = /* @__PURE__ */ M("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Yf), ca.init(e, t);
}), sm = /* @__PURE__ */ M("$ZodCheckIncludes", (e, t) => {
  xt.init(e, t);
  const n = Ir(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${n}` : n);
  t.pattern = r, e._zod.onattach.push((a) => {
    const o = a._zod.bag;
    o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(r);
  }), e._zod.check = (a) => {
    a.value.includes(t.includes, t.position) || a.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: a.value,
      inst: e,
      continue: !t.abort
    });
  };
}), im = /* @__PURE__ */ M("$ZodCheckStartsWith", (e, t) => {
  xt.init(e, t);
  const n = new RegExp(`^${Ir(t.prefix)}.*`);
  t.pattern ?? (t.pattern = n), e._zod.onattach.push((r) => {
    const a = r._zod.bag;
    a.patterns ?? (a.patterns = /* @__PURE__ */ new Set()), a.patterns.add(n);
  }), e._zod.check = (r) => {
    r.value.startsWith(t.prefix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), lm = /* @__PURE__ */ M("$ZodCheckEndsWith", (e, t) => {
  xt.init(e, t);
  const n = new RegExp(`.*${Ir(t.suffix)}$`);
  t.pattern ?? (t.pattern = n), e._zod.onattach.push((r) => {
    const a = r._zod.bag;
    a.patterns ?? (a.patterns = /* @__PURE__ */ new Set()), a.patterns.add(n);
  }), e._zod.check = (r) => {
    r.value.endsWith(t.suffix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), um = /* @__PURE__ */ M("$ZodCheckOverwrite", (e, t) => {
  xt.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});
class cm {
  constructor(t = []) {
    this.content = [], this.indent = 0, this && (this.args = t);
  }
  indented(t) {
    this.indent += 1, t(this), this.indent -= 1;
  }
  write(t) {
    if (typeof t == "function") {
      t(this, { execution: "sync" }), t(this, { execution: "async" });
      return;
    }
    const r = t.split(`
`).filter((s) => s), a = Math.min(...r.map((s) => s.length - s.trimStart().length)), o = r.map((s) => s.slice(a)).map((s) => " ".repeat(this.indent * 2) + s);
    for (const s of o)
      this.content.push(s);
  }
  compile() {
    const t = Function, n = this == null ? void 0 : this.args, a = [...((this == null ? void 0 : this.content) ?? [""]).map((o) => `  ${o}`)];
    return new t(...n, a.join(`
`));
  }
}
const dm = {
  major: 4,
  minor: 0,
  patch: 0
}, ze = /* @__PURE__ */ M("$ZodType", (e, t) => {
  var a;
  var n;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = dm;
  const r = [...e._zod.def.checks ?? []];
  e._zod.traits.has("$ZodCheck") && r.unshift(e);
  for (const o of r)
    for (const s of o._zod.onattach)
      s(e);
  if (r.length === 0)
    (n = e._zod).deferred ?? (n.deferred = []), (a = e._zod.deferred) == null || a.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const o = (s, i, u) => {
      let c = ur(s), f;
      for (const p of i) {
        if (p._zod.def.when) {
          if (!p._zod.def.when(s))
            continue;
        } else if (c)
          continue;
        const v = s.issues.length, g = p._zod.check(s);
        if (g instanceof Promise && (u == null ? void 0 : u.async) === !1)
          throw new fr();
        if (f || g instanceof Promise)
          f = (f ?? Promise.resolve()).then(async () => {
            await g, s.issues.length !== v && (c || (c = ur(s, v)));
          });
        else {
          if (s.issues.length === v)
            continue;
          c || (c = ur(s, v));
        }
      }
      return f ? f.then(() => s) : s;
    };
    e._zod.run = (s, i) => {
      const u = e._zod.parse(s, i);
      if (u instanceof Promise) {
        if (i.async === !1)
          throw new fr();
        return u.then((c) => o(c, r, i));
      }
      return o(u, r, i);
    };
  }
  e["~standard"] = {
    validate: (o) => {
      var s;
      try {
        const i = xf(e, o);
        return i.success ? { value: i.data } : { issues: (s = i.error) == null ? void 0 : s.issues };
      } catch {
        return kf(e, o).then((u) => {
          var c;
          return u.success ? { value: u.data } : { issues: (c = u.error) == null ? void 0 : c.issues };
        });
      }
    },
    vendor: "zod",
    version: 1
  };
}), vo = /* @__PURE__ */ M("$ZodString", (e, t) => {
  var n;
  ze.init(e, t), e._zod.pattern = [...((n = e == null ? void 0 : e._zod.bag) == null ? void 0 : n.patterns) ?? []].pop() ?? Bf(e._zod.bag), e._zod.parse = (r, a) => {
    if (t.coerce)
      try {
        r.value = String(r.value);
      } catch {
      }
    return typeof r.value == "string" || r.issues.push({
      expected: "string",
      code: "invalid_type",
      input: r.value,
      inst: e
    }), r;
  };
}), Be = /* @__PURE__ */ M("$ZodStringFormat", (e, t) => {
  ca.init(e, t), vo.init(e, t);
}), pm = /* @__PURE__ */ M("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Rf), Be.init(e, t);
}), fm = /* @__PURE__ */ M("$ZodUUID", (e, t) => {
  if (t.version) {
    const r = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (r === void 0)
      throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = Ds(r));
  } else
    t.pattern ?? (t.pattern = Ds());
  Be.init(e, t);
}), mm = /* @__PURE__ */ M("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Mf), Be.init(e, t);
}), hm = /* @__PURE__ */ M("$ZodURL", (e, t) => {
  Be.init(e, t), e._zod.check = (n) => {
    try {
      const r = n.value, a = new URL(r), o = a.href;
      t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(a.hostname) || n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: Uf.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(a.protocol.endsWith(":") ? a.protocol.slice(0, -1) : a.protocol) || n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      })), !r.endsWith("/") && o.endsWith("/") ? n.value = o.slice(0, -1) : n.value = o;
      return;
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "url",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), gm = /* @__PURE__ */ M("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = $f()), Be.init(e, t);
}), ym = /* @__PURE__ */ M("$ZodNanoID", (e, t) => {
  t.pattern ?? (t.pattern = Af), Be.init(e, t);
}), vm = /* @__PURE__ */ M("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = If), Be.init(e, t);
}), _m = /* @__PURE__ */ M("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Tf), Be.init(e, t);
}), bm = /* @__PURE__ */ M("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Sf), Be.init(e, t);
}), wm = /* @__PURE__ */ M("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Ef), Be.init(e, t);
}), xm = /* @__PURE__ */ M("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Cf), Be.init(e, t);
}), km = /* @__PURE__ */ M("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Ff(t)), Be.init(e, t);
}), Im = /* @__PURE__ */ M("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Lf), Be.init(e, t);
}), Tm = /* @__PURE__ */ M("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Vf(t)), Be.init(e, t);
}), Sm = /* @__PURE__ */ M("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Of), Be.init(e, t);
}), Em = /* @__PURE__ */ M("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Pf), Be.init(e, t), e._zod.onattach.push((n) => {
    const r = n._zod.bag;
    r.format = "ipv4";
  });
}), Cm = /* @__PURE__ */ M("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Df), Be.init(e, t), e._zod.onattach.push((n) => {
    const r = n._zod.bag;
    r.format = "ipv6";
  }), e._zod.check = (n) => {
    try {
      new URL(`http://[${n.value}]`);
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), Am = /* @__PURE__ */ M("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = jf), Be.init(e, t);
}), Om = /* @__PURE__ */ M("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = zf), Be.init(e, t), e._zod.check = (n) => {
    const [r, a] = n.value.split("/");
    try {
      if (!a)
        throw new Error();
      const o = Number(a);
      if (`${o}` !== a)
        throw new Error();
      if (o < 0 || o > 128)
        throw new Error();
      new URL(`http://[${r}]`);
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
});
function Ru(e) {
  if (e === "")
    return !0;
  if (e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const Rm = /* @__PURE__ */ M("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Zf), Be.init(e, t), e._zod.onattach.push((n) => {
    n._zod.bag.contentEncoding = "base64";
  }), e._zod.check = (n) => {
    Ru(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function Mm(e) {
  if (!Tu.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return Ru(n);
}
const Nm = /* @__PURE__ */ M("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Tu), Be.init(e, t), e._zod.onattach.push((n) => {
    n._zod.bag.contentEncoding = "base64url";
  }), e._zod.check = (n) => {
    Mm(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), $m = /* @__PURE__ */ M("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = qf), Be.init(e, t);
});
function Pm(e, t = null) {
  try {
    const n = e.split(".");
    if (n.length !== 3)
      return !1;
    const [r] = n;
    if (!r)
      return !1;
    const a = JSON.parse(atob(r));
    return !("typ" in a && (a == null ? void 0 : a.typ) !== "JWT" || !a.alg || t && (!("alg" in a) || a.alg !== t));
  } catch {
    return !1;
  }
}
const Dm = /* @__PURE__ */ M("$ZodJWT", (e, t) => {
  Be.init(e, t), e._zod.check = (n) => {
    Pm(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Mu = /* @__PURE__ */ M("$ZodNumber", (e, t) => {
  ze.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? Hf, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = Number(n.value);
      } catch {
      }
    const a = n.value;
    if (typeof a == "number" && !Number.isNaN(a) && Number.isFinite(a))
      return n;
    const o = typeof a == "number" ? Number.isNaN(a) ? "NaN" : Number.isFinite(a) ? void 0 : "Infinity" : void 0;
    return n.issues.push({
      expected: "number",
      code: "invalid_type",
      input: a,
      inst: e,
      ...o ? { received: o } : {}
    }), n;
  };
}), jm = /* @__PURE__ */ M("$ZodNumber", (e, t) => {
  Qf.init(e, t), Mu.init(e, t);
}), zm = /* @__PURE__ */ M("$ZodBoolean", (e, t) => {
  ze.init(e, t), e._zod.pattern = Wf, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = !!n.value;
      } catch {
      }
    const a = n.value;
    return typeof a == "boolean" || n.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: a,
      inst: e
    }), n;
  };
}), Zm = /* @__PURE__ */ M("$ZodNull", (e, t) => {
  ze.init(e, t), e._zod.pattern = Jf, e._zod.values = /* @__PURE__ */ new Set([null]), e._zod.parse = (n, r) => {
    const a = n.value;
    return a === null || n.issues.push({
      expected: "null",
      code: "invalid_type",
      input: a,
      inst: e
    }), n;
  };
}), Um = /* @__PURE__ */ M("$ZodAny", (e, t) => {
  ze.init(e, t), e._zod.parse = (n) => n;
}), qm = /* @__PURE__ */ M("$ZodUnknown", (e, t) => {
  ze.init(e, t), e._zod.parse = (n) => n;
}), Lm = /* @__PURE__ */ M("$ZodNever", (e, t) => {
  ze.init(e, t), e._zod.parse = (n, r) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: e
  }), n);
});
function js(e, t, n) {
  e.issues.length && t.issues.push(...dn(n, e.issues)), t.value[n] = e.value;
}
const Vm = /* @__PURE__ */ M("$ZodArray", (e, t) => {
  ze.init(e, t), e._zod.parse = (n, r) => {
    const a = n.value;
    if (!Array.isArray(a))
      return n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: a,
        inst: e
      }), n;
    n.value = Array(a.length);
    const o = [];
    for (let s = 0; s < a.length; s++) {
      const i = a[s], u = t.element._zod.run({
        value: i,
        issues: []
      }, r);
      u instanceof Promise ? o.push(u.then((c) => js(c, n, s))) : js(u, n, s);
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  };
});
function Zr(e, t, n) {
  e.issues.length && t.issues.push(...dn(n, e.issues)), t.value[n] = e.value;
}
function zs(e, t, n, r) {
  e.issues.length ? r[n] === void 0 ? n in r ? t.value[n] = void 0 : t.value[n] = e.value : t.issues.push(...dn(n, e.issues)) : e.value === void 0 ? n in r && (t.value[n] = void 0) : t.value[n] = e.value;
}
const Fm = /* @__PURE__ */ M("$ZodObject", (e, t) => {
  ze.init(e, t);
  const n = mo(() => {
    const p = Object.keys(t.shape);
    for (const g of p)
      if (!(t.shape[g] instanceof ze))
        throw new Error(`Invalid element at key "${g}": expected a Zod schema`);
    const v = cf(t.shape);
    return {
      shape: t.shape,
      keys: p,
      keySet: new Set(p),
      numKeys: p.length,
      optionalKeys: new Set(v)
    };
  });
  Pe(e._zod, "propValues", () => {
    const p = t.shape, v = {};
    for (const g in p) {
      const w = p[g]._zod;
      if (w.values) {
        v[g] ?? (v[g] = /* @__PURE__ */ new Set());
        for (const E of w.values)
          v[g].add(E);
      }
    }
    return v;
  });
  const r = (p) => {
    const v = new cm(["shape", "payload", "ctx"]), g = n.value, w = (b) => {
      const k = nr(b);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    v.write("const input = payload.value;");
    const E = /* @__PURE__ */ Object.create(null);
    let T = 0;
    for (const b of g.keys)
      E[b] = `key_${T++}`;
    v.write("const newResult = {}");
    for (const b of g.keys)
      if (g.optionalKeys.has(b)) {
        const k = E[b];
        v.write(`const ${k} = ${w(b)};`);
        const x = nr(b);
        v.write(`
        if (${k}.issues.length) {
          if (input[${x}] === undefined) {
            if (${x} in input) {
              newResult[${x}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${k}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${x}, ...iss.path] : [${x}],
              }))
            );
          }
        } else if (${k}.value === undefined) {
          if (${x} in input) newResult[${x}] = undefined;
        } else {
          newResult[${x}] = ${k}.value;
        }
        `);
      } else {
        const k = E[b];
        v.write(`const ${k} = ${w(b)};`), v.write(`
          if (${k}.issues.length) payload.issues = payload.issues.concat(${k}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${nr(b)}, ...iss.path] : [${nr(b)}]
          })));`), v.write(`newResult[${nr(b)}] = ${k}.value`);
      }
    v.write("payload.value = newResult;"), v.write("return payload;");
    const h = v.compile();
    return (b, k) => h(p, b, k);
  };
  let a;
  const o = Jr, s = !yu.jitless, u = s && lf.value, c = t.catchall;
  let f;
  e._zod.parse = (p, v) => {
    f ?? (f = n.value);
    const g = p.value;
    if (!o(g))
      return p.issues.push({
        expected: "object",
        code: "invalid_type",
        input: g,
        inst: e
      }), p;
    const w = [];
    if (s && u && (v == null ? void 0 : v.async) === !1 && v.jitless !== !0)
      a || (a = r(t.shape)), p = a(p, v);
    else {
      p.value = {};
      const k = f.shape;
      for (const x of f.keys) {
        const I = k[x], C = I._zod.run({ value: g[x], issues: [] }, v), y = I._zod.optin === "optional" && I._zod.optout === "optional";
        C instanceof Promise ? w.push(C.then((O) => y ? zs(O, p, x, g) : Zr(O, p, x))) : y ? zs(C, p, x, g) : Zr(C, p, x);
      }
    }
    if (!c)
      return w.length ? Promise.all(w).then(() => p) : p;
    const E = [], T = f.keySet, h = c._zod, b = h.def.type;
    for (const k of Object.keys(g)) {
      if (T.has(k))
        continue;
      if (b === "never") {
        E.push(k);
        continue;
      }
      const x = h.run({ value: g[k], issues: [] }, v);
      x instanceof Promise ? w.push(x.then((I) => Zr(I, p, k))) : Zr(x, p, k);
    }
    return E.length && p.issues.push({
      code: "unrecognized_keys",
      keys: E,
      input: g,
      inst: e
    }), w.length ? Promise.all(w).then(() => p) : p;
  };
});
function Zs(e, t, n, r) {
  for (const a of e)
    if (a.issues.length === 0)
      return t.value = a.value, t;
  return t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map((a) => a.issues.map((o) => yn(o, r, gn())))
  }), t;
}
const Nu = /* @__PURE__ */ M("$ZodUnion", (e, t) => {
  ze.init(e, t), Pe(e._zod, "optin", () => t.options.some((n) => n._zod.optin === "optional") ? "optional" : void 0), Pe(e._zod, "optout", () => t.options.some((n) => n._zod.optout === "optional") ? "optional" : void 0), Pe(e._zod, "values", () => {
    if (t.options.every((n) => n._zod.values))
      return new Set(t.options.flatMap((n) => Array.from(n._zod.values)));
  }), Pe(e._zod, "pattern", () => {
    if (t.options.every((n) => n._zod.pattern)) {
      const n = t.options.map((r) => r._zod.pattern);
      return new RegExp(`^(${n.map((r) => go(r.source)).join("|")})$`);
    }
  }), e._zod.parse = (n, r) => {
    let a = !1;
    const o = [];
    for (const s of t.options) {
      const i = s._zod.run({
        value: n.value,
        issues: []
      }, r);
      if (i instanceof Promise)
        o.push(i), a = !0;
      else {
        if (i.issues.length === 0)
          return i;
        o.push(i);
      }
    }
    return a ? Promise.all(o).then((s) => Zs(s, n, e, r)) : Zs(o, n, e, r);
  };
}), Bm = /* @__PURE__ */ M("$ZodDiscriminatedUnion", (e, t) => {
  Nu.init(e, t);
  const n = e._zod.parse;
  Pe(e._zod, "propValues", () => {
    const a = {};
    for (const o of t.options) {
      const s = o._zod.propValues;
      if (!s || Object.keys(s).length === 0)
        throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(o)}"`);
      for (const [i, u] of Object.entries(s)) {
        a[i] || (a[i] = /* @__PURE__ */ new Set());
        for (const c of u)
          a[i].add(c);
      }
    }
    return a;
  });
  const r = mo(() => {
    const a = t.options, o = /* @__PURE__ */ new Map();
    for (const s of a) {
      const i = s._zod.propValues[t.discriminator];
      if (!i || i.size === 0)
        throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(s)}"`);
      for (const u of i) {
        if (o.has(u))
          throw new Error(`Duplicate discriminator value "${String(u)}"`);
        o.set(u, s);
      }
    }
    return o;
  });
  e._zod.parse = (a, o) => {
    const s = a.value;
    if (!Jr(s))
      return a.issues.push({
        code: "invalid_type",
        expected: "object",
        input: s,
        inst: e
      }), a;
    const i = r.value.get(s == null ? void 0 : s[t.discriminator]);
    return i ? i._zod.run(a, o) : t.unionFallback ? n(a, o) : (a.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      input: s,
      path: [t.discriminator],
      inst: e
    }), a);
  };
}), Gm = /* @__PURE__ */ M("$ZodIntersection", (e, t) => {
  ze.init(e, t), e._zod.parse = (n, r) => {
    const a = n.value, o = t.left._zod.run({ value: a, issues: [] }, r), s = t.right._zod.run({ value: a, issues: [] }, r);
    return o instanceof Promise || s instanceof Promise ? Promise.all([o, s]).then(([u, c]) => Us(n, u, c)) : Us(n, o, s);
  };
});
function Ha(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (Kr(e) && Kr(t)) {
    const n = Object.keys(t), r = Object.keys(e).filter((o) => n.indexOf(o) !== -1), a = { ...e, ...t };
    for (const o of r) {
      const s = Ha(e[o], t[o]);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [o, ...s.mergeErrorPath]
        };
      a[o] = s.data;
    }
    return { valid: !0, data: a };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let r = 0; r < e.length; r++) {
      const a = e[r], o = t[r], s = Ha(a, o);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...s.mergeErrorPath]
        };
      n.push(s.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Us(e, t, n) {
  if (t.issues.length && e.issues.push(...t.issues), n.issues.length && e.issues.push(...n.issues), ur(e))
    return e;
  const r = Ha(t.value, n.value);
  if (!r.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`);
  return e.value = r.data, e;
}
const Hm = /* @__PURE__ */ M("$ZodTuple", (e, t) => {
  ze.init(e, t);
  const n = t.items, r = n.length - [...n].reverse().findIndex((a) => a._zod.optin !== "optional");
  e._zod.parse = (a, o) => {
    const s = a.value;
    if (!Array.isArray(s))
      return a.issues.push({
        input: s,
        inst: e,
        expected: "tuple",
        code: "invalid_type"
      }), a;
    a.value = [];
    const i = [];
    if (!t.rest) {
      const c = s.length > n.length, f = s.length < r - 1;
      if (c || f)
        return a.issues.push({
          input: s,
          inst: e,
          origin: "array",
          ...c ? { code: "too_big", maximum: n.length } : { code: "too_small", minimum: n.length }
        }), a;
    }
    let u = -1;
    for (const c of n) {
      if (u++, u >= s.length && u >= r)
        continue;
      const f = c._zod.run({
        value: s[u],
        issues: []
      }, o);
      f instanceof Promise ? i.push(f.then((p) => Ur(p, a, u))) : Ur(f, a, u);
    }
    if (t.rest) {
      const c = s.slice(n.length);
      for (const f of c) {
        u++;
        const p = t.rest._zod.run({
          value: f,
          issues: []
        }, o);
        p instanceof Promise ? i.push(p.then((v) => Ur(v, a, u))) : Ur(p, a, u);
      }
    }
    return i.length ? Promise.all(i).then(() => a) : a;
  };
});
function Ur(e, t, n) {
  e.issues.length && t.issues.push(...dn(n, e.issues)), t.value[n] = e.value;
}
const Wm = /* @__PURE__ */ M("$ZodRecord", (e, t) => {
  ze.init(e, t), e._zod.parse = (n, r) => {
    const a = n.value;
    if (!Kr(a))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: a,
        inst: e
      }), n;
    const o = [];
    if (t.keyType._zod.values) {
      const s = t.keyType._zod.values;
      n.value = {};
      for (const u of s)
        if (typeof u == "string" || typeof u == "number" || typeof u == "symbol") {
          const c = t.valueType._zod.run({ value: a[u], issues: [] }, r);
          c instanceof Promise ? o.push(c.then((f) => {
            f.issues.length && n.issues.push(...dn(u, f.issues)), n.value[u] = f.value;
          })) : (c.issues.length && n.issues.push(...dn(u, c.issues)), n.value[u] = c.value);
        }
      let i;
      for (const u in a)
        s.has(u) || (i = i ?? [], i.push(u));
      i && i.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: a,
        inst: e,
        keys: i
      });
    } else {
      n.value = {};
      for (const s of Reflect.ownKeys(a)) {
        if (s === "__proto__")
          continue;
        const i = t.keyType._zod.run({ value: s, issues: [] }, r);
        if (i instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (i.issues.length) {
          n.issues.push({
            origin: "record",
            code: "invalid_key",
            issues: i.issues.map((c) => yn(c, r, gn())),
            input: s,
            path: [s],
            inst: e
          }), n.value[i.value] = i.value;
          continue;
        }
        const u = t.valueType._zod.run({ value: a[s], issues: [] }, r);
        u instanceof Promise ? o.push(u.then((c) => {
          c.issues.length && n.issues.push(...dn(s, c.issues)), n.value[i.value] = c.value;
        })) : (u.issues.length && n.issues.push(...dn(s, u.issues)), n.value[i.value] = u.value);
      }
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  };
}), Jm = /* @__PURE__ */ M("$ZodEnum", (e, t) => {
  ze.init(e, t);
  const n = vu(t.entries);
  e._zod.values = new Set(n), e._zod.pattern = new RegExp(`^(${n.filter((r) => uf.has(typeof r)).map((r) => typeof r == "string" ? Ir(r) : r.toString()).join("|")})$`), e._zod.parse = (r, a) => {
    const o = r.value;
    return e._zod.values.has(o) || r.issues.push({
      code: "invalid_value",
      values: n,
      input: o,
      inst: e
    }), r;
  };
}), Km = /* @__PURE__ */ M("$ZodLiteral", (e, t) => {
  ze.init(e, t), e._zod.values = new Set(t.values), e._zod.pattern = new RegExp(`^(${t.values.map((n) => typeof n == "string" ? Ir(n) : n ? n.toString() : String(n)).join("|")})$`), e._zod.parse = (n, r) => {
    const a = n.value;
    return e._zod.values.has(a) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: a,
      inst: e
    }), n;
  };
}), Ym = /* @__PURE__ */ M("$ZodTransform", (e, t) => {
  ze.init(e, t), e._zod.parse = (n, r) => {
    const a = t.transform(n.value, n);
    if (r.async)
      return (a instanceof Promise ? a : Promise.resolve(a)).then((s) => (n.value = s, n));
    if (a instanceof Promise)
      throw new fr();
    return n.value = a, n;
  };
}), Xm = /* @__PURE__ */ M("$ZodOptional", (e, t) => {
  ze.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", Pe(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), Pe(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${go(n.source)})?$`) : void 0;
  }), e._zod.parse = (n, r) => t.innerType._zod.optin === "optional" ? t.innerType._zod.run(n, r) : n.value === void 0 ? n : t.innerType._zod.run(n, r);
}), Qm = /* @__PURE__ */ M("$ZodNullable", (e, t) => {
  ze.init(e, t), Pe(e._zod, "optin", () => t.innerType._zod.optin), Pe(e._zod, "optout", () => t.innerType._zod.optout), Pe(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${go(n.source)}|null)$`) : void 0;
  }), Pe(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r);
}), eh = /* @__PURE__ */ M("$ZodDefault", (e, t) => {
  ze.init(e, t), e._zod.optin = "optional", Pe(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => {
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    const a = t.innerType._zod.run(n, r);
    return a instanceof Promise ? a.then((o) => qs(o, t)) : qs(a, t);
  };
});
function qs(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const th = /* @__PURE__ */ M("$ZodPrefault", (e, t) => {
  ze.init(e, t), e._zod.optin = "optional", Pe(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => (n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r));
}), nh = /* @__PURE__ */ M("$ZodNonOptional", (e, t) => {
  ze.init(e, t), Pe(e._zod, "values", () => {
    const n = t.innerType._zod.values;
    return n ? new Set([...n].filter((r) => r !== void 0)) : void 0;
  }), e._zod.parse = (n, r) => {
    const a = t.innerType._zod.run(n, r);
    return a instanceof Promise ? a.then((o) => Ls(o, e)) : Ls(a, e);
  };
});
function Ls(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
const rh = /* @__PURE__ */ M("$ZodCatch", (e, t) => {
  ze.init(e, t), e._zod.optin = "optional", Pe(e._zod, "optout", () => t.innerType._zod.optout), Pe(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => {
    const a = t.innerType._zod.run(n, r);
    return a instanceof Promise ? a.then((o) => (n.value = o.value, o.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: o.issues.map((s) => yn(s, r, gn()))
      },
      input: n.value
    }), n.issues = []), n)) : (n.value = a.value, a.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: a.issues.map((o) => yn(o, r, gn()))
      },
      input: n.value
    }), n.issues = []), n);
  };
}), ah = /* @__PURE__ */ M("$ZodPipe", (e, t) => {
  ze.init(e, t), Pe(e._zod, "values", () => t.in._zod.values), Pe(e._zod, "optin", () => t.in._zod.optin), Pe(e._zod, "optout", () => t.out._zod.optout), e._zod.parse = (n, r) => {
    const a = t.in._zod.run(n, r);
    return a instanceof Promise ? a.then((o) => Vs(o, t, r)) : Vs(a, t, r);
  };
});
function Vs(e, t, n) {
  return ur(e) ? e : t.out._zod.run({ value: e.value, issues: e.issues }, n);
}
const oh = /* @__PURE__ */ M("$ZodReadonly", (e, t) => {
  ze.init(e, t), Pe(e._zod, "propValues", () => t.innerType._zod.propValues), Pe(e._zod, "values", () => t.innerType._zod.values), Pe(e._zod, "optin", () => t.innerType._zod.optin), Pe(e._zod, "optout", () => t.innerType._zod.optout), e._zod.parse = (n, r) => {
    const a = t.innerType._zod.run(n, r);
    return a instanceof Promise ? a.then(Fs) : Fs(a);
  };
});
function Fs(e) {
  return e.value = Object.freeze(e.value), e;
}
const sh = /* @__PURE__ */ M("$ZodLazy", (e, t) => {
  ze.init(e, t), Pe(e._zod, "innerType", () => t.getter()), Pe(e._zod, "pattern", () => e._zod.innerType._zod.pattern), Pe(e._zod, "propValues", () => e._zod.innerType._zod.propValues), Pe(e._zod, "optin", () => e._zod.innerType._zod.optin), Pe(e._zod, "optout", () => e._zod.innerType._zod.optout), e._zod.parse = (n, r) => e._zod.innerType._zod.run(n, r);
}), ih = /* @__PURE__ */ M("$ZodCustom", (e, t) => {
  xt.init(e, t), ze.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = (n) => {
    const r = n.value, a = t.fn(r);
    if (a instanceof Promise)
      return a.then((o) => Bs(o, n, r, e));
    Bs(a, n, r, e);
  };
});
function Bs(e, t, n, r) {
  if (!e) {
    const a = {
      code: "custom",
      input: n,
      inst: r,
      // incorporates params.error into issue reporting
      path: [...r._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !r._zod.def.abort
      // params: inst._zod.def.params,
    };
    r._zod.def.params && (a.params = r._zod.def.params), t.issues.push(mr(a));
  }
}
class $u {
  constructor() {
    this._map = /* @__PURE__ */ new Map(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...n) {
    const r = n[0];
    if (this._map.set(t, r), r && typeof r == "object" && "id" in r) {
      if (this._idmap.has(r.id))
        throw new Error(`ID ${r.id} already exists in the registry`);
      this._idmap.set(r.id, t);
    }
    return this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new Map(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    const n = this._map.get(t);
    return n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(t), this;
  }
  get(t) {
    const n = t._zod.parent;
    if (n) {
      const r = { ...this.get(n) ?? {} };
      return delete r.id, { ...r, ...this._map.get(t) };
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function lh() {
  return new $u();
}
const sr = /* @__PURE__ */ lh();
function uh(e, t) {
  return new e({
    type: "string",
    ...K(t)
  });
}
function ch(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function Gs(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function dh(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function ph(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...K(t)
  });
}
function fh(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...K(t)
  });
}
function mh(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...K(t)
  });
}
function hh(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function gh(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function yh(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function vh(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function _h(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function bh(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function wh(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function xh(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function kh(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function Ih(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function Th(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function Sh(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function Eh(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function Ch(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function Ah(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function Oh(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...K(t)
  });
}
function Rh(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...K(t)
  });
}
function Mh(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...K(t)
  });
}
function Nh(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...K(t)
  });
}
function $h(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...K(t)
  });
}
function Ph(e, t) {
  return new e({
    type: "number",
    checks: [],
    ...K(t)
  });
}
function Dh(e, t) {
  return new e({
    type: "number",
    coerce: !0,
    checks: [],
    ...K(t)
  });
}
function jh(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...K(t)
  });
}
function zh(e, t) {
  return new e({
    type: "boolean",
    ...K(t)
  });
}
function Zh(e, t) {
  return new e({
    type: "null",
    ...K(t)
  });
}
function Uh(e) {
  return new e({
    type: "any"
  });
}
function qh(e) {
  return new e({
    type: "unknown"
  });
}
function Lh(e, t) {
  return new e({
    type: "never",
    ...K(t)
  });
}
function Hs(e, t) {
  return new Au({
    check: "less_than",
    ...K(t),
    value: e,
    inclusive: !1
  });
}
function Ta(e, t) {
  return new Au({
    check: "less_than",
    ...K(t),
    value: e,
    inclusive: !0
  });
}
function Ws(e, t) {
  return new Ou({
    check: "greater_than",
    ...K(t),
    value: e,
    inclusive: !1
  });
}
function Sa(e, t) {
  return new Ou({
    check: "greater_than",
    ...K(t),
    value: e,
    inclusive: !0
  });
}
function Js(e, t) {
  return new Xf({
    check: "multiple_of",
    ...K(t),
    value: e
  });
}
function Pu(e, t) {
  return new em({
    check: "max_length",
    ...K(t),
    maximum: e
  });
}
function Yr(e, t) {
  return new tm({
    check: "min_length",
    ...K(t),
    minimum: e
  });
}
function Du(e, t) {
  return new nm({
    check: "length_equals",
    ...K(t),
    length: e
  });
}
function Vh(e, t) {
  return new rm({
    check: "string_format",
    format: "regex",
    ...K(t),
    pattern: e
  });
}
function Fh(e) {
  return new am({
    check: "string_format",
    format: "lowercase",
    ...K(e)
  });
}
function Bh(e) {
  return new om({
    check: "string_format",
    format: "uppercase",
    ...K(e)
  });
}
function Gh(e, t) {
  return new sm({
    check: "string_format",
    format: "includes",
    ...K(t),
    includes: e
  });
}
function Hh(e, t) {
  return new im({
    check: "string_format",
    format: "starts_with",
    ...K(t),
    prefix: e
  });
}
function Wh(e, t) {
  return new lm({
    check: "string_format",
    format: "ends_with",
    ...K(t),
    suffix: e
  });
}
function Tr(e) {
  return new um({
    check: "overwrite",
    tx: e
  });
}
function Jh(e) {
  return Tr((t) => t.normalize(e));
}
function Kh() {
  return Tr((e) => e.trim());
}
function Yh() {
  return Tr((e) => e.toLowerCase());
}
function Xh() {
  return Tr((e) => e.toUpperCase());
}
function Qh(e, t, n) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ...K(n)
  });
}
function eg(e, t, n) {
  const r = K(n);
  return r.abort ?? (r.abort = !0), new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...r
  });
}
function tg(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...K(n)
  });
}
class Ks {
  constructor(t) {
    this.counter = 0, this.metadataRegistry = (t == null ? void 0 : t.metadata) ?? sr, this.target = (t == null ? void 0 : t.target) ?? "draft-2020-12", this.unrepresentable = (t == null ? void 0 : t.unrepresentable) ?? "throw", this.override = (t == null ? void 0 : t.override) ?? (() => {
    }), this.io = (t == null ? void 0 : t.io) ?? "output", this.seen = /* @__PURE__ */ new Map();
  }
  process(t, n = { path: [], schemaPath: [] }) {
    var p, v, g;
    var r;
    const a = t._zod.def, o = {
      guid: "uuid",
      url: "uri",
      datetime: "date-time",
      json_string: "json-string",
      regex: ""
      // do not set
    }, s = this.seen.get(t);
    if (s)
      return s.count++, n.schemaPath.includes(t) && (s.cycle = n.path), s.schema;
    const i = { schema: {}, count: 1, cycle: void 0, path: n.path };
    this.seen.set(t, i);
    const u = (v = (p = t._zod).toJSONSchema) == null ? void 0 : v.call(p);
    if (u)
      i.schema = u;
    else {
      const w = {
        ...n,
        schemaPath: [...n.schemaPath, t],
        path: n.path
      }, E = t._zod.parent;
      if (E)
        i.ref = E, this.process(E, w), this.seen.get(E).isParent = !0;
      else {
        const T = i.schema;
        switch (a.type) {
          case "string": {
            const h = T;
            h.type = "string";
            const { minimum: b, maximum: k, format: x, patterns: I, contentEncoding: C } = t._zod.bag;
            if (typeof b == "number" && (h.minLength = b), typeof k == "number" && (h.maxLength = k), x && (h.format = o[x] ?? x, h.format === "" && delete h.format), C && (h.contentEncoding = C), I && I.size > 0) {
              const y = [...I];
              y.length === 1 ? h.pattern = y[0].source : y.length > 1 && (i.schema.allOf = [
                ...y.map((O) => ({
                  ...this.target === "draft-7" ? { type: "string" } : {},
                  pattern: O.source
                }))
              ]);
            }
            break;
          }
          case "number": {
            const h = T, { minimum: b, maximum: k, format: x, multipleOf: I, exclusiveMaximum: C, exclusiveMinimum: y } = t._zod.bag;
            typeof x == "string" && x.includes("int") ? h.type = "integer" : h.type = "number", typeof y == "number" && (h.exclusiveMinimum = y), typeof b == "number" && (h.minimum = b, typeof y == "number" && (y >= b ? delete h.minimum : delete h.exclusiveMinimum)), typeof C == "number" && (h.exclusiveMaximum = C), typeof k == "number" && (h.maximum = k, typeof C == "number" && (C <= k ? delete h.maximum : delete h.exclusiveMaximum)), typeof I == "number" && (h.multipleOf = I);
            break;
          }
          case "boolean": {
            const h = T;
            h.type = "boolean";
            break;
          }
          case "bigint": {
            if (this.unrepresentable === "throw")
              throw new Error("BigInt cannot be represented in JSON Schema");
            break;
          }
          case "symbol": {
            if (this.unrepresentable === "throw")
              throw new Error("Symbols cannot be represented in JSON Schema");
            break;
          }
          case "null": {
            T.type = "null";
            break;
          }
          case "any":
            break;
          case "unknown":
            break;
          case "undefined": {
            if (this.unrepresentable === "throw")
              throw new Error("Undefined cannot be represented in JSON Schema");
            break;
          }
          case "void": {
            if (this.unrepresentable === "throw")
              throw new Error("Void cannot be represented in JSON Schema");
            break;
          }
          case "never": {
            T.not = {};
            break;
          }
          case "date": {
            if (this.unrepresentable === "throw")
              throw new Error("Date cannot be represented in JSON Schema");
            break;
          }
          case "array": {
            const h = T, { minimum: b, maximum: k } = t._zod.bag;
            typeof b == "number" && (h.minItems = b), typeof k == "number" && (h.maxItems = k), h.type = "array", h.items = this.process(a.element, { ...w, path: [...w.path, "items"] });
            break;
          }
          case "object": {
            const h = T;
            h.type = "object", h.properties = {};
            const b = a.shape;
            for (const I in b)
              h.properties[I] = this.process(b[I], {
                ...w,
                path: [...w.path, "properties", I]
              });
            const k = new Set(Object.keys(b)), x = new Set([...k].filter((I) => {
              const C = a.shape[I]._zod;
              return this.io === "input" ? C.optin === void 0 : C.optout === void 0;
            }));
            x.size > 0 && (h.required = Array.from(x)), ((g = a.catchall) == null ? void 0 : g._zod.def.type) === "never" ? h.additionalProperties = !1 : a.catchall ? a.catchall && (h.additionalProperties = this.process(a.catchall, {
              ...w,
              path: [...w.path, "additionalProperties"]
            })) : this.io === "output" && (h.additionalProperties = !1);
            break;
          }
          case "union": {
            const h = T;
            h.anyOf = a.options.map((b, k) => this.process(b, {
              ...w,
              path: [...w.path, "anyOf", k]
            }));
            break;
          }
          case "intersection": {
            const h = T, b = this.process(a.left, {
              ...w,
              path: [...w.path, "allOf", 0]
            }), k = this.process(a.right, {
              ...w,
              path: [...w.path, "allOf", 1]
            }), x = (C) => "allOf" in C && Object.keys(C).length === 1, I = [
              ...x(b) ? b.allOf : [b],
              ...x(k) ? k.allOf : [k]
            ];
            h.allOf = I;
            break;
          }
          case "tuple": {
            const h = T;
            h.type = "array";
            const b = a.items.map((I, C) => this.process(I, { ...w, path: [...w.path, "prefixItems", C] }));
            if (this.target === "draft-2020-12" ? h.prefixItems = b : h.items = b, a.rest) {
              const I = this.process(a.rest, {
                ...w,
                path: [...w.path, "items"]
              });
              this.target === "draft-2020-12" ? h.items = I : h.additionalItems = I;
            }
            a.rest && (h.items = this.process(a.rest, {
              ...w,
              path: [...w.path, "items"]
            }));
            const { minimum: k, maximum: x } = t._zod.bag;
            typeof k == "number" && (h.minItems = k), typeof x == "number" && (h.maxItems = x);
            break;
          }
          case "record": {
            const h = T;
            h.type = "object", h.propertyNames = this.process(a.keyType, { ...w, path: [...w.path, "propertyNames"] }), h.additionalProperties = this.process(a.valueType, {
              ...w,
              path: [...w.path, "additionalProperties"]
            });
            break;
          }
          case "map": {
            if (this.unrepresentable === "throw")
              throw new Error("Map cannot be represented in JSON Schema");
            break;
          }
          case "set": {
            if (this.unrepresentable === "throw")
              throw new Error("Set cannot be represented in JSON Schema");
            break;
          }
          case "enum": {
            const h = T, b = vu(a.entries);
            b.every((k) => typeof k == "number") && (h.type = "number"), b.every((k) => typeof k == "string") && (h.type = "string"), h.enum = b;
            break;
          }
          case "literal": {
            const h = T, b = [];
            for (const k of a.values)
              if (k === void 0) {
                if (this.unrepresentable === "throw")
                  throw new Error("Literal `undefined` cannot be represented in JSON Schema");
              } else if (typeof k == "bigint") {
                if (this.unrepresentable === "throw")
                  throw new Error("BigInt literals cannot be represented in JSON Schema");
                b.push(Number(k));
              } else
                b.push(k);
            if (b.length !== 0) if (b.length === 1) {
              const k = b[0];
              h.type = k === null ? "null" : typeof k, h.const = k;
            } else
              b.every((k) => typeof k == "number") && (h.type = "number"), b.every((k) => typeof k == "string") && (h.type = "string"), b.every((k) => typeof k == "boolean") && (h.type = "string"), b.every((k) => k === null) && (h.type = "null"), h.enum = b;
            break;
          }
          case "file": {
            const h = T, b = {
              type: "string",
              format: "binary",
              contentEncoding: "binary"
            }, { minimum: k, maximum: x, mime: I } = t._zod.bag;
            k !== void 0 && (b.minLength = k), x !== void 0 && (b.maxLength = x), I ? I.length === 1 ? (b.contentMediaType = I[0], Object.assign(h, b)) : h.anyOf = I.map((C) => ({ ...b, contentMediaType: C })) : Object.assign(h, b);
            break;
          }
          case "transform": {
            if (this.unrepresentable === "throw")
              throw new Error("Transforms cannot be represented in JSON Schema");
            break;
          }
          case "nullable": {
            const h = this.process(a.innerType, w);
            T.anyOf = [h, { type: "null" }];
            break;
          }
          case "nonoptional": {
            this.process(a.innerType, w), i.ref = a.innerType;
            break;
          }
          case "success": {
            const h = T;
            h.type = "boolean";
            break;
          }
          case "default": {
            this.process(a.innerType, w), i.ref = a.innerType, T.default = JSON.parse(JSON.stringify(a.defaultValue));
            break;
          }
          case "prefault": {
            this.process(a.innerType, w), i.ref = a.innerType, this.io === "input" && (T._prefault = JSON.parse(JSON.stringify(a.defaultValue)));
            break;
          }
          case "catch": {
            this.process(a.innerType, w), i.ref = a.innerType;
            let h;
            try {
              h = a.catchValue(void 0);
            } catch {
              throw new Error("Dynamic catch values are not supported in JSON Schema");
            }
            T.default = h;
            break;
          }
          case "nan": {
            if (this.unrepresentable === "throw")
              throw new Error("NaN cannot be represented in JSON Schema");
            break;
          }
          case "template_literal": {
            const h = T, b = t._zod.pattern;
            if (!b)
              throw new Error("Pattern not found in template literal");
            h.type = "string", h.pattern = b.source;
            break;
          }
          case "pipe": {
            const h = this.io === "input" ? a.in._zod.def.type === "transform" ? a.out : a.in : a.out;
            this.process(h, w), i.ref = h;
            break;
          }
          case "readonly": {
            this.process(a.innerType, w), i.ref = a.innerType, T.readOnly = !0;
            break;
          }
          // passthrough types
          case "promise": {
            this.process(a.innerType, w), i.ref = a.innerType;
            break;
          }
          case "optional": {
            this.process(a.innerType, w), i.ref = a.innerType;
            break;
          }
          case "lazy": {
            const h = t._zod.innerType;
            this.process(h, w), i.ref = h;
            break;
          }
          case "custom": {
            if (this.unrepresentable === "throw")
              throw new Error("Custom types cannot be represented in JSON Schema");
            break;
          }
        }
      }
    }
    const c = this.metadataRegistry.get(t);
    return c && Object.assign(i.schema, c), this.io === "input" && nt(t) && (delete i.schema.examples, delete i.schema.default), this.io === "input" && i.schema._prefault && ((r = i.schema).default ?? (r.default = i.schema._prefault)), delete i.schema._prefault, this.seen.get(t).schema;
  }
  emit(t, n) {
    var f, p, v, g, w, E;
    const r = {
      cycles: (n == null ? void 0 : n.cycles) ?? "ref",
      reused: (n == null ? void 0 : n.reused) ?? "inline",
      // unrepresentable: _params?.unrepresentable ?? "throw",
      // uri: _params?.uri ?? ((id) => `${id}`),
      external: (n == null ? void 0 : n.external) ?? void 0
    }, a = this.seen.get(t);
    if (!a)
      throw new Error("Unprocessed schema. This is a bug in Zod.");
    const o = (T) => {
      var I;
      const h = this.target === "draft-2020-12" ? "$defs" : "definitions";
      if (r.external) {
        const C = (I = r.external.registry.get(T[0])) == null ? void 0 : I.id, y = r.external.uri ?? ((N) => N);
        if (C)
          return { ref: y(C) };
        const O = T[1].defId ?? T[1].schema.id ?? `schema${this.counter++}`;
        return T[1].defId = O, { defId: O, ref: `${y("__shared")}#/${h}/${O}` };
      }
      if (T[1] === a)
        return { ref: "#" };
      const k = `#/${h}/`, x = T[1].schema.id ?? `__schema${this.counter++}`;
      return { defId: x, ref: k + x };
    }, s = (T) => {
      if (T[1].schema.$ref)
        return;
      const h = T[1], { ref: b, defId: k } = o(T);
      h.def = { ...h.schema }, k && (h.defId = k);
      const x = h.schema;
      for (const I in x)
        delete x[I];
      x.$ref = b;
    };
    if (r.cycles === "throw")
      for (const T of this.seen.entries()) {
        const h = T[1];
        if (h.cycle)
          throw new Error(`Cycle detected: #/${(f = h.cycle) == null ? void 0 : f.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
    for (const T of this.seen.entries()) {
      const h = T[1];
      if (t === T[0]) {
        s(T);
        continue;
      }
      if (r.external) {
        const k = (p = r.external.registry.get(T[0])) == null ? void 0 : p.id;
        if (t !== T[0] && k) {
          s(T);
          continue;
        }
      }
      if ((v = this.metadataRegistry.get(T[0])) == null ? void 0 : v.id) {
        s(T);
        continue;
      }
      if (h.cycle) {
        s(T);
        continue;
      }
      if (h.count > 1 && r.reused === "ref") {
        s(T);
        continue;
      }
    }
    const i = (T, h) => {
      const b = this.seen.get(T), k = b.def ?? b.schema, x = { ...k };
      if (b.ref === null)
        return;
      const I = b.ref;
      if (b.ref = null, I) {
        i(I, h);
        const C = this.seen.get(I).schema;
        C.$ref && h.target === "draft-7" ? (k.allOf = k.allOf ?? [], k.allOf.push(C)) : (Object.assign(k, C), Object.assign(k, x));
      }
      b.isParent || this.override({
        zodSchema: T,
        jsonSchema: k,
        path: b.path ?? []
      });
    };
    for (const T of [...this.seen.entries()].reverse())
      i(T[0], { target: this.target });
    const u = {};
    if (this.target === "draft-2020-12" ? u.$schema = "https://json-schema.org/draft/2020-12/schema" : this.target === "draft-7" ? u.$schema = "http://json-schema.org/draft-07/schema#" : console.warn(`Invalid target: ${this.target}`), (g = r.external) != null && g.uri) {
      const T = (w = r.external.registry.get(t)) == null ? void 0 : w.id;
      if (!T)
        throw new Error("Schema is missing an `id` property");
      u.$id = r.external.uri(T);
    }
    Object.assign(u, a.def);
    const c = ((E = r.external) == null ? void 0 : E.defs) ?? {};
    for (const T of this.seen.entries()) {
      const h = T[1];
      h.def && h.defId && (c[h.defId] = h.def);
    }
    r.external || Object.keys(c).length > 0 && (this.target === "draft-2020-12" ? u.$defs = c : u.definitions = c);
    try {
      return JSON.parse(JSON.stringify(u));
    } catch {
      throw new Error("Error converting schema to JSON.");
    }
  }
}
function ng(e, t) {
  if (e instanceof $u) {
    const r = new Ks(t), a = {};
    for (const i of e._idmap.entries()) {
      const [u, c] = i;
      r.process(c);
    }
    const o = {}, s = {
      registry: e,
      uri: t == null ? void 0 : t.uri,
      defs: a
    };
    for (const i of e._idmap.entries()) {
      const [u, c] = i;
      o[u] = r.emit(c, {
        ...t,
        external: s
      });
    }
    if (Object.keys(a).length > 0) {
      const i = r.target === "draft-2020-12" ? "$defs" : "definitions";
      o.__shared = {
        [i]: a
      };
    }
    return { schemas: o };
  }
  const n = new Ks(t);
  return n.process(e), n.emit(e, t);
}
function nt(e, t) {
  const n = t ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e))
    return !1;
  n.seen.add(e);
  const a = e._zod.def;
  switch (a.type) {
    case "string":
    case "number":
    case "bigint":
    case "boolean":
    case "date":
    case "symbol":
    case "undefined":
    case "null":
    case "any":
    case "unknown":
    case "never":
    case "void":
    case "literal":
    case "enum":
    case "nan":
    case "file":
    case "template_literal":
      return !1;
    case "array":
      return nt(a.element, n);
    case "object": {
      for (const o in a.shape)
        if (nt(a.shape[o], n))
          return !0;
      return !1;
    }
    case "union": {
      for (const o of a.options)
        if (nt(o, n))
          return !0;
      return !1;
    }
    case "intersection":
      return nt(a.left, n) || nt(a.right, n);
    case "tuple": {
      for (const o of a.items)
        if (nt(o, n))
          return !0;
      return !!(a.rest && nt(a.rest, n));
    }
    case "record":
      return nt(a.keyType, n) || nt(a.valueType, n);
    case "map":
      return nt(a.keyType, n) || nt(a.valueType, n);
    case "set":
      return nt(a.valueType, n);
    // inner types
    case "promise":
    case "optional":
    case "nonoptional":
    case "nullable":
    case "readonly":
      return nt(a.innerType, n);
    case "lazy":
      return nt(a.getter(), n);
    case "default":
      return nt(a.innerType, n);
    case "prefault":
      return nt(a.innerType, n);
    case "custom":
      return !1;
    case "transform":
      return !0;
    case "pipe":
      return nt(a.in, n) || nt(a.out, n);
    case "success":
      return !1;
    case "catch":
      return !1;
  }
  throw new Error(`Unknown schema type: ${a.type}`);
}
const rg = /* @__PURE__ */ M("ZodISODateTime", (e, t) => {
  km.init(e, t), Je.init(e, t);
});
function ag(e) {
  return Rh(rg, e);
}
const og = /* @__PURE__ */ M("ZodISODate", (e, t) => {
  Im.init(e, t), Je.init(e, t);
});
function sg(e) {
  return Mh(og, e);
}
const ig = /* @__PURE__ */ M("ZodISOTime", (e, t) => {
  Tm.init(e, t), Je.init(e, t);
});
function lg(e) {
  return Nh(ig, e);
}
const ug = /* @__PURE__ */ M("ZodISODuration", (e, t) => {
  Sm.init(e, t), Je.init(e, t);
});
function cg(e) {
  return $h(ug, e);
}
const dg = (e, t) => {
  wu.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (n) => _f(e, n)
      // enumerable: false,
    },
    flatten: {
      value: (n) => vf(e, n)
      // enumerable: false,
    },
    addIssue: {
      value: (n) => e.issues.push(n)
      // enumerable: false,
    },
    addIssues: {
      value: (n) => e.issues.push(...n)
      // enumerable: false,
    },
    isEmpty: {
      get() {
        return e.issues.length === 0;
      }
      // enumerable: false,
    }
  });
}, da = M("ZodError", dg, {
  Parent: Error
}), pg = /* @__PURE__ */ bf(da), fg = /* @__PURE__ */ wf(da), mg = /* @__PURE__ */ ku(da), ju = /* @__PURE__ */ Iu(da), qe = /* @__PURE__ */ M("ZodType", (e, t) => (ze.init(e, t), e.def = t, Object.defineProperty(e, "_def", { value: t }), e.check = (...n) => e.clone(
  {
    ...t,
    checks: [
      ...t.checks ?? [],
      ...n.map((r) => typeof r == "function" ? { _zod: { check: r, def: { check: "custom" }, onattach: [] } } : r)
    ]
  }
  // { parent: true }
), e.clone = (n, r) => $n(e, n, r), e.brand = () => e, e.register = ((n, r) => (n.add(e, r), e)), e.parse = (n, r) => pg(e, n, r, { callee: e.parse }), e.safeParse = (n, r) => mg(e, n, r), e.parseAsync = async (n, r) => fg(e, n, r, { callee: e.parseAsync }), e.safeParseAsync = async (n, r) => ju(e, n, r), e.spa = e.safeParseAsync, e.refine = (n, r) => e.check(ly(n, r)), e.superRefine = (n) => e.check(uy(n)), e.overwrite = (n) => e.check(Tr(n)), e.optional = () => Qs(e), e.nullable = () => ei(e), e.nullish = () => Qs(ei(e)), e.nonoptional = (n) => ey(e, n), e.array = () => $(e), e.or = (n) => fe([e, n]), e.and = (n) => Vg(e, n), e.transform = (n) => ti(e, Wg(n)), e.default = (n) => Yg(e, n), e.prefault = (n) => Qg(e, n), e.catch = (n) => ny(e, n), e.pipe = (n) => ti(e, n), e.readonly = () => oy(e), e.describe = (n) => {
  const r = e.clone();
  return sr.add(r, { description: n }), r;
}, Object.defineProperty(e, "description", {
  get() {
    var n;
    return (n = sr.get(e)) == null ? void 0 : n.description;
  },
  configurable: !0
}), e.meta = (...n) => {
  if (n.length === 0)
    return sr.get(e);
  const r = e.clone();
  return sr.add(r, n[0]), r;
}, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)), zu = /* @__PURE__ */ M("_ZodString", (e, t) => {
  vo.init(e, t), qe.init(e, t);
  const n = e._zod.bag;
  e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, e.regex = (...r) => e.check(Vh(...r)), e.includes = (...r) => e.check(Gh(...r)), e.startsWith = (...r) => e.check(Hh(...r)), e.endsWith = (...r) => e.check(Wh(...r)), e.min = (...r) => e.check(Yr(...r)), e.max = (...r) => e.check(Pu(...r)), e.length = (...r) => e.check(Du(...r)), e.nonempty = (...r) => e.check(Yr(1, ...r)), e.lowercase = (r) => e.check(Fh(r)), e.uppercase = (r) => e.check(Bh(r)), e.trim = () => e.check(Kh()), e.normalize = (...r) => e.check(Jh(...r)), e.toLowerCase = () => e.check(Yh()), e.toUpperCase = () => e.check(Xh());
}), hg = /* @__PURE__ */ M("ZodString", (e, t) => {
  vo.init(e, t), zu.init(e, t), e.email = (n) => e.check(ch(gg, n)), e.url = (n) => e.check(hh(yg, n)), e.jwt = (n) => e.check(Oh(Mg, n)), e.emoji = (n) => e.check(gh(vg, n)), e.guid = (n) => e.check(Gs(Ys, n)), e.uuid = (n) => e.check(dh(qr, n)), e.uuidv4 = (n) => e.check(ph(qr, n)), e.uuidv6 = (n) => e.check(fh(qr, n)), e.uuidv7 = (n) => e.check(mh(qr, n)), e.nanoid = (n) => e.check(yh(_g, n)), e.guid = (n) => e.check(Gs(Ys, n)), e.cuid = (n) => e.check(vh(bg, n)), e.cuid2 = (n) => e.check(_h(wg, n)), e.ulid = (n) => e.check(bh(xg, n)), e.base64 = (n) => e.check(Eh(Ag, n)), e.base64url = (n) => e.check(Ch(Og, n)), e.xid = (n) => e.check(wh(kg, n)), e.ksuid = (n) => e.check(xh(Ig, n)), e.ipv4 = (n) => e.check(kh(Tg, n)), e.ipv6 = (n) => e.check(Ih(Sg, n)), e.cidrv4 = (n) => e.check(Th(Eg, n)), e.cidrv6 = (n) => e.check(Sh(Cg, n)), e.e164 = (n) => e.check(Ah(Rg, n)), e.datetime = (n) => e.check(ag(n)), e.date = (n) => e.check(sg(n)), e.time = (n) => e.check(lg(n)), e.duration = (n) => e.check(cg(n));
});
function l(e) {
  return uh(hg, e);
}
const Je = /* @__PURE__ */ M("ZodStringFormat", (e, t) => {
  Be.init(e, t), zu.init(e, t);
}), gg = /* @__PURE__ */ M("ZodEmail", (e, t) => {
  mm.init(e, t), Je.init(e, t);
}), Ys = /* @__PURE__ */ M("ZodGUID", (e, t) => {
  pm.init(e, t), Je.init(e, t);
}), qr = /* @__PURE__ */ M("ZodUUID", (e, t) => {
  fm.init(e, t), Je.init(e, t);
}), yg = /* @__PURE__ */ M("ZodURL", (e, t) => {
  hm.init(e, t), Je.init(e, t);
}), vg = /* @__PURE__ */ M("ZodEmoji", (e, t) => {
  gm.init(e, t), Je.init(e, t);
}), _g = /* @__PURE__ */ M("ZodNanoID", (e, t) => {
  ym.init(e, t), Je.init(e, t);
}), bg = /* @__PURE__ */ M("ZodCUID", (e, t) => {
  vm.init(e, t), Je.init(e, t);
}), wg = /* @__PURE__ */ M("ZodCUID2", (e, t) => {
  _m.init(e, t), Je.init(e, t);
}), xg = /* @__PURE__ */ M("ZodULID", (e, t) => {
  bm.init(e, t), Je.init(e, t);
}), kg = /* @__PURE__ */ M("ZodXID", (e, t) => {
  wm.init(e, t), Je.init(e, t);
}), Ig = /* @__PURE__ */ M("ZodKSUID", (e, t) => {
  xm.init(e, t), Je.init(e, t);
}), Tg = /* @__PURE__ */ M("ZodIPv4", (e, t) => {
  Em.init(e, t), Je.init(e, t);
}), Sg = /* @__PURE__ */ M("ZodIPv6", (e, t) => {
  Cm.init(e, t), Je.init(e, t);
}), Eg = /* @__PURE__ */ M("ZodCIDRv4", (e, t) => {
  Am.init(e, t), Je.init(e, t);
}), Cg = /* @__PURE__ */ M("ZodCIDRv6", (e, t) => {
  Om.init(e, t), Je.init(e, t);
}), Ag = /* @__PURE__ */ M("ZodBase64", (e, t) => {
  Rm.init(e, t), Je.init(e, t);
}), Og = /* @__PURE__ */ M("ZodBase64URL", (e, t) => {
  Nm.init(e, t), Je.init(e, t);
}), Rg = /* @__PURE__ */ M("ZodE164", (e, t) => {
  $m.init(e, t), Je.init(e, t);
}), Mg = /* @__PURE__ */ M("ZodJWT", (e, t) => {
  Dm.init(e, t), Je.init(e, t);
}), _o = /* @__PURE__ */ M("ZodNumber", (e, t) => {
  Mu.init(e, t), qe.init(e, t), e.gt = (r, a) => e.check(Ws(r, a)), e.gte = (r, a) => e.check(Sa(r, a)), e.min = (r, a) => e.check(Sa(r, a)), e.lt = (r, a) => e.check(Hs(r, a)), e.lte = (r, a) => e.check(Ta(r, a)), e.max = (r, a) => e.check(Ta(r, a)), e.int = (r) => e.check(Xs(r)), e.safe = (r) => e.check(Xs(r)), e.positive = (r) => e.check(Ws(0, r)), e.nonnegative = (r) => e.check(Sa(0, r)), e.negative = (r) => e.check(Hs(0, r)), e.nonpositive = (r) => e.check(Ta(0, r)), e.multipleOf = (r, a) => e.check(Js(r, a)), e.step = (r, a) => e.check(Js(r, a)), e.finite = () => e;
  const n = e._zod.bag;
  e.minValue = Math.max(n.minimum ?? Number.NEGATIVE_INFINITY, n.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(n.maximum ?? Number.POSITIVE_INFINITY, n.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? 0.5), e.isFinite = !0, e.format = n.format ?? null;
});
function _(e) {
  return Ph(_o, e);
}
const Ng = /* @__PURE__ */ M("ZodNumberFormat", (e, t) => {
  jm.init(e, t), _o.init(e, t);
});
function Xs(e) {
  return jh(Ng, e);
}
const $g = /* @__PURE__ */ M("ZodBoolean", (e, t) => {
  zm.init(e, t), qe.init(e, t);
});
function Q(e) {
  return zh($g, e);
}
const Pg = /* @__PURE__ */ M("ZodNull", (e, t) => {
  Zm.init(e, t), qe.init(e, t);
});
function Dg(e) {
  return Zh(Pg, e);
}
const jg = /* @__PURE__ */ M("ZodAny", (e, t) => {
  Um.init(e, t), qe.init(e, t);
});
function Et() {
  return Uh(jg);
}
const zg = /* @__PURE__ */ M("ZodUnknown", (e, t) => {
  qm.init(e, t), qe.init(e, t);
});
function be() {
  return qh(zg);
}
const Zg = /* @__PURE__ */ M("ZodNever", (e, t) => {
  Lm.init(e, t), qe.init(e, t);
});
function Ve(e) {
  return Lh(Zg, e);
}
const Ug = /* @__PURE__ */ M("ZodArray", (e, t) => {
  Vm.init(e, t), qe.init(e, t), e.element = t.element, e.min = (n, r) => e.check(Yr(n, r)), e.nonempty = (n) => e.check(Yr(1, n)), e.max = (n, r) => e.check(Pu(n, r)), e.length = (n, r) => e.check(Du(n, r)), e.unwrap = () => e.element;
});
function $(e, t) {
  return Qh(Ug, e, t);
}
const bo = /* @__PURE__ */ M("ZodObject", (e, t) => {
  Fm.init(e, t), qe.init(e, t), Pe(e, "shape", () => t.shape), e.keyof = () => se(Object.keys(e._zod.def.shape)), e.catchall = (n) => e.clone({ ...e._zod.def, catchall: n }), e.passthrough = () => e.clone({ ...e._zod.def, catchall: be() }), e.loose = () => e.clone({ ...e._zod.def, catchall: be() }), e.strict = () => e.clone({ ...e._zod.def, catchall: Ve() }), e.strip = () => e.clone({ ...e._zod.def, catchall: void 0 }), e.extend = (n) => mf(e, n), e.merge = (n) => hf(e, n), e.pick = (n) => pf(e, n), e.omit = (n) => ff(e, n), e.partial = (...n) => gf(Uu, e, n[0]), e.required = (...n) => yf(qu, e, n[0]);
});
function d(e, t) {
  const n = {
    type: "object",
    get shape() {
      return kr(this, "shape", { ...e }), this.shape;
    },
    ...K(t)
  };
  return new bo(n);
}
function He(e, t) {
  return new bo({
    type: "object",
    get shape() {
      return kr(this, "shape", { ...e }), this.shape;
    },
    catchall: Ve(),
    ...K(t)
  });
}
function Wa(e, t) {
  return new bo({
    type: "object",
    get shape() {
      return kr(this, "shape", { ...e }), this.shape;
    },
    catchall: be(),
    ...K(t)
  });
}
const Zu = /* @__PURE__ */ M("ZodUnion", (e, t) => {
  Nu.init(e, t), qe.init(e, t), e.options = t.options;
});
function fe(e, t) {
  return new Zu({
    type: "union",
    options: e,
    ...K(t)
  });
}
const qg = /* @__PURE__ */ M("ZodDiscriminatedUnion", (e, t) => {
  Zu.init(e, t), Bm.init(e, t);
});
function we(e, t, n) {
  return new qg({
    type: "union",
    options: t,
    discriminator: e,
    ...K(n)
  });
}
const Lg = /* @__PURE__ */ M("ZodIntersection", (e, t) => {
  Gm.init(e, t), qe.init(e, t);
});
function Vg(e, t) {
  return new Lg({
    type: "intersection",
    left: e,
    right: t
  });
}
const Fg = /* @__PURE__ */ M("ZodTuple", (e, t) => {
  Hm.init(e, t), qe.init(e, t), e.rest = (n) => e.clone({
    ...e._zod.def,
    rest: n
  });
});
function Ja(e, t, n) {
  const r = t instanceof ze, a = r ? n : t, o = r ? t : null;
  return new Fg({
    type: "tuple",
    items: e,
    rest: o,
    ...K(a)
  });
}
const Bg = /* @__PURE__ */ M("ZodRecord", (e, t) => {
  Wm.init(e, t), qe.init(e, t), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Ye(e, t, n) {
  return new Bg({
    type: "record",
    keyType: e,
    valueType: t,
    ...K(n)
  });
}
const Ka = /* @__PURE__ */ M("ZodEnum", (e, t) => {
  Jm.init(e, t), qe.init(e, t), e.enum = t.entries, e.options = Object.values(t.entries);
  const n = new Set(Object.keys(t.entries));
  e.extract = (r, a) => {
    const o = {};
    for (const s of r)
      if (n.has(s))
        o[s] = t.entries[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new Ka({
      ...t,
      checks: [],
      ...K(a),
      entries: o
    });
  }, e.exclude = (r, a) => {
    const o = { ...t.entries };
    for (const s of r)
      if (n.has(s))
        delete o[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new Ka({
      ...t,
      checks: [],
      ...K(a),
      entries: o
    });
  };
});
function se(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new Ka({
    type: "enum",
    entries: n,
    ...K(t)
  });
}
const Gg = /* @__PURE__ */ M("ZodLiteral", (e, t) => {
  Km.init(e, t), qe.init(e, t), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function m(e, t) {
  return new Gg({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...K(t)
  });
}
const Hg = /* @__PURE__ */ M("ZodTransform", (e, t) => {
  Ym.init(e, t), qe.init(e, t), e._zod.parse = (n, r) => {
    n.addIssue = (o) => {
      if (typeof o == "string")
        n.issues.push(mr(o, n.value, t));
      else {
        const s = o;
        s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), s.input ?? (s.input = n.value), s.inst ?? (s.inst = e), s.continue ?? (s.continue = !0), n.issues.push(mr(s));
      }
    };
    const a = t.transform(n.value, n);
    return a instanceof Promise ? a.then((o) => (n.value = o, n)) : (n.value = a, n);
  };
});
function Wg(e) {
  return new Hg({
    type: "transform",
    transform: e
  });
}
const Uu = /* @__PURE__ */ M("ZodOptional", (e, t) => {
  Xm.init(e, t), qe.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Qs(e) {
  return new Uu({
    type: "optional",
    innerType: e
  });
}
const Jg = /* @__PURE__ */ M("ZodNullable", (e, t) => {
  Qm.init(e, t), qe.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function ei(e) {
  return new Jg({
    type: "nullable",
    innerType: e
  });
}
const Kg = /* @__PURE__ */ M("ZodDefault", (e, t) => {
  eh.init(e, t), qe.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Yg(e, t) {
  return new Kg({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : t;
    }
  });
}
const Xg = /* @__PURE__ */ M("ZodPrefault", (e, t) => {
  th.init(e, t), qe.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Qg(e, t) {
  return new Xg({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : t;
    }
  });
}
const qu = /* @__PURE__ */ M("ZodNonOptional", (e, t) => {
  nh.init(e, t), qe.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function ey(e, t) {
  return new qu({
    type: "nonoptional",
    innerType: e,
    ...K(t)
  });
}
const ty = /* @__PURE__ */ M("ZodCatch", (e, t) => {
  rh.init(e, t), qe.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function ny(e, t) {
  return new ty({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t
  });
}
const ry = /* @__PURE__ */ M("ZodPipe", (e, t) => {
  ah.init(e, t), qe.init(e, t), e.in = t.in, e.out = t.out;
});
function ti(e, t) {
  return new ry({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const ay = /* @__PURE__ */ M("ZodReadonly", (e, t) => {
  oh.init(e, t), qe.init(e, t);
});
function oy(e) {
  return new ay({
    type: "readonly",
    innerType: e
  });
}
const sy = /* @__PURE__ */ M("ZodLazy", (e, t) => {
  sh.init(e, t), qe.init(e, t), e.unwrap = () => e._zod.def.getter();
});
function Lu(e) {
  return new sy({
    type: "lazy",
    getter: e
  });
}
const wo = /* @__PURE__ */ M("ZodCustom", (e, t) => {
  ih.init(e, t), qe.init(e, t);
});
function iy(e) {
  const t = new xt({
    check: "custom"
    // ...util.normalizeParams(params),
  });
  return t._zod.check = e, t;
}
function Vu(e, t) {
  return eg(wo, e ?? (() => !0), t);
}
function ly(e, t = {}) {
  return tg(wo, e, t);
}
function uy(e) {
  const t = iy((n) => (n.addIssue = (r) => {
    if (typeof r == "string")
      n.issues.push(mr(r, n.value, t._zod.def));
    else {
      const a = r;
      a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), a.input ?? (a.input = n.value), a.inst ?? (a.inst = t), a.continue ?? (a.continue = !t._zod.def.abort), n.issues.push(mr(a));
    }
  }, e(n.value, n)));
  return t;
}
function Xr(e, t = {
  error: `Input not instance of ${e.name}`
}) {
  const n = new wo({
    type: "custom",
    check: "custom",
    fn: (r) => r instanceof e,
    abort: !0,
    ...K(t)
  });
  return n._zod.bag.Class = e, n;
}
function cy(e) {
  return Dh(_o, e);
}
var Oe;
(function(e) {
  e.assertEqual = (a) => {
  };
  function t(a) {
  }
  e.assertIs = t;
  function n(a) {
    throw new Error();
  }
  e.assertNever = n, e.arrayToEnum = (a) => {
    const o = {};
    for (const s of a)
      o[s] = s;
    return o;
  }, e.getValidEnumValues = (a) => {
    const o = e.objectKeys(a).filter((i) => typeof a[a[i]] != "number"), s = {};
    for (const i of o)
      s[i] = a[i];
    return e.objectValues(s);
  }, e.objectValues = (a) => e.objectKeys(a).map(function(o) {
    return a[o];
  }), e.objectKeys = typeof Object.keys == "function" ? (a) => Object.keys(a) : (a) => {
    const o = [];
    for (const s in a)
      Object.prototype.hasOwnProperty.call(a, s) && o.push(s);
    return o;
  }, e.find = (a, o) => {
    for (const s of a)
      if (o(s))
        return s;
  }, e.isInteger = typeof Number.isInteger == "function" ? (a) => Number.isInteger(a) : (a) => typeof a == "number" && Number.isFinite(a) && Math.floor(a) === a;
  function r(a, o = " | ") {
    return a.map((s) => typeof s == "string" ? `'${s}'` : s).join(o);
  }
  e.joinValues = r, e.jsonStringifyReplacer = (a, o) => typeof o == "bigint" ? o.toString() : o;
})(Oe || (Oe = {}));
var ni;
(function(e) {
  e.mergeShapes = (t, n) => ({
    ...t,
    ...n
    // second overwrites first
  });
})(ni || (ni = {}));
const Y = Oe.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), ln = (e) => {
  switch (typeof e) {
    case "undefined":
      return Y.undefined;
    case "string":
      return Y.string;
    case "number":
      return Number.isNaN(e) ? Y.nan : Y.number;
    case "boolean":
      return Y.boolean;
    case "function":
      return Y.function;
    case "bigint":
      return Y.bigint;
    case "symbol":
      return Y.symbol;
    case "object":
      return Array.isArray(e) ? Y.array : e === null ? Y.null : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function" ? Y.promise : typeof Map < "u" && e instanceof Map ? Y.map : typeof Set < "u" && e instanceof Set ? Y.set : typeof Date < "u" && e instanceof Date ? Y.date : Y.object;
    default:
      return Y.unknown;
  }
}, q = Oe.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
class Qt extends Error {
  get errors() {
    return this.issues;
  }
  constructor(t) {
    super(), this.issues = [], this.addIssue = (r) => {
      this.issues = [...this.issues, r];
    }, this.addIssues = (r = []) => {
      this.issues = [...this.issues, ...r];
    };
    const n = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, n) : this.__proto__ = n, this.name = "ZodError", this.issues = t;
  }
  format(t) {
    const n = t || function(o) {
      return o.message;
    }, r = { _errors: [] }, a = (o) => {
      for (const s of o.issues)
        if (s.code === "invalid_union")
          s.unionErrors.map(a);
        else if (s.code === "invalid_return_type")
          a(s.returnTypeError);
        else if (s.code === "invalid_arguments")
          a(s.argumentsError);
        else if (s.path.length === 0)
          r._errors.push(n(s));
        else {
          let i = r, u = 0;
          for (; u < s.path.length; ) {
            const c = s.path[u];
            u === s.path.length - 1 ? (i[c] = i[c] || { _errors: [] }, i[c]._errors.push(n(s))) : i[c] = i[c] || { _errors: [] }, i = i[c], u++;
          }
        }
    };
    return a(this), r;
  }
  static assert(t) {
    if (!(t instanceof Qt))
      throw new Error(`Not a ZodError: ${t}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, Oe.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(t = (n) => n.message) {
    const n = {}, r = [];
    for (const a of this.issues)
      if (a.path.length > 0) {
        const o = a.path[0];
        n[o] = n[o] || [], n[o].push(t(a));
      } else
        r.push(t(a));
    return { formErrors: r, fieldErrors: n };
  }
  get formErrors() {
    return this.flatten();
  }
}
Qt.create = (e) => new Qt(e);
const Ya = (e, t) => {
  let n;
  switch (e.code) {
    case q.invalid_type:
      e.received === Y.undefined ? n = "Required" : n = `Expected ${e.expected}, received ${e.received}`;
      break;
    case q.invalid_literal:
      n = `Invalid literal value, expected ${JSON.stringify(e.expected, Oe.jsonStringifyReplacer)}`;
      break;
    case q.unrecognized_keys:
      n = `Unrecognized key(s) in object: ${Oe.joinValues(e.keys, ", ")}`;
      break;
    case q.invalid_union:
      n = "Invalid input";
      break;
    case q.invalid_union_discriminator:
      n = `Invalid discriminator value. Expected ${Oe.joinValues(e.options)}`;
      break;
    case q.invalid_enum_value:
      n = `Invalid enum value. Expected ${Oe.joinValues(e.options)}, received '${e.received}'`;
      break;
    case q.invalid_arguments:
      n = "Invalid function arguments";
      break;
    case q.invalid_return_type:
      n = "Invalid function return type";
      break;
    case q.invalid_date:
      n = "Invalid date";
      break;
    case q.invalid_string:
      typeof e.validation == "object" ? "includes" in e.validation ? (n = `Invalid input: must include "${e.validation.includes}"`, typeof e.validation.position == "number" && (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? n = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? n = `Invalid input: must end with "${e.validation.endsWith}"` : Oe.assertNever(e.validation) : e.validation !== "regex" ? n = `Invalid ${e.validation}` : n = "Invalid";
      break;
    case q.too_small:
      e.type === "array" ? n = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : e.type === "string" ? n = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : e.type === "number" ? n = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "bigint" ? n = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "date" ? n = `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : n = "Invalid input";
      break;
    case q.too_big:
      e.type === "array" ? n = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : e.type === "string" ? n = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : e.type === "number" ? n = `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "bigint" ? n = `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "date" ? n = `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : n = "Invalid input";
      break;
    case q.custom:
      n = "Invalid input";
      break;
    case q.invalid_intersection_types:
      n = "Intersection results could not be merged";
      break;
    case q.not_multiple_of:
      n = `Number must be a multiple of ${e.multipleOf}`;
      break;
    case q.not_finite:
      n = "Number must be finite";
      break;
    default:
      n = t.defaultError, Oe.assertNever(e);
  }
  return { message: n };
};
let dy = Ya;
function py() {
  return dy;
}
const fy = (e) => {
  const { data: t, path: n, errorMaps: r, issueData: a } = e, o = [...n, ...a.path || []], s = {
    ...a,
    path: o
  };
  if (a.message !== void 0)
    return {
      ...a,
      path: o,
      message: a.message
    };
  let i = "";
  const u = r.filter((c) => !!c).slice().reverse();
  for (const c of u)
    i = c(s, { data: t, defaultError: i }).message;
  return {
    ...a,
    path: o,
    message: i
  };
};
function H(e, t) {
  const n = py(), r = fy({
    issueData: t,
    data: e.data,
    path: e.path,
    errorMaps: [
      e.common.contextualErrorMap,
      // contextual error map is first priority
      e.schemaErrorMap,
      // then schema-bound map if available
      n,
      // then global override map
      n === Ya ? void 0 : Ya
      // then global default map
    ].filter((a) => !!a)
  });
  e.common.issues.push(r);
}
class At {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(t, n) {
    const r = [];
    for (const a of n) {
      if (a.status === "aborted")
        return he;
      a.status === "dirty" && t.dirty(), r.push(a.value);
    }
    return { status: t.value, value: r };
  }
  static async mergeObjectAsync(t, n) {
    const r = [];
    for (const a of n) {
      const o = await a.key, s = await a.value;
      r.push({
        key: o,
        value: s
      });
    }
    return At.mergeObjectSync(t, r);
  }
  static mergeObjectSync(t, n) {
    const r = {};
    for (const a of n) {
      const { key: o, value: s } = a;
      if (o.status === "aborted" || s.status === "aborted")
        return he;
      o.status === "dirty" && t.dirty(), s.status === "dirty" && t.dirty(), o.value !== "__proto__" && (typeof s.value < "u" || a.alwaysSet) && (r[o.value] = s.value);
    }
    return { status: t.value, value: r };
  }
}
const he = Object.freeze({
  status: "aborted"
}), ir = (e) => ({ status: "dirty", value: e }), jt = (e) => ({ status: "valid", value: e }), ri = (e) => e.status === "aborted", ai = (e) => e.status === "dirty", Vn = (e) => e.status === "valid", Qr = (e) => typeof Promise < "u" && e instanceof Promise;
var X;
(function(e) {
  e.errToObj = (t) => typeof t == "string" ? { message: t } : t || {}, e.toString = (t) => typeof t == "string" ? t : t == null ? void 0 : t.message;
})(X || (X = {}));
class vn {
  constructor(t, n, r, a) {
    this._cachedPath = [], this.parent = t, this.data = n, this._path = r, this._key = a;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const oi = (e, t) => {
  if (Vn(t))
    return { success: !0, data: t.value };
  if (!e.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const n = new Qt(e.common.issues);
      return this._error = n, this._error;
    }
  };
};
function ve(e) {
  if (!e)
    return {};
  const { errorMap: t, invalid_type_error: n, required_error: r, description: a } = e;
  if (t && (n || r))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return t ? { errorMap: t, description: a } : { errorMap: (s, i) => {
    const { message: u } = e;
    return s.code === "invalid_enum_value" ? { message: u ?? i.defaultError } : typeof i.data > "u" ? { message: u ?? r ?? i.defaultError } : s.code !== "invalid_type" ? { message: i.defaultError } : { message: u ?? n ?? i.defaultError };
  }, description: a };
}
class Ae {
  get description() {
    return this._def.description;
  }
  _getType(t) {
    return ln(t.data);
  }
  _getOrReturnCtx(t, n) {
    return n || {
      common: t.parent.common,
      data: t.data,
      parsedType: ln(t.data),
      schemaErrorMap: this._def.errorMap,
      path: t.path,
      parent: t.parent
    };
  }
  _processInputParams(t) {
    return {
      status: new At(),
      ctx: {
        common: t.parent.common,
        data: t.data,
        parsedType: ln(t.data),
        schemaErrorMap: this._def.errorMap,
        path: t.path,
        parent: t.parent
      }
    };
  }
  _parseSync(t) {
    const n = this._parse(t);
    if (Qr(n))
      throw new Error("Synchronous parse encountered promise.");
    return n;
  }
  _parseAsync(t) {
    const n = this._parse(t);
    return Promise.resolve(n);
  }
  parse(t, n) {
    const r = this.safeParse(t, n);
    if (r.success)
      return r.data;
    throw r.error;
  }
  safeParse(t, n) {
    const r = {
      common: {
        issues: [],
        async: (n == null ? void 0 : n.async) ?? !1,
        contextualErrorMap: n == null ? void 0 : n.errorMap
      },
      path: (n == null ? void 0 : n.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: ln(t)
    }, a = this._parseSync({ data: t, path: r.path, parent: r });
    return oi(r, a);
  }
  "~validate"(t) {
    var r, a;
    const n = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: ln(t)
    };
    if (!this["~standard"].async)
      try {
        const o = this._parseSync({ data: t, path: [], parent: n });
        return Vn(o) ? {
          value: o.value
        } : {
          issues: n.common.issues
        };
      } catch (o) {
        (a = (r = o == null ? void 0 : o.message) == null ? void 0 : r.toLowerCase()) != null && a.includes("encountered") && (this["~standard"].async = !0), n.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: t, path: [], parent: n }).then((o) => Vn(o) ? {
      value: o.value
    } : {
      issues: n.common.issues
    });
  }
  async parseAsync(t, n) {
    const r = await this.safeParseAsync(t, n);
    if (r.success)
      return r.data;
    throw r.error;
  }
  async safeParseAsync(t, n) {
    const r = {
      common: {
        issues: [],
        contextualErrorMap: n == null ? void 0 : n.errorMap,
        async: !0
      },
      path: (n == null ? void 0 : n.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: ln(t)
    }, a = this._parse({ data: t, path: r.path, parent: r }), o = await (Qr(a) ? a : Promise.resolve(a));
    return oi(r, o);
  }
  refine(t, n) {
    const r = (a) => typeof n == "string" || typeof n > "u" ? { message: n } : typeof n == "function" ? n(a) : n;
    return this._refinement((a, o) => {
      const s = t(a), i = () => o.addIssue({
        code: q.custom,
        ...r(a)
      });
      return typeof Promise < "u" && s instanceof Promise ? s.then((u) => u ? !0 : (i(), !1)) : s ? !0 : (i(), !1);
    });
  }
  refinement(t, n) {
    return this._refinement((r, a) => t(r) ? !0 : (a.addIssue(typeof n == "function" ? n(r, a) : n), !1));
  }
  _refinement(t) {
    return new Gn({
      schema: this,
      typeName: L.ZodEffects,
      effect: { type: "refinement", refinement: t }
    });
  }
  superRefine(t) {
    return this._refinement(t);
  }
  constructor(t) {
    this.spa = this.safeParseAsync, this._def = t, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (n) => this["~validate"](n)
    };
  }
  optional() {
    return hn.create(this, this._def);
  }
  nullable() {
    return Hn.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return Bt.create(this);
  }
  promise() {
    return ra.create(this, this._def);
  }
  or(t) {
    return ta.create([this, t], this._def);
  }
  and(t) {
    return na.create(this, t, this._def);
  }
  transform(t) {
    return new Gn({
      ...ve(this._def),
      schema: this,
      typeName: L.ZodEffects,
      effect: { type: "transform", transform: t }
    });
  }
  default(t) {
    const n = typeof t == "function" ? t : () => t;
    return new eo({
      ...ve(this._def),
      innerType: this,
      defaultValue: n,
      typeName: L.ZodDefault
    });
  }
  brand() {
    return new Dy({
      typeName: L.ZodBranded,
      type: this,
      ...ve(this._def)
    });
  }
  catch(t) {
    const n = typeof t == "function" ? t : () => t;
    return new to({
      ...ve(this._def),
      innerType: this,
      catchValue: n,
      typeName: L.ZodCatch
    });
  }
  describe(t) {
    const n = this.constructor;
    return new n({
      ...this._def,
      description: t
    });
  }
  pipe(t) {
    return xo.create(this, t);
  }
  readonly() {
    return no.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const my = /^c[^\s-]{8,}$/i, hy = /^[0-9a-z]+$/, gy = /^[0-9A-HJKMNP-TV-Z]{26}$/i, yy = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, vy = /^[a-z0-9_-]{21}$/i, _y = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, by = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, wy = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, xy = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let Ea;
const ky = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Iy = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Ty = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Sy = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ey = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Cy = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Fu = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Ay = new RegExp(`^${Fu}$`);
function Bu(e) {
  let t = "[0-5]\\d";
  e.precision ? t = `${t}\\.\\d{${e.precision}}` : e.precision == null && (t = `${t}(\\.\\d+)?`);
  const n = e.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`;
}
function Oy(e) {
  return new RegExp(`^${Bu(e)}$`);
}
function Ry(e) {
  let t = `${Fu}T${Bu(e)}`;
  const n = [];
  return n.push(e.local ? "Z?" : "Z"), e.offset && n.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${n.join("|")})`, new RegExp(`^${t}$`);
}
function My(e, t) {
  return !!((t === "v4" || !t) && ky.test(e) || (t === "v6" || !t) && Ty.test(e));
}
function Ny(e, t) {
  if (!_y.test(e))
    return !1;
  try {
    const [n] = e.split(".");
    if (!n)
      return !1;
    const r = n.replace(/-/g, "+").replace(/_/g, "/").padEnd(n.length + (4 - n.length % 4) % 4, "="), a = JSON.parse(atob(r));
    return !(typeof a != "object" || a === null || "typ" in a && (a == null ? void 0 : a.typ) !== "JWT" || !a.alg || t && a.alg !== t);
  } catch {
    return !1;
  }
}
function $y(e, t) {
  return !!((t === "v4" || !t) && Iy.test(e) || (t === "v6" || !t) && Sy.test(e));
}
class pn extends Ae {
  _parse(t) {
    if (this._def.coerce && (t.data = String(t.data)), this._getType(t) !== Y.string) {
      const o = this._getOrReturnCtx(t);
      return H(o, {
        code: q.invalid_type,
        expected: Y.string,
        received: o.parsedType
      }), he;
    }
    const r = new At();
    let a;
    for (const o of this._def.checks)
      if (o.kind === "min")
        t.data.length < o.value && (a = this._getOrReturnCtx(t, a), H(a, {
          code: q.too_small,
          minimum: o.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: o.message
        }), r.dirty());
      else if (o.kind === "max")
        t.data.length > o.value && (a = this._getOrReturnCtx(t, a), H(a, {
          code: q.too_big,
          maximum: o.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: o.message
        }), r.dirty());
      else if (o.kind === "length") {
        const s = t.data.length > o.value, i = t.data.length < o.value;
        (s || i) && (a = this._getOrReturnCtx(t, a), s ? H(a, {
          code: q.too_big,
          maximum: o.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: o.message
        }) : i && H(a, {
          code: q.too_small,
          minimum: o.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: o.message
        }), r.dirty());
      } else if (o.kind === "email")
        wy.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
          validation: "email",
          code: q.invalid_string,
          message: o.message
        }), r.dirty());
      else if (o.kind === "emoji")
        Ea || (Ea = new RegExp(xy, "u")), Ea.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
          validation: "emoji",
          code: q.invalid_string,
          message: o.message
        }), r.dirty());
      else if (o.kind === "uuid")
        yy.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
          validation: "uuid",
          code: q.invalid_string,
          message: o.message
        }), r.dirty());
      else if (o.kind === "nanoid")
        vy.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
          validation: "nanoid",
          code: q.invalid_string,
          message: o.message
        }), r.dirty());
      else if (o.kind === "cuid")
        my.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
          validation: "cuid",
          code: q.invalid_string,
          message: o.message
        }), r.dirty());
      else if (o.kind === "cuid2")
        hy.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
          validation: "cuid2",
          code: q.invalid_string,
          message: o.message
        }), r.dirty());
      else if (o.kind === "ulid")
        gy.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
          validation: "ulid",
          code: q.invalid_string,
          message: o.message
        }), r.dirty());
      else if (o.kind === "url")
        try {
          new URL(t.data);
        } catch {
          a = this._getOrReturnCtx(t, a), H(a, {
            validation: "url",
            code: q.invalid_string,
            message: o.message
          }), r.dirty();
        }
      else o.kind === "regex" ? (o.regex.lastIndex = 0, o.regex.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
        validation: "regex",
        code: q.invalid_string,
        message: o.message
      }), r.dirty())) : o.kind === "trim" ? t.data = t.data.trim() : o.kind === "includes" ? t.data.includes(o.value, o.position) || (a = this._getOrReturnCtx(t, a), H(a, {
        code: q.invalid_string,
        validation: { includes: o.value, position: o.position },
        message: o.message
      }), r.dirty()) : o.kind === "toLowerCase" ? t.data = t.data.toLowerCase() : o.kind === "toUpperCase" ? t.data = t.data.toUpperCase() : o.kind === "startsWith" ? t.data.startsWith(o.value) || (a = this._getOrReturnCtx(t, a), H(a, {
        code: q.invalid_string,
        validation: { startsWith: o.value },
        message: o.message
      }), r.dirty()) : o.kind === "endsWith" ? t.data.endsWith(o.value) || (a = this._getOrReturnCtx(t, a), H(a, {
        code: q.invalid_string,
        validation: { endsWith: o.value },
        message: o.message
      }), r.dirty()) : o.kind === "datetime" ? Ry(o).test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
        code: q.invalid_string,
        validation: "datetime",
        message: o.message
      }), r.dirty()) : o.kind === "date" ? Ay.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
        code: q.invalid_string,
        validation: "date",
        message: o.message
      }), r.dirty()) : o.kind === "time" ? Oy(o).test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
        code: q.invalid_string,
        validation: "time",
        message: o.message
      }), r.dirty()) : o.kind === "duration" ? by.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
        validation: "duration",
        code: q.invalid_string,
        message: o.message
      }), r.dirty()) : o.kind === "ip" ? My(t.data, o.version) || (a = this._getOrReturnCtx(t, a), H(a, {
        validation: "ip",
        code: q.invalid_string,
        message: o.message
      }), r.dirty()) : o.kind === "jwt" ? Ny(t.data, o.alg) || (a = this._getOrReturnCtx(t, a), H(a, {
        validation: "jwt",
        code: q.invalid_string,
        message: o.message
      }), r.dirty()) : o.kind === "cidr" ? $y(t.data, o.version) || (a = this._getOrReturnCtx(t, a), H(a, {
        validation: "cidr",
        code: q.invalid_string,
        message: o.message
      }), r.dirty()) : o.kind === "base64" ? Ey.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
        validation: "base64",
        code: q.invalid_string,
        message: o.message
      }), r.dirty()) : o.kind === "base64url" ? Cy.test(t.data) || (a = this._getOrReturnCtx(t, a), H(a, {
        validation: "base64url",
        code: q.invalid_string,
        message: o.message
      }), r.dirty()) : Oe.assertNever(o);
    return { status: r.value, value: t.data };
  }
  _regex(t, n, r) {
    return this.refinement((a) => t.test(a), {
      validation: n,
      code: q.invalid_string,
      ...X.errToObj(r)
    });
  }
  _addCheck(t) {
    return new pn({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  email(t) {
    return this._addCheck({ kind: "email", ...X.errToObj(t) });
  }
  url(t) {
    return this._addCheck({ kind: "url", ...X.errToObj(t) });
  }
  emoji(t) {
    return this._addCheck({ kind: "emoji", ...X.errToObj(t) });
  }
  uuid(t) {
    return this._addCheck({ kind: "uuid", ...X.errToObj(t) });
  }
  nanoid(t) {
    return this._addCheck({ kind: "nanoid", ...X.errToObj(t) });
  }
  cuid(t) {
    return this._addCheck({ kind: "cuid", ...X.errToObj(t) });
  }
  cuid2(t) {
    return this._addCheck({ kind: "cuid2", ...X.errToObj(t) });
  }
  ulid(t) {
    return this._addCheck({ kind: "ulid", ...X.errToObj(t) });
  }
  base64(t) {
    return this._addCheck({ kind: "base64", ...X.errToObj(t) });
  }
  base64url(t) {
    return this._addCheck({
      kind: "base64url",
      ...X.errToObj(t)
    });
  }
  jwt(t) {
    return this._addCheck({ kind: "jwt", ...X.errToObj(t) });
  }
  ip(t) {
    return this._addCheck({ kind: "ip", ...X.errToObj(t) });
  }
  cidr(t) {
    return this._addCheck({ kind: "cidr", ...X.errToObj(t) });
  }
  datetime(t) {
    return typeof t == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: t
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof (t == null ? void 0 : t.precision) > "u" ? null : t == null ? void 0 : t.precision,
      offset: (t == null ? void 0 : t.offset) ?? !1,
      local: (t == null ? void 0 : t.local) ?? !1,
      ...X.errToObj(t == null ? void 0 : t.message)
    });
  }
  date(t) {
    return this._addCheck({ kind: "date", message: t });
  }
  time(t) {
    return typeof t == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: t
    }) : this._addCheck({
      kind: "time",
      precision: typeof (t == null ? void 0 : t.precision) > "u" ? null : t == null ? void 0 : t.precision,
      ...X.errToObj(t == null ? void 0 : t.message)
    });
  }
  duration(t) {
    return this._addCheck({ kind: "duration", ...X.errToObj(t) });
  }
  regex(t, n) {
    return this._addCheck({
      kind: "regex",
      regex: t,
      ...X.errToObj(n)
    });
  }
  includes(t, n) {
    return this._addCheck({
      kind: "includes",
      value: t,
      position: n == null ? void 0 : n.position,
      ...X.errToObj(n == null ? void 0 : n.message)
    });
  }
  startsWith(t, n) {
    return this._addCheck({
      kind: "startsWith",
      value: t,
      ...X.errToObj(n)
    });
  }
  endsWith(t, n) {
    return this._addCheck({
      kind: "endsWith",
      value: t,
      ...X.errToObj(n)
    });
  }
  min(t, n) {
    return this._addCheck({
      kind: "min",
      value: t,
      ...X.errToObj(n)
    });
  }
  max(t, n) {
    return this._addCheck({
      kind: "max",
      value: t,
      ...X.errToObj(n)
    });
  }
  length(t, n) {
    return this._addCheck({
      kind: "length",
      value: t,
      ...X.errToObj(n)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(t) {
    return this.min(1, X.errToObj(t));
  }
  trim() {
    return new pn({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new pn({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new pn({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((t) => t.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((t) => t.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((t) => t.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((t) => t.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((t) => t.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((t) => t.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((t) => t.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((t) => t.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((t) => t.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((t) => t.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((t) => t.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((t) => t.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((t) => t.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((t) => t.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((t) => t.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((t) => t.kind === "base64url");
  }
  get minLength() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t;
  }
  get maxLength() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t;
  }
}
pn.create = (e) => new pn({
  checks: [],
  typeName: L.ZodString,
  coerce: (e == null ? void 0 : e.coerce) ?? !1,
  ...ve(e)
});
function Py(e, t) {
  const n = (e.toString().split(".")[1] || "").length, r = (t.toString().split(".")[1] || "").length, a = n > r ? n : r, o = Number.parseInt(e.toFixed(a).replace(".", "")), s = Number.parseInt(t.toFixed(a).replace(".", ""));
  return o % s / 10 ** a;
}
class Fn extends Ae {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(t) {
    if (this._def.coerce && (t.data = Number(t.data)), this._getType(t) !== Y.number) {
      const o = this._getOrReturnCtx(t);
      return H(o, {
        code: q.invalid_type,
        expected: Y.number,
        received: o.parsedType
      }), he;
    }
    let r;
    const a = new At();
    for (const o of this._def.checks)
      o.kind === "int" ? Oe.isInteger(t.data) || (r = this._getOrReturnCtx(t, r), H(r, {
        code: q.invalid_type,
        expected: "integer",
        received: "float",
        message: o.message
      }), a.dirty()) : o.kind === "min" ? (o.inclusive ? t.data < o.value : t.data <= o.value) && (r = this._getOrReturnCtx(t, r), H(r, {
        code: q.too_small,
        minimum: o.value,
        type: "number",
        inclusive: o.inclusive,
        exact: !1,
        message: o.message
      }), a.dirty()) : o.kind === "max" ? (o.inclusive ? t.data > o.value : t.data >= o.value) && (r = this._getOrReturnCtx(t, r), H(r, {
        code: q.too_big,
        maximum: o.value,
        type: "number",
        inclusive: o.inclusive,
        exact: !1,
        message: o.message
      }), a.dirty()) : o.kind === "multipleOf" ? Py(t.data, o.value) !== 0 && (r = this._getOrReturnCtx(t, r), H(r, {
        code: q.not_multiple_of,
        multipleOf: o.value,
        message: o.message
      }), a.dirty()) : o.kind === "finite" ? Number.isFinite(t.data) || (r = this._getOrReturnCtx(t, r), H(r, {
        code: q.not_finite,
        message: o.message
      }), a.dirty()) : Oe.assertNever(o);
    return { status: a.value, value: t.data };
  }
  gte(t, n) {
    return this.setLimit("min", t, !0, X.toString(n));
  }
  gt(t, n) {
    return this.setLimit("min", t, !1, X.toString(n));
  }
  lte(t, n) {
    return this.setLimit("max", t, !0, X.toString(n));
  }
  lt(t, n) {
    return this.setLimit("max", t, !1, X.toString(n));
  }
  setLimit(t, n, r, a) {
    return new Fn({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: t,
          value: n,
          inclusive: r,
          message: X.toString(a)
        }
      ]
    });
  }
  _addCheck(t) {
    return new Fn({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  int(t) {
    return this._addCheck({
      kind: "int",
      message: X.toString(t)
    });
  }
  positive(t) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: X.toString(t)
    });
  }
  negative(t) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: X.toString(t)
    });
  }
  nonpositive(t) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: X.toString(t)
    });
  }
  nonnegative(t) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: X.toString(t)
    });
  }
  multipleOf(t, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: t,
      message: X.toString(n)
    });
  }
  finite(t) {
    return this._addCheck({
      kind: "finite",
      message: X.toString(t)
    });
  }
  safe(t) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: X.toString(t)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: X.toString(t)
    });
  }
  get minValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t;
  }
  get isInt() {
    return !!this._def.checks.find((t) => t.kind === "int" || t.kind === "multipleOf" && Oe.isInteger(t.value));
  }
  get isFinite() {
    let t = null, n = null;
    for (const r of this._def.checks) {
      if (r.kind === "finite" || r.kind === "int" || r.kind === "multipleOf")
        return !0;
      r.kind === "min" ? (n === null || r.value > n) && (n = r.value) : r.kind === "max" && (t === null || r.value < t) && (t = r.value);
    }
    return Number.isFinite(n) && Number.isFinite(t);
  }
}
Fn.create = (e) => new Fn({
  checks: [],
  typeName: L.ZodNumber,
  coerce: (e == null ? void 0 : e.coerce) || !1,
  ...ve(e)
});
class hr extends Ae {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(t) {
    if (this._def.coerce)
      try {
        t.data = BigInt(t.data);
      } catch {
        return this._getInvalidInput(t);
      }
    if (this._getType(t) !== Y.bigint)
      return this._getInvalidInput(t);
    let r;
    const a = new At();
    for (const o of this._def.checks)
      o.kind === "min" ? (o.inclusive ? t.data < o.value : t.data <= o.value) && (r = this._getOrReturnCtx(t, r), H(r, {
        code: q.too_small,
        type: "bigint",
        minimum: o.value,
        inclusive: o.inclusive,
        message: o.message
      }), a.dirty()) : o.kind === "max" ? (o.inclusive ? t.data > o.value : t.data >= o.value) && (r = this._getOrReturnCtx(t, r), H(r, {
        code: q.too_big,
        type: "bigint",
        maximum: o.value,
        inclusive: o.inclusive,
        message: o.message
      }), a.dirty()) : o.kind === "multipleOf" ? t.data % o.value !== BigInt(0) && (r = this._getOrReturnCtx(t, r), H(r, {
        code: q.not_multiple_of,
        multipleOf: o.value,
        message: o.message
      }), a.dirty()) : Oe.assertNever(o);
    return { status: a.value, value: t.data };
  }
  _getInvalidInput(t) {
    const n = this._getOrReturnCtx(t);
    return H(n, {
      code: q.invalid_type,
      expected: Y.bigint,
      received: n.parsedType
    }), he;
  }
  gte(t, n) {
    return this.setLimit("min", t, !0, X.toString(n));
  }
  gt(t, n) {
    return this.setLimit("min", t, !1, X.toString(n));
  }
  lte(t, n) {
    return this.setLimit("max", t, !0, X.toString(n));
  }
  lt(t, n) {
    return this.setLimit("max", t, !1, X.toString(n));
  }
  setLimit(t, n, r, a) {
    return new hr({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: t,
          value: n,
          inclusive: r,
          message: X.toString(a)
        }
      ]
    });
  }
  _addCheck(t) {
    return new hr({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  positive(t) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: X.toString(t)
    });
  }
  negative(t) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: X.toString(t)
    });
  }
  nonpositive(t) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: X.toString(t)
    });
  }
  nonnegative(t) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: X.toString(t)
    });
  }
  multipleOf(t, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: t,
      message: X.toString(n)
    });
  }
  get minValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t;
  }
}
hr.create = (e) => new hr({
  checks: [],
  typeName: L.ZodBigInt,
  coerce: (e == null ? void 0 : e.coerce) ?? !1,
  ...ve(e)
});
class Xa extends Ae {
  _parse(t) {
    if (this._def.coerce && (t.data = !!t.data), this._getType(t) !== Y.boolean) {
      const r = this._getOrReturnCtx(t);
      return H(r, {
        code: q.invalid_type,
        expected: Y.boolean,
        received: r.parsedType
      }), he;
    }
    return jt(t.data);
  }
}
Xa.create = (e) => new Xa({
  typeName: L.ZodBoolean,
  coerce: (e == null ? void 0 : e.coerce) || !1,
  ...ve(e)
});
class ea extends Ae {
  _parse(t) {
    if (this._def.coerce && (t.data = new Date(t.data)), this._getType(t) !== Y.date) {
      const o = this._getOrReturnCtx(t);
      return H(o, {
        code: q.invalid_type,
        expected: Y.date,
        received: o.parsedType
      }), he;
    }
    if (Number.isNaN(t.data.getTime())) {
      const o = this._getOrReturnCtx(t);
      return H(o, {
        code: q.invalid_date
      }), he;
    }
    const r = new At();
    let a;
    for (const o of this._def.checks)
      o.kind === "min" ? t.data.getTime() < o.value && (a = this._getOrReturnCtx(t, a), H(a, {
        code: q.too_small,
        message: o.message,
        inclusive: !0,
        exact: !1,
        minimum: o.value,
        type: "date"
      }), r.dirty()) : o.kind === "max" ? t.data.getTime() > o.value && (a = this._getOrReturnCtx(t, a), H(a, {
        code: q.too_big,
        message: o.message,
        inclusive: !0,
        exact: !1,
        maximum: o.value,
        type: "date"
      }), r.dirty()) : Oe.assertNever(o);
    return {
      status: r.value,
      value: new Date(t.data.getTime())
    };
  }
  _addCheck(t) {
    return new ea({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  min(t, n) {
    return this._addCheck({
      kind: "min",
      value: t.getTime(),
      message: X.toString(n)
    });
  }
  max(t, n) {
    return this._addCheck({
      kind: "max",
      value: t.getTime(),
      message: X.toString(n)
    });
  }
  get minDate() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t != null ? new Date(t) : null;
  }
  get maxDate() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t != null ? new Date(t) : null;
  }
}
ea.create = (e) => new ea({
  checks: [],
  coerce: (e == null ? void 0 : e.coerce) || !1,
  typeName: L.ZodDate,
  ...ve(e)
});
class si extends Ae {
  _parse(t) {
    if (this._getType(t) !== Y.symbol) {
      const r = this._getOrReturnCtx(t);
      return H(r, {
        code: q.invalid_type,
        expected: Y.symbol,
        received: r.parsedType
      }), he;
    }
    return jt(t.data);
  }
}
si.create = (e) => new si({
  typeName: L.ZodSymbol,
  ...ve(e)
});
class ii extends Ae {
  _parse(t) {
    if (this._getType(t) !== Y.undefined) {
      const r = this._getOrReturnCtx(t);
      return H(r, {
        code: q.invalid_type,
        expected: Y.undefined,
        received: r.parsedType
      }), he;
    }
    return jt(t.data);
  }
}
ii.create = (e) => new ii({
  typeName: L.ZodUndefined,
  ...ve(e)
});
class li extends Ae {
  _parse(t) {
    if (this._getType(t) !== Y.null) {
      const r = this._getOrReturnCtx(t);
      return H(r, {
        code: q.invalid_type,
        expected: Y.null,
        received: r.parsedType
      }), he;
    }
    return jt(t.data);
  }
}
li.create = (e) => new li({
  typeName: L.ZodNull,
  ...ve(e)
});
class ui extends Ae {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(t) {
    return jt(t.data);
  }
}
ui.create = (e) => new ui({
  typeName: L.ZodAny,
  ...ve(e)
});
class ci extends Ae {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(t) {
    return jt(t.data);
  }
}
ci.create = (e) => new ci({
  typeName: L.ZodUnknown,
  ...ve(e)
});
class _n extends Ae {
  _parse(t) {
    const n = this._getOrReturnCtx(t);
    return H(n, {
      code: q.invalid_type,
      expected: Y.never,
      received: n.parsedType
    }), he;
  }
}
_n.create = (e) => new _n({
  typeName: L.ZodNever,
  ...ve(e)
});
class di extends Ae {
  _parse(t) {
    if (this._getType(t) !== Y.undefined) {
      const r = this._getOrReturnCtx(t);
      return H(r, {
        code: q.invalid_type,
        expected: Y.void,
        received: r.parsedType
      }), he;
    }
    return jt(t.data);
  }
}
di.create = (e) => new di({
  typeName: L.ZodVoid,
  ...ve(e)
});
class Bt extends Ae {
  _parse(t) {
    const { ctx: n, status: r } = this._processInputParams(t), a = this._def;
    if (n.parsedType !== Y.array)
      return H(n, {
        code: q.invalid_type,
        expected: Y.array,
        received: n.parsedType
      }), he;
    if (a.exactLength !== null) {
      const s = n.data.length > a.exactLength.value, i = n.data.length < a.exactLength.value;
      (s || i) && (H(n, {
        code: s ? q.too_big : q.too_small,
        minimum: i ? a.exactLength.value : void 0,
        maximum: s ? a.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: a.exactLength.message
      }), r.dirty());
    }
    if (a.minLength !== null && n.data.length < a.minLength.value && (H(n, {
      code: q.too_small,
      minimum: a.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: a.minLength.message
    }), r.dirty()), a.maxLength !== null && n.data.length > a.maxLength.value && (H(n, {
      code: q.too_big,
      maximum: a.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: a.maxLength.message
    }), r.dirty()), n.common.async)
      return Promise.all([...n.data].map((s, i) => a.type._parseAsync(new vn(n, s, n.path, i)))).then((s) => At.mergeArray(r, s));
    const o = [...n.data].map((s, i) => a.type._parseSync(new vn(n, s, n.path, i)));
    return At.mergeArray(r, o);
  }
  get element() {
    return this._def.type;
  }
  min(t, n) {
    return new Bt({
      ...this._def,
      minLength: { value: t, message: X.toString(n) }
    });
  }
  max(t, n) {
    return new Bt({
      ...this._def,
      maxLength: { value: t, message: X.toString(n) }
    });
  }
  length(t, n) {
    return new Bt({
      ...this._def,
      exactLength: { value: t, message: X.toString(n) }
    });
  }
  nonempty(t) {
    return this.min(1, t);
  }
}
Bt.create = (e, t) => new Bt({
  type: e,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: L.ZodArray,
  ...ve(t)
});
function qn(e) {
  if (e instanceof Qe) {
    const t = {};
    for (const n in e.shape) {
      const r = e.shape[n];
      t[n] = hn.create(qn(r));
    }
    return new Qe({
      ...e._def,
      shape: () => t
    });
  } else return e instanceof Bt ? new Bt({
    ...e._def,
    type: qn(e.element)
  }) : e instanceof hn ? hn.create(qn(e.unwrap())) : e instanceof Hn ? Hn.create(qn(e.unwrap())) : e instanceof On ? On.create(e.items.map((t) => qn(t))) : e;
}
class Qe extends Ae {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const t = this._def.shape(), n = Oe.objectKeys(t);
    return this._cached = { shape: t, keys: n }, this._cached;
  }
  _parse(t) {
    if (this._getType(t) !== Y.object) {
      const c = this._getOrReturnCtx(t);
      return H(c, {
        code: q.invalid_type,
        expected: Y.object,
        received: c.parsedType
      }), he;
    }
    const { status: r, ctx: a } = this._processInputParams(t), { shape: o, keys: s } = this._getCached(), i = [];
    if (!(this._def.catchall instanceof _n && this._def.unknownKeys === "strip"))
      for (const c in a.data)
        s.includes(c) || i.push(c);
    const u = [];
    for (const c of s) {
      const f = o[c], p = a.data[c];
      u.push({
        key: { status: "valid", value: c },
        value: f._parse(new vn(a, p, a.path, c)),
        alwaysSet: c in a.data
      });
    }
    if (this._def.catchall instanceof _n) {
      const c = this._def.unknownKeys;
      if (c === "passthrough")
        for (const f of i)
          u.push({
            key: { status: "valid", value: f },
            value: { status: "valid", value: a.data[f] }
          });
      else if (c === "strict")
        i.length > 0 && (H(a, {
          code: q.unrecognized_keys,
          keys: i
        }), r.dirty());
      else if (c !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const c = this._def.catchall;
      for (const f of i) {
        const p = a.data[f];
        u.push({
          key: { status: "valid", value: f },
          value: c._parse(
            new vn(a, p, a.path, f)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: f in a.data
        });
      }
    }
    return a.common.async ? Promise.resolve().then(async () => {
      const c = [];
      for (const f of u) {
        const p = await f.key, v = await f.value;
        c.push({
          key: p,
          value: v,
          alwaysSet: f.alwaysSet
        });
      }
      return c;
    }).then((c) => At.mergeObjectSync(r, c)) : At.mergeObjectSync(r, u);
  }
  get shape() {
    return this._def.shape();
  }
  strict(t) {
    return X.errToObj, new Qe({
      ...this._def,
      unknownKeys: "strict",
      ...t !== void 0 ? {
        errorMap: (n, r) => {
          var o, s;
          const a = ((s = (o = this._def).errorMap) == null ? void 0 : s.call(o, n, r).message) ?? r.defaultError;
          return n.code === "unrecognized_keys" ? {
            message: X.errToObj(t).message ?? a
          } : {
            message: a
          };
        }
      } : {}
    });
  }
  strip() {
    return new Qe({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new Qe({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(t) {
    return new Qe({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...t
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(t) {
    return new Qe({
      unknownKeys: t._def.unknownKeys,
      catchall: t._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...t._def.shape()
      }),
      typeName: L.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(t, n) {
    return this.augment({ [t]: n });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(t) {
    return new Qe({
      ...this._def,
      catchall: t
    });
  }
  pick(t) {
    const n = {};
    for (const r of Oe.objectKeys(t))
      t[r] && this.shape[r] && (n[r] = this.shape[r]);
    return new Qe({
      ...this._def,
      shape: () => n
    });
  }
  omit(t) {
    const n = {};
    for (const r of Oe.objectKeys(this.shape))
      t[r] || (n[r] = this.shape[r]);
    return new Qe({
      ...this._def,
      shape: () => n
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return qn(this);
  }
  partial(t) {
    const n = {};
    for (const r of Oe.objectKeys(this.shape)) {
      const a = this.shape[r];
      t && !t[r] ? n[r] = a : n[r] = a.optional();
    }
    return new Qe({
      ...this._def,
      shape: () => n
    });
  }
  required(t) {
    const n = {};
    for (const r of Oe.objectKeys(this.shape))
      if (t && !t[r])
        n[r] = this.shape[r];
      else {
        let o = this.shape[r];
        for (; o instanceof hn; )
          o = o._def.innerType;
        n[r] = o;
      }
    return new Qe({
      ...this._def,
      shape: () => n
    });
  }
  keyof() {
    return Gu(Oe.objectKeys(this.shape));
  }
}
Qe.create = (e, t) => new Qe({
  shape: () => e,
  unknownKeys: "strip",
  catchall: _n.create(),
  typeName: L.ZodObject,
  ...ve(t)
});
Qe.strictCreate = (e, t) => new Qe({
  shape: () => e,
  unknownKeys: "strict",
  catchall: _n.create(),
  typeName: L.ZodObject,
  ...ve(t)
});
Qe.lazycreate = (e, t) => new Qe({
  shape: e,
  unknownKeys: "strip",
  catchall: _n.create(),
  typeName: L.ZodObject,
  ...ve(t)
});
class ta extends Ae {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t), r = this._def.options;
    function a(o) {
      for (const i of o)
        if (i.result.status === "valid")
          return i.result;
      for (const i of o)
        if (i.result.status === "dirty")
          return n.common.issues.push(...i.ctx.common.issues), i.result;
      const s = o.map((i) => new Qt(i.ctx.common.issues));
      return H(n, {
        code: q.invalid_union,
        unionErrors: s
      }), he;
    }
    if (n.common.async)
      return Promise.all(r.map(async (o) => {
        const s = {
          ...n,
          common: {
            ...n.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await o._parseAsync({
            data: n.data,
            path: n.path,
            parent: s
          }),
          ctx: s
        };
      })).then(a);
    {
      let o;
      const s = [];
      for (const u of r) {
        const c = {
          ...n,
          common: {
            ...n.common,
            issues: []
          },
          parent: null
        }, f = u._parseSync({
          data: n.data,
          path: n.path,
          parent: c
        });
        if (f.status === "valid")
          return f;
        f.status === "dirty" && !o && (o = { result: f, ctx: c }), c.common.issues.length && s.push(c.common.issues);
      }
      if (o)
        return n.common.issues.push(...o.ctx.common.issues), o.result;
      const i = s.map((u) => new Qt(u));
      return H(n, {
        code: q.invalid_union,
        unionErrors: i
      }), he;
    }
  }
  get options() {
    return this._def.options;
  }
}
ta.create = (e, t) => new ta({
  options: e,
  typeName: L.ZodUnion,
  ...ve(t)
});
function Qa(e, t) {
  const n = ln(e), r = ln(t);
  if (e === t)
    return { valid: !0, data: e };
  if (n === Y.object && r === Y.object) {
    const a = Oe.objectKeys(t), o = Oe.objectKeys(e).filter((i) => a.indexOf(i) !== -1), s = { ...e, ...t };
    for (const i of o) {
      const u = Qa(e[i], t[i]);
      if (!u.valid)
        return { valid: !1 };
      s[i] = u.data;
    }
    return { valid: !0, data: s };
  } else if (n === Y.array && r === Y.array) {
    if (e.length !== t.length)
      return { valid: !1 };
    const a = [];
    for (let o = 0; o < e.length; o++) {
      const s = e[o], i = t[o], u = Qa(s, i);
      if (!u.valid)
        return { valid: !1 };
      a.push(u.data);
    }
    return { valid: !0, data: a };
  } else return n === Y.date && r === Y.date && +e == +t ? { valid: !0, data: e } : { valid: !1 };
}
class na extends Ae {
  _parse(t) {
    const { status: n, ctx: r } = this._processInputParams(t), a = (o, s) => {
      if (ri(o) || ri(s))
        return he;
      const i = Qa(o.value, s.value);
      return i.valid ? ((ai(o) || ai(s)) && n.dirty(), { status: n.value, value: i.data }) : (H(r, {
        code: q.invalid_intersection_types
      }), he);
    };
    return r.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: r.data,
        path: r.path,
        parent: r
      }),
      this._def.right._parseAsync({
        data: r.data,
        path: r.path,
        parent: r
      })
    ]).then(([o, s]) => a(o, s)) : a(this._def.left._parseSync({
      data: r.data,
      path: r.path,
      parent: r
    }), this._def.right._parseSync({
      data: r.data,
      path: r.path,
      parent: r
    }));
  }
}
na.create = (e, t, n) => new na({
  left: e,
  right: t,
  typeName: L.ZodIntersection,
  ...ve(n)
});
class On extends Ae {
  _parse(t) {
    const { status: n, ctx: r } = this._processInputParams(t);
    if (r.parsedType !== Y.array)
      return H(r, {
        code: q.invalid_type,
        expected: Y.array,
        received: r.parsedType
      }), he;
    if (r.data.length < this._def.items.length)
      return H(r, {
        code: q.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), he;
    !this._def.rest && r.data.length > this._def.items.length && (H(r, {
      code: q.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), n.dirty());
    const o = [...r.data].map((s, i) => {
      const u = this._def.items[i] || this._def.rest;
      return u ? u._parse(new vn(r, s, r.path, i)) : null;
    }).filter((s) => !!s);
    return r.common.async ? Promise.all(o).then((s) => At.mergeArray(n, s)) : At.mergeArray(n, o);
  }
  get items() {
    return this._def.items;
  }
  rest(t) {
    return new On({
      ...this._def,
      rest: t
    });
  }
}
On.create = (e, t) => {
  if (!Array.isArray(e))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new On({
    items: e,
    typeName: L.ZodTuple,
    rest: null,
    ...ve(t)
  });
};
class pi extends Ae {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(t) {
    const { status: n, ctx: r } = this._processInputParams(t);
    if (r.parsedType !== Y.map)
      return H(r, {
        code: q.invalid_type,
        expected: Y.map,
        received: r.parsedType
      }), he;
    const a = this._def.keyType, o = this._def.valueType, s = [...r.data.entries()].map(([i, u], c) => ({
      key: a._parse(new vn(r, i, r.path, [c, "key"])),
      value: o._parse(new vn(r, u, r.path, [c, "value"]))
    }));
    if (r.common.async) {
      const i = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const u of s) {
          const c = await u.key, f = await u.value;
          if (c.status === "aborted" || f.status === "aborted")
            return he;
          (c.status === "dirty" || f.status === "dirty") && n.dirty(), i.set(c.value, f.value);
        }
        return { status: n.value, value: i };
      });
    } else {
      const i = /* @__PURE__ */ new Map();
      for (const u of s) {
        const c = u.key, f = u.value;
        if (c.status === "aborted" || f.status === "aborted")
          return he;
        (c.status === "dirty" || f.status === "dirty") && n.dirty(), i.set(c.value, f.value);
      }
      return { status: n.value, value: i };
    }
  }
}
pi.create = (e, t, n) => new pi({
  valueType: t,
  keyType: e,
  typeName: L.ZodMap,
  ...ve(n)
});
class gr extends Ae {
  _parse(t) {
    const { status: n, ctx: r } = this._processInputParams(t);
    if (r.parsedType !== Y.set)
      return H(r, {
        code: q.invalid_type,
        expected: Y.set,
        received: r.parsedType
      }), he;
    const a = this._def;
    a.minSize !== null && r.data.size < a.minSize.value && (H(r, {
      code: q.too_small,
      minimum: a.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: a.minSize.message
    }), n.dirty()), a.maxSize !== null && r.data.size > a.maxSize.value && (H(r, {
      code: q.too_big,
      maximum: a.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: a.maxSize.message
    }), n.dirty());
    const o = this._def.valueType;
    function s(u) {
      const c = /* @__PURE__ */ new Set();
      for (const f of u) {
        if (f.status === "aborted")
          return he;
        f.status === "dirty" && n.dirty(), c.add(f.value);
      }
      return { status: n.value, value: c };
    }
    const i = [...r.data.values()].map((u, c) => o._parse(new vn(r, u, r.path, c)));
    return r.common.async ? Promise.all(i).then((u) => s(u)) : s(i);
  }
  min(t, n) {
    return new gr({
      ...this._def,
      minSize: { value: t, message: X.toString(n) }
    });
  }
  max(t, n) {
    return new gr({
      ...this._def,
      maxSize: { value: t, message: X.toString(n) }
    });
  }
  size(t, n) {
    return this.min(t, n).max(t, n);
  }
  nonempty(t) {
    return this.min(1, t);
  }
}
gr.create = (e, t) => new gr({
  valueType: e,
  minSize: null,
  maxSize: null,
  typeName: L.ZodSet,
  ...ve(t)
});
class fi extends Ae {
  get schema() {
    return this._def.getter();
  }
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    return this._def.getter()._parse({ data: n.data, path: n.path, parent: n });
  }
}
fi.create = (e, t) => new fi({
  getter: e,
  typeName: L.ZodLazy,
  ...ve(t)
});
class mi extends Ae {
  _parse(t) {
    if (t.data !== this._def.value) {
      const n = this._getOrReturnCtx(t);
      return H(n, {
        received: n.data,
        code: q.invalid_literal,
        expected: this._def.value
      }), he;
    }
    return { status: "valid", value: t.data };
  }
  get value() {
    return this._def.value;
  }
}
mi.create = (e, t) => new mi({
  value: e,
  typeName: L.ZodLiteral,
  ...ve(t)
});
function Gu(e, t) {
  return new Bn({
    values: e,
    typeName: L.ZodEnum,
    ...ve(t)
  });
}
class Bn extends Ae {
  _parse(t) {
    if (typeof t.data != "string") {
      const n = this._getOrReturnCtx(t), r = this._def.values;
      return H(n, {
        expected: Oe.joinValues(r),
        received: n.parsedType,
        code: q.invalid_type
      }), he;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(t.data)) {
      const n = this._getOrReturnCtx(t), r = this._def.values;
      return H(n, {
        received: n.data,
        code: q.invalid_enum_value,
        options: r
      }), he;
    }
    return jt(t.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const t = {};
    for (const n of this._def.values)
      t[n] = n;
    return t;
  }
  get Values() {
    const t = {};
    for (const n of this._def.values)
      t[n] = n;
    return t;
  }
  get Enum() {
    const t = {};
    for (const n of this._def.values)
      t[n] = n;
    return t;
  }
  extract(t, n = this._def) {
    return Bn.create(t, {
      ...this._def,
      ...n
    });
  }
  exclude(t, n = this._def) {
    return Bn.create(this.options.filter((r) => !t.includes(r)), {
      ...this._def,
      ...n
    });
  }
}
Bn.create = Gu;
class hi extends Ae {
  _parse(t) {
    const n = Oe.getValidEnumValues(this._def.values), r = this._getOrReturnCtx(t);
    if (r.parsedType !== Y.string && r.parsedType !== Y.number) {
      const a = Oe.objectValues(n);
      return H(r, {
        expected: Oe.joinValues(a),
        received: r.parsedType,
        code: q.invalid_type
      }), he;
    }
    if (this._cache || (this._cache = new Set(Oe.getValidEnumValues(this._def.values))), !this._cache.has(t.data)) {
      const a = Oe.objectValues(n);
      return H(r, {
        received: r.data,
        code: q.invalid_enum_value,
        options: a
      }), he;
    }
    return jt(t.data);
  }
  get enum() {
    return this._def.values;
  }
}
hi.create = (e, t) => new hi({
  values: e,
  typeName: L.ZodNativeEnum,
  ...ve(t)
});
class ra extends Ae {
  unwrap() {
    return this._def.type;
  }
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    if (n.parsedType !== Y.promise && n.common.async === !1)
      return H(n, {
        code: q.invalid_type,
        expected: Y.promise,
        received: n.parsedType
      }), he;
    const r = n.parsedType === Y.promise ? n.data : Promise.resolve(n.data);
    return jt(r.then((a) => this._def.type.parseAsync(a, {
      path: n.path,
      errorMap: n.common.contextualErrorMap
    })));
  }
}
ra.create = (e, t) => new ra({
  type: e,
  typeName: L.ZodPromise,
  ...ve(t)
});
class Gn extends Ae {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === L.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(t) {
    const { status: n, ctx: r } = this._processInputParams(t), a = this._def.effect || null, o = {
      addIssue: (s) => {
        H(r, s), s.fatal ? n.abort() : n.dirty();
      },
      get path() {
        return r.path;
      }
    };
    if (o.addIssue = o.addIssue.bind(o), a.type === "preprocess") {
      const s = a.transform(r.data, o);
      if (r.common.async)
        return Promise.resolve(s).then(async (i) => {
          if (n.value === "aborted")
            return he;
          const u = await this._def.schema._parseAsync({
            data: i,
            path: r.path,
            parent: r
          });
          return u.status === "aborted" ? he : u.status === "dirty" || n.value === "dirty" ? ir(u.value) : u;
        });
      {
        if (n.value === "aborted")
          return he;
        const i = this._def.schema._parseSync({
          data: s,
          path: r.path,
          parent: r
        });
        return i.status === "aborted" ? he : i.status === "dirty" || n.value === "dirty" ? ir(i.value) : i;
      }
    }
    if (a.type === "refinement") {
      const s = (i) => {
        const u = a.refinement(i, o);
        if (r.common.async)
          return Promise.resolve(u);
        if (u instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return i;
      };
      if (r.common.async === !1) {
        const i = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return i.status === "aborted" ? he : (i.status === "dirty" && n.dirty(), s(i.value), { status: n.value, value: i.value });
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((i) => i.status === "aborted" ? he : (i.status === "dirty" && n.dirty(), s(i.value).then(() => ({ status: n.value, value: i.value }))));
    }
    if (a.type === "transform")
      if (r.common.async === !1) {
        const s = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        if (!Vn(s))
          return he;
        const i = a.transform(s.value, o);
        if (i instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: n.value, value: i };
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((s) => Vn(s) ? Promise.resolve(a.transform(s.value, o)).then((i) => ({
          status: n.value,
          value: i
        })) : he);
    Oe.assertNever(a);
  }
}
Gn.create = (e, t, n) => new Gn({
  schema: e,
  typeName: L.ZodEffects,
  effect: t,
  ...ve(n)
});
Gn.createWithPreprocess = (e, t, n) => new Gn({
  schema: t,
  effect: { type: "preprocess", transform: e },
  typeName: L.ZodEffects,
  ...ve(n)
});
class hn extends Ae {
  _parse(t) {
    return this._getType(t) === Y.undefined ? jt(void 0) : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
hn.create = (e, t) => new hn({
  innerType: e,
  typeName: L.ZodOptional,
  ...ve(t)
});
class Hn extends Ae {
  _parse(t) {
    return this._getType(t) === Y.null ? jt(null) : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Hn.create = (e, t) => new Hn({
  innerType: e,
  typeName: L.ZodNullable,
  ...ve(t)
});
class eo extends Ae {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    let r = n.data;
    return n.parsedType === Y.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
      data: r,
      path: n.path,
      parent: n
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
eo.create = (e, t) => new eo({
  innerType: e,
  typeName: L.ZodDefault,
  defaultValue: typeof t.default == "function" ? t.default : () => t.default,
  ...ve(t)
});
class to extends Ae {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t), r = {
      ...n,
      common: {
        ...n.common,
        issues: []
      }
    }, a = this._def.innerType._parse({
      data: r.data,
      path: r.path,
      parent: {
        ...r
      }
    });
    return Qr(a) ? a.then((o) => ({
      status: "valid",
      value: o.status === "valid" ? o.value : this._def.catchValue({
        get error() {
          return new Qt(r.common.issues);
        },
        input: r.data
      })
    })) : {
      status: "valid",
      value: a.status === "valid" ? a.value : this._def.catchValue({
        get error() {
          return new Qt(r.common.issues);
        },
        input: r.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
to.create = (e, t) => new to({
  innerType: e,
  typeName: L.ZodCatch,
  catchValue: typeof t.catch == "function" ? t.catch : () => t.catch,
  ...ve(t)
});
class gi extends Ae {
  _parse(t) {
    if (this._getType(t) !== Y.nan) {
      const r = this._getOrReturnCtx(t);
      return H(r, {
        code: q.invalid_type,
        expected: Y.nan,
        received: r.parsedType
      }), he;
    }
    return { status: "valid", value: t.data };
  }
}
gi.create = (e) => new gi({
  typeName: L.ZodNaN,
  ...ve(e)
});
class Dy extends Ae {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t), r = n.data;
    return this._def.type._parse({
      data: r,
      path: n.path,
      parent: n
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class xo extends Ae {
  _parse(t) {
    const { status: n, ctx: r } = this._processInputParams(t);
    if (r.common.async)
      return (async () => {
        const o = await this._def.in._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return o.status === "aborted" ? he : o.status === "dirty" ? (n.dirty(), ir(o.value)) : this._def.out._parseAsync({
          data: o.value,
          path: r.path,
          parent: r
        });
      })();
    {
      const a = this._def.in._parseSync({
        data: r.data,
        path: r.path,
        parent: r
      });
      return a.status === "aborted" ? he : a.status === "dirty" ? (n.dirty(), {
        status: "dirty",
        value: a.value
      }) : this._def.out._parseSync({
        data: a.value,
        path: r.path,
        parent: r
      });
    }
  }
  static create(t, n) {
    return new xo({
      in: t,
      out: n,
      typeName: L.ZodPipeline
    });
  }
}
class no extends Ae {
  _parse(t) {
    const n = this._def.innerType._parse(t), r = (a) => (Vn(a) && (a.value = Object.freeze(a.value)), a);
    return Qr(n) ? n.then((a) => r(a)) : r(n);
  }
  unwrap() {
    return this._def.innerType;
  }
}
no.create = (e, t) => new no({
  innerType: e,
  typeName: L.ZodReadonly,
  ...ve(t)
});
var L;
(function(e) {
  e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly";
})(L || (L = {}));
const pe = pn.create, Fe = Fn.create, ro = Xa.create;
_n.create;
const $t = Bt.create, $e = Qe.create, ko = ta.create;
na.create;
On.create;
const pa = Bn.create;
ra.create;
hn.create;
Hn.create;
function yt(...e) {
  return e.reduce(
    (t, n) => ({
      ...t,
      ...n ?? {}
    }),
    {}
  );
}
async function jy(e, t) {
  if (e == null)
    return Promise.resolve();
  const n = t == null ? void 0 : t.abortSignal;
  return new Promise((r, a) => {
    if (n != null && n.aborted) {
      a(yi());
      return;
    }
    const o = setTimeout(() => {
      s(), r();
    }, e), s = () => {
      clearTimeout(o), n == null || n.removeEventListener("abort", i);
    }, i = () => {
      s(), a(yi());
    };
    n == null || n.addEventListener("abort", i);
  });
}
function yi() {
  return new DOMException("Delay was aborted", "AbortError");
}
var Lr = class {
  constructor() {
    this.status = { type: "pending" }, this._resolve = void 0, this._reject = void 0;
  }
  get promise() {
    return this._promise ? this._promise : (this._promise = new Promise((e, t) => {
      this.status.type === "resolved" ? e(this.status.value) : this.status.type === "rejected" && t(this.status.error), this._resolve = e, this._reject = t;
    }), this._promise);
  }
  resolve(e) {
    var t;
    this.status = { type: "resolved", value: e }, this._promise && ((t = this._resolve) == null || t.call(this, e));
  }
  reject(e) {
    var t;
    this.status = { type: "rejected", error: e }, this._promise && ((t = this._reject) == null || t.call(this, e));
  }
  isResolved() {
    return this.status.type === "resolved";
  }
  isRejected() {
    return this.status.type === "rejected";
  }
  isPending() {
    return this.status.type === "pending";
  }
};
function Jn(e) {
  return Object.fromEntries([...e.headers]);
}
var Hu = "AI_DownloadError", Wu = `vercel.ai.error.${Hu}`, zy = Symbol.for(Wu), vi, _i, St = class extends (_i = de, vi = zy, _i) {
  constructor({
    url: e,
    statusCode: t,
    statusText: n,
    cause: r,
    message: a = r == null ? `Failed to download ${e}: ${t} ${n}` : `Failed to download ${e}: ${r}`
  }) {
    super({ name: Hu, message: a, cause: r }), this[vi] = !0, this.url = e, this.statusCode = t, this.statusText = n;
  }
  static isInstance(e) {
    return de.hasMarker(e, Wu);
  }
};
async function Io(e) {
  var t;
  try {
    await ((t = e.body) == null ? void 0 : t.cancel());
  } catch {
  }
}
function Zy(e = globalThis) {
  return e.window != null;
}
function Uy(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    throw new St({
      url: e,
      message: `Invalid URL: ${e}`
    });
  }
  if (t.protocol === "data:")
    return;
  if (t.protocol !== "http:" && t.protocol !== "https:")
    throw new St({
      url: e,
      message: `URL scheme must be http, https, or data, got ${t.protocol}`
    });
  const n = t.hostname.toLowerCase().replace(/\.+$/, "");
  if (!n)
    throw new St({
      url: e,
      message: "URL must have a hostname"
    });
  if (n === "localhost" || n.endsWith(".local") || n.endsWith(".localhost"))
    throw new St({
      url: e,
      message: `URL with hostname ${n} is not allowed`
    });
  if (n.startsWith("[") && n.endsWith("]")) {
    const r = n.slice(1, -1);
    if (Ly(r))
      throw new St({
        url: e,
        message: `URL with IPv6 address ${n} is not allowed`
      });
    return;
  }
  if (Ju(n)) {
    if (Ku(n))
      throw new St({
        url: e,
        message: `URL with IP address ${n} is not allowed`
      });
    return;
  }
}
function Ju(e) {
  const t = e.split(".");
  return t.length !== 4 ? !1 : t.every((n) => {
    const r = Number(n);
    return Number.isInteger(r) && r >= 0 && r <= 255 && String(r) === n;
  });
}
function Ku(e) {
  const t = e.split(".").map(Number), [n, r, a] = t;
  return n === 0 || n === 10 || n === 100 && r >= 64 && r <= 127 || n === 127 || n === 169 && r === 254 || n === 172 && r >= 16 && r <= 31 || n === 192 && r === 0 && a === 0 || n === 192 && r === 168 || n === 198 && (r === 18 || r === 19) || n >= 240;
}
function qy(e) {
  let t = e.toLowerCase();
  const n = t.indexOf("%");
  n !== -1 && (t = t.slice(0, n));
  const r = t.split("::");
  if (r.length > 2) return null;
  const a = (s) => {
    if (s === "") return [];
    const i = [], u = s.split(":");
    for (let c = 0; c < u.length; c++) {
      const f = u[c];
      if (f.includes(".")) {
        if (c !== u.length - 1 || !Ju(f)) return null;
        const [p, v, g, w] = f.split(".").map(Number);
        i.push(p << 8 | v, g << 8 | w);
        continue;
      }
      if (!/^[0-9a-f]{1,4}$/.test(f)) return null;
      i.push(parseInt(f, 16));
    }
    return i;
  }, o = a(r[0]);
  if (o === null) return null;
  if (r.length === 2) {
    const s = a(r[1]);
    if (s === null) return null;
    const i = 8 - o.length - s.length;
    return i < 0 ? null : [...o, ...new Array(i).fill(0), ...s];
  }
  return o.length === 8 ? o : null;
}
function Ly(e) {
  const t = qy(e);
  if (t === null) return !0;
  const n = (a) => t.slice(0, a).every((o) => o === 0);
  if (n(7) && (t[7] === 0 || t[7] === 1) || (t[0] & 65024) === 64512 || (t[0] & 65472) === 65152 || (t[0] & 65472) === 65216 || (t[0] & 65280) === 65280) return !0;
  if (
    // ::/96 — IPv4-compatible (deprecated)
    n(6) || // ::ffff:0:0/96 — IPv4-mapped (ffff in group 5)
    n(5) && t[5] === 65535 || // ::ffff:0:0/96 — IPv4-translated form (ffff in group 4, group 5 zero)
    n(4) && t[4] === 65535 && t[5] === 0 || // 64:ff9b::/96 — NAT64 well-known prefix
    t[0] === 100 && t[1] === 65435 && t[2] === 0 && t[3] === 0 && t[4] === 0 && t[5] === 0 || // 64:ff9b:1::/48 — NAT64 local-use prefix
    t[0] === 100 && t[1] === 65435 && t[2] === 1
  ) {
    const a = t[6] >> 8 & 255, o = t[6] & 255, s = t[7] >> 8 & 255, i = t[7] & 255;
    return Ku(`${a}.${o}.${s}.${i}`);
  }
  return !1;
}
var Vy = 10;
async function Fy({
  url: e,
  headers: t,
  abortSignal: n,
  maxRedirects: r = Vy
}) {
  const a = { signal: n };
  t !== void 0 && (a.headers = t);
  let o = e;
  for (let s = 0; s <= r; s++) {
    Uy(o);
    const i = await fetch(o, {
      ...a,
      redirect: "manual"
    });
    if (i.type === "opaqueredirect") {
      if (!Zy())
        throw new St({
          url: e,
          message: `Redirect from ${o} could not be validated and was blocked`
        });
      return await fetch(o, { ...a, redirect: "follow" });
    }
    const u = i.headers.get("location");
    if (i.status >= 300 && i.status < 400 && u) {
      await Io(i), o = new URL(u, o).toString();
      continue;
    }
    return i;
  }
  throw new St({
    url: e,
    message: `Too many redirects (max ${r})`
  });
}
var Yu = 2 * 1024 * 1024 * 1024;
async function Xu({
  response: e,
  url: t,
  maxBytes: n = Yu
}) {
  const r = e.headers.get("content-length");
  if (r != null) {
    const f = parseInt(r, 10);
    if (!isNaN(f) && f > n)
      throw await Io(e), new St({
        url: t,
        message: `Download of ${t} exceeded maximum size of ${n} bytes (Content-Length: ${f}).`
      });
  }
  const a = e.body;
  if (a == null)
    return new Uint8Array(0);
  const o = a.getReader(), s = [];
  let i = 0;
  try {
    for (; ; ) {
      const { done: f, value: p } = await o.read();
      if (f)
        break;
      if (i += p.length, i > n)
        throw new St({
          url: t,
          message: `Download of ${t} exceeded maximum size of ${n} bytes.`
        });
      s.push(p);
    }
  } finally {
    try {
      await o.cancel();
    } finally {
      o.releaseLock();
    }
  }
  const u = new Uint8Array(i);
  let c = 0;
  for (const f of s)
    u.set(f, c), c += f.length;
  return u;
}
var Sr = ({
  prefix: e,
  size: t = 16,
  alphabet: n = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  separator: r = "-"
} = {}) => {
  const a = () => {
    const o = n.length, s = new Array(t);
    for (let i = 0; i < t; i++)
      s[i] = n[Math.random() * o | 0];
    return s.join("");
  };
  if (e == null)
    return a;
  if (n.includes(r))
    throw new eu({
      argument: "separator",
      message: `The separator "${r}" must not be part of the alphabet "${n}".`
    });
  return () => `${e}${r}${a()}`;
}, it = Sr();
function To(e) {
  return e == null ? "unknown error" : typeof e == "string" ? e : e instanceof Error ? e.message : JSON.stringify(e);
}
function Rn(e) {
  return (e instanceof Error || e instanceof DOMException) && (e.name === "AbortError" || e.name === "ResponseAborted" || // Next.js
  e.name === "TimeoutError");
}
var By = ["fetch failed", "failed to fetch"];
function Qu({
  error: e,
  url: t,
  requestBodyValues: n
}) {
  if (Rn(e))
    return e;
  if (e instanceof TypeError && By.includes(e.message.toLowerCase())) {
    const r = e.cause;
    if (r != null)
      return new tt({
        message: `Cannot connect to API: ${r.message}`,
        cause: r,
        url: t,
        requestBodyValues: n,
        isRetryable: !0
        // retry when network error
      });
  }
  return e;
}
function So(e = globalThis) {
  var t, n, r;
  return e.window ? "runtime/browser" : (t = e.navigator) != null && t.userAgent ? `runtime/${e.navigator.userAgent.toLowerCase()}` : (r = (n = e.process) == null ? void 0 : n.versions) != null && r.node ? `runtime/node.js/${e.process.version.substring(0)}` : e.EdgeRuntime ? "runtime/vercel-edge" : "runtime/unknown";
}
function Tn(e) {
  if (e == null)
    return {};
  const t = {};
  if (e instanceof Headers)
    e.forEach((n, r) => {
      t[r.toLowerCase()] = n;
    });
  else {
    Array.isArray(e) || (e = Object.entries(e));
    for (const [n, r] of e)
      r != null && (t[n.toLowerCase()] = r);
  }
  return t;
}
function kn(e, ...t) {
  const n = new Headers(Tn(e)), r = n.get("user-agent") || "";
  return n.set(
    "user-agent",
    [r, ...t].filter(Boolean).join(" ")
  ), Object.fromEntries(n.entries());
}
var ec = "3.0.28", Gy = () => globalThis.fetch, aa = async ({
  url: e,
  headers: t = {},
  successfulResponseHandler: n,
  failedResponseHandler: r,
  abortSignal: a,
  fetch: o = Gy()
}) => {
  try {
    const s = await o(e, {
      method: "GET",
      headers: kn(
        t,
        `ai-sdk/provider-utils/${ec}`,
        So()
      ),
      signal: a
    }), i = Jn(s);
    if (!s.ok) {
      let u;
      try {
        u = await r({
          response: s,
          url: e,
          requestBodyValues: {}
        });
      } catch (c) {
        throw Rn(c) || tt.isInstance(c) ? c : new tt({
          message: "Failed to process error response",
          cause: c,
          statusCode: s.status,
          url: e,
          responseHeaders: i,
          requestBodyValues: {}
        });
      }
      throw u.value;
    }
    try {
      return await n({
        response: s,
        url: e,
        requestBodyValues: {}
      });
    } catch (u) {
      throw u instanceof Error && (Rn(u) || tt.isInstance(u)) ? u : new tt({
        message: "Failed to process successful response",
        cause: u,
        statusCode: s.status,
        url: e,
        responseHeaders: i,
        requestBodyValues: {}
      });
    }
  } catch (s) {
    throw Qu({ error: s, url: e, requestBodyValues: {} });
  }
};
function Hy({
  mediaType: e,
  url: t,
  supportedUrls: n
}) {
  return t = t.toLowerCase(), e = e.toLowerCase(), Object.entries(n).map(([r, a]) => {
    const o = r.toLowerCase();
    return o === "*" || o === "*/*" ? { mediaTypePrefix: "", regexes: a } : { mediaTypePrefix: o.replace(/\*/, ""), regexes: a };
  }).filter(({ mediaTypePrefix: r }) => e.startsWith(r)).flatMap(({ regexes: r }) => r).some((r) => r.test(t));
}
function tc({
  apiKey: e,
  environmentVariableName: t,
  apiKeyParameterName: n = "apiKey",
  description: r
}) {
  if (typeof e == "string")
    return e;
  if (e != null)
    throw new jr({
      message: `${r} API key must be a string.`
    });
  if (typeof process > "u")
    throw new jr({
      message: `${r} API key is missing. Pass it using the '${n}' parameter. Environment variables is not supported in this environment.`
    });
  if (e = process.env[t], e == null)
    throw new jr({
      message: `${r} API key is missing. Pass it using the '${n}' parameter or the ${t} environment variable.`
    });
  if (typeof e != "string")
    throw new jr({
      message: `${r} API key must be a string. The value of the ${t} environment variable is not a string.`
    });
  return e;
}
function En({
  settingValue: e,
  environmentVariableName: t
}) {
  if (typeof e == "string")
    return e;
  if (!(e != null || typeof process > "u") && (e = process.env[t], !(e == null || typeof e != "string")))
    return e;
}
function Wy(e) {
  var t;
  const [n, r = ""] = e.toLowerCase().split("/");
  return (t = {
    mpeg: "mp3",
    "x-wav": "wav",
    opus: "ogg",
    mp4: "m4a",
    "x-m4a": "m4a"
  }[r]) != null ? t : r;
}
var Jy = /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/, Ky = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
function bi(e) {
  const t = JSON.parse(e);
  return t === null || typeof t != "object" || Jy.test(e) === !1 && Ky.test(e) === !1 ? t : Yy(t);
}
function Yy(e) {
  let t = [e];
  for (; t.length; ) {
    const n = t;
    t = [];
    for (const r of n) {
      if (Object.prototype.hasOwnProperty.call(r, "__proto__"))
        throw new SyntaxError("Object contains forbidden prototype property");
      if (Object.prototype.hasOwnProperty.call(r, "constructor") && r.constructor !== null && typeof r.constructor == "object" && Object.prototype.hasOwnProperty.call(r.constructor, "prototype"))
        throw new SyntaxError("Object contains forbidden prototype property");
      for (const a in r) {
        const o = r[a];
        o && typeof o == "object" && t.push(o);
      }
    }
  }
  return e;
}
function Eo(e) {
  const { stackTraceLimit: t } = Error;
  try {
    Error.stackTraceLimit = 0;
  } catch {
    return bi(e);
  }
  try {
    return bi(e);
  } finally {
    Error.stackTraceLimit = t;
  }
}
var oa = /* @__PURE__ */ Symbol.for("vercel.ai.validator");
function Xy(e) {
  return { [oa]: !0, validate: e };
}
function Qy(e) {
  return typeof e == "object" && e !== null && oa in e && e[oa] === !0 && "validate" in e;
}
function Ge(e) {
  let t;
  return () => (t == null && (t = e()), t);
}
function ev(e) {
  return Qy(e) ? e : typeof e == "function" ? e() : tv(e);
}
function tv(e) {
  return Xy(async (t) => {
    const n = await e["~standard"].validate(t);
    return n.issues == null ? { success: !0, value: n.value } : {
      success: !1,
      error: new bt({
        value: t,
        cause: n.issues
      })
    };
  });
}
async function Ke({
  value: e,
  schema: t
}) {
  const n = await Dt({ value: e, schema: t });
  if (!n.success)
    throw bt.wrap({ value: e, cause: n.error });
  return n.value;
}
async function Dt({
  value: e,
  schema: t
}) {
  const n = ev(t);
  try {
    if (n.validate == null)
      return { success: !0, value: e, rawValue: e };
    const r = await n.validate(e);
    return r.success ? { success: !0, value: r.value, rawValue: e } : {
      success: !1,
      error: bt.wrap({ value: e, cause: r.error }),
      rawValue: e
    };
  } catch (r) {
    return {
      success: !1,
      error: bt.wrap({ value: e, cause: r }),
      rawValue: e
    };
  }
}
async function nv({
  text: e,
  schema: t
}) {
  try {
    const n = Eo(e);
    return t == null ? n : Ke({ value: n, schema: t });
  } catch (n) {
    throw pr.isInstance(n) || bt.isInstance(n) ? n : new pr({ text: e, cause: n });
  }
}
async function bn({
  text: e,
  schema: t
}) {
  try {
    const n = Eo(e);
    return t == null ? { success: !0, value: n, rawValue: n } : await Dt({ value: n, schema: t });
  } catch (n) {
    return {
      success: !1,
      error: pr.isInstance(n) ? n : new pr({ text: e, cause: n }),
      rawValue: void 0
    };
  }
}
function wi(e) {
  try {
    return Eo(e), !0;
  } catch {
    return !1;
  }
}
function nc({
  stream: e,
  schema: t
}) {
  return e.pipeThrough(new TextDecoderStream()).pipeThrough(new af()).pipeThrough(
    new TransformStream({
      async transform({ data: n }, r) {
        n !== "[DONE]" && r.enqueue(await bn({ text: n, schema: t }));
      }
    })
  );
}
async function Ct({
  provider: e,
  providerOptions: t,
  schema: n
}) {
  if ((t == null ? void 0 : t[e]) == null)
    return;
  const r = await Dt({
    value: t[e],
    schema: n
  });
  if (!r.success)
    throw new eu({
      argument: "providerOptions",
      message: `invalid ${e} provider options`,
      cause: r.error
    });
  return r.value;
}
var rv = () => globalThis.fetch, vt = async ({
  url: e,
  headers: t,
  body: n,
  failedResponseHandler: r,
  successfulResponseHandler: a,
  abortSignal: o,
  fetch: s
}) => rc({
  url: e,
  headers: {
    "Content-Type": "application/json",
    ...t
  },
  body: {
    content: JSON.stringify(n),
    values: n
  },
  failedResponseHandler: r,
  successfulResponseHandler: a,
  abortSignal: o,
  fetch: s
}), av = async ({
  url: e,
  headers: t,
  formData: n,
  failedResponseHandler: r,
  successfulResponseHandler: a,
  abortSignal: o,
  fetch: s
}) => rc({
  url: e,
  headers: t,
  body: {
    content: n,
    values: Object.fromEntries(n.entries())
  },
  failedResponseHandler: r,
  successfulResponseHandler: a,
  abortSignal: o,
  fetch: s
}), rc = async ({
  url: e,
  headers: t = {},
  body: n,
  successfulResponseHandler: r,
  failedResponseHandler: a,
  abortSignal: o,
  fetch: s = rv()
}) => {
  try {
    const i = await s(e, {
      method: "POST",
      headers: kn(
        t,
        `ai-sdk/provider-utils/${ec}`,
        So()
      ),
      body: n.content,
      signal: o
    }), u = Jn(i);
    if (!i.ok) {
      let c;
      try {
        c = await a({
          response: i,
          url: e,
          requestBodyValues: n.values
        });
      } catch (f) {
        throw Rn(f) || tt.isInstance(f) ? f : new tt({
          message: "Failed to process error response",
          cause: f,
          statusCode: i.status,
          url: e,
          responseHeaders: u,
          requestBodyValues: n.values
        });
      }
      throw c.value;
    }
    try {
      return await r({
        response: i,
        url: e,
        requestBodyValues: n.values
      });
    } catch (c) {
      throw c instanceof Error && (Rn(c) || tt.isInstance(c)) ? c : new tt({
        message: "Failed to process successful response",
        cause: c,
        statusCode: i.status,
        url: e,
        responseHeaders: u,
        requestBodyValues: n.values
      });
    }
  } catch (i) {
    throw Qu({ error: i, url: e, requestBodyValues: n.values });
  }
};
function en({
  id: e,
  name: t,
  inputSchema: n
}) {
  return ({
    execute: r,
    outputSchema: a,
    toModelOutput: o,
    onInputStart: s,
    onInputDelta: i,
    onInputAvailable: u,
    ...c
  }) => ({
    type: "provider-defined",
    id: e,
    name: t,
    args: c,
    inputSchema: n,
    outputSchema: a,
    execute: r,
    toModelOutput: o,
    onInputStart: s,
    onInputDelta: i,
    onInputAvailable: u
  });
}
function Rt({
  id: e,
  name: t,
  inputSchema: n,
  outputSchema: r
}) {
  return ({
    execute: a,
    toModelOutput: o,
    onInputStart: s,
    onInputDelta: i,
    onInputAvailable: u,
    ...c
  }) => ({
    type: "provider-defined",
    id: e,
    name: t,
    args: c,
    inputSchema: n,
    outputSchema: r,
    execute: a,
    toModelOutput: o,
    onInputStart: s,
    onInputDelta: i,
    onInputAvailable: u
  });
}
async function et(e) {
  return typeof e == "function" && (e = e()), Promise.resolve(e);
}
var ov = new TextDecoder();
async function ac({
  response: e,
  url: t
}) {
  return ov.decode(
    await Xu({
      response: e,
      url: t
    })
  );
}
var Gt = ({
  errorSchema: e,
  errorToMessage: t,
  isRetryable: n
}) => async ({ response: r, url: a, requestBodyValues: o }) => {
  const s = await ac({ response: r, url: a }), i = Jn(r);
  if (s.trim() === "")
    return {
      responseHeaders: i,
      value: new tt({
        message: r.statusText,
        url: a,
        requestBodyValues: o,
        statusCode: r.status,
        responseHeaders: i,
        responseBody: s,
        isRetryable: n == null ? void 0 : n(r)
      })
    };
  try {
    const u = await nv({
      text: s,
      schema: e
    });
    return {
      responseHeaders: i,
      value: new tt({
        message: t(u),
        url: a,
        requestBodyValues: o,
        statusCode: r.status,
        responseHeaders: i,
        responseBody: s,
        data: u,
        isRetryable: n == null ? void 0 : n(r, u)
      })
    };
  } catch {
    return {
      responseHeaders: i,
      value: new tt({
        message: r.statusText,
        url: a,
        requestBodyValues: o,
        statusCode: r.status,
        responseHeaders: i,
        responseBody: s,
        isRetryable: n == null ? void 0 : n(r)
      })
    };
  }
}, Er = (e) => async ({ response: t }) => {
  const n = Jn(t);
  if (t.body == null)
    throw new Bp({});
  return {
    responseHeaders: n,
    value: nc({
      stream: t.body,
      schema: e
    })
  };
}, wt = (e) => async ({ response: t, url: n, requestBodyValues: r }) => {
  const a = await ac({ response: t, url: n }), o = await bn({
    text: a,
    schema: e
  }), s = Jn(t);
  if (!o.success)
    throw new tt({
      message: "Invalid JSON response",
      cause: o.error,
      statusCode: t.status,
      responseHeaders: s,
      responseBody: a,
      url: n,
      requestBodyValues: r
    });
  return {
    responseHeaders: s,
    value: o.value,
    rawValue: o.rawValue
  };
}, sv = () => async ({ response: e, url: t, requestBodyValues: n }) => {
  const r = Jn(e);
  if (!e.body)
    throw new tt({
      message: "Response body is empty",
      url: t,
      requestBodyValues: n,
      statusCode: e.status,
      responseHeaders: r,
      responseBody: void 0
    });
  try {
    const a = await e.arrayBuffer();
    return {
      responseHeaders: r,
      value: new Uint8Array(a)
    };
  } catch (a) {
    throw new tt({
      message: "Failed to read response as array buffer",
      url: t,
      requestBodyValues: n,
      statusCode: e.status,
      responseHeaders: r,
      responseBody: void 0,
      cause: a
    });
  }
}, ao = /* @__PURE__ */ Symbol.for("vercel.ai.schema");
function ce(e) {
  let t;
  return () => (t == null && (t = e()), t);
}
function Co(e, {
  validate: t
} = {}) {
  return {
    [ao]: !0,
    _type: void 0,
    // should never be used directly
    [oa]: !0,
    get jsonSchema() {
      return typeof e == "function" && (e = e()), e;
    },
    validate: t
  };
}
function Gr(e) {
  if (e.type === "object") {
    e.additionalProperties = !1;
    const t = e.properties;
    if (t != null)
      for (const n in t)
        t[n] = Gr(
          t[n]
        );
  }
  return e.type === "array" && e.items != null && (Array.isArray(e.items) ? e.items = e.items.map(
    (t) => Gr(t)
  ) : e.items = Gr(
    e.items
  )), e;
}
var iv = /* @__PURE__ */ Symbol(
  "Let zodToJsonSchema decide on which parser to use"
), xi = {
  name: void 0,
  $refStrategy: "root",
  basePath: ["#"],
  effectStrategy: "input",
  pipeStrategy: "all",
  dateStrategy: "format:date-time",
  mapStrategy: "entries",
  removeAdditionalStrategy: "passthrough",
  allowedAdditionalProperties: !0,
  rejectedAdditionalProperties: !1,
  definitionPath: "definitions",
  strictUnions: !1,
  definitions: {},
  errorMessages: !1,
  patternStrategy: "escape",
  applyRegexFlags: !1,
  emailStrategy: "format:email",
  base64Strategy: "contentEncoding:base64",
  nameStrategy: "ref"
}, lv = (e) => typeof e == "string" ? {
  ...xi,
  name: e
} : {
  ...xi,
  ...e
};
function Ot() {
  return {};
}
function uv(e, t) {
  var n, r, a;
  const o = {
    type: "array"
  };
  return (n = e.type) != null && n._def && ((a = (r = e.type) == null ? void 0 : r._def) == null ? void 0 : a.typeName) !== L.ZodAny && (o.items = je(e.type._def, {
    ...t,
    currentPath: [...t.currentPath, "items"]
  })), e.minLength && (o.minItems = e.minLength.value), e.maxLength && (o.maxItems = e.maxLength.value), e.exactLength && (o.minItems = e.exactLength.value, o.maxItems = e.exactLength.value), o;
}
function cv(e) {
  const t = {
    type: "integer",
    format: "int64"
  };
  if (!e.checks) return t;
  for (const n of e.checks)
    switch (n.kind) {
      case "min":
        n.inclusive ? t.minimum = n.value : t.exclusiveMinimum = n.value;
        break;
      case "max":
        n.inclusive ? t.maximum = n.value : t.exclusiveMaximum = n.value;
        break;
      case "multipleOf":
        t.multipleOf = n.value;
        break;
    }
  return t;
}
function dv() {
  return { type: "boolean" };
}
function oc(e, t) {
  return je(e.type._def, t);
}
var pv = (e, t) => je(e.innerType._def, t);
function sc(e, t, n) {
  const r = n ?? t.dateStrategy;
  if (Array.isArray(r))
    return {
      anyOf: r.map((a, o) => sc(e, t, a))
    };
  switch (r) {
    case "string":
    case "format:date-time":
      return {
        type: "string",
        format: "date-time"
      };
    case "format:date":
      return {
        type: "string",
        format: "date"
      };
    case "integer":
      return fv(e);
  }
}
var fv = (e) => {
  const t = {
    type: "integer",
    format: "unix-time"
  };
  for (const n of e.checks)
    switch (n.kind) {
      case "min":
        t.minimum = n.value;
        break;
      case "max":
        t.maximum = n.value;
        break;
    }
  return t;
};
function mv(e, t) {
  return {
    ...je(e.innerType._def, t),
    default: e.defaultValue()
  };
}
function hv(e, t) {
  return t.effectStrategy === "input" ? je(e.schema._def, t) : Ot();
}
function gv(e) {
  return {
    type: "string",
    enum: Array.from(e.values)
  };
}
var yv = (e) => "type" in e && e.type === "string" ? !1 : "allOf" in e;
function vv(e, t) {
  const n = [
    je(e.left._def, {
      ...t,
      currentPath: [...t.currentPath, "allOf", "0"]
    }),
    je(e.right._def, {
      ...t,
      currentPath: [...t.currentPath, "allOf", "1"]
    })
  ].filter((a) => !!a), r = [];
  return n.forEach((a) => {
    if (yv(a))
      r.push(...a.allOf);
    else {
      let o = a;
      if ("additionalProperties" in a && a.additionalProperties === !1) {
        const { additionalProperties: s, ...i } = a;
        o = i;
      }
      r.push(o);
    }
  }), r.length ? { allOf: r } : void 0;
}
function _v(e) {
  const t = typeof e.value;
  return t !== "bigint" && t !== "number" && t !== "boolean" && t !== "string" ? {
    type: Array.isArray(e.value) ? "array" : "object"
  } : {
    type: t === "bigint" ? "integer" : t,
    const: e.value
  };
}
var Ca = void 0, Zt = {
  /**
   * `c` was changed to `[cC]` to replicate /i flag
   */
  cuid: /^[cC][^\s-]{8,}$/,
  cuid2: /^[0-9a-z]+$/,
  ulid: /^[0-9A-HJKMNP-TV-Z]{26}$/,
  /**
   * `a-z` was added to replicate /i flag
   */
  email: /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9\-]*\.)+[a-zA-Z]{2,}$/,
  /**
   * Constructed a valid Unicode RegExp
   *
   * Lazily instantiate since this type of regex isn't supported
   * in all envs (e.g. React Native).
   *
   * See:
   * https://github.com/colinhacks/zod/issues/2433
   * Fix in Zod:
   * https://github.com/colinhacks/zod/commit/9340fd51e48576a75adc919bff65dbc4a5d4c99b
   */
  emoji: () => (Ca === void 0 && (Ca = RegExp(
    "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$",
    "u"
  )), Ca),
  /**
   * Unused
   */
  uuid: /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/,
  /**
   * Unused
   */
  ipv4: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  ipv4Cidr: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
  /**
   * Unused
   */
  ipv6: /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
  ipv6Cidr: /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  base64: /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
  base64url: /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
  nanoid: /^[a-zA-Z0-9_-]{21}$/,
  jwt: /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/
};
function ic(e, t) {
  const n = {
    type: "string"
  };
  if (e.checks)
    for (const r of e.checks)
      switch (r.kind) {
        case "min":
          n.minLength = typeof n.minLength == "number" ? Math.max(n.minLength, r.value) : r.value;
          break;
        case "max":
          n.maxLength = typeof n.maxLength == "number" ? Math.min(n.maxLength, r.value) : r.value;
          break;
        case "email":
          switch (t.emailStrategy) {
            case "format:email":
              Ut(n, "email", r.message, t);
              break;
            case "format:idn-email":
              Ut(n, "idn-email", r.message, t);
              break;
            case "pattern:zod":
              ht(n, Zt.email, r.message, t);
              break;
          }
          break;
        case "url":
          Ut(n, "uri", r.message, t);
          break;
        case "uuid":
          Ut(n, "uuid", r.message, t);
          break;
        case "regex":
          ht(n, r.regex, r.message, t);
          break;
        case "cuid":
          ht(n, Zt.cuid, r.message, t);
          break;
        case "cuid2":
          ht(n, Zt.cuid2, r.message, t);
          break;
        case "startsWith":
          ht(
            n,
            RegExp(`^${Aa(r.value, t)}`),
            r.message,
            t
          );
          break;
        case "endsWith":
          ht(
            n,
            RegExp(`${Aa(r.value, t)}$`),
            r.message,
            t
          );
          break;
        case "datetime":
          Ut(n, "date-time", r.message, t);
          break;
        case "date":
          Ut(n, "date", r.message, t);
          break;
        case "time":
          Ut(n, "time", r.message, t);
          break;
        case "duration":
          Ut(n, "duration", r.message, t);
          break;
        case "length":
          n.minLength = typeof n.minLength == "number" ? Math.max(n.minLength, r.value) : r.value, n.maxLength = typeof n.maxLength == "number" ? Math.min(n.maxLength, r.value) : r.value;
          break;
        case "includes": {
          ht(
            n,
            RegExp(Aa(r.value, t)),
            r.message,
            t
          );
          break;
        }
        case "ip": {
          r.version !== "v6" && Ut(n, "ipv4", r.message, t), r.version !== "v4" && Ut(n, "ipv6", r.message, t);
          break;
        }
        case "base64url":
          ht(n, Zt.base64url, r.message, t);
          break;
        case "jwt":
          ht(n, Zt.jwt, r.message, t);
          break;
        case "cidr": {
          r.version !== "v6" && ht(n, Zt.ipv4Cidr, r.message, t), r.version !== "v4" && ht(n, Zt.ipv6Cidr, r.message, t);
          break;
        }
        case "emoji":
          ht(n, Zt.emoji(), r.message, t);
          break;
        case "ulid": {
          ht(n, Zt.ulid, r.message, t);
          break;
        }
        case "base64": {
          switch (t.base64Strategy) {
            case "format:binary": {
              Ut(n, "binary", r.message, t);
              break;
            }
            case "contentEncoding:base64": {
              n.contentEncoding = "base64";
              break;
            }
            case "pattern:zod": {
              ht(n, Zt.base64, r.message, t);
              break;
            }
          }
          break;
        }
        case "nanoid":
          ht(n, Zt.nanoid, r.message, t);
      }
  return n;
}
function Aa(e, t) {
  return t.patternStrategy === "escape" ? wv(e) : e;
}
var bv = new Set(
  "ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789"
);
function wv(e) {
  let t = "";
  for (let n = 0; n < e.length; n++)
    bv.has(e[n]) || (t += "\\"), t += e[n];
  return t;
}
function Ut(e, t, n, r) {
  var a;
  e.format || (a = e.anyOf) != null && a.some((o) => o.format) ? (e.anyOf || (e.anyOf = []), e.format && (e.anyOf.push({
    format: e.format
  }), delete e.format), e.anyOf.push({
    format: t,
    ...n && r.errorMessages && { errorMessage: { format: n } }
  })) : e.format = t;
}
function ht(e, t, n, r) {
  var a;
  e.pattern || (a = e.allOf) != null && a.some((o) => o.pattern) ? (e.allOf || (e.allOf = []), e.pattern && (e.allOf.push({
    pattern: e.pattern
  }), delete e.pattern), e.allOf.push({
    pattern: ki(t, r),
    ...n && r.errorMessages && { errorMessage: { pattern: n } }
  })) : e.pattern = ki(t, r);
}
function ki(e, t) {
  var n;
  if (!t.applyRegexFlags || !e.flags)
    return e.source;
  const r = {
    i: e.flags.includes("i"),
    // Case-insensitive
    m: e.flags.includes("m"),
    // `^` and `$` matches adjacent to newline characters
    s: e.flags.includes("s")
    // `.` matches newlines
  }, a = r.i ? e.source.toLowerCase() : e.source;
  let o = "", s = !1, i = !1, u = !1;
  for (let c = 0; c < a.length; c++) {
    if (s) {
      o += a[c], s = !1;
      continue;
    }
    if (r.i) {
      if (i) {
        if (a[c].match(/[a-z]/)) {
          u ? (o += a[c], o += `${a[c - 2]}-${a[c]}`.toUpperCase(), u = !1) : a[c + 1] === "-" && ((n = a[c + 2]) != null && n.match(/[a-z]/)) ? (o += a[c], u = !0) : o += `${a[c]}${a[c].toUpperCase()}`;
          continue;
        }
      } else if (a[c].match(/[a-z]/)) {
        o += `[${a[c]}${a[c].toUpperCase()}]`;
        continue;
      }
    }
    if (r.m) {
      if (a[c] === "^") {
        o += `(^|(?<=[\r
]))`;
        continue;
      } else if (a[c] === "$") {
        o += `($|(?=[\r
]))`;
        continue;
      }
    }
    if (r.s && a[c] === ".") {
      o += i ? `${a[c]}\r
` : `[${a[c]}\r
]`;
      continue;
    }
    o += a[c], a[c] === "\\" ? s = !0 : i && a[c] === "]" ? i = !1 : !i && a[c] === "[" && (i = !0);
  }
  try {
    new RegExp(o);
  } catch {
    return console.warn(
      `Could not convert regex pattern at ${t.currentPath.join(
        "/"
      )} to a flag-independent form! Falling back to the flag-ignorant source`
    ), e.source;
  }
  return o;
}
function lc(e, t) {
  var n, r, a, o, s, i;
  const u = {
    type: "object",
    additionalProperties: (n = je(e.valueType._def, {
      ...t,
      currentPath: [...t.currentPath, "additionalProperties"]
    })) != null ? n : t.allowedAdditionalProperties
  };
  if (((r = e.keyType) == null ? void 0 : r._def.typeName) === L.ZodString && ((a = e.keyType._def.checks) != null && a.length)) {
    const { type: c, ...f } = ic(e.keyType._def, t);
    return {
      ...u,
      propertyNames: f
    };
  } else {
    if (((o = e.keyType) == null ? void 0 : o._def.typeName) === L.ZodEnum)
      return {
        ...u,
        propertyNames: {
          enum: e.keyType._def.values
        }
      };
    if (((s = e.keyType) == null ? void 0 : s._def.typeName) === L.ZodBranded && e.keyType._def.type._def.typeName === L.ZodString && ((i = e.keyType._def.type._def.checks) != null && i.length)) {
      const { type: c, ...f } = oc(
        e.keyType._def,
        t
      );
      return {
        ...u,
        propertyNames: f
      };
    }
  }
  return u;
}
function xv(e, t) {
  if (t.mapStrategy === "record")
    return lc(e, t);
  const n = je(e.keyType._def, {
    ...t,
    currentPath: [...t.currentPath, "items", "items", "0"]
  }) || Ot(), r = je(e.valueType._def, {
    ...t,
    currentPath: [...t.currentPath, "items", "items", "1"]
  }) || Ot();
  return {
    type: "array",
    maxItems: 125,
    items: {
      type: "array",
      items: [n, r],
      minItems: 2,
      maxItems: 2
    }
  };
}
function kv(e) {
  const t = e.values, r = Object.keys(e.values).filter((o) => typeof t[t[o]] != "number").map((o) => t[o]), a = Array.from(
    new Set(r.map((o) => typeof o))
  );
  return {
    type: a.length === 1 ? a[0] === "string" ? "string" : "number" : ["string", "number"],
    enum: r
  };
}
function Iv() {
  return { not: Ot() };
}
function Tv() {
  return {
    type: "null"
  };
}
var oo = {
  ZodString: "string",
  ZodNumber: "number",
  ZodBigInt: "integer",
  ZodBoolean: "boolean",
  ZodNull: "null"
};
function Sv(e, t) {
  const n = e.options instanceof Map ? Array.from(e.options.values()) : e.options;
  if (n.every(
    (r) => r._def.typeName in oo && (!r._def.checks || !r._def.checks.length)
  )) {
    const r = n.reduce((a, o) => {
      const s = oo[o._def.typeName];
      return s && !a.includes(s) ? [...a, s] : a;
    }, []);
    return {
      type: r.length > 1 ? r : r[0]
    };
  } else if (n.every((r) => r._def.typeName === "ZodLiteral" && !r.description)) {
    const r = n.reduce(
      (a, o) => {
        const s = typeof o._def.value;
        switch (s) {
          case "string":
          case "number":
          case "boolean":
            return [...a, s];
          case "bigint":
            return [...a, "integer"];
          case "object":
            if (o._def.value === null) return [...a, "null"];
          case "symbol":
          case "undefined":
          case "function":
          default:
            return a;
        }
      },
      []
    );
    if (r.length === n.length) {
      const a = r.filter((o, s, i) => i.indexOf(o) === s);
      return {
        type: a.length > 1 ? a : a[0],
        enum: n.reduce(
          (o, s) => o.includes(s._def.value) ? o : [...o, s._def.value],
          []
        )
      };
    }
  } else if (n.every((r) => r._def.typeName === "ZodEnum"))
    return {
      type: "string",
      enum: n.reduce(
        (r, a) => [
          ...r,
          ...a._def.values.filter((o) => !r.includes(o))
        ],
        []
      )
    };
  return Ev(e, t);
}
var Ev = (e, t) => {
  const n = (e.options instanceof Map ? Array.from(e.options.values()) : e.options).map(
    (r, a) => je(r._def, {
      ...t,
      currentPath: [...t.currentPath, "anyOf", `${a}`]
    })
  ).filter(
    (r) => !!r && (!t.strictUnions || typeof r == "object" && Object.keys(r).length > 0)
  );
  return n.length ? { anyOf: n } : void 0;
};
function Cv(e, t) {
  if (["ZodString", "ZodNumber", "ZodBigInt", "ZodBoolean", "ZodNull"].includes(
    e.innerType._def.typeName
  ) && (!e.innerType._def.checks || !e.innerType._def.checks.length))
    return {
      type: [
        oo[e.innerType._def.typeName],
        "null"
      ]
    };
  const n = je(e.innerType._def, {
    ...t,
    currentPath: [...t.currentPath, "anyOf", "0"]
  });
  return n && { anyOf: [n, { type: "null" }] };
}
function Av(e) {
  const t = {
    type: "number"
  };
  if (!e.checks) return t;
  for (const n of e.checks)
    switch (n.kind) {
      case "int":
        t.type = "integer";
        break;
      case "min":
        n.inclusive ? t.minimum = n.value : t.exclusiveMinimum = n.value;
        break;
      case "max":
        n.inclusive ? t.maximum = n.value : t.exclusiveMaximum = n.value;
        break;
      case "multipleOf":
        t.multipleOf = n.value;
        break;
    }
  return t;
}
function Ov(e, t) {
  const n = {
    type: "object",
    properties: {}
  }, r = [], a = e.shape();
  for (const s in a) {
    let i = a[s];
    if (i === void 0 || i._def === void 0)
      continue;
    const u = Mv(i), c = je(i._def, {
      ...t,
      currentPath: [...t.currentPath, "properties", s],
      propertyPath: [...t.currentPath, "properties", s]
    });
    c !== void 0 && (n.properties[s] = c, u || r.push(s));
  }
  r.length && (n.required = r);
  const o = Rv(e, t);
  return o !== void 0 && (n.additionalProperties = o), n;
}
function Rv(e, t) {
  if (e.catchall._def.typeName !== "ZodNever")
    return je(e.catchall._def, {
      ...t,
      currentPath: [...t.currentPath, "additionalProperties"]
    });
  switch (e.unknownKeys) {
    case "passthrough":
      return t.allowedAdditionalProperties;
    case "strict":
      return t.rejectedAdditionalProperties;
    case "strip":
      return t.removeAdditionalStrategy === "strict" ? t.allowedAdditionalProperties : t.rejectedAdditionalProperties;
  }
}
function Mv(e) {
  try {
    return e.isOptional();
  } catch {
    return !0;
  }
}
var Nv = (e, t) => {
  var n;
  if (t.currentPath.toString() === ((n = t.propertyPath) == null ? void 0 : n.toString()))
    return je(e.innerType._def, t);
  const r = je(e.innerType._def, {
    ...t,
    currentPath: [...t.currentPath, "anyOf", "1"]
  });
  return r ? { anyOf: [{ not: Ot() }, r] } : Ot();
}, $v = (e, t) => {
  if (t.pipeStrategy === "input")
    return je(e.in._def, t);
  if (t.pipeStrategy === "output")
    return je(e.out._def, t);
  const n = je(e.in._def, {
    ...t,
    currentPath: [...t.currentPath, "allOf", "0"]
  }), r = je(e.out._def, {
    ...t,
    currentPath: [...t.currentPath, "allOf", n ? "1" : "0"]
  });
  return {
    allOf: [n, r].filter((a) => a !== void 0)
  };
};
function Pv(e, t) {
  return je(e.type._def, t);
}
function Dv(e, t) {
  const r = {
    type: "array",
    uniqueItems: !0,
    items: je(e.valueType._def, {
      ...t,
      currentPath: [...t.currentPath, "items"]
    })
  };
  return e.minSize && (r.minItems = e.minSize.value), e.maxSize && (r.maxItems = e.maxSize.value), r;
}
function jv(e, t) {
  return e.rest ? {
    type: "array",
    minItems: e.items.length,
    items: e.items.map(
      (n, r) => je(n._def, {
        ...t,
        currentPath: [...t.currentPath, "items", `${r}`]
      })
    ).reduce(
      (n, r) => r === void 0 ? n : [...n, r],
      []
    ),
    additionalItems: je(e.rest._def, {
      ...t,
      currentPath: [...t.currentPath, "additionalItems"]
    })
  } : {
    type: "array",
    minItems: e.items.length,
    maxItems: e.items.length,
    items: e.items.map(
      (n, r) => je(n._def, {
        ...t,
        currentPath: [...t.currentPath, "items", `${r}`]
      })
    ).reduce(
      (n, r) => r === void 0 ? n : [...n, r],
      []
    )
  };
}
function zv() {
  return {
    not: Ot()
  };
}
function Zv() {
  return Ot();
}
var Uv = (e, t) => je(e.innerType._def, t), qv = (e, t, n) => {
  switch (t) {
    case L.ZodString:
      return ic(e, n);
    case L.ZodNumber:
      return Av(e);
    case L.ZodObject:
      return Ov(e, n);
    case L.ZodBigInt:
      return cv(e);
    case L.ZodBoolean:
      return dv();
    case L.ZodDate:
      return sc(e, n);
    case L.ZodUndefined:
      return zv();
    case L.ZodNull:
      return Tv();
    case L.ZodArray:
      return uv(e, n);
    case L.ZodUnion:
    case L.ZodDiscriminatedUnion:
      return Sv(e, n);
    case L.ZodIntersection:
      return vv(e, n);
    case L.ZodTuple:
      return jv(e, n);
    case L.ZodRecord:
      return lc(e, n);
    case L.ZodLiteral:
      return _v(e);
    case L.ZodEnum:
      return gv(e);
    case L.ZodNativeEnum:
      return kv(e);
    case L.ZodNullable:
      return Cv(e, n);
    case L.ZodOptional:
      return Nv(e, n);
    case L.ZodMap:
      return xv(e, n);
    case L.ZodSet:
      return Dv(e, n);
    case L.ZodLazy:
      return () => e.getter()._def;
    case L.ZodPromise:
      return Pv(e, n);
    case L.ZodNaN:
    case L.ZodNever:
      return Iv();
    case L.ZodEffects:
      return hv(e, n);
    case L.ZodAny:
      return Ot();
    case L.ZodUnknown:
      return Zv();
    case L.ZodDefault:
      return mv(e, n);
    case L.ZodBranded:
      return oc(e, n);
    case L.ZodReadonly:
      return Uv(e, n);
    case L.ZodCatch:
      return pv(e, n);
    case L.ZodPipeline:
      return $v(e, n);
    case L.ZodFunction:
    case L.ZodVoid:
    case L.ZodSymbol:
      return;
    default:
      return /* @__PURE__ */ ((r) => {
      })();
  }
}, Lv = (e, t) => {
  let n = 0;
  for (; n < e.length && n < t.length && e[n] === t[n]; n++)
    ;
  return [(e.length - n).toString(), ...t.slice(n)].join("/");
};
function je(e, t, n = !1) {
  var r;
  const a = t.seen.get(e);
  if (t.override) {
    const u = (r = t.override) == null ? void 0 : r.call(
      t,
      e,
      t,
      a,
      n
    );
    if (u !== iv)
      return u;
  }
  if (a && !n) {
    const u = Vv(a, t);
    if (u !== void 0)
      return u;
  }
  const o = { def: e, path: t.currentPath, jsonSchema: void 0 };
  t.seen.set(e, o);
  const s = qv(e, e.typeName, t), i = typeof s == "function" ? je(s(), t) : s;
  if (i && Fv(e, t, i), t.postProcess) {
    const u = t.postProcess(i, e, t);
    return o.jsonSchema = i, u;
  }
  return o.jsonSchema = i, i;
}
var Vv = (e, t) => {
  switch (t.$refStrategy) {
    case "root":
      return { $ref: e.path.join("/") };
    case "relative":
      return { $ref: Lv(t.currentPath, e.path) };
    case "none":
    case "seen":
      return e.path.length < t.currentPath.length && e.path.every((n, r) => t.currentPath[r] === n) ? (console.warn(
        `Recursive reference detected at ${t.currentPath.join(
          "/"
        )}! Defaulting to any`
      ), Ot()) : t.$refStrategy === "seen" ? Ot() : void 0;
  }
}, Fv = (e, t, n) => (e.description && (n.description = e.description), n), Bv = (e) => {
  const t = lv(e), n = t.name !== void 0 ? [...t.basePath, t.definitionPath, t.name] : t.basePath;
  return {
    ...t,
    currentPath: n,
    propertyPath: void 0,
    seen: new Map(
      Object.entries(t.definitions).map(([r, a]) => [
        a._def,
        {
          def: a._def,
          path: [...t.basePath, t.definitionPath, r],
          // Resolution of references will be forced even though seen, so it's ok that the schema is undefined here for now.
          jsonSchema: void 0
        }
      ])
    )
  };
}, Gv = (e, t) => {
  var n;
  const r = Bv(t);
  let a = typeof t == "object" && t.definitions ? Object.entries(t.definitions).reduce(
    (c, [f, p]) => {
      var v;
      return {
        ...c,
        [f]: (v = je(
          p._def,
          {
            ...r,
            currentPath: [...r.basePath, r.definitionPath, f]
          },
          !0
        )) != null ? v : Ot()
      };
    },
    {}
  ) : void 0;
  const o = typeof t == "string" ? t : (t == null ? void 0 : t.nameStrategy) === "title" || t == null ? void 0 : t.name, s = (n = je(
    e._def,
    o === void 0 ? r : {
      ...r,
      currentPath: [...r.basePath, r.definitionPath, o]
    },
    !1
  )) != null ? n : Ot(), i = typeof t == "object" && t.name !== void 0 && t.nameStrategy === "title" ? t.name : void 0;
  i !== void 0 && (s.title = i);
  const u = o === void 0 ? a ? {
    ...s,
    [r.definitionPath]: a
  } : s : {
    $ref: [
      ...r.$refStrategy === "relative" ? [] : r.basePath,
      r.definitionPath,
      o
    ].join("/"),
    [r.definitionPath]: {
      ...a,
      [o]: s
    }
  };
  return u.$schema = "http://json-schema.org/draft-07/schema#", u;
}, Hv = Gv;
function Wv(e, t) {
  var n;
  const r = (n = void 0) != null ? n : !1;
  return Co(
    // defer json schema creation to avoid unnecessary computation when only validation is needed
    () => Hv(e, {
      $refStrategy: r ? "root" : "none"
    }),
    {
      validate: async (a) => {
        const o = await e.safeParseAsync(a);
        return o.success ? { success: !0, value: o.data } : { success: !1, error: o.error };
      }
    }
  );
}
function Jv(e, t) {
  var n;
  const r = (n = void 0) != null ? n : !1;
  return Co(
    // defer json schema creation to avoid unnecessary computation when only validation is needed
    () => Gr(
      ng(e, {
        target: "draft-7",
        io: "input",
        reused: r ? "ref" : "inline"
      })
    ),
    {
      validate: async (a) => {
        const o = await ju(e, a);
        return o.success ? { success: !0, value: o.data } : { success: !1, error: o.error };
      }
    }
  );
}
function Kv(e) {
  return "_zod" in e;
}
function G(e, t) {
  return Kv(e) ? Jv(e) : Wv(e);
}
function Yv(e) {
  return typeof e == "object" && e !== null && ao in e && e[ao] === !0 && "jsonSchema" in e && "validate" in e;
}
function Wn(e) {
  return e == null ? Co({
    properties: {},
    additionalProperties: !1
  }) : Yv(e) ? e : typeof e == "function" ? e() : G(e);
}
var { btoa: Xv, atob: Qv } = globalThis;
function fa(e) {
  const t = e.replace(/-/g, "+").replace(/_/g, "/"), n = Qv(t);
  return Uint8Array.from(n, (r) => r.codePointAt(0));
}
function sa(e) {
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += String.fromCodePoint(e[n]);
  return Xv(t);
}
function fn(e) {
  return e instanceof Uint8Array ? sa(e) : e;
}
function Ao(e) {
  return e == null ? void 0 : e.replace(/\/$/, "");
}
function e_(e) {
  return e != null && typeof e[Symbol.asyncIterator] == "function";
}
async function* uc({
  execute: e,
  input: t,
  options: n
}) {
  const r = e(t, n);
  if (e_(r)) {
    let a;
    for await (const o of r)
      a = o, yield { type: "preliminary", output: o };
    yield { type: "final", output: a };
  } else
    yield { type: "final", output: await r };
}
var Oa, Ii;
function t_() {
  if (Ii) return Oa;
  Ii = 1;
  var e = Object.defineProperty, t = Object.getOwnPropertyDescriptor, n = Object.getOwnPropertyNames, r = Object.prototype.hasOwnProperty, a = (f, p) => {
    for (var v in p)
      e(f, v, { get: p[v], enumerable: !0 });
  }, o = (f, p, v, g) => {
    if (p && typeof p == "object" || typeof p == "function")
      for (let w of n(p))
        !r.call(f, w) && w !== v && e(f, w, { get: () => p[w], enumerable: !(g = t(p, w)) || g.enumerable });
    return f;
  }, s = (f) => o(e({}, "__esModule", { value: !0 }), f), i = {};
  a(i, {
    SYMBOL_FOR_REQ_CONTEXT: () => u,
    getContext: () => c
  }), Oa = s(i);
  const u = Symbol.for("@vercel/request-context");
  function c() {
    var p, v;
    return ((v = (p = globalThis[u]) == null ? void 0 : p.get) == null ? void 0 : v.call(p)) ?? {};
  }
  return Oa;
}
var Ra, Ti;
function n_() {
  if (Ti) return Ra;
  Ti = 1;
  var e = Object.defineProperty, t = Object.getOwnPropertyDescriptor, n = Object.getOwnPropertyNames, r = Object.prototype.hasOwnProperty, a = (p, v) => {
    for (var g in v)
      e(p, g, { get: v[g], enumerable: !0 });
  }, o = (p, v, g, w) => {
    if (v && typeof v == "object" || typeof v == "function")
      for (let E of n(v))
        !r.call(p, E) && E !== g && e(p, E, { get: () => v[E], enumerable: !(w = t(v, E)) || w.enumerable });
    return p;
  }, s = (p) => o(e({}, "__esModule", { value: !0 }), p), i = {};
  a(i, {
    getContext: () => u.getContext,
    getVercelOidcToken: () => c,
    getVercelOidcTokenSync: () => f
  }), Ra = s(i);
  var u = t_();
  async function c() {
    return "";
  }
  function f() {
    return "";
  }
  return Ra;
}
var cc = n_(), r_ = "vercel.ai.gateway.error", Ma = Symbol.for(r_), Si, Ei, ut = class dc extends (Ei = Error, Si = Ma, Ei) {
  constructor({
    message: t,
    statusCode: n = 500,
    cause: r
  }) {
    super(t), this[Si] = !0, this.statusCode = n, this.cause = r;
  }
  /**
   * Checks if the given error is a Gateway Error.
   * @param {unknown} error - The error to check.
   * @returns {boolean} True if the error is a Gateway Error, false otherwise.
   */
  static isInstance(t) {
    return dc.hasMarker(t);
  }
  static hasMarker(t) {
    return typeof t == "object" && t !== null && Ma in t && t[Ma] === !0;
  }
}, pc = "GatewayAuthenticationError", a_ = `vercel.ai.gateway.error.${pc}`, Ci = Symbol.for(a_), Ai, Oi, Oo = class fc extends (Oi = ut, Ai = Ci, Oi) {
  constructor({
    message: t = "Authentication failed",
    statusCode: n = 401,
    cause: r
  } = {}) {
    super({ message: t, statusCode: n, cause: r }), this[Ai] = !0, this.name = pc, this.type = "authentication_error";
  }
  static isInstance(t) {
    return ut.hasMarker(t) && Ci in t;
  }
  /**
   * Creates a contextual error message when authentication fails
   */
  static createContextualError({
    apiKeyProvided: t,
    oidcTokenProvided: n,
    message: r = "Authentication failed",
    statusCode: a = 401,
    cause: o
  }) {
    let s;
    return t ? s = `AI Gateway authentication failed: Invalid API key.

Create a new API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys

Provide via 'apiKey' option or 'AI_GATEWAY_API_KEY' environment variable.` : n ? s = `AI Gateway authentication failed: Invalid OIDC token.

Run 'npx vercel link' to link your project, then 'vc env pull' to fetch the token.

Alternatively, use an API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys` : s = `AI Gateway authentication failed: No authentication provided.

Option 1 - API key:
Create an API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys
Provide via 'apiKey' option or 'AI_GATEWAY_API_KEY' environment variable.

Option 2 - OIDC token:
Run 'npx vercel link' to link your project, then 'vc env pull' to fetch the token.`, new fc({
      message: s,
      statusCode: a,
      cause: o
    });
  }
}, mc = "GatewayForbiddenError", o_ = `vercel.ai.gateway.error.${mc}`, Ri = Symbol.for(o_), Mi, Ni, s_ = class extends (Ni = ut, Mi = Ri, Ni) {
  constructor({
    message: e = "Forbidden",
    statusCode: t = 403,
    cause: n
  } = {}) {
    super({ message: e, statusCode: t, cause: n }), this[Mi] = !0, this.name = mc, this.type = "forbidden";
  }
  static isInstance(e) {
    return ut.hasMarker(e) && Ri in e;
  }
}, hc = "GatewayInvalidRequestError", i_ = `vercel.ai.gateway.error.${hc}`, $i = Symbol.for(i_), Pi, Di, l_ = class extends (Di = ut, Pi = $i, Di) {
  constructor({
    message: e = "Invalid request",
    statusCode: t = 400,
    cause: n
  } = {}) {
    super({ message: e, statusCode: t, cause: n }), this[Pi] = !0, this.name = hc, this.type = "invalid_request_error";
  }
  static isInstance(e) {
    return ut.hasMarker(e) && $i in e;
  }
}, gc = "GatewayRateLimitError", u_ = `vercel.ai.gateway.error.${gc}`, ji = Symbol.for(u_), zi, Zi, c_ = class extends (Zi = ut, zi = ji, Zi) {
  constructor({
    message: e = "Rate limit exceeded",
    statusCode: t = 429,
    cause: n
  } = {}) {
    super({ message: e, statusCode: t, cause: n }), this[zi] = !0, this.name = gc, this.type = "rate_limit_exceeded";
  }
  static isInstance(e) {
    return ut.hasMarker(e) && ji in e;
  }
}, yc = "GatewayModelNotFoundError", d_ = `vercel.ai.gateway.error.${yc}`, Ui = Symbol.for(d_), p_ = Ge(
  () => G(
    d({
      modelId: l()
    })
  )
), qi, Li, f_ = class extends (Li = ut, qi = Ui, Li) {
  constructor({
    message: e = "Model not found",
    statusCode: t = 404,
    modelId: n,
    cause: r
  } = {}) {
    super({ message: e, statusCode: t, cause: r }), this[qi] = !0, this.name = yc, this.type = "model_not_found", this.modelId = n;
  }
  static isInstance(e) {
    return ut.hasMarker(e) && Ui in e;
  }
}, vc = "GatewayInternalServerError", m_ = `vercel.ai.gateway.error.${vc}`, Vi = Symbol.for(m_), Fi, Bi, Gi = class extends (Bi = ut, Fi = Vi, Bi) {
  constructor({
    message: e = "Internal server error",
    statusCode: t = 500,
    cause: n
  } = {}) {
    super({ message: e, statusCode: t, cause: n }), this[Fi] = !0, this.name = vc, this.type = "internal_server_error";
  }
  static isInstance(e) {
    return ut.hasMarker(e) && Vi in e;
  }
}, _c = "GatewayResponseError", h_ = `vercel.ai.gateway.error.${_c}`, Hi = Symbol.for(h_), Wi, Ji, g_ = class extends (Ji = ut, Wi = Hi, Ji) {
  constructor({
    message: e = "Invalid response from Gateway",
    statusCode: t = 502,
    response: n,
    validationError: r,
    cause: a
  } = {}) {
    super({ message: e, statusCode: t, cause: a }), this[Wi] = !0, this.name = _c, this.type = "response_error", this.response = n, this.validationError = r;
  }
  static isInstance(e) {
    return ut.hasMarker(e) && Hi in e;
  }
};
async function Ki({
  response: e,
  statusCode: t,
  defaultMessage: n = "Gateway request failed",
  cause: r,
  authMethod: a
}) {
  const o = await Dt({
    value: e,
    schema: y_
  });
  if (!o.success)
    return new g_({
      message: `Invalid error response format: ${n}`,
      statusCode: t,
      response: e,
      validationError: o.error,
      cause: r
    });
  const s = o.value, i = s.error.type, u = s.error.message;
  switch (i) {
    case "authentication_error":
      return Oo.createContextualError({
        apiKeyProvided: a === "api-key",
        oidcTokenProvided: a === "oidc",
        statusCode: t,
        cause: r
      });
    case "invalid_request_error":
      return new l_({ message: u, statusCode: t, cause: r });
    case "rate_limit_exceeded":
      return new c_({ message: u, statusCode: t, cause: r });
    case "model_not_found": {
      const c = await Dt({
        value: s.error.param,
        schema: p_
      });
      return new f_({
        message: u,
        statusCode: t,
        modelId: c.success ? c.value.modelId : void 0,
        cause: r
      });
    }
    case "internal_server_error":
      return new Gi({ message: u, statusCode: t, cause: r });
    case "forbidden":
      return new s_({ message: u, statusCode: t, cause: r });
    default:
      return new Gi({ message: u, statusCode: t, cause: r });
  }
}
var y_ = Ge(
  () => G(
    d({
      error: d({
        message: l(),
        type: l().nullish(),
        param: be().nullish(),
        code: fe([l(), _()]).nullish()
      })
    })
  )
);
function v_(e) {
  if (e.data !== void 0)
    return e.data;
  if (e.responseBody != null)
    try {
      return JSON.parse(e.responseBody);
    } catch {
      return e.responseBody;
    }
  return {};
}
var bc = "GatewayTimeoutError", __ = `vercel.ai.gateway.error.${bc}`, Yi = Symbol.for(__), Xi, Qi, el = class wc extends (Qi = ut, Xi = Yi, Qi) {
  constructor({
    message: t = "Request timed out",
    statusCode: n = 408,
    cause: r
  } = {}) {
    super({ message: t, statusCode: n, cause: r }), this[Xi] = !0, this.name = bc, this.type = "timeout_error";
  }
  static isInstance(t) {
    return ut.hasMarker(t) && Yi in t;
  }
  /**
   * Creates a helpful timeout error message with troubleshooting guidance
   */
  static createTimeoutError({
    originalMessage: t,
    statusCode: n = 408,
    cause: r
  }) {
    const a = `Gateway request timed out: ${t}

    This is a client-side timeout. To resolve this, increase your timeout configuration: https://vercel.com/docs/ai-gateway/capabilities/video-generation#extending-timeouts-for-node.js`;
    return new wc({
      message: a,
      statusCode: n,
      cause: r
    });
  }
};
function tl(e) {
  if (!(e instanceof Error))
    return !1;
  const t = e.code;
  return typeof t == "string" ? [
    "UND_ERR_HEADERS_TIMEOUT",
    "UND_ERR_BODY_TIMEOUT",
    "UND_ERR_CONNECT_TIMEOUT"
  ].includes(t) : !1;
}
async function Pt(e, t) {
  var n;
  return ut.isInstance(e) ? e : tl(e) ? el.createTimeoutError({
    originalMessage: e instanceof Error ? e.message : "Unknown error",
    cause: e
  }) : tt.isInstance(e) ? e.cause && tl(e.cause) ? el.createTimeoutError({
    originalMessage: e.message,
    cause: e
  }) : await Ki({
    response: v_(e),
    statusCode: (n = e.statusCode) != null ? n : 500,
    defaultMessage: "Gateway request failed",
    cause: e,
    authMethod: t
  }) : await Ki({
    response: {},
    statusCode: 500,
    defaultMessage: e instanceof Error ? `Gateway request failed: ${e.message}` : "Unknown Gateway error",
    cause: e,
    authMethod: t
  });
}
var xc = "ai-gateway-auth-method";
async function mn(e) {
  const t = await Dt({
    value: e[xc],
    schema: b_
  });
  return t.success ? t.value : void 0;
}
var b_ = Ge(
  () => G(fe([m("api-key"), m("oidc")]))
), w_ = ["embedding", "image", "language"], nl = class {
  constructor(e) {
    this.config = e;
  }
  async getAvailableModels() {
    try {
      const { value: e } = await aa({
        url: `${this.config.baseURL}/config`,
        headers: await et(this.config.headers()),
        successfulResponseHandler: wt(
          x_
        ),
        failedResponseHandler: Gt({
          errorSchema: Et(),
          errorToMessage: (t) => t
        }),
        fetch: this.config.fetch
      });
      return e;
    } catch (e) {
      throw await Pt(e);
    }
  }
  async getCredits() {
    try {
      const e = new URL(this.config.baseURL), { value: t } = await aa({
        url: `${e.origin}/v1/credits`,
        headers: await et(this.config.headers()),
        successfulResponseHandler: wt(
          k_
        ),
        failedResponseHandler: Gt({
          errorSchema: Et(),
          errorToMessage: (n) => n
        }),
        fetch: this.config.fetch
      });
      return t;
    } catch (e) {
      throw await Pt(e);
    }
  }
}, x_ = Ge(
  () => G(
    d({
      models: $(
        d({
          id: l(),
          name: l(),
          description: l().nullish(),
          pricing: d({
            input: l(),
            output: l(),
            input_cache_read: l().nullish(),
            input_cache_write: l().nullish()
          }).transform(
            ({ input: e, output: t, input_cache_read: n, input_cache_write: r }) => ({
              input: e,
              output: t,
              ...n ? { cachedInputTokens: n } : {},
              ...r ? { cacheCreationInputTokens: r } : {}
            })
          ).nullish(),
          specification: d({
            specificationVersion: m("v2"),
            provider: l(),
            modelId: l()
          }),
          modelType: l().nullish()
        })
      ).transform(
        (e) => e.filter(
          (t) => t.modelType == null || w_.includes(t.modelType)
        )
      )
    })
  )
), k_ = Ge(
  () => G(
    d({
      balance: l(),
      total_used: l()
    }).transform(({ balance: e, total_used: t }) => ({
      balance: e,
      totalUsed: t
    }))
  )
), I_ = class {
  constructor(e) {
    this.config = e;
  }
  async getSpendReport(e) {
    try {
      const t = new URL(this.config.baseURL), n = new URLSearchParams();
      n.set("start_date", e.startDate), n.set("end_date", e.endDate), e.groupBy && n.set("group_by", e.groupBy), e.datePart && n.set("date_part", e.datePart), e.userId && n.set("user_id", e.userId), e.model && n.set("model", e.model), e.provider && n.set("provider", e.provider), e.credentialType && n.set("credential_type", e.credentialType), e.tags && e.tags.length > 0 && n.set("tags", e.tags.join(","));
      const { value: r } = await aa({
        url: `${t.origin}/v1/report?${n.toString()}`,
        headers: await et(this.config.headers()),
        successfulResponseHandler: wt(
          T_
        ),
        failedResponseHandler: Gt({
          errorSchema: Et(),
          errorToMessage: (a) => a
        }),
        fetch: this.config.fetch
      });
      return r;
    } catch (t) {
      throw await Pt(t);
    }
  }
}, T_ = ce(
  () => G(
    d({
      results: $(
        d({
          day: l().optional(),
          hour: l().optional(),
          user: l().optional(),
          model: l().optional(),
          tag: l().optional(),
          provider: l().optional(),
          credential_type: se(["byok", "system"]).optional(),
          total_cost: _(),
          market_cost: _().optional(),
          input_tokens: _().optional(),
          output_tokens: _().optional(),
          cached_input_tokens: _().optional(),
          cache_creation_input_tokens: _().optional(),
          reasoning_tokens: _().optional(),
          request_count: _().optional()
        }).transform(
          ({
            credential_type: e,
            total_cost: t,
            market_cost: n,
            input_tokens: r,
            output_tokens: a,
            cached_input_tokens: o,
            cache_creation_input_tokens: s,
            reasoning_tokens: i,
            request_count: u,
            ...c
          }) => ({
            ...c,
            ...e !== void 0 ? { credentialType: e } : {},
            totalCost: t,
            ...n !== void 0 ? { marketCost: n } : {},
            ...r !== void 0 ? { inputTokens: r } : {},
            ...a !== void 0 ? { outputTokens: a } : {},
            ...o !== void 0 ? { cachedInputTokens: o } : {},
            ...s !== void 0 ? { cacheCreationInputTokens: s } : {},
            ...i !== void 0 ? { reasoningTokens: i } : {},
            ...u !== void 0 ? { requestCount: u } : {}
          })
        )
      )
    })
  )
), S_ = class {
  constructor(e) {
    this.config = e;
  }
  async getGenerationInfo(e) {
    try {
      const t = new URL(this.config.baseURL), { value: n } = await aa({
        url: `${t.origin}/v1/generation?id=${encodeURIComponent(e.id)}`,
        headers: await et(this.config.headers()),
        successfulResponseHandler: wt(
          E_
        ),
        failedResponseHandler: Gt({
          errorSchema: Et(),
          errorToMessage: (r) => r
        }),
        fetch: this.config.fetch
      });
      return n;
    } catch (t) {
      throw await Pt(t);
    }
  }
}, E_ = ce(
  () => G(
    d({
      data: d({
        id: l(),
        total_cost: _(),
        upstream_inference_cost: _(),
        usage: _(),
        created_at: l(),
        model: l(),
        is_byok: Q(),
        provider_name: l(),
        streamed: Q(),
        finish_reason: l(),
        latency: _(),
        generation_time: _(),
        native_tokens_prompt: _(),
        native_tokens_completion: _(),
        native_tokens_reasoning: _(),
        native_tokens_cached: _(),
        native_tokens_cache_creation: _(),
        billable_web_search_calls: _()
      }).transform(
        ({
          total_cost: e,
          upstream_inference_cost: t,
          created_at: n,
          is_byok: r,
          provider_name: a,
          finish_reason: o,
          generation_time: s,
          native_tokens_prompt: i,
          native_tokens_completion: u,
          native_tokens_reasoning: c,
          native_tokens_cached: f,
          native_tokens_cache_creation: p,
          billable_web_search_calls: v,
          ...g
        }) => ({
          ...g,
          totalCost: e,
          upstreamInferenceCost: t,
          createdAt: n,
          isByok: r,
          providerName: a,
          finishReason: o,
          generationTime: s,
          promptTokens: i,
          completionTokens: u,
          reasoningTokens: c,
          cachedTokens: f,
          cacheCreationTokens: p,
          billableWebSearchCalls: v
        })
      )
    }).transform(({ data: e }) => e)
  )
), C_ = class {
  constructor(e, t) {
    this.modelId = e, this.config = t, this.specificationVersion = "v2", this.supportedUrls = { "*/*": [/.*/] };
  }
  get provider() {
    return this.config.provider;
  }
  async getArgs(e) {
    const { abortSignal: t, ...n } = e;
    return {
      args: this.maybeEncodeFileParts(n),
      warnings: []
    };
  }
  async doGenerate(e) {
    const { args: t, warnings: n } = await this.getArgs(e), { abortSignal: r } = e, a = await et(this.config.headers());
    try {
      const {
        responseHeaders: o,
        value: s,
        rawValue: i
      } = await vt({
        url: this.getUrl(),
        headers: yt(
          a,
          e.headers,
          this.getModelConfigHeaders(this.modelId, !1),
          await et(this.config.o11yHeaders)
        ),
        body: t,
        successfulResponseHandler: wt(Et()),
        failedResponseHandler: Gt({
          errorSchema: Et(),
          errorToMessage: (u) => u
        }),
        ...r && { abortSignal: r },
        fetch: this.config.fetch
      });
      return {
        ...s,
        request: { body: t },
        response: { headers: o, body: i },
        warnings: n
      };
    } catch (o) {
      throw await Pt(o, await mn(a));
    }
  }
  async doStream(e) {
    const { args: t, warnings: n } = await this.getArgs(e), { abortSignal: r } = e, a = await et(this.config.headers());
    try {
      const { value: o, responseHeaders: s } = await vt({
        url: this.getUrl(),
        headers: yt(
          a,
          e.headers,
          this.getModelConfigHeaders(this.modelId, !0),
          await et(this.config.o11yHeaders)
        ),
        body: t,
        successfulResponseHandler: Er(Et()),
        failedResponseHandler: Gt({
          errorSchema: Et(),
          errorToMessage: (i) => i
        }),
        ...r && { abortSignal: r },
        fetch: this.config.fetch
      });
      return {
        stream: o.pipeThrough(
          new TransformStream({
            start(i) {
              n.length > 0 && i.enqueue({ type: "stream-start", warnings: n });
            },
            transform(i, u) {
              if (i.success) {
                const c = i.value;
                if (c.type === "raw" && !e.includeRawChunks)
                  return;
                c.type === "response-metadata" && c.timestamp && typeof c.timestamp == "string" && (c.timestamp = new Date(c.timestamp)), u.enqueue(c);
              } else
                u.error(
                  i.error
                );
            }
          })
        ),
        request: { body: t },
        response: { headers: s }
      };
    } catch (o) {
      throw await Pt(o, await mn(a));
    }
  }
  isFilePart(e) {
    return e && typeof e == "object" && "type" in e && e.type === "file";
  }
  /**
   * Encodes file parts in the prompt to base64. Mutates the passed options
   * instance directly to avoid copying the file data.
   * @param options - The options to encode.
   * @returns The options with the file parts encoded.
   */
  maybeEncodeFileParts(e) {
    for (const t of e.prompt)
      for (const n of t.content)
        if (this.isFilePart(n)) {
          const r = n;
          if (r.data instanceof Uint8Array) {
            const a = Uint8Array.from(r.data), o = Buffer.from(a).toString("base64");
            r.data = new URL(
              `data:${r.mediaType || "application/octet-stream"};base64,${o}`
            );
          }
        }
    return e;
  }
  getUrl() {
    return `${this.config.baseURL}/language-model`;
  }
  getModelConfigHeaders(e, t) {
    return {
      "ai-language-model-specification-version": "2",
      "ai-language-model-id": e,
      "ai-language-model-streaming": String(t)
    };
  }
}, A_ = class {
  constructor(e, t) {
    this.modelId = e, this.config = t, this.specificationVersion = "v2", this.maxEmbeddingsPerCall = 2048, this.supportsParallelCalls = !0;
  }
  get provider() {
    return this.config.provider;
  }
  async doEmbed({
    values: e,
    headers: t,
    abortSignal: n,
    providerOptions: r
  }) {
    var a;
    const o = await et(this.config.headers());
    try {
      const {
        responseHeaders: s,
        value: i,
        rawValue: u
      } = await vt({
        url: this.getUrl(),
        headers: yt(
          o,
          t ?? {},
          this.getModelConfigHeaders(),
          await et(this.config.o11yHeaders)
        ),
        body: {
          input: e.length === 1 ? e[0] : e,
          ...r ? { providerOptions: r } : {}
        },
        successfulResponseHandler: wt(
          O_
        ),
        failedResponseHandler: Gt({
          errorSchema: Et(),
          errorToMessage: (c) => c
        }),
        ...n && { abortSignal: n },
        fetch: this.config.fetch
      });
      return {
        embeddings: i.embeddings,
        usage: (a = i.usage) != null ? a : void 0,
        providerMetadata: i.providerMetadata,
        response: { headers: s, body: u }
      };
    } catch (s) {
      throw await Pt(s, await mn(o));
    }
  }
  getUrl() {
    return `${this.config.baseURL}/embedding-model`;
  }
  getModelConfigHeaders() {
    return {
      "ai-embedding-model-specification-version": "2",
      "ai-model-id": this.modelId
    };
  }
}, O_ = Ge(
  () => G(
    d({
      embeddings: $($(_())),
      usage: d({ tokens: _() }).nullish(),
      providerMetadata: Ye(l(), Ye(l(), be())).optional()
    })
  )
), R_ = class {
  constructor(e, t) {
    this.modelId = e, this.config = t, this.specificationVersion = "v2", this.maxImagesPerCall = Number.MAX_SAFE_INTEGER;
  }
  get provider() {
    return this.config.provider;
  }
  async doGenerate({
    prompt: e,
    n: t,
    size: n,
    aspectRatio: r,
    seed: a,
    providerOptions: o,
    headers: s,
    abortSignal: i
  }) {
    var u, c, f, p;
    const v = await et(this.config.headers());
    try {
      const {
        responseHeaders: g,
        value: w,
        rawValue: E
      } = await vt({
        url: this.getUrl(),
        headers: yt(
          v,
          s ?? {},
          this.getModelConfigHeaders(),
          await et(this.config.o11yHeaders)
        ),
        body: {
          prompt: e,
          n: t,
          ...n && { size: n },
          ...r && { aspectRatio: r },
          ...a && { seed: a },
          ...o && { providerOptions: o }
        },
        successfulResponseHandler: wt(
          $_
        ),
        failedResponseHandler: Gt({
          errorSchema: Et(),
          errorToMessage: (T) => T
        }),
        ...i && { abortSignal: i },
        fetch: this.config.fetch
      });
      return {
        images: w.images,
        // Always base64 strings from server
        warnings: (u = w.warnings) != null ? u : [],
        providerMetadata: w.providerMetadata,
        response: {
          timestamp: /* @__PURE__ */ new Date(),
          modelId: this.modelId,
          headers: g
        },
        ...w.usage != null && {
          usage: {
            inputTokens: (c = w.usage.inputTokens) != null ? c : void 0,
            outputTokens: (f = w.usage.outputTokens) != null ? f : void 0,
            totalTokens: (p = w.usage.totalTokens) != null ? p : void 0
          }
        }
      };
    } catch (g) {
      throw await Pt(g, await mn(v));
    }
  }
  getUrl() {
    return `${this.config.baseURL}/image-model`;
  }
  getModelConfigHeaders() {
    return {
      "ai-image-model-specification-version": "2",
      "ai-model-id": this.modelId
    };
  }
}, M_ = d({
  images: $(be()).optional()
}).catchall(be()), N_ = d({
  inputTokens: _().nullish(),
  outputTokens: _().nullish(),
  totalTokens: _().nullish()
}), $_ = d({
  images: $(l()),
  // Always base64 strings over the wire
  warnings: $(
    d({
      type: m("other"),
      message: l()
    })
  ).optional(),
  providerMetadata: Ye(l(), M_).optional(),
  usage: N_.optional()
}), P_ = ce(
  () => G(
    $e({
      objective: pe().describe(
        "Natural-language description of the web research goal, including source or freshness guidance and broader context from the task. Maximum 5000 characters."
      ),
      search_queries: $t(pe()).optional().describe(
        "Optional search queries to supplement the objective. Maximum 200 characters per query."
      ),
      mode: pa(["one-shot", "agentic"]).optional().describe(
        'Mode preset: "one-shot" for comprehensive results with longer excerpts (default), "agentic" for concise, token-efficient results for multi-step workflows.'
      ),
      max_results: Fe().optional().describe(
        "Maximum number of results to return (1-20). Defaults to 10 if not specified."
      ),
      source_policy: $e({
        include_domains: $t(pe()).optional().describe("List of domains to include in search results."),
        exclude_domains: $t(pe()).optional().describe("List of domains to exclude from search results."),
        after_date: pe().optional().describe(
          "Only include results published after this date (ISO 8601 format)."
        )
      }).optional().describe(
        "Source policy for controlling which domains to include/exclude and freshness."
      ),
      excerpts: $e({
        max_chars_per_result: Fe().optional().describe("Maximum characters per result."),
        max_chars_total: Fe().optional().describe("Maximum total characters across all results.")
      }).optional().describe("Excerpt configuration for controlling result length."),
      fetch_policy: $e({
        max_age_seconds: Fe().optional().describe(
          "Maximum age in seconds for cached content. Set to 0 to always fetch fresh content."
        )
      }).optional().describe("Fetch policy for controlling content freshness.")
    })
  )
), D_ = ce(
  () => G(
    ko([
      // Success response
      $e({
        searchId: pe(),
        results: $t(
          $e({
            url: pe(),
            title: pe(),
            excerpt: pe(),
            publishDate: pe().nullable().optional(),
            relevanceScore: Fe().optional()
          })
        )
      }),
      // Error response
      $e({
        error: pa([
          "api_error",
          "rate_limit",
          "timeout",
          "invalid_input",
          "configuration_error",
          "unknown"
        ]),
        statusCode: Fe().optional(),
        message: pe()
      })
    ])
  )
), j_ = Rt({
  id: "gateway.parallel_search",
  name: "parallel_search",
  inputSchema: P_,
  outputSchema: D_
}), z_ = (e = {}) => j_(e), Z_ = ce(
  () => G(
    $e({
      query: ko([pe(), $t(pe())]).describe(
        "Search query (string) or multiple queries (array of up to 5 strings). Multi-query searches return combined results from all queries."
      ),
      max_results: Fe().optional().describe(
        "Maximum number of search results to return (1-20, default: 10)"
      ),
      max_tokens_per_page: Fe().optional().describe(
        "Maximum number of tokens to extract per search result page (256-2048, default: 2048)"
      ),
      max_tokens: Fe().optional().describe(
        "Maximum total tokens across all search results (default: 25000, max: 1000000)"
      ),
      country: pe().optional().describe(
        "Two-letter ISO 3166-1 alpha-2 country code for regional search results (e.g., 'US', 'GB', 'FR')"
      ),
      search_domain_filter: $t(pe()).optional().describe(
        "List of domains to include or exclude from search results (max 20). To include: ['nature.com', 'science.org']. To exclude: ['-example.com', '-spam.net']"
      ),
      search_language_filter: $t(pe()).optional().describe(
        "List of ISO 639-1 language codes to filter results (max 10, lowercase). Examples: ['en', 'fr', 'de']"
      ),
      search_after_date: pe().optional().describe(
        "Include only results published after this date. Format: 'MM/DD/YYYY' (e.g., '3/1/2025'). Cannot be used with search_recency_filter."
      ),
      search_before_date: pe().optional().describe(
        "Include only results published before this date. Format: 'MM/DD/YYYY' (e.g., '3/15/2025'). Cannot be used with search_recency_filter."
      ),
      last_updated_after_filter: pe().optional().describe(
        "Include only results last updated after this date. Format: 'MM/DD/YYYY' (e.g., '3/1/2025'). Cannot be used with search_recency_filter."
      ),
      last_updated_before_filter: pe().optional().describe(
        "Include only results last updated before this date. Format: 'MM/DD/YYYY' (e.g., '3/15/2025'). Cannot be used with search_recency_filter."
      ),
      search_recency_filter: pa(["day", "week", "month", "year"]).optional().describe(
        "Filter results by relative time period. Cannot be used with search_after_date or search_before_date."
      )
    })
  )
), U_ = ce(
  () => G(
    ko([
      // Success response
      $e({
        results: $t(
          $e({
            title: pe(),
            url: pe(),
            snippet: pe(),
            date: pe().optional(),
            lastUpdated: pe().optional()
          })
        ),
        id: pe()
      }),
      // Error response
      $e({
        error: pa([
          "api_error",
          "rate_limit",
          "timeout",
          "invalid_input",
          "unknown"
        ]),
        statusCode: Fe().optional(),
        message: pe()
      })
    ])
  )
), q_ = Rt({
  id: "gateway.perplexity_search",
  name: "perplexity_search",
  inputSchema: Z_,
  outputSchema: U_
}), L_ = (e = {}) => q_(e), V_ = {
  /**
   * Search the web using Parallel AI's Search API for LLM-optimized excerpts.
   *
   * Takes a natural language objective and returns relevant excerpts,
   * replacing multiple keyword searches with a single call for broad
   * or complex queries. Supports different search types for depth vs
   * breadth tradeoffs.
   */
  parallelSearch: z_,
  /**
   * Search the web using Perplexity's Search API for real-time information,
   * news, research papers, and articles.
   *
   * Provides ranked search results with advanced filtering options including
   * domain, language, date range, and recency filters.
   */
  perplexitySearch: L_
};
async function F_() {
  var e;
  return (e = cc.getContext().headers) == null ? void 0 : e["x-vercel-id"];
}
var B_ = "2.0.107", G_ = "0.0.1";
function H_(e = {}) {
  var t, n;
  let r = null, a = null;
  const o = (t = e.metadataCacheRefreshMillis) != null ? t : 1e3 * 60 * 5;
  let s = 0;
  const i = (n = Ao(e.baseURL)) != null ? n : "https://ai-gateway.vercel.sh/v1/ai", u = async () => {
    const T = await J_(e);
    if (T)
      return kn(
        {
          Authorization: `Bearer ${T.token}`,
          "ai-gateway-protocol-version": G_,
          [xc]: T.authMethod,
          ...e.headers
        },
        `ai-sdk/gateway/${B_}`
      );
    throw Oo.createContextualError({
      apiKeyProvided: !1,
      oidcTokenProvided: !1,
      statusCode: 401
    });
  }, c = () => {
    const T = En({
      settingValue: void 0,
      environmentVariableName: "VERCEL_DEPLOYMENT_ID"
    }), h = En({
      settingValue: void 0,
      environmentVariableName: "VERCEL_ENV"
    }), b = En({
      settingValue: void 0,
      environmentVariableName: "VERCEL_REGION"
    }), k = En({
      settingValue: void 0,
      environmentVariableName: "VERCEL_PROJECT_ID"
    });
    return async () => {
      const x = await F_();
      return {
        ...T && { "ai-o11y-deployment-id": T },
        ...h && { "ai-o11y-environment": h },
        ...b && { "ai-o11y-region": b },
        ...x && { "ai-o11y-request-id": x },
        ...k && { "ai-o11y-project-id": k }
      };
    };
  }, f = (T) => new C_(T, {
    provider: "gateway",
    baseURL: i,
    headers: u,
    fetch: e.fetch,
    o11yHeaders: c()
  }), p = async () => {
    var T, h, b;
    const k = (b = (h = (T = e._internal) == null ? void 0 : T.currentDate) == null ? void 0 : h.call(T).getTime()) != null ? b : Date.now();
    return (!r || k - s > o) && (s = k, r = new nl({
      baseURL: i,
      headers: u,
      fetch: e.fetch
    }).getAvailableModels().then((x) => (a = x, x)).catch(async (x) => {
      throw await Pt(
        x,
        await mn(await u())
      );
    })), a ? Promise.resolve(a) : r;
  }, v = async () => new nl({
    baseURL: i,
    headers: u,
    fetch: e.fetch
  }).getCredits().catch(async (T) => {
    throw await Pt(
      T,
      await mn(await u())
    );
  }), g = async (T) => new I_({
    baseURL: i,
    headers: u,
    fetch: e.fetch
  }).getSpendReport(T).catch(async (h) => {
    throw await Pt(
      h,
      await mn(await u())
    );
  }), w = async (T) => new S_({
    baseURL: i,
    headers: u,
    fetch: e.fetch
  }).getGenerationInfo(T).catch(async (h) => {
    throw await Pt(
      h,
      await mn(await u())
    );
  }), E = function(T) {
    if (new.target)
      throw new Error(
        "The Gateway Provider model function cannot be called with the new keyword."
      );
    return f(T);
  };
  return E.getAvailableModels = p, E.getCredits = v, E.getSpendReport = g, E.getGenerationInfo = w, E.imageModel = (T) => new R_(T, {
    provider: "gateway",
    baseURL: i,
    headers: u,
    fetch: e.fetch,
    o11yHeaders: c()
  }), E.languageModel = f, E.textEmbeddingModel = (T) => new A_(T, {
    provider: "gateway",
    baseURL: i,
    headers: u,
    fetch: e.fetch,
    o11yHeaders: c()
  }), E.tools = V_, E;
}
var W_ = H_();
async function J_(e) {
  const t = En({
    settingValue: e.apiKey,
    environmentVariableName: "AI_GATEWAY_API_KEY"
  });
  if (t)
    return {
      token: t,
      authMethod: "api-key"
    };
  try {
    return {
      token: await cc.getVercelOidcToken(),
      authMethod: "oidc"
    };
  } catch {
    return null;
  }
}
var K_ = typeof globalThis == "object" ? globalThis : typeof self == "object" ? self : typeof window == "object" ? window : typeof global == "object" ? global : {}, Cn = "1.9.0", rl = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
function Y_(e) {
  var t = /* @__PURE__ */ new Set([e]), n = /* @__PURE__ */ new Set(), r = e.match(rl);
  if (!r)
    return function() {
      return !1;
    };
  var a = {
    major: +r[1],
    minor: +r[2],
    patch: +r[3],
    prerelease: r[4]
  };
  if (a.prerelease != null)
    return function(u) {
      return u === e;
    };
  function o(i) {
    return n.add(i), !1;
  }
  function s(i) {
    return t.add(i), !0;
  }
  return function(u) {
    if (t.has(u))
      return !0;
    if (n.has(u))
      return !1;
    var c = u.match(rl);
    if (!c)
      return o(u);
    var f = {
      major: +c[1],
      minor: +c[2],
      patch: +c[3],
      prerelease: c[4]
    };
    return f.prerelease != null || a.major !== f.major ? o(u) : a.major === 0 ? a.minor === f.minor && a.patch <= f.patch ? s(u) : o(u) : a.minor <= f.minor ? s(u) : o(u);
  };
}
var X_ = Y_(Cn), Q_ = Cn.split(".")[0], yr = Symbol.for("opentelemetry.js.api." + Q_), vr = K_;
function Cr(e, t, n, r) {
  var a;
  r === void 0 && (r = !1);
  var o = vr[yr] = (a = vr[yr]) !== null && a !== void 0 ? a : {
    version: Cn
  };
  if (!r && o[e]) {
    var s = new Error("@opentelemetry/api: Attempted duplicate registration of API: " + e);
    return n.error(s.stack || s.message), !1;
  }
  if (o.version !== Cn) {
    var s = new Error("@opentelemetry/api: Registration of version v" + o.version + " for " + e + " does not match previously registered API v" + Cn);
    return n.error(s.stack || s.message), !1;
  }
  return o[e] = t, n.debug("@opentelemetry/api: Registered a global for " + e + " v" + Cn + "."), !0;
}
function Mn(e) {
  var t, n, r = (t = vr[yr]) === null || t === void 0 ? void 0 : t.version;
  if (!(!r || !X_(r)))
    return (n = vr[yr]) === null || n === void 0 ? void 0 : n[e];
}
function Ar(e, t) {
  t.debug("@opentelemetry/api: Unregistering a global for " + e + " v" + Cn + ".");
  var n = vr[yr];
  n && delete n[e];
}
var eb = function(e, t) {
  var n = typeof Symbol == "function" && e[Symbol.iterator];
  if (!n) return e;
  var r = n.call(e), a, o = [], s;
  try {
    for (; (t === void 0 || t-- > 0) && !(a = r.next()).done; ) o.push(a.value);
  } catch (i) {
    s = { error: i };
  } finally {
    try {
      a && !a.done && (n = r.return) && n.call(r);
    } finally {
      if (s) throw s.error;
    }
  }
  return o;
}, tb = function(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, a = t.length, o; r < a; r++)
    (o || !(r in t)) && (o || (o = Array.prototype.slice.call(t, 0, r)), o[r] = t[r]);
  return e.concat(o || Array.prototype.slice.call(t));
}, nb = (
  /** @class */
  (function() {
    function e(t) {
      this._namespace = t.namespace || "DiagComponentLogger";
    }
    return e.prototype.debug = function() {
      for (var t = [], n = 0; n < arguments.length; n++)
        t[n] = arguments[n];
      return rr("debug", this._namespace, t);
    }, e.prototype.error = function() {
      for (var t = [], n = 0; n < arguments.length; n++)
        t[n] = arguments[n];
      return rr("error", this._namespace, t);
    }, e.prototype.info = function() {
      for (var t = [], n = 0; n < arguments.length; n++)
        t[n] = arguments[n];
      return rr("info", this._namespace, t);
    }, e.prototype.warn = function() {
      for (var t = [], n = 0; n < arguments.length; n++)
        t[n] = arguments[n];
      return rr("warn", this._namespace, t);
    }, e.prototype.verbose = function() {
      for (var t = [], n = 0; n < arguments.length; n++)
        t[n] = arguments[n];
      return rr("verbose", this._namespace, t);
    }, e;
  })()
);
function rr(e, t, n) {
  var r = Mn("diag");
  if (r)
    return n.unshift(t), r[e].apply(r, tb([], eb(n), !1));
}
var Tt;
(function(e) {
  e[e.NONE = 0] = "NONE", e[e.ERROR = 30] = "ERROR", e[e.WARN = 50] = "WARN", e[e.INFO = 60] = "INFO", e[e.DEBUG = 70] = "DEBUG", e[e.VERBOSE = 80] = "VERBOSE", e[e.ALL = 9999] = "ALL";
})(Tt || (Tt = {}));
function rb(e, t) {
  e < Tt.NONE ? e = Tt.NONE : e > Tt.ALL && (e = Tt.ALL), t = t || {};
  function n(r, a) {
    var o = t[r];
    return typeof o == "function" && e >= a ? o.bind(t) : function() {
    };
  }
  return {
    error: n("error", Tt.ERROR),
    warn: n("warn", Tt.WARN),
    info: n("info", Tt.INFO),
    debug: n("debug", Tt.DEBUG),
    verbose: n("verbose", Tt.VERBOSE)
  };
}
var ab = function(e, t) {
  var n = typeof Symbol == "function" && e[Symbol.iterator];
  if (!n) return e;
  var r = n.call(e), a, o = [], s;
  try {
    for (; (t === void 0 || t-- > 0) && !(a = r.next()).done; ) o.push(a.value);
  } catch (i) {
    s = { error: i };
  } finally {
    try {
      a && !a.done && (n = r.return) && n.call(r);
    } finally {
      if (s) throw s.error;
    }
  }
  return o;
}, ob = function(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, a = t.length, o; r < a; r++)
    (o || !(r in t)) && (o || (o = Array.prototype.slice.call(t, 0, r)), o[r] = t[r]);
  return e.concat(o || Array.prototype.slice.call(t));
}, sb = "diag", Ht = (
  /** @class */
  (function() {
    function e() {
      function t(a) {
        return function() {
          for (var o = [], s = 0; s < arguments.length; s++)
            o[s] = arguments[s];
          var i = Mn("diag");
          if (i)
            return i[a].apply(i, ob([], ab(o), !1));
        };
      }
      var n = this, r = function(a, o) {
        var s, i, u;
        if (o === void 0 && (o = { logLevel: Tt.INFO }), a === n) {
          var c = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
          return n.error((s = c.stack) !== null && s !== void 0 ? s : c.message), !1;
        }
        typeof o == "number" && (o = {
          logLevel: o
        });
        var f = Mn("diag"), p = rb((i = o.logLevel) !== null && i !== void 0 ? i : Tt.INFO, a);
        if (f && !o.suppressOverrideMessage) {
          var v = (u = new Error().stack) !== null && u !== void 0 ? u : "<failed to generate stacktrace>";
          f.warn("Current logger will be overwritten from " + v), p.warn("Current logger will overwrite one already registered from " + v);
        }
        return Cr("diag", p, n, !0);
      };
      n.setLogger = r, n.disable = function() {
        Ar(sb, n);
      }, n.createComponentLogger = function(a) {
        return new nb(a);
      }, n.verbose = t("verbose"), n.debug = t("debug"), n.info = t("info"), n.warn = t("warn"), n.error = t("error");
    }
    return e.instance = function() {
      return this._instance || (this._instance = new e()), this._instance;
    }, e;
  })()
), ib = function(e, t) {
  var n = typeof Symbol == "function" && e[Symbol.iterator];
  if (!n) return e;
  var r = n.call(e), a, o = [], s;
  try {
    for (; (t === void 0 || t-- > 0) && !(a = r.next()).done; ) o.push(a.value);
  } catch (i) {
    s = { error: i };
  } finally {
    try {
      a && !a.done && (n = r.return) && n.call(r);
    } finally {
      if (s) throw s.error;
    }
  }
  return o;
}, lb = function(e) {
  var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], r = 0;
  if (n) return n.call(e);
  if (e && typeof e.length == "number") return {
    next: function() {
      return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, ub = (
  /** @class */
  (function() {
    function e(t) {
      this._entries = t ? new Map(t) : /* @__PURE__ */ new Map();
    }
    return e.prototype.getEntry = function(t) {
      var n = this._entries.get(t);
      if (n)
        return Object.assign({}, n);
    }, e.prototype.getAllEntries = function() {
      return Array.from(this._entries.entries()).map(function(t) {
        var n = ib(t, 2), r = n[0], a = n[1];
        return [r, a];
      });
    }, e.prototype.setEntry = function(t, n) {
      var r = new e(this._entries);
      return r._entries.set(t, n), r;
    }, e.prototype.removeEntry = function(t) {
      var n = new e(this._entries);
      return n._entries.delete(t), n;
    }, e.prototype.removeEntries = function() {
      for (var t, n, r = [], a = 0; a < arguments.length; a++)
        r[a] = arguments[a];
      var o = new e(this._entries);
      try {
        for (var s = lb(r), i = s.next(); !i.done; i = s.next()) {
          var u = i.value;
          o._entries.delete(u);
        }
      } catch (c) {
        t = { error: c };
      } finally {
        try {
          i && !i.done && (n = s.return) && n.call(s);
        } finally {
          if (t) throw t.error;
        }
      }
      return o;
    }, e.prototype.clear = function() {
      return new e();
    }, e;
  })()
);
Ht.instance();
function cb(e) {
  return e === void 0 && (e = {}), new ub(new Map(Object.entries(e)));
}
function kc(e) {
  return Symbol.for(e);
}
var db = (
  /** @class */
  /* @__PURE__ */ (function() {
    function e(t) {
      var n = this;
      n._currentContext = t ? new Map(t) : /* @__PURE__ */ new Map(), n.getValue = function(r) {
        return n._currentContext.get(r);
      }, n.setValue = function(r, a) {
        var o = new e(n._currentContext);
        return o._currentContext.set(r, a), o;
      }, n.deleteValue = function(r) {
        var a = new e(n._currentContext);
        return a._currentContext.delete(r), a;
      };
    }
    return e;
  })()
), pb = new db(), Pn = /* @__PURE__ */ (function() {
  var e = function(t, n) {
    return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, a) {
      r.__proto__ = a;
    } || function(r, a) {
      for (var o in a) Object.prototype.hasOwnProperty.call(a, o) && (r[o] = a[o]);
    }, e(t, n);
  };
  return function(t, n) {
    if (typeof n != "function" && n !== null)
      throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
    e(t, n);
    function r() {
      this.constructor = t;
    }
    t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
  };
})(), fb = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.createGauge = function(t, n) {
      return kb;
    }, e.prototype.createHistogram = function(t, n) {
      return Ib;
    }, e.prototype.createCounter = function(t, n) {
      return xb;
    }, e.prototype.createUpDownCounter = function(t, n) {
      return Tb;
    }, e.prototype.createObservableGauge = function(t, n) {
      return Eb;
    }, e.prototype.createObservableCounter = function(t, n) {
      return Sb;
    }, e.prototype.createObservableUpDownCounter = function(t, n) {
      return Cb;
    }, e.prototype.addBatchObservableCallback = function(t, n) {
    }, e.prototype.removeBatchObservableCallback = function(t) {
    }, e;
  })()
), ma = (
  /** @class */
  /* @__PURE__ */ (function() {
    function e() {
    }
    return e;
  })()
), mb = (
  /** @class */
  (function(e) {
    Pn(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.add = function(n, r) {
    }, t;
  })(ma)
), hb = (
  /** @class */
  (function(e) {
    Pn(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.add = function(n, r) {
    }, t;
  })(ma)
), gb = (
  /** @class */
  (function(e) {
    Pn(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.record = function(n, r) {
    }, t;
  })(ma)
), yb = (
  /** @class */
  (function(e) {
    Pn(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.record = function(n, r) {
    }, t;
  })(ma)
), Ro = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.addCallback = function(t) {
    }, e.prototype.removeCallback = function(t) {
    }, e;
  })()
), vb = (
  /** @class */
  (function(e) {
    Pn(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t;
  })(Ro)
), _b = (
  /** @class */
  (function(e) {
    Pn(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t;
  })(Ro)
), bb = (
  /** @class */
  (function(e) {
    Pn(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t;
  })(Ro)
), wb = new fb(), xb = new mb(), kb = new gb(), Ib = new yb(), Tb = new hb(), Sb = new vb(), Eb = new _b(), Cb = new bb(), Ab = {
  get: function(e, t) {
    if (e != null)
      return e[t];
  },
  keys: function(e) {
    return e == null ? [] : Object.keys(e);
  }
}, Ob = {
  set: function(e, t, n) {
    e != null && (e[t] = n);
  }
}, Rb = function(e, t) {
  var n = typeof Symbol == "function" && e[Symbol.iterator];
  if (!n) return e;
  var r = n.call(e), a, o = [], s;
  try {
    for (; (t === void 0 || t-- > 0) && !(a = r.next()).done; ) o.push(a.value);
  } catch (i) {
    s = { error: i };
  } finally {
    try {
      a && !a.done && (n = r.return) && n.call(r);
    } finally {
      if (s) throw s.error;
    }
  }
  return o;
}, Mb = function(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, a = t.length, o; r < a; r++)
    (o || !(r in t)) && (o || (o = Array.prototype.slice.call(t, 0, r)), o[r] = t[r]);
  return e.concat(o || Array.prototype.slice.call(t));
}, Nb = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.active = function() {
      return pb;
    }, e.prototype.with = function(t, n, r) {
      for (var a = [], o = 3; o < arguments.length; o++)
        a[o - 3] = arguments[o];
      return n.call.apply(n, Mb([r], Rb(a), !1));
    }, e.prototype.bind = function(t, n) {
      return n;
    }, e.prototype.enable = function() {
      return this;
    }, e.prototype.disable = function() {
      return this;
    }, e;
  })()
), $b = function(e, t) {
  var n = typeof Symbol == "function" && e[Symbol.iterator];
  if (!n) return e;
  var r = n.call(e), a, o = [], s;
  try {
    for (; (t === void 0 || t-- > 0) && !(a = r.next()).done; ) o.push(a.value);
  } catch (i) {
    s = { error: i };
  } finally {
    try {
      a && !a.done && (n = r.return) && n.call(r);
    } finally {
      if (s) throw s.error;
    }
  }
  return o;
}, Pb = function(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, a = t.length, o; r < a; r++)
    (o || !(r in t)) && (o || (o = Array.prototype.slice.call(t, 0, r)), o[r] = t[r]);
  return e.concat(o || Array.prototype.slice.call(t));
}, Na = "context", Db = new Nb(), ha = (
  /** @class */
  (function() {
    function e() {
    }
    return e.getInstance = function() {
      return this._instance || (this._instance = new e()), this._instance;
    }, e.prototype.setGlobalContextManager = function(t) {
      return Cr(Na, t, Ht.instance());
    }, e.prototype.active = function() {
      return this._getContextManager().active();
    }, e.prototype.with = function(t, n, r) {
      for (var a, o = [], s = 3; s < arguments.length; s++)
        o[s - 3] = arguments[s];
      return (a = this._getContextManager()).with.apply(a, Pb([t, n, r], $b(o), !1));
    }, e.prototype.bind = function(t, n) {
      return this._getContextManager().bind(t, n);
    }, e.prototype._getContextManager = function() {
      return Mn(Na) || Db;
    }, e.prototype.disable = function() {
      this._getContextManager().disable(), Ar(Na, Ht.instance());
    }, e;
  })()
), so;
(function(e) {
  e[e.NONE = 0] = "NONE", e[e.SAMPLED = 1] = "SAMPLED";
})(so || (so = {}));
var Ic = "0000000000000000", Tc = "00000000000000000000000000000000", jb = {
  traceId: Tc,
  spanId: Ic,
  traceFlags: so.NONE
}, cr = (
  /** @class */
  (function() {
    function e(t) {
      t === void 0 && (t = jb), this._spanContext = t;
    }
    return e.prototype.spanContext = function() {
      return this._spanContext;
    }, e.prototype.setAttribute = function(t, n) {
      return this;
    }, e.prototype.setAttributes = function(t) {
      return this;
    }, e.prototype.addEvent = function(t, n) {
      return this;
    }, e.prototype.addLink = function(t) {
      return this;
    }, e.prototype.addLinks = function(t) {
      return this;
    }, e.prototype.setStatus = function(t) {
      return this;
    }, e.prototype.updateName = function(t) {
      return this;
    }, e.prototype.end = function(t) {
    }, e.prototype.isRecording = function() {
      return !1;
    }, e.prototype.recordException = function(t, n) {
    }, e;
  })()
), Mo = kc("OpenTelemetry Context Key SPAN");
function No(e) {
  return e.getValue(Mo) || void 0;
}
function zb() {
  return No(ha.getInstance().active());
}
function $o(e, t) {
  return e.setValue(Mo, t);
}
function Zb(e) {
  return e.deleteValue(Mo);
}
function Ub(e, t) {
  return $o(e, new cr(t));
}
function Sc(e) {
  var t;
  return (t = No(e)) === null || t === void 0 ? void 0 : t.spanContext();
}
var qb = /^([0-9a-f]{32})$/i, Lb = /^[0-9a-f]{16}$/i;
function Vb(e) {
  return qb.test(e) && e !== Tc;
}
function Fb(e) {
  return Lb.test(e) && e !== Ic;
}
function Ec(e) {
  return Vb(e.traceId) && Fb(e.spanId);
}
function Bb(e) {
  return new cr(e);
}
var $a = ha.getInstance(), Cc = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.startSpan = function(t, n, r) {
      r === void 0 && (r = $a.active());
      var a = !!(n != null && n.root);
      if (a)
        return new cr();
      var o = r && Sc(r);
      return Gb(o) && Ec(o) ? new cr(o) : new cr();
    }, e.prototype.startActiveSpan = function(t, n, r, a) {
      var o, s, i;
      if (!(arguments.length < 2)) {
        arguments.length === 2 ? i = n : arguments.length === 3 ? (o = n, i = r) : (o = n, s = r, i = a);
        var u = s ?? $a.active(), c = this.startSpan(t, o, u), f = $o(u, c);
        return $a.with(f, i, void 0, c);
      }
    }, e;
  })()
);
function Gb(e) {
  return typeof e == "object" && typeof e.spanId == "string" && typeof e.traceId == "string" && typeof e.traceFlags == "number";
}
var Hb = new Cc(), Wb = (
  /** @class */
  (function() {
    function e(t, n, r, a) {
      this._provider = t, this.name = n, this.version = r, this.options = a;
    }
    return e.prototype.startSpan = function(t, n, r) {
      return this._getTracer().startSpan(t, n, r);
    }, e.prototype.startActiveSpan = function(t, n, r, a) {
      var o = this._getTracer();
      return Reflect.apply(o.startActiveSpan, o, arguments);
    }, e.prototype._getTracer = function() {
      if (this._delegate)
        return this._delegate;
      var t = this._provider.getDelegateTracer(this.name, this.version, this.options);
      return t ? (this._delegate = t, this._delegate) : Hb;
    }, e;
  })()
), Jb = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.getTracer = function(t, n, r) {
      return new Cc();
    }, e;
  })()
), Kb = new Jb(), al = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.getTracer = function(t, n, r) {
      var a;
      return (a = this.getDelegateTracer(t, n, r)) !== null && a !== void 0 ? a : new Wb(this, t, n, r);
    }, e.prototype.getDelegate = function() {
      var t;
      return (t = this._delegate) !== null && t !== void 0 ? t : Kb;
    }, e.prototype.setDelegate = function(t) {
      this._delegate = t;
    }, e.prototype.getDelegateTracer = function(t, n, r) {
      var a;
      return (a = this._delegate) === null || a === void 0 ? void 0 : a.getTracer(t, n, r);
    }, e;
  })()
), ia;
(function(e) {
  e[e.UNSET = 0] = "UNSET", e[e.OK = 1] = "OK", e[e.ERROR = 2] = "ERROR";
})(ia || (ia = {}));
ha.getInstance();
Ht.instance();
var Yb = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.getMeter = function(t, n, r) {
      return wb;
    }, e;
  })()
), Xb = new Yb(), Pa = "metrics", Qb = (
  /** @class */
  (function() {
    function e() {
    }
    return e.getInstance = function() {
      return this._instance || (this._instance = new e()), this._instance;
    }, e.prototype.setGlobalMeterProvider = function(t) {
      return Cr(Pa, t, Ht.instance());
    }, e.prototype.getMeterProvider = function() {
      return Mn(Pa) || Xb;
    }, e.prototype.getMeter = function(t, n, r) {
      return this.getMeterProvider().getMeter(t, n, r);
    }, e.prototype.disable = function() {
      Ar(Pa, Ht.instance());
    }, e;
  })()
);
Qb.getInstance();
var ew = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.inject = function(t, n) {
    }, e.prototype.extract = function(t, n) {
      return t;
    }, e.prototype.fields = function() {
      return [];
    }, e;
  })()
), Po = kc("OpenTelemetry Baggage Key");
function Ac(e) {
  return e.getValue(Po) || void 0;
}
function tw() {
  return Ac(ha.getInstance().active());
}
function nw(e, t) {
  return e.setValue(Po, t);
}
function rw(e) {
  return e.deleteValue(Po);
}
var Da = "propagation", aw = new ew(), ow = (
  /** @class */
  (function() {
    function e() {
      this.createBaggage = cb, this.getBaggage = Ac, this.getActiveBaggage = tw, this.setBaggage = nw, this.deleteBaggage = rw;
    }
    return e.getInstance = function() {
      return this._instance || (this._instance = new e()), this._instance;
    }, e.prototype.setGlobalPropagator = function(t) {
      return Cr(Da, t, Ht.instance());
    }, e.prototype.inject = function(t, n, r) {
      return r === void 0 && (r = Ob), this._getGlobalPropagator().inject(t, n, r);
    }, e.prototype.extract = function(t, n, r) {
      return r === void 0 && (r = Ab), this._getGlobalPropagator().extract(t, n, r);
    }, e.prototype.fields = function() {
      return this._getGlobalPropagator().fields();
    }, e.prototype.disable = function() {
      Ar(Da, Ht.instance());
    }, e.prototype._getGlobalPropagator = function() {
      return Mn(Da) || aw;
    }, e;
  })()
);
ow.getInstance();
var ja = "trace", sw = (
  /** @class */
  (function() {
    function e() {
      this._proxyTracerProvider = new al(), this.wrapSpanContext = Bb, this.isSpanContextValid = Ec, this.deleteSpan = Zb, this.getSpan = No, this.getActiveSpan = zb, this.getSpanContext = Sc, this.setSpan = $o, this.setSpanContext = Ub;
    }
    return e.getInstance = function() {
      return this._instance || (this._instance = new e()), this._instance;
    }, e.prototype.setGlobalTracerProvider = function(t) {
      var n = Cr(ja, this._proxyTracerProvider, Ht.instance());
      return n && this._proxyTracerProvider.setDelegate(t), n;
    }, e.prototype.getTracerProvider = function() {
      return Mn(ja) || this._proxyTracerProvider;
    }, e.prototype.getTracer = function(t, n) {
      return this.getTracerProvider().getTracer(t, n);
    }, e.prototype.disable = function() {
      Ar(ja, Ht.instance()), this._proxyTracerProvider = new al();
    }, e;
  })()
), iw = sw.getInstance(), lw = Object.defineProperty, uw = (e, t) => {
  for (var n in t)
    lw(e, n, { get: t[n], enumerable: !0 });
}, Oc = "AI_NoOutputSpecifiedError", Rc = `vercel.ai.error.${Oc}`, cw = Symbol.for(Rc), Mc, Nc = class extends de {
  // used in isInstance
  constructor({ message: e = "No output specified." } = {}) {
    super({ name: Oc, message: e }), this[Mc] = !0;
  }
  static isInstance(e) {
    return de.hasMarker(e, Rc);
  }
};
Mc = cw;
function dw(e) {
  const t = "AI SDK Warning:";
  switch (e.type) {
    case "unsupported-setting": {
      let n = `${t} The "${e.setting}" setting is not supported by this model`;
      return e.details && (n += ` - ${e.details}`), n;
    }
    case "unsupported-tool": {
      const n = "name" in e.tool ? e.tool.name : "unknown tool";
      let r = `${t} The tool "${n}" is not supported by this model`;
      return e.details && (r += ` - ${e.details}`), r;
    }
    case "other":
      return `${t} ${e.message}`;
    default:
      return `${t} ${JSON.stringify(e, null, 2)}`;
  }
}
var pw = "AI SDK Warning System: To turn off warning logging, set the AI_SDK_LOG_WARNINGS global to false.", ol = !1, Do = (e) => {
  if (e.length === 0)
    return;
  const t = globalThis.AI_SDK_LOG_WARNINGS;
  if (t !== !1) {
    if (typeof t == "function") {
      t(e);
      return;
    }
    ol || (ol = !0, console.info(pw));
    for (const n of e)
      console.warn(dw(n));
  }
}, $c = "AI_InvalidArgumentError", Pc = `vercel.ai.error.${$c}`, fw = Symbol.for(Pc), Dc, Le = class extends de {
  constructor({
    parameter: e,
    value: t,
    message: n
  }) {
    super({
      name: $c,
      message: `Invalid argument for parameter ${e}: ${n}`
    }), this[Dc] = !0, this.parameter = e, this.value = t;
  }
  static isInstance(e) {
    return de.hasMarker(e, Pc);
  }
};
Dc = fw;
var jc = "AI_InvalidToolInputError", zc = `vercel.ai.error.${jc}`, mw = Symbol.for(zc), Zc, Uc = class extends de {
  constructor({
    toolInput: e,
    toolName: t,
    cause: n,
    message: r = `Invalid input for tool ${t}: ${xr(n)}`
  }) {
    super({ name: jc, message: r, cause: n }), this[Zc] = !0, this.toolInput = e, this.toolName = t;
  }
  static isInstance(e) {
    return de.hasMarker(e, zc);
  }
};
Zc = mw;
var qc = "AI_NoObjectGeneratedError", Lc = `vercel.ai.error.${qc}`, hw = Symbol.for(Lc), Vc, Nn = class extends de {
  constructor({
    message: e = "No object generated.",
    cause: t,
    text: n,
    response: r,
    usage: a,
    finishReason: o
  }) {
    super({ name: qc, message: e, cause: t }), this[Vc] = !0, this.text = n, this.response = r, this.usage = a, this.finishReason = o;
  }
  static isInstance(e) {
    return de.hasMarker(e, Lc);
  }
};
Vc = hw;
var Fc = "AI_NoOutputGeneratedError", Bc = `vercel.ai.error.${Fc}`, gw = Symbol.for(Bc), Gc, yw = class extends de {
  // used in isInstance
  constructor({
    message: e = "No output generated.",
    cause: t
  } = {}) {
    super({ name: Fc, message: e, cause: t }), this[Gc] = !0;
  }
  static isInstance(e) {
    return de.hasMarker(e, Bc);
  }
};
Gc = gw;
var Hc = "AI_NoSuchToolError", Wc = `vercel.ai.error.${Hc}`, vw = Symbol.for(Wc), Jc, io = class extends de {
  constructor({
    toolName: e,
    availableTools: t = void 0,
    message: n = `Model tried to call unavailable tool '${e}'. ${t === void 0 ? "No tools are available." : `Available tools: ${t.join(", ")}.`}`
  }) {
    super({ name: Hc, message: n }), this[Jc] = !0, this.toolName = e, this.availableTools = t;
  }
  static isInstance(e) {
    return de.hasMarker(e, Wc);
  }
};
Jc = vw;
var Kc = "AI_ToolCallRepairError", Yc = `vercel.ai.error.${Kc}`, _w = Symbol.for(Yc), Xc, bw = class extends de {
  constructor({
    cause: e,
    originalError: t,
    message: n = `Error repairing tool call: ${xr(e)}`
  }) {
    super({ name: Kc, message: n, cause: e }), this[Xc] = !0, this.originalError = t;
  }
  static isInstance(e) {
    return de.hasMarker(e, Yc);
  }
};
Xc = _w;
var ww = class extends de {
  constructor(e) {
    super({
      name: "AI_UnsupportedModelVersionError",
      message: `Unsupported model version ${e.version} for provider "${e.provider}" and model "${e.modelId}". AI SDK 5 only supports models that implement specification version "v2".`
    }), this.version = e.version, this.provider = e.provider, this.modelId = e.modelId;
  }
}, Qc = "AI_InvalidMessageRoleError", ed = `vercel.ai.error.${Qc}`, xw = Symbol.for(ed), td, kw = class extends de {
  constructor({
    role: e,
    message: t = `Invalid message role: '${e}'. Must be one of: "system", "user", "assistant", "tool".`
  }) {
    super({ name: Qc, message: t }), this[td] = !0, this.role = e;
  }
  static isInstance(e) {
    return de.hasMarker(e, ed);
  }
};
td = xw;
var nd = "AI_MessageConversionError", rd = `vercel.ai.error.${nd}`, Iw = Symbol.for(rd), ad, Tw = class extends de {
  constructor({
    originalMessage: e,
    message: t
  }) {
    super({ name: nd, message: t }), this[ad] = !0, this.originalMessage = e;
  }
  static isInstance(e) {
    return de.hasMarker(e, rd);
  }
};
ad = Iw;
var od = "AI_RetryError", sd = `vercel.ai.error.${od}`, Sw = Symbol.for(sd), id, sl = class extends de {
  constructor({
    message: e,
    reason: t,
    errors: n
  }) {
    super({ name: od, message: e }), this[id] = !0, this.reason = t, this.errors = n, this.lastError = n[n.length - 1];
  }
  static isInstance(e) {
    return de.hasMarker(e, sd);
  }
};
id = Sw;
function _r(e) {
  if (typeof e != "string") {
    if (e.specificationVersion !== "v2")
      throw new ww({
        version: e.specificationVersion,
        provider: e.provider,
        modelId: e.modelId
      });
    return e;
  }
  return Ew().languageModel(e);
}
function Ew() {
  var e;
  return (e = globalThis.AI_SDK_DEFAULT_PROVIDER) != null ? e : W_;
}
var Cw = [
  {
    mediaType: "image/gif",
    bytesPrefix: [71, 73, 70]
    // GIF
  },
  {
    mediaType: "image/png",
    bytesPrefix: [137, 80, 78, 71]
    // PNG
  },
  {
    mediaType: "image/jpeg",
    bytesPrefix: [255, 216]
    // JPEG
  },
  {
    mediaType: "image/webp",
    bytesPrefix: [
      82,
      73,
      70,
      70,
      // "RIFF"
      null,
      null,
      null,
      null,
      // file size (variable)
      87,
      69,
      66,
      80
      // "WEBP"
    ]
  },
  {
    mediaType: "image/bmp",
    bytesPrefix: [66, 77]
  },
  {
    mediaType: "image/tiff",
    bytesPrefix: [73, 73, 42, 0]
  },
  {
    mediaType: "image/tiff",
    bytesPrefix: [77, 77, 0, 42]
  },
  {
    mediaType: "image/avif",
    bytesPrefix: [
      0,
      0,
      0,
      32,
      102,
      116,
      121,
      112,
      97,
      118,
      105,
      102
    ]
  },
  {
    mediaType: "image/heic",
    bytesPrefix: [
      0,
      0,
      0,
      32,
      102,
      116,
      121,
      112,
      104,
      101,
      105,
      99
    ]
  }
], Aw = (e) => {
  const t = typeof e == "string" ? fa(e) : e, n = (t[6] & 127) << 21 | (t[7] & 127) << 14 | (t[8] & 127) << 7 | t[9] & 127;
  return t.slice(n + 10);
};
function Ow(e) {
  return typeof e == "string" && e.startsWith("SUQz") || typeof e != "string" && e.length > 10 && e[0] === 73 && // 'I'
  e[1] === 68 && // 'D'
  e[2] === 51 ? Aw(e) : e;
}
function Rw({
  data: e,
  signatures: t
}) {
  const n = Ow(e), r = typeof n == "string" ? fa(
    n.substring(0, Math.min(n.length, 24))
  ) : n;
  for (const a of t)
    if (r.length >= a.bytesPrefix.length && a.bytesPrefix.every(
      (o, s) => o === null || r[s] === o
    ))
      return a.mediaType;
}
var jo = "5.0.208", Mw = async ({
  url: e,
  maxBytes: t,
  abortSignal: n
}) => {
  var r;
  const a = e.toString();
  try {
    const o = kn(
      {},
      `ai-sdk/${jo}`,
      So()
    ), s = await Fy({
      url: a,
      headers: o,
      abortSignal: n
    });
    if (!s.ok)
      throw await Io(s), new St({
        url: a,
        statusCode: s.status,
        statusText: s.statusText
      });
    return {
      data: await Xu({
        response: s,
        url: a,
        maxBytes: t ?? Yu
      }),
      mediaType: (r = s.headers.get("content-type")) != null ? r : void 0
    };
  } catch (o) {
    throw St.isInstance(o) ? o : new St({ url: a, cause: o });
  }
}, Nw = (e = Mw) => (t) => Promise.all(
  t.map(
    async (n) => n.isUrlSupportedByModel ? null : e(n)
  )
);
function $w(e) {
  try {
    const [t, n] = e.split(",");
    return {
      mediaType: t.split(";")[0].split(":")[1],
      base64Content: n
    };
  } catch {
    return {
      mediaType: void 0,
      base64Content: void 0
    };
  }
}
var ld = fe([
  l(),
  Xr(Uint8Array),
  Xr(ArrayBuffer),
  Vu(
    // Buffer might not be available in some environments such as CloudFlare:
    (e) => {
      var t, n;
      return (n = (t = globalThis.Buffer) == null ? void 0 : t.isBuffer(e)) != null ? n : !1;
    },
    { message: "Must be a Buffer" }
  )
]);
function ud(e) {
  if (e instanceof Uint8Array)
    return { data: e, mediaType: void 0 };
  if (e instanceof ArrayBuffer)
    return { data: new Uint8Array(e), mediaType: void 0 };
  if (typeof e == "string")
    try {
      e = new URL(e);
    } catch {
    }
  if (e instanceof URL && e.protocol === "data:") {
    const { mediaType: t, base64Content: n } = $w(
      e.toString()
    );
    if (t == null || n == null)
      throw new de({
        name: "InvalidDataContentError",
        message: `Invalid data URL format in content ${e.toString()}`
      });
    return { data: n, mediaType: t };
  }
  return { data: e, mediaType: void 0 };
}
function Pw(e) {
  return typeof e == "string" ? e : e instanceof ArrayBuffer ? sa(new Uint8Array(e)) : sa(e);
}
async function zo({
  prompt: e,
  supportedUrls: t,
  download: n = Nw()
}) {
  const r = await jw(
    e.messages,
    n,
    t
  );
  return [
    ...e.system != null ? [{ role: "system", content: e.system }] : [],
    ...e.messages.map(
      (a) => Dw({ message: a, downloadedAssets: r })
    )
  ];
}
function Dw({
  message: e,
  downloadedAssets: t
}) {
  const n = e.role;
  switch (n) {
    case "system":
      return {
        role: "system",
        content: e.content,
        providerOptions: e.providerOptions
      };
    case "user":
      return typeof e.content == "string" ? {
        role: "user",
        content: [{ type: "text", text: e.content }],
        providerOptions: e.providerOptions
      } : {
        role: "user",
        content: e.content.map((r) => zw(r, t)).filter((r) => r.type !== "text" || r.text !== ""),
        providerOptions: e.providerOptions
      };
    case "assistant":
      return typeof e.content == "string" ? {
        role: "assistant",
        content: [{ type: "text", text: e.content }],
        providerOptions: e.providerOptions
      } : {
        role: "assistant",
        content: e.content.filter(
          // remove empty text parts (no text, and no provider options):
          (r) => r.type !== "text" || r.text !== "" || r.providerOptions != null
        ).map((r) => {
          const a = r.providerOptions;
          switch (r.type) {
            case "file": {
              const { data: o, mediaType: s } = ud(
                r.data
              );
              return {
                type: "file",
                data: o,
                filename: r.filename,
                mediaType: s ?? r.mediaType,
                providerOptions: a
              };
            }
            case "reasoning":
              return {
                type: "reasoning",
                text: r.text,
                providerOptions: a
              };
            case "text":
              return {
                type: "text",
                text: r.text,
                providerOptions: a
              };
            case "tool-call":
              return {
                type: "tool-call",
                toolCallId: r.toolCallId,
                toolName: r.toolName,
                input: r.input,
                providerExecuted: r.providerExecuted,
                providerOptions: a
              };
            case "tool-result":
              return {
                type: "tool-result",
                toolCallId: r.toolCallId,
                toolName: r.toolName,
                output: r.output,
                providerOptions: a
              };
          }
        }),
        providerOptions: e.providerOptions
      };
    case "tool":
      return {
        role: "tool",
        content: e.content.map((r) => ({
          type: "tool-result",
          toolCallId: r.toolCallId,
          toolName: r.toolName,
          output: r.output,
          providerOptions: r.providerOptions
        })),
        providerOptions: e.providerOptions
      };
    default: {
      const r = n;
      throw new kw({ role: r });
    }
  }
}
async function jw(e, t, n) {
  const r = e.filter((o) => o.role === "user").map((o) => o.content).filter(
    (o) => Array.isArray(o)
  ).flat().filter(
    (o) => o.type === "image" || o.type === "file"
  ).map((o) => {
    var s;
    const i = (s = o.mediaType) != null ? s : o.type === "image" ? "image/*" : void 0;
    let u = o.type === "image" ? o.image : o.data;
    if (typeof u == "string")
      try {
        u = new URL(u);
      } catch {
      }
    return { mediaType: i, data: u };
  }).filter(
    (o) => o.data instanceof URL
  ).map((o) => ({
    url: o.data,
    isUrlSupportedByModel: o.mediaType != null && Hy({
      url: o.data.toString(),
      mediaType: o.mediaType,
      supportedUrls: n
    })
  })), a = await t(r);
  return Object.fromEntries(
    a.map(
      (o, s) => o == null ? null : [
        r[s].url.toString(),
        { data: o.data, mediaType: o.mediaType }
      ]
    ).filter((o) => o != null)
  );
}
function zw(e, t) {
  var n;
  if (e.type === "text")
    return {
      type: "text",
      text: e.text,
      providerOptions: e.providerOptions
    };
  let r;
  const a = e.type;
  switch (a) {
    case "image":
      r = e.image;
      break;
    case "file":
      r = e.data;
      break;
    default:
      throw new Error(`Unsupported part type: ${a}`);
  }
  const { data: o, mediaType: s } = ud(r);
  let i = s ?? e.mediaType, u = o;
  if (u instanceof URL) {
    const c = t[u.toString()];
    c && (u = c.data, i ?? (i = c.mediaType));
  }
  switch (a) {
    case "image":
      return (u instanceof Uint8Array || typeof u == "string") && (i = (n = Rw({ data: u, signatures: Cw })) != null ? n : i), {
        type: "file",
        mediaType: i ?? "image/*",
        // any image
        filename: void 0,
        data: u,
        providerOptions: e.providerOptions
      };
    case "file": {
      if (i == null)
        throw new Error("Media type is missing for file part");
      return {
        type: "file",
        mediaType: i,
        filename: e.filename,
        data: u,
        providerOptions: e.providerOptions
      };
    }
  }
}
function br({
  maxOutputTokens: e,
  temperature: t,
  topP: n,
  topK: r,
  presencePenalty: a,
  frequencyPenalty: o,
  seed: s,
  stopSequences: i
}) {
  if (e != null) {
    if (!Number.isInteger(e))
      throw new Le({
        parameter: "maxOutputTokens",
        value: e,
        message: "maxOutputTokens must be an integer"
      });
    if (e < 1)
      throw new Le({
        parameter: "maxOutputTokens",
        value: e,
        message: "maxOutputTokens must be >= 1"
      });
  }
  if (t != null && typeof t != "number")
    throw new Le({
      parameter: "temperature",
      value: t,
      message: "temperature must be a number"
    });
  if (n != null && typeof n != "number")
    throw new Le({
      parameter: "topP",
      value: n,
      message: "topP must be a number"
    });
  if (r != null && typeof r != "number")
    throw new Le({
      parameter: "topK",
      value: r,
      message: "topK must be a number"
    });
  if (a != null && typeof a != "number")
    throw new Le({
      parameter: "presencePenalty",
      value: a,
      message: "presencePenalty must be a number"
    });
  if (o != null && typeof o != "number")
    throw new Le({
      parameter: "frequencyPenalty",
      value: o,
      message: "frequencyPenalty must be a number"
    });
  if (s != null && !Number.isInteger(s))
    throw new Le({
      parameter: "seed",
      value: s,
      message: "seed must be an integer"
    });
  return {
    maxOutputTokens: e,
    temperature: t,
    topP: n,
    topK: r,
    presencePenalty: a,
    frequencyPenalty: o,
    stopSequences: i,
    seed: s
  };
}
function Zw(e) {
  return e != null && Object.keys(e).length > 0;
}
function cd({
  tools: e,
  toolChoice: t,
  activeTools: n
}) {
  return Zw(e) ? {
    tools: (n != null ? Object.entries(e).filter(
      ([a]) => n.includes(a)
    ) : Object.entries(e)).map(([a, o]) => {
      const s = o.type;
      switch (s) {
        case void 0:
        case "dynamic":
        case "function":
          return {
            type: "function",
            name: a,
            description: o.description,
            inputSchema: Wn(o.inputSchema).jsonSchema,
            providerOptions: o.providerOptions
          };
        case "provider-defined":
          return {
            type: "provider-defined",
            name: a,
            id: o.id,
            args: o.args
          };
        default: {
          const i = s;
          throw new Error(`Unsupported tool type: ${i}`);
        }
      }
    }),
    toolChoice: t == null ? { type: "auto" } : typeof t == "string" ? { type: t } : { type: "tool", toolName: t.toolName }
  } : {
    tools: void 0,
    toolChoice: void 0
  };
}
var wr = Lu(
  () => fe([
    Dg(),
    l(),
    _(),
    Q(),
    Ye(l(), wr),
    $(wr)
  ])
), Ee = Ye(
  l(),
  Ye(l(), wr)
), dd = d({
  type: m("text"),
  text: l(),
  providerOptions: Ee.optional()
}), Uw = d({
  type: m("image"),
  image: fe([ld, Xr(URL)]),
  mediaType: l().optional(),
  providerOptions: Ee.optional()
}), pd = d({
  type: m("file"),
  data: fe([ld, Xr(URL)]),
  filename: l().optional(),
  mediaType: l(),
  providerOptions: Ee.optional()
}), qw = d({
  type: m("reasoning"),
  text: l(),
  providerOptions: Ee.optional()
}), Lw = d({
  type: m("tool-call"),
  toolCallId: l(),
  toolName: l(),
  input: be(),
  providerOptions: Ee.optional(),
  providerExecuted: Q().optional()
}), Vw = we("type", [
  d({
    type: m("text"),
    value: l()
  }),
  d({
    type: m("json"),
    value: wr
  }),
  d({
    type: m("error-text"),
    value: l()
  }),
  d({
    type: m("error-json"),
    value: wr
  }),
  d({
    type: m("content"),
    value: $(
      fe([
        d({
          type: m("text"),
          text: l()
        }),
        d({
          type: m("media"),
          data: l(),
          mediaType: l()
        })
      ])
    )
  })
]), fd = d({
  type: m("tool-result"),
  toolCallId: l(),
  toolName: l(),
  output: Vw,
  providerOptions: Ee.optional()
}), Fw = d(
  {
    role: m("system"),
    content: l(),
    providerOptions: Ee.optional()
  }
), Bw = d({
  role: m("user"),
  content: fe([
    l(),
    $(fe([dd, Uw, pd]))
  ]),
  providerOptions: Ee.optional()
}), Gw = d({
  role: m("assistant"),
  content: fe([
    l(),
    $(
      fe([
        dd,
        pd,
        qw,
        Lw,
        fd
      ])
    )
  ]),
  providerOptions: Ee.optional()
}), Hw = d({
  role: m("tool"),
  content: $(fd),
  providerOptions: Ee.optional()
}), Ww = fe([
  Fw,
  Bw,
  Gw,
  Hw
]);
async function Zo({
  allowSystemInMessages: e,
  system: t,
  prompt: n,
  messages: r
}) {
  if (n == null && r == null)
    throw new sn({
      prompt: n,
      message: "prompt or messages must be defined"
    });
  if (n != null && r != null)
    throw new sn({
      prompt: n,
      message: "prompt and messages cannot be defined at the same time"
    });
  if (t != null && typeof t != "string")
    throw new sn({
      prompt: n,
      message: "system must be a string"
    });
  if (n != null && typeof n == "string")
    r = [{ role: "user", content: n }];
  else if (n != null && Array.isArray(n))
    r = n;
  else if (r == null)
    throw new sn({
      prompt: n,
      message: "prompt or messages must be defined"
    });
  if (r.length === 0)
    throw new sn({
      prompt: n,
      message: "messages must not be empty"
    });
  if (r.some((o) => o.role === "system")) {
    if (e === !1)
      throw new sn({
        prompt: n,
        message: "System messages are not allowed in the prompt or messages fields. Use the system option instead."
      });
    e === void 0 && console.warn(
      "AI SDK Warning: System messages in the prompt or messages fields can be a security risk because they may enable prompt injection attacks. Use the system option instead when possible. Set allowSystemInMessages to true to suppress this warning, or false to throw an error."
    );
  }
  const a = await Dt({
    value: r,
    schema: $(Ww)
  });
  if (!a.success)
    throw new sn({
      prompt: n,
      message: "The messages must be a ModelMessage[]. If you have passed a UIMessage[], you can use convertToModelMessages to convert them.",
      cause: a.error
    });
  return { messages: r, system: t };
}
function Uo(e) {
  if (!Oo.isInstance(e))
    return e;
  const t = (process == null ? void 0 : process.env.NODE_ENV) === "production", n = "https://v5.ai-sdk.dev/unauthenticated-ai-gateway";
  return t ? new de({
    name: "GatewayError",
    message: `Unauthenticated. Configure AI_GATEWAY_API_KEY or use a provider module. Learn more: ${n}`
  }) : Object.assign(
    new Error(`\x1B[1m\x1B[31mUnauthenticated request to AI Gateway.\x1B[0m

To authenticate, set the \x1B[33mAI_GATEWAY_API_KEY\x1B[0m environment variable with your API key.

Alternatively, you can use a provider module instead of the AI Gateway.

Learn more: \x1B[34m${n}\x1B[0m

`),
    { name: "GatewayAuthenticationError" }
  );
}
function wn({
  operationId: e,
  telemetry: t
}) {
  return {
    // standardized operation and resource name:
    "operation.name": `${e}${(t == null ? void 0 : t.functionId) != null ? ` ${t.functionId}` : ""}`,
    "resource.name": t == null ? void 0 : t.functionId,
    // detailed, AI SDK specific data:
    "ai.operationId": e,
    "ai.telemetry.functionId": t == null ? void 0 : t.functionId
  };
}
function qo({
  model: e,
  settings: t,
  telemetry: n,
  headers: r
}) {
  var a;
  return {
    "ai.model.provider": e.provider,
    "ai.model.id": e.modelId,
    // settings:
    ...Object.entries(t).reduce((o, [s, i]) => (o[`ai.settings.${s}`] = i, o), {}),
    // add metadata as attributes:
    ...Object.entries((a = n == null ? void 0 : n.metadata) != null ? a : {}).reduce(
      (o, [s, i]) => (o[`ai.telemetry.metadata.${s}`] = i, o),
      {}
    ),
    // request headers
    ...Object.entries(r ?? {}).reduce((o, [s, i]) => (i !== void 0 && (o[`ai.request.headers.${s}`] = i), o), {})
  };
}
var Jw = {
  startSpan() {
    return Vr;
  },
  startActiveSpan(e, t, n, r) {
    if (typeof t == "function")
      return t(Vr);
    if (typeof n == "function")
      return n(Vr);
    if (typeof r == "function")
      return r(Vr);
  }
}, Vr = {
  spanContext() {
    return Kw;
  },
  setAttribute() {
    return this;
  },
  setAttributes() {
    return this;
  },
  addEvent() {
    return this;
  },
  addLink() {
    return this;
  },
  addLinks() {
    return this;
  },
  setStatus() {
    return this;
  },
  updateName() {
    return this;
  },
  end() {
    return this;
  },
  isRecording() {
    return !1;
  },
  recordException() {
    return this;
  }
}, Kw = {
  traceId: "",
  spanId: "",
  traceFlags: 0
};
function Lo({
  isEnabled: e = !1,
  tracer: t
} = {}) {
  return e ? t || iw.getTracer("ai") : Jw;
}
function xn({
  name: e,
  tracer: t,
  attributes: n,
  fn: r,
  endWhenDone: a = !0
}) {
  return t.startActiveSpan(e, { attributes: n }, async (o) => {
    try {
      const s = await r(o);
      return a && o.end(), s;
    } catch (s) {
      try {
        Vo(o, s);
      } finally {
        o.end();
      }
      throw s;
    }
  });
}
function Vo(e, t) {
  t instanceof Error ? (e.recordException({
    name: t.name,
    message: t.message,
    stack: t.stack
  }), e.setStatus({
    code: ia.ERROR,
    message: t.message
  })) : e.setStatus({ code: ia.ERROR });
}
function ft({
  telemetry: e,
  attributes: t
}) {
  return (e == null ? void 0 : e.isEnabled) !== !0 ? {} : Object.entries(t).reduce((n, [r, a]) => {
    if (a == null)
      return n;
    if (typeof a == "object" && "input" in a && typeof a.input == "function") {
      if ((e == null ? void 0 : e.recordInputs) === !1)
        return n;
      const o = a.input();
      return o == null ? n : { ...n, [r]: o };
    }
    if (typeof a == "object" && "output" in a && typeof a.output == "function") {
      if ((e == null ? void 0 : e.recordOutputs) === !1)
        return n;
      const o = a.output();
      return o == null ? n : { ...n, [r]: o };
    }
    return { ...n, [r]: a };
  }, {});
}
function Fo(e) {
  return JSON.stringify(
    e.map((t) => ({
      ...t,
      content: typeof t.content == "string" ? t.content : t.content.map(
        (n) => n.type === "file" ? {
          ...n,
          data: n.data instanceof Uint8Array ? Pw(n.data) : n.data
        } : n
      )
    }))
  );
}
function md(e, t) {
  return {
    inputTokens: ar(e.inputTokens, t.inputTokens),
    outputTokens: ar(e.outputTokens, t.outputTokens),
    totalTokens: ar(e.totalTokens, t.totalTokens),
    reasoningTokens: ar(
      e.reasoningTokens,
      t.reasoningTokens
    ),
    cachedInputTokens: ar(
      e.cachedInputTokens,
      t.cachedInputTokens
    )
  };
}
function ar(e, t) {
  return e == null && t == null ? void 0 : (e ?? 0) + (t ?? 0);
}
function lo(e) {
  return e === void 0 ? [] : Array.isArray(e) ? e : [e];
}
function Yw({
  error: e,
  exponentialBackoffDelay: t
}) {
  const n = e.responseHeaders;
  if (!n)
    return t;
  let r;
  const a = n["retry-after-ms"];
  if (a) {
    const s = parseFloat(a);
    Number.isNaN(s) || (r = s);
  }
  const o = n["retry-after"];
  if (o && r === void 0) {
    const s = parseFloat(o);
    Number.isNaN(s) ? r = Date.parse(o) - Date.now() : r = s * 1e3;
  }
  return r != null && !Number.isNaN(r) && 0 <= r && (r < 60 * 1e3 || r < t) ? r : t;
}
var Xw = ({
  maxRetries: e = 2,
  initialDelayInMs: t = 2e3,
  backoffFactor: n = 2,
  abortSignal: r
} = {}) => async (a) => hd(a, {
  maxRetries: e,
  delayInMs: t,
  backoffFactor: n,
  abortSignal: r
});
async function hd(e, {
  maxRetries: t,
  delayInMs: n,
  backoffFactor: r,
  abortSignal: a
}, o = []) {
  try {
    return await e();
  } catch (s) {
    if (Rn(s) || t === 0)
      throw s;
    const i = To(s), u = [...o, s], c = u.length;
    if (c > t)
      throw new sl({
        message: `Failed after ${c} attempts. Last error: ${i}`,
        reason: "maxRetriesExceeded",
        errors: u
      });
    if (s instanceof Error && tt.isInstance(s) && s.isRetryable === !0 && c <= t)
      return await jy(
        Yw({
          error: s,
          exponentialBackoffDelay: n
        }),
        { abortSignal: a }
      ), hd(
        e,
        {
          maxRetries: t,
          delayInMs: r * n,
          backoffFactor: r,
          abortSignal: a
        },
        u
      );
    throw c === 1 ? s : new sl({
      message: `Failed after ${c} attempts with non-retryable error: '${i}'`,
      reason: "errorNotRetryable",
      errors: u
    });
  }
}
function Bo({
  maxRetries: e,
  abortSignal: t
}) {
  if (e != null) {
    if (!Number.isInteger(e))
      throw new Le({
        parameter: "maxRetries",
        value: e,
        message: "maxRetries must be an integer"
      });
    if (e < 0)
      throw new Le({
        parameter: "maxRetries",
        value: e,
        message: "maxRetries must be >= 0"
      });
  }
  const n = e ?? 2;
  return {
    maxRetries: n,
    retry: Xw({
      maxRetries: n,
      abortSignal: t
    })
  };
}
function uo(e) {
  const t = e.filter(
    (n) => n.type === "text"
  );
  if (t.length !== 0)
    return t.map((n) => n.text).join("");
}
var gd = class {
  constructor({
    data: e,
    mediaType: t
  }) {
    const n = e instanceof Uint8Array;
    this.base64Data = n ? void 0 : e, this.uint8ArrayData = n ? e : void 0, this.mediaType = t;
  }
  // lazy conversion with caching to avoid unnecessary conversion overhead:
  get base64() {
    return this.base64Data == null && (this.base64Data = sa(this.uint8ArrayData)), this.base64Data;
  }
  // lazy conversion with caching to avoid unnecessary conversion overhead:
  get uint8Array() {
    return this.uint8ArrayData == null && (this.uint8ArrayData = fa(this.base64Data)), this.uint8ArrayData;
  }
}, Qw = class extends gd {
  constructor(e) {
    super(e), this.type = "file";
  }
};
async function yd({
  toolCall: e,
  tools: t,
  repairToolCall: n,
  system: r,
  messages: a
}) {
  try {
    if (t == null)
      throw new io({ toolName: e.toolName });
    try {
      return await il({ toolCall: e, tools: t });
    } catch (o) {
      if (n == null || !(io.isInstance(o) || Uc.isInstance(o)))
        throw o;
      let s = null;
      try {
        s = await n({
          toolCall: e,
          tools: t,
          inputSchema: ({ toolName: i }) => {
            const { inputSchema: u } = t[i];
            return Wn(u).jsonSchema;
          },
          system: r,
          messages: a,
          error: o
        });
      } catch (i) {
        throw new bw({
          cause: i,
          originalError: o
        });
      }
      if (s == null)
        throw o;
      return await il({ toolCall: s, tools: t });
    }
  } catch (o) {
    const s = await bn({ text: e.input }), i = s.success ? s.value : e.input;
    return {
      type: "tool-call",
      toolCallId: e.toolCallId,
      toolName: e.toolName,
      input: i,
      dynamic: !0,
      invalid: !0,
      error: o,
      providerMetadata: e.providerMetadata
    };
  }
}
async function il({
  toolCall: e,
  tools: t
}) {
  const n = e.toolName, r = t[n];
  if (r == null)
    throw new io({
      toolName: e.toolName,
      availableTools: Object.keys(t)
    });
  const a = Wn(r.inputSchema), o = e.input.trim() === "" ? await Dt({ value: {}, schema: a }) : await bn({ text: e.input, schema: a });
  if (o.success === !1)
    throw new Uc({
      toolName: n,
      toolInput: e.input,
      cause: o.error
    });
  return r.type === "dynamic" ? {
    type: "tool-call",
    toolCallId: e.toolCallId,
    toolName: e.toolName,
    input: o.value,
    providerExecuted: e.providerExecuted,
    providerMetadata: e.providerMetadata,
    dynamic: !0
  } : {
    type: "tool-call",
    toolCallId: e.toolCallId,
    toolName: n,
    input: o.value,
    providerExecuted: e.providerExecuted,
    providerMetadata: e.providerMetadata
  };
}
var vd = class {
  constructor({
    content: e,
    finishReason: t,
    usage: n,
    warnings: r,
    request: a,
    response: o,
    providerMetadata: s
  }) {
    this.content = e, this.finishReason = t, this.usage = n, this.warnings = r, this.request = a, this.response = o, this.providerMetadata = s;
  }
  get text() {
    return this.content.filter((e) => e.type === "text").map((e) => e.text).join("");
  }
  get reasoning() {
    return this.content.filter((e) => e.type === "reasoning");
  }
  get reasoningText() {
    return this.reasoning.length === 0 ? void 0 : this.reasoning.map((e) => e.text).join("");
  }
  get files() {
    return this.content.filter((e) => e.type === "file").map((e) => e.file);
  }
  get sources() {
    return this.content.filter((e) => e.type === "source");
  }
  get toolCalls() {
    return this.content.filter((e) => e.type === "tool-call");
  }
  get staticToolCalls() {
    return this.toolCalls.filter(
      (e) => e.dynamic !== !0
    );
  }
  get dynamicToolCalls() {
    return this.toolCalls.filter(
      (e) => e.dynamic === !0
    );
  }
  get toolResults() {
    return this.content.filter((e) => e.type === "tool-result");
  }
  get staticToolResults() {
    return this.toolResults.filter(
      (e) => e.dynamic !== !0
    );
  }
  get dynamicToolResults() {
    return this.toolResults.filter(
      (e) => e.dynamic === !0
    );
  }
};
function Go(e) {
  return ({ steps: t }) => t.length === e;
}
async function _d({
  stopConditions: e,
  steps: t
}) {
  return (await Promise.all(e.map((n) => n({ steps: t })))).some((n) => n);
}
function dr({
  output: e,
  tool: t,
  errorMode: n
}) {
  return n === "text" ? { type: "error-text", value: xr(e) } : n === "json" ? { type: "error-json", value: ll(e) } : t != null && t.toModelOutput ? t.toModelOutput(e) : typeof e == "string" ? { type: "text", value: e } : { type: "json", value: ll(e) };
}
function ll(e) {
  return e === void 0 ? null : e;
}
function co({
  content: e,
  tools: t
}) {
  const n = [], r = e.filter((o) => o.type !== "source").filter(
    (o) => (o.type !== "tool-result" || o.providerExecuted) && (o.type !== "tool-error" || o.providerExecuted)
  ).filter((o) => o.type !== "text" || o.text.length > 0).map((o) => {
    switch (o.type) {
      case "text":
        return {
          type: "text",
          text: o.text,
          providerOptions: o.providerMetadata
        };
      case "reasoning":
        return {
          type: "reasoning",
          text: o.text,
          providerOptions: o.providerMetadata
        };
      case "file":
        return {
          type: "file",
          data: o.file.base64,
          mediaType: o.file.mediaType,
          providerOptions: o.providerMetadata
        };
      case "tool-call":
        return {
          type: "tool-call",
          toolCallId: o.toolCallId,
          toolName: o.toolName,
          input: o.input,
          providerExecuted: o.providerExecuted,
          providerOptions: o.providerMetadata
        };
      case "tool-result":
        return {
          type: "tool-result",
          toolCallId: o.toolCallId,
          toolName: o.toolName,
          output: dr({
            tool: t == null ? void 0 : t[o.toolName],
            output: o.output,
            errorMode: "none"
          }),
          providerExecuted: !0,
          providerOptions: o.providerMetadata
        };
      case "tool-error":
        return {
          type: "tool-result",
          toolCallId: o.toolCallId,
          toolName: o.toolName,
          output: dr({
            tool: t == null ? void 0 : t[o.toolName],
            output: o.error,
            errorMode: "json"
          }),
          providerOptions: o.providerMetadata
        };
    }
  });
  r.length > 0 && n.push({
    role: "assistant",
    content: r
  });
  const a = e.filter((o) => o.type === "tool-result" || o.type === "tool-error").filter((o) => !o.providerExecuted).map((o) => ({
    type: "tool-result",
    toolCallId: o.toolCallId,
    toolName: o.toolName,
    output: dr({
      tool: t == null ? void 0 : t[o.toolName],
      output: o.type === "tool-result" ? o.output : o.error,
      errorMode: o.type === "tool-error" ? "text" : "none"
    }),
    ...o.providerMetadata != null ? { providerOptions: o.providerMetadata } : {}
  }));
  return a.length > 0 && n.push({
    role: "tool",
    content: a
  }), n;
}
var e0 = Sr({
  prefix: "aitxt",
  size: 24
});
async function t0({
  model: e,
  tools: t,
  toolChoice: n,
  system: r,
  prompt: a,
  messages: o,
  allowSystemInMessages: s,
  maxRetries: i,
  abortSignal: u,
  headers: c,
  stopWhen: f = Go(1),
  experimental_output: p,
  experimental_telemetry: v,
  providerOptions: g,
  experimental_activeTools: w,
  activeTools: E = w,
  experimental_prepareStep: T,
  prepareStep: h = T,
  experimental_repairToolCall: b,
  experimental_download: k,
  experimental_context: x,
  _internal: {
    generateId: I = e0,
    currentDate: C = () => /* @__PURE__ */ new Date()
  } = {},
  onStepFinish: y,
  ...O
}) {
  const N = _r(e), z = lo(f), { maxRetries: Z, retry: te } = Bo({
    maxRetries: i,
    abortSignal: u
  }), P = br(O), U = kn(
    c ?? {},
    `ai/${jo}`
  ), B = qo({
    model: N,
    telemetry: v,
    headers: U,
    settings: { ...P, maxRetries: Z }
  }), ke = await Zo({
    system: r,
    prompt: a,
    messages: o,
    allowSystemInMessages: s
  }), ee = Lo(v);
  try {
    return await xn({
      name: "ai.generateText",
      attributes: ft({
        telemetry: v,
        attributes: {
          ...wn({
            operationId: "ai.generateText",
            telemetry: v
          }),
          ...B,
          // model:
          "ai.model.provider": N.provider,
          "ai.model.id": N.modelId,
          // specific settings that only make sense on the outer level:
          "ai.prompt": {
            input: () => JSON.stringify({ system: r, prompt: a, messages: o })
          }
        }
      }),
      tracer: ee,
      fn: async (Ie) => {
        var _e, Ce, ne, ge, me, xe, R;
        const re = br(O);
        let A, W = [], ae = [];
        const S = [], ie = [];
        do {
          const Ne = [
            ...ke.messages,
            ...S
          ], ye = await (h == null ? void 0 : h({
            model: N,
            steps: ie,
            stepNumber: ie.length,
            messages: Ne
          })), le = _r(
            (_e = ye == null ? void 0 : ye.model) != null ? _e : N
          ), Re = await zo({
            prompt: {
              system: (Ce = ye == null ? void 0 : ye.system) != null ? Ce : ke.system,
              messages: (ne = ye == null ? void 0 : ye.messages) != null ? ne : Ne
            },
            supportedUrls: await le.supportedUrls,
            download: k
          }), { toolChoice: D, tools: j } = cd({
            tools: t,
            toolChoice: (ge = ye == null ? void 0 : ye.toolChoice) != null ? ge : n,
            activeTools: (me = ye == null ? void 0 : ye.activeTools) != null ? me : E
          });
          A = await te(
            () => {
              var Ue;
              return xn({
                name: "ai.generateText.doGenerate",
                attributes: ft({
                  telemetry: v,
                  attributes: {
                    ...wn({
                      operationId: "ai.generateText.doGenerate",
                      telemetry: v
                    }),
                    ...B,
                    // model:
                    "ai.model.provider": le.provider,
                    "ai.model.id": le.modelId,
                    // prompt:
                    "ai.prompt.messages": {
                      input: () => Fo(Re)
                    },
                    "ai.prompt.tools": {
                      // convert the language model level tools:
                      input: () => j == null ? void 0 : j.map((Lt) => JSON.stringify(Lt))
                    },
                    "ai.prompt.toolChoice": {
                      input: () => D != null ? JSON.stringify(D) : void 0
                    },
                    // standardized gen-ai llm span attributes:
                    "gen_ai.system": le.provider,
                    "gen_ai.request.model": le.modelId,
                    "gen_ai.request.frequency_penalty": O.frequencyPenalty,
                    "gen_ai.request.max_tokens": O.maxOutputTokens,
                    "gen_ai.request.presence_penalty": O.presencePenalty,
                    "gen_ai.request.stop_sequences": O.stopSequences,
                    "gen_ai.request.temperature": (Ue = O.temperature) != null ? Ue : void 0,
                    "gen_ai.request.top_k": O.topK,
                    "gen_ai.request.top_p": O.topP
                  }
                }),
                tracer: ee,
                fn: async (Lt) => {
                  var Kn, nn, kt, Jt, Yn, Dn, jn, Rr;
                  const rt = await le.doGenerate({
                    ...re,
                    tools: j,
                    toolChoice: D,
                    responseFormat: p == null ? void 0 : p.responseFormat,
                    prompt: Re,
                    providerOptions: g,
                    abortSignal: u,
                    headers: U
                  }), Kt = {
                    id: (nn = (Kn = rt.response) == null ? void 0 : Kn.id) != null ? nn : I(),
                    timestamp: (Jt = (kt = rt.response) == null ? void 0 : kt.timestamp) != null ? Jt : C(),
                    modelId: (Dn = (Yn = rt.response) == null ? void 0 : Yn.modelId) != null ? Dn : le.modelId,
                    headers: (jn = rt.response) == null ? void 0 : jn.headers,
                    body: (Rr = rt.response) == null ? void 0 : Rr.body
                  };
                  return Lt.setAttributes(
                    ft({
                      telemetry: v,
                      attributes: {
                        "ai.response.finishReason": rt.finishReason,
                        "ai.response.text": {
                          output: () => uo(rt.content)
                        },
                        "ai.response.toolCalls": {
                          output: () => {
                            const Yt = ul(rt.content);
                            return Yt == null ? void 0 : JSON.stringify(Yt);
                          }
                        },
                        "ai.response.id": Kt.id,
                        "ai.response.model": Kt.modelId,
                        "ai.response.timestamp": Kt.timestamp.toISOString(),
                        "ai.response.providerMetadata": JSON.stringify(
                          rt.providerMetadata
                        ),
                        // TODO rename telemetry attributes to inputTokens and outputTokens
                        "ai.usage.promptTokens": rt.usage.inputTokens,
                        "ai.usage.completionTokens": rt.usage.outputTokens,
                        // standardized gen-ai llm span attributes:
                        "gen_ai.response.finish_reasons": [rt.finishReason],
                        "gen_ai.response.id": Kt.id,
                        "gen_ai.response.model": Kt.modelId,
                        "gen_ai.usage.input_tokens": rt.usage.inputTokens,
                        "gen_ai.usage.output_tokens": rt.usage.outputTokens
                      }
                    })
                  ), { ...rt, response: Kt };
                }
              });
            }
          );
          const V = await Promise.all(
            A.content.filter(
              (Ue) => Ue.type === "tool-call"
            ).map(
              (Ue) => yd({
                toolCall: Ue,
                tools: t,
                repairToolCall: b,
                system: r,
                messages: Ne
              })
            )
          );
          for (const Ue of V) {
            if (Ue.invalid)
              continue;
            const Lt = t[Ue.toolName];
            (Lt == null ? void 0 : Lt.onInputAvailable) != null && await Lt.onInputAvailable({
              input: Ue.input,
              toolCallId: Ue.toolCallId,
              messages: Ne,
              abortSignal: u,
              experimental_context: x
            });
          }
          const F = V.filter(
            (Ue) => Ue.invalid && Ue.dynamic
          );
          ae = [];
          for (const Ue of F)
            ae.push({
              type: "tool-error",
              toolCallId: Ue.toolCallId,
              toolName: Ue.toolName,
              input: Ue.input,
              error: To(Ue.error),
              dynamic: !0
            });
          W = V.filter(
            (Ue) => !Ue.providerExecuted
          ), t != null && ae.push(
            ...await n0({
              toolCalls: W.filter(
                (Ue) => !Ue.invalid
              ),
              tools: t,
              tracer: ee,
              telemetry: v,
              messages: Ne,
              abortSignal: u,
              experimental_context: x
            })
          );
          const De = a0({
            content: A.content,
            toolCalls: V,
            toolOutputs: ae
          });
          S.push(
            ...co({
              content: De,
              tools: t
            })
          );
          const tn = new vd({
            content: De,
            finishReason: A.finishReason,
            usage: A.usage,
            warnings: A.warnings,
            providerMetadata: A.providerMetadata,
            request: (xe = A.request) != null ? xe : {},
            response: {
              ...A.response,
              // deep clone msgs to avoid mutating past messages in multi-step:
              messages: structuredClone(S)
            }
          });
          Do((R = A.warnings) != null ? R : []), ie.push(tn), await (y == null ? void 0 : y(tn));
        } while (
          // there are tool calls:
          W.length > 0 && // all current tool calls have outputs (incl. execution errors):
          ae.length === W.length && // continue until a stop condition is met:
          !await _d({ stopConditions: z, steps: ie })
        );
        Ie.setAttributes(
          ft({
            telemetry: v,
            attributes: {
              "ai.response.finishReason": A.finishReason,
              "ai.response.text": {
                output: () => uo(A.content)
              },
              "ai.response.toolCalls": {
                output: () => {
                  const Ne = ul(A.content);
                  return Ne == null ? void 0 : JSON.stringify(Ne);
                }
              },
              "ai.response.providerMetadata": JSON.stringify(
                A.providerMetadata
              ),
              // TODO rename telemetry attributes to inputTokens and outputTokens
              "ai.usage.promptTokens": A.usage.inputTokens,
              "ai.usage.completionTokens": A.usage.outputTokens
            }
          })
        );
        const Ze = ie[ie.length - 1];
        let ct;
        return Ze.finishReason === "stop" && (ct = await (p == null ? void 0 : p.parseOutput(
          { text: Ze.text },
          {
            response: Ze.response,
            usage: Ze.usage,
            finishReason: Ze.finishReason
          }
        ))), new r0({
          steps: ie,
          resolvedOutput: ct
        });
      }
    });
  } catch (Ie) {
    throw Uo(Ie);
  }
}
async function n0({
  toolCalls: e,
  tools: t,
  tracer: n,
  telemetry: r,
  messages: a,
  abortSignal: o,
  experimental_context: s
}) {
  return (await Promise.all(
    e.map(async ({ toolCallId: u, toolName: c, input: f }) => {
      const p = t[c];
      if ((p == null ? void 0 : p.execute) != null)
        return xn({
          name: "ai.toolCall",
          attributes: ft({
            telemetry: r,
            attributes: {
              ...wn({
                operationId: "ai.toolCall",
                telemetry: r
              }),
              "ai.toolCall.name": c,
              "ai.toolCall.id": u,
              "ai.toolCall.args": {
                output: () => JSON.stringify(f)
              }
            }
          }),
          tracer: n,
          fn: async (v) => {
            try {
              const g = uc({
                execute: p.execute.bind(p),
                input: f,
                options: {
                  toolCallId: u,
                  messages: a,
                  abortSignal: o,
                  experimental_context: s
                }
              });
              let w;
              for await (const E of g)
                E.type === "final" && (w = E.output);
              try {
                v.setAttributes(
                  ft({
                    telemetry: r,
                    attributes: {
                      "ai.toolCall.result": {
                        output: () => JSON.stringify(w)
                      }
                    }
                  })
                );
              } catch {
              }
              return {
                type: "tool-result",
                toolCallId: u,
                toolName: c,
                input: f,
                output: w,
                dynamic: p.type === "dynamic"
              };
            } catch (g) {
              return Vo(v, g), {
                type: "tool-error",
                toolCallId: u,
                toolName: c,
                input: f,
                error: g,
                dynamic: p.type === "dynamic"
              };
            }
          }
        });
    })
  )).filter(
    (u) => u != null
  );
}
var r0 = class {
  constructor(e) {
    this.steps = e.steps, this.resolvedOutput = e.resolvedOutput;
  }
  get finalStep() {
    return this.steps[this.steps.length - 1];
  }
  get content() {
    return this.finalStep.content;
  }
  get text() {
    return this.finalStep.text;
  }
  get files() {
    return this.finalStep.files;
  }
  get reasoningText() {
    return this.finalStep.reasoningText;
  }
  get reasoning() {
    return this.finalStep.reasoning;
  }
  get toolCalls() {
    return this.finalStep.toolCalls;
  }
  get staticToolCalls() {
    return this.finalStep.staticToolCalls;
  }
  get dynamicToolCalls() {
    return this.finalStep.dynamicToolCalls;
  }
  get toolResults() {
    return this.finalStep.toolResults;
  }
  get staticToolResults() {
    return this.finalStep.staticToolResults;
  }
  get dynamicToolResults() {
    return this.finalStep.dynamicToolResults;
  }
  get sources() {
    return this.finalStep.sources;
  }
  get finishReason() {
    return this.finalStep.finishReason;
  }
  get warnings() {
    return this.finalStep.warnings;
  }
  get providerMetadata() {
    return this.finalStep.providerMetadata;
  }
  get response() {
    return this.finalStep.response;
  }
  get request() {
    return this.finalStep.request;
  }
  get usage() {
    return this.finalStep.usage;
  }
  get totalUsage() {
    return this.steps.reduce(
      (e, t) => md(e, t.usage),
      {
        inputTokens: void 0,
        outputTokens: void 0,
        totalTokens: void 0,
        reasoningTokens: void 0,
        cachedInputTokens: void 0
      }
    );
  }
  get experimental_output() {
    if (this.resolvedOutput == null)
      throw new Nc();
    return this.resolvedOutput;
  }
};
function ul(e) {
  const t = e.filter(
    (n) => n.type === "tool-call"
  );
  if (t.length !== 0)
    return t.map((n) => ({
      toolCallId: n.toolCallId,
      toolName: n.toolName,
      input: n.input
    }));
}
function a0({
  content: e,
  toolCalls: t,
  toolOutputs: n
}) {
  return [
    ...e.map((r) => {
      switch (r.type) {
        case "text":
        case "reasoning":
        case "source":
          return r;
        case "file":
          return {
            type: "file",
            file: new gd(r)
          };
        case "tool-call":
          return t.find(
            (a) => a.toolCallId === r.toolCallId
          );
        case "tool-result": {
          const a = t.find(
            (o) => o.toolCallId === r.toolCallId
          );
          if (a == null)
            throw new Error(`Tool call ${r.toolCallId} not found.`);
          return r.isError ? {
            type: "tool-error",
            toolCallId: r.toolCallId,
            toolName: r.toolName,
            input: a.input,
            error: r.result,
            providerExecuted: !0,
            dynamic: a.dynamic
          } : {
            type: "tool-result",
            toolCallId: r.toolCallId,
            toolName: r.toolName,
            input: a.input,
            output: r.result,
            providerExecuted: !0,
            dynamic: a.dynamic
          };
        }
      }
    }),
    ...n
  ];
}
function Or(e, t) {
  const n = new Headers(e ?? {});
  for (const [r, a] of Object.entries(t))
    n.has(r) || n.set(r, a);
  return n;
}
function o0({
  status: e,
  statusText: t,
  headers: n,
  textStream: r
}) {
  return new Response(r.pipeThrough(new TextEncoderStream()), {
    status: e ?? 200,
    statusText: t,
    headers: Or(n, {
      "content-type": "text/plain; charset=utf-8"
    })
  });
}
function bd({
  response: e,
  status: t,
  statusText: n,
  headers: r,
  stream: a
}) {
  const o = t ?? 200;
  n !== void 0 ? e.writeHead(o, n, r) : e.writeHead(o, r);
  const s = a.getReader();
  (async () => {
    try {
      for (; ; ) {
        const { done: u, value: c } = await s.read();
        if (u)
          break;
        e.write(c) || await new Promise((p) => {
          e.once("drain", p);
        });
      }
    } catch (u) {
      throw u;
    } finally {
      e.end();
    }
  })();
}
function s0({
  response: e,
  status: t,
  statusText: n,
  headers: r,
  textStream: a
}) {
  bd({
    response: e,
    status: t,
    statusText: n,
    headers: Object.fromEntries(
      Or(r, {
        "content-type": "text/plain; charset=utf-8"
      }).entries()
    ),
    stream: a.pipeThrough(new TextEncoderStream())
  });
}
var wd = class extends TransformStream {
  constructor() {
    super({
      transform(e, t) {
        t.enqueue(`data: ${JSON.stringify(e)}

`);
      },
      flush(e) {
        e.enqueue(`data: [DONE]

`);
      }
    });
  }
}, xd = {
  "content-type": "text/event-stream",
  "cache-control": "no-cache",
  connection: "keep-alive",
  "x-vercel-ai-ui-message-stream": "v1",
  "x-accel-buffering": "no"
  // disable nginx buffering
};
function i0({
  status: e,
  statusText: t,
  headers: n,
  stream: r,
  consumeSseStream: a
}) {
  let o = r.pipeThrough(new wd());
  if (a) {
    const [s, i] = o.tee();
    o = s, a({ stream: i });
  }
  return new Response(o.pipeThrough(new TextEncoderStream()), {
    status: e,
    statusText: t,
    headers: Or(n, xd)
  });
}
function l0({
  originalMessages: e,
  responseMessageId: t
}) {
  if (e == null)
    return;
  const n = e[e.length - 1];
  return (n == null ? void 0 : n.role) === "assistant" ? n.id : typeof t == "function" ? t() : t;
}
var u0 = Ge(
  () => G(
    fe([
      He({
        type: m("text-start"),
        id: l(),
        providerMetadata: Ee.optional()
      }),
      He({
        type: m("text-delta"),
        id: l(),
        delta: l(),
        providerMetadata: Ee.optional()
      }),
      He({
        type: m("text-end"),
        id: l(),
        providerMetadata: Ee.optional()
      }),
      He({
        type: m("error"),
        errorText: l()
      }),
      He({
        type: m("tool-input-start"),
        toolCallId: l(),
        toolName: l(),
        providerExecuted: Q().optional(),
        dynamic: Q().optional()
      }),
      He({
        type: m("tool-input-delta"),
        toolCallId: l(),
        inputTextDelta: l()
      }),
      He({
        type: m("tool-input-available"),
        toolCallId: l(),
        toolName: l(),
        input: be(),
        providerExecuted: Q().optional(),
        providerMetadata: Ee.optional(),
        dynamic: Q().optional()
      }),
      He({
        type: m("tool-input-error"),
        toolCallId: l(),
        toolName: l(),
        input: be(),
        providerExecuted: Q().optional(),
        providerMetadata: Ee.optional(),
        dynamic: Q().optional(),
        errorText: l()
      }),
      He({
        type: m("tool-output-available"),
        toolCallId: l(),
        output: be(),
        providerExecuted: Q().optional(),
        dynamic: Q().optional(),
        preliminary: Q().optional()
      }),
      He({
        type: m("tool-output-error"),
        toolCallId: l(),
        errorText: l(),
        providerExecuted: Q().optional(),
        dynamic: Q().optional()
      }),
      He({
        type: m("reasoning-start"),
        id: l(),
        providerMetadata: Ee.optional()
      }),
      He({
        type: m("reasoning-delta"),
        id: l(),
        delta: l(),
        providerMetadata: Ee.optional()
      }),
      He({
        type: m("reasoning-end"),
        id: l(),
        providerMetadata: Ee.optional()
      }),
      He({
        type: m("source-url"),
        sourceId: l(),
        url: l(),
        title: l().optional(),
        providerMetadata: Ee.optional()
      }),
      He({
        type: m("source-document"),
        sourceId: l(),
        mediaType: l(),
        title: l(),
        filename: l().optional(),
        providerMetadata: Ee.optional()
      }),
      He({
        type: m("file"),
        url: l(),
        mediaType: l(),
        providerMetadata: Ee.optional()
      }),
      He({
        type: Vu(
          (e) => typeof e == "string" && e.startsWith("data-"),
          { message: 'Type must start with "data-"' }
        ),
        id: l().optional(),
        data: be(),
        transient: Q().optional()
      }),
      He({
        type: m("start-step")
      }),
      He({
        type: m("finish-step")
      }),
      He({
        type: m("start"),
        messageId: l().optional(),
        messageMetadata: be().optional()
      }),
      He({
        type: m("finish"),
        finishReason: se([
          "stop",
          "length",
          "content-filter",
          "tool-calls",
          "error",
          "other",
          "unknown"
        ]).optional(),
        messageMetadata: be().optional()
      }),
      He({
        type: m("abort")
      }),
      He({
        type: m("message-metadata"),
        messageMetadata: be()
      })
    ])
  )
);
function c0(e) {
  return e.type.startsWith("data-");
}
function qt() {
  return /* @__PURE__ */ Object.create(null);
}
function kd(e, t) {
  if (e === void 0 && t === void 0)
    return;
  if (e === void 0)
    return t;
  if (t === void 0)
    return e;
  const n = { ...e };
  for (const r in t)
    if (!(r === "__proto__" || r === "constructor" || r === "prototype") && Object.prototype.hasOwnProperty.call(t, r)) {
      const a = t[r];
      if (a === void 0)
        continue;
      const o = r in e ? e[r] : void 0, s = a !== null && typeof a == "object" && !Array.isArray(a) && !(a instanceof Date) && !(a instanceof RegExp), i = o != null && typeof o == "object" && !Array.isArray(o) && !(o instanceof Date) && !(o instanceof RegExp);
      s && i ? n[r] = kd(
        o,
        a
      ) : n[r] = a;
    }
  return n;
}
function d0(e) {
  const t = ["ROOT"];
  let n = -1, r = null;
  function a(u, c, f) {
    switch (u) {
      case '"': {
        n = c, t.pop(), t.push(f), t.push("INSIDE_STRING");
        break;
      }
      case "f":
      case "t":
      case "n": {
        n = c, r = c, t.pop(), t.push(f), t.push("INSIDE_LITERAL");
        break;
      }
      case "-": {
        t.pop(), t.push(f), t.push("INSIDE_NUMBER");
        break;
      }
      case "0":
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9": {
        n = c, t.pop(), t.push(f), t.push("INSIDE_NUMBER");
        break;
      }
      case "{": {
        n = c, t.pop(), t.push(f), t.push("INSIDE_OBJECT_START");
        break;
      }
      case "[": {
        n = c, t.pop(), t.push(f), t.push("INSIDE_ARRAY_START");
        break;
      }
    }
  }
  function o(u, c) {
    switch (u) {
      case ",": {
        t.pop(), t.push("INSIDE_OBJECT_AFTER_COMMA");
        break;
      }
      case "}": {
        n = c, t.pop();
        break;
      }
    }
  }
  function s(u, c) {
    switch (u) {
      case ",": {
        t.pop(), t.push("INSIDE_ARRAY_AFTER_COMMA");
        break;
      }
      case "]": {
        n = c, t.pop();
        break;
      }
    }
  }
  for (let u = 0; u < e.length; u++) {
    const c = e[u];
    switch (t[t.length - 1]) {
      case "ROOT":
        a(c, u, "FINISH");
        break;
      case "INSIDE_OBJECT_START": {
        switch (c) {
          case '"': {
            t.pop(), t.push("INSIDE_OBJECT_KEY");
            break;
          }
          case "}": {
            n = u, t.pop();
            break;
          }
        }
        break;
      }
      case "INSIDE_OBJECT_AFTER_COMMA": {
        switch (c) {
          case '"': {
            t.pop(), t.push("INSIDE_OBJECT_KEY");
            break;
          }
        }
        break;
      }
      case "INSIDE_OBJECT_KEY": {
        switch (c) {
          case '"': {
            t.pop(), t.push("INSIDE_OBJECT_AFTER_KEY");
            break;
          }
        }
        break;
      }
      case "INSIDE_OBJECT_AFTER_KEY": {
        switch (c) {
          case ":": {
            t.pop(), t.push("INSIDE_OBJECT_BEFORE_VALUE");
            break;
          }
        }
        break;
      }
      case "INSIDE_OBJECT_BEFORE_VALUE": {
        a(c, u, "INSIDE_OBJECT_AFTER_VALUE");
        break;
      }
      case "INSIDE_OBJECT_AFTER_VALUE": {
        o(c, u);
        break;
      }
      case "INSIDE_STRING": {
        switch (c) {
          case '"': {
            t.pop(), n = u;
            break;
          }
          case "\\": {
            t.push("INSIDE_STRING_ESCAPE");
            break;
          }
          default:
            n = u;
        }
        break;
      }
      case "INSIDE_ARRAY_START": {
        switch (c) {
          case "]": {
            n = u, t.pop();
            break;
          }
          default: {
            n = u, a(c, u, "INSIDE_ARRAY_AFTER_VALUE");
            break;
          }
        }
        break;
      }
      case "INSIDE_ARRAY_AFTER_VALUE": {
        switch (c) {
          case ",": {
            t.pop(), t.push("INSIDE_ARRAY_AFTER_COMMA");
            break;
          }
          case "]": {
            n = u, t.pop();
            break;
          }
          default: {
            n = u;
            break;
          }
        }
        break;
      }
      case "INSIDE_ARRAY_AFTER_COMMA": {
        a(c, u, "INSIDE_ARRAY_AFTER_VALUE");
        break;
      }
      case "INSIDE_STRING_ESCAPE": {
        t.pop(), n = u;
        break;
      }
      case "INSIDE_NUMBER": {
        switch (c) {
          case "0":
          case "1":
          case "2":
          case "3":
          case "4":
          case "5":
          case "6":
          case "7":
          case "8":
          case "9": {
            n = u;
            break;
          }
          case "e":
          case "E":
          case "-":
          case ".":
            break;
          case ",": {
            t.pop(), t[t.length - 1] === "INSIDE_ARRAY_AFTER_VALUE" && s(c, u), t[t.length - 1] === "INSIDE_OBJECT_AFTER_VALUE" && o(c, u);
            break;
          }
          case "}": {
            t.pop(), t[t.length - 1] === "INSIDE_OBJECT_AFTER_VALUE" && o(c, u);
            break;
          }
          case "]": {
            t.pop(), t[t.length - 1] === "INSIDE_ARRAY_AFTER_VALUE" && s(c, u);
            break;
          }
          default: {
            t.pop();
            break;
          }
        }
        break;
      }
      case "INSIDE_LITERAL": {
        const p = e.substring(r, u + 1);
        !"false".startsWith(p) && !"true".startsWith(p) && !"null".startsWith(p) ? (t.pop(), t[t.length - 1] === "INSIDE_OBJECT_AFTER_VALUE" ? o(c, u) : t[t.length - 1] === "INSIDE_ARRAY_AFTER_VALUE" && s(c, u)) : n = u;
        break;
      }
    }
  }
  let i = e.slice(0, n + 1);
  for (let u = t.length - 1; u >= 0; u--)
    switch (t[u]) {
      case "INSIDE_STRING": {
        i += '"';
        break;
      }
      case "INSIDE_OBJECT_KEY":
      case "INSIDE_OBJECT_AFTER_KEY":
      case "INSIDE_OBJECT_AFTER_COMMA":
      case "INSIDE_OBJECT_START":
      case "INSIDE_OBJECT_BEFORE_VALUE":
      case "INSIDE_OBJECT_AFTER_VALUE": {
        i += "}";
        break;
      }
      case "INSIDE_ARRAY_START":
      case "INSIDE_ARRAY_AFTER_COMMA":
      case "INSIDE_ARRAY_AFTER_VALUE": {
        i += "]";
        break;
      }
      case "INSIDE_LITERAL": {
        const f = e.substring(r, e.length);
        "true".startsWith(f) ? i += "true".slice(f.length) : "false".startsWith(f) ? i += "false".slice(f.length) : "null".startsWith(f) && (i += "null".slice(f.length));
      }
    }
  return i;
}
async function Id(e) {
  if (e === void 0)
    return { value: void 0, state: "undefined-input" };
  let t = await bn({ text: e });
  return t.success ? { value: t.value, state: "successful-parse" } : (t = await bn({ text: d0(e) }), t.success ? { value: t.value, state: "repaired-parse" } : { value: void 0, state: "failed-parse" });
}
function za(e) {
  return e.type.startsWith("data-");
}
function Za(e) {
  return e.type === "text";
}
function Ua(e) {
  return e.type === "file";
}
function cl(e) {
  return e.type === "reasoning";
}
function Ln(e) {
  return e.type.startsWith("tool-");
}
function Ho(e) {
  return e.type === "dynamic-tool";
}
function la(e) {
  return Ln(e) || Ho(e);
}
function ua(e) {
  return e.type.split("-").slice(1).join("-");
}
function p0(e) {
  return Ho(e) ? e.toolName : ua(e);
}
function Td({
  lastMessage: e,
  messageId: t
}) {
  return {
    message: (e == null ? void 0 : e.role) === "assistant" ? e : {
      id: t,
      metadata: void 0,
      role: "assistant",
      parts: []
    },
    activeTextParts: qt(),
    activeReasoningParts: qt(),
    partialToolCalls: qt()
  };
}
function Sd({
  stream: e,
  messageMetadataSchema: t,
  dataPartSchemas: n,
  runUpdateMessageJob: r,
  onError: a,
  onToolCall: o,
  onData: s
}) {
  return e.pipeThrough(
    new TransformStream({
      async transform(i, u) {
        await r(async ({ state: c, write: f }) => {
          var p, v, g, w;
          function E(x) {
            const C = c.message.parts.filter(Ln).find(
              (y) => y.toolCallId === x
            );
            if (C == null)
              throw new Error(
                "tool-output-error must be preceded by a tool-input-available"
              );
            return C;
          }
          function T(x) {
            const C = c.message.parts.filter(
              (y) => y.type === "dynamic-tool"
            ).find(
              (y) => y.toolCallId === x
            );
            if (C == null)
              throw new Error(
                "tool-output-error must be preceded by a tool-input-available"
              );
            return C;
          }
          function h(x) {
            var I;
            const C = c.message.parts.find(
              (N) => Ln(N) && N.toolCallId === x.toolCallId
            ), y = x, O = C;
            C != null ? (C.state = x.state, O.input = y.input, O.output = y.output, O.errorText = y.errorText, O.rawInput = y.rawInput, O.preliminary = y.preliminary, O.providerExecuted = (I = y.providerExecuted) != null ? I : C.providerExecuted, y.providerMetadata != null && C.state === "input-available" && (C.callProviderMetadata = y.providerMetadata)) : c.message.parts.push({
              type: `tool-${x.toolName}`,
              toolCallId: x.toolCallId,
              state: x.state,
              input: y.input,
              output: y.output,
              rawInput: y.rawInput,
              errorText: y.errorText,
              providerExecuted: y.providerExecuted,
              preliminary: y.preliminary,
              ...y.providerMetadata != null ? { callProviderMetadata: y.providerMetadata } : {}
            });
          }
          function b(x) {
            var I, C;
            const y = c.message.parts.find(
              (z) => z.type === "dynamic-tool" && z.toolCallId === x.toolCallId
            ), O = x, N = y;
            y != null ? (y.state = x.state, N.toolName = x.toolName, N.input = O.input, N.output = O.output, N.errorText = O.errorText, N.rawInput = (I = O.rawInput) != null ? I : N.rawInput, N.preliminary = O.preliminary, N.providerExecuted = (C = O.providerExecuted) != null ? C : y.providerExecuted, O.providerMetadata != null && y.state === "input-available" && (y.callProviderMetadata = O.providerMetadata)) : c.message.parts.push({
              type: "dynamic-tool",
              toolName: x.toolName,
              toolCallId: x.toolCallId,
              state: x.state,
              input: O.input,
              output: O.output,
              errorText: O.errorText,
              preliminary: O.preliminary,
              providerExecuted: O.providerExecuted,
              ...O.providerMetadata != null ? { callProviderMetadata: O.providerMetadata } : {}
            });
          }
          async function k(x) {
            if (x != null) {
              const I = c.message.metadata != null ? kd(c.message.metadata, x) : x;
              t != null && await Ke({
                value: I,
                schema: t
              }), c.message.metadata = I;
            }
          }
          switch (i.type) {
            case "text-start": {
              const x = {
                type: "text",
                text: "",
                providerMetadata: i.providerMetadata,
                state: "streaming"
              };
              c.activeTextParts[i.id] = x, c.message.parts.push(x), f();
              break;
            }
            case "text-delta": {
              const x = c.activeTextParts[i.id];
              x.text += i.delta, x.providerMetadata = (p = i.providerMetadata) != null ? p : x.providerMetadata, f();
              break;
            }
            case "text-end": {
              const x = c.activeTextParts[i.id];
              x.state = "done", x.providerMetadata = (v = i.providerMetadata) != null ? v : x.providerMetadata, delete c.activeTextParts[i.id], f();
              break;
            }
            case "reasoning-start": {
              const x = {
                type: "reasoning",
                text: "",
                providerMetadata: i.providerMetadata,
                state: "streaming"
              };
              c.activeReasoningParts[i.id] = x, c.message.parts.push(x), f();
              break;
            }
            case "reasoning-delta": {
              const x = c.activeReasoningParts[i.id];
              x.text += i.delta, x.providerMetadata = (g = i.providerMetadata) != null ? g : x.providerMetadata, f();
              break;
            }
            case "reasoning-end": {
              const x = c.activeReasoningParts[i.id];
              x.providerMetadata = (w = i.providerMetadata) != null ? w : x.providerMetadata, x.state = "done", delete c.activeReasoningParts[i.id], f();
              break;
            }
            case "file": {
              c.message.parts.push({
                type: "file",
                mediaType: i.mediaType,
                url: i.url
              }), f();
              break;
            }
            case "source-url": {
              c.message.parts.push({
                type: "source-url",
                sourceId: i.sourceId,
                url: i.url,
                title: i.title,
                providerMetadata: i.providerMetadata
              }), f();
              break;
            }
            case "source-document": {
              c.message.parts.push({
                type: "source-document",
                sourceId: i.sourceId,
                mediaType: i.mediaType,
                title: i.title,
                filename: i.filename,
                providerMetadata: i.providerMetadata
              }), f();
              break;
            }
            case "tool-input-start": {
              const x = c.message.parts.filter(Ln);
              c.partialToolCalls[i.toolCallId] = {
                text: "",
                toolName: i.toolName,
                index: x.length,
                dynamic: i.dynamic
              }, i.dynamic ? b({
                toolCallId: i.toolCallId,
                toolName: i.toolName,
                state: "input-streaming",
                input: void 0,
                providerExecuted: i.providerExecuted
              }) : h({
                toolCallId: i.toolCallId,
                toolName: i.toolName,
                state: "input-streaming",
                input: void 0,
                providerExecuted: i.providerExecuted
              }), f();
              break;
            }
            case "tool-input-delta": {
              const x = c.partialToolCalls[i.toolCallId];
              x.text += i.inputTextDelta;
              const { value: I } = await Id(
                x.text
              );
              x.dynamic ? b({
                toolCallId: i.toolCallId,
                toolName: x.toolName,
                state: "input-streaming",
                input: I
              }) : h({
                toolCallId: i.toolCallId,
                toolName: x.toolName,
                state: "input-streaming",
                input: I
              }), f();
              break;
            }
            case "tool-input-available": {
              i.dynamic ? b({
                toolCallId: i.toolCallId,
                toolName: i.toolName,
                state: "input-available",
                input: i.input,
                providerExecuted: i.providerExecuted,
                providerMetadata: i.providerMetadata
              }) : h({
                toolCallId: i.toolCallId,
                toolName: i.toolName,
                state: "input-available",
                input: i.input,
                providerExecuted: i.providerExecuted,
                providerMetadata: i.providerMetadata
              }), f(), o && !i.providerExecuted && await o({
                toolCall: i
              });
              break;
            }
            case "tool-input-error": {
              i.dynamic ? b({
                toolCallId: i.toolCallId,
                toolName: i.toolName,
                state: "output-error",
                input: i.input,
                errorText: i.errorText,
                providerExecuted: i.providerExecuted,
                providerMetadata: i.providerMetadata
              }) : h({
                toolCallId: i.toolCallId,
                toolName: i.toolName,
                state: "output-error",
                input: void 0,
                rawInput: i.input,
                errorText: i.errorText,
                providerExecuted: i.providerExecuted,
                providerMetadata: i.providerMetadata
              }), f();
              break;
            }
            case "tool-output-available": {
              if (i.dynamic) {
                const x = T(
                  i.toolCallId
                );
                b({
                  toolCallId: i.toolCallId,
                  toolName: x.toolName,
                  state: "output-available",
                  input: x.input,
                  output: i.output,
                  preliminary: i.preliminary
                });
              } else {
                const x = E(i.toolCallId);
                h({
                  toolCallId: i.toolCallId,
                  toolName: ua(x),
                  state: "output-available",
                  input: x.input,
                  output: i.output,
                  providerExecuted: i.providerExecuted,
                  preliminary: i.preliminary
                });
              }
              f();
              break;
            }
            case "tool-output-error": {
              if (i.dynamic) {
                const x = T(
                  i.toolCallId
                );
                b({
                  toolCallId: i.toolCallId,
                  toolName: x.toolName,
                  state: "output-error",
                  input: x.input,
                  errorText: i.errorText,
                  providerExecuted: i.providerExecuted
                });
              } else {
                const x = E(i.toolCallId);
                h({
                  toolCallId: i.toolCallId,
                  toolName: ua(x),
                  state: "output-error",
                  input: x.input,
                  rawInput: x.rawInput,
                  errorText: i.errorText,
                  providerExecuted: i.providerExecuted
                });
              }
              f();
              break;
            }
            case "start-step": {
              c.message.parts.push({ type: "step-start" });
              break;
            }
            case "finish-step": {
              c.activeTextParts = qt(), c.activeReasoningParts = qt();
              break;
            }
            case "start": {
              i.messageId != null && (c.message.id = i.messageId), await k(i.messageMetadata), (i.messageId != null || i.messageMetadata != null) && f();
              break;
            }
            case "finish": {
              i.finishReason != null && (c.finishReason = i.finishReason), await k(i.messageMetadata), i.messageMetadata != null && f();
              break;
            }
            case "message-metadata": {
              await k(i.messageMetadata), i.messageMetadata != null && f();
              break;
            }
            case "error": {
              a == null || a(new Error(i.errorText));
              break;
            }
            default:
              if (c0(i)) {
                (n == null ? void 0 : n[i.type]) != null && await Ke({
                  value: i.data,
                  schema: n[i.type]
                });
                const x = i;
                if (x.transient) {
                  s == null || s(x);
                  break;
                }
                const I = x.id != null ? c.message.parts.find(
                  (C) => x.type === C.type && x.id === C.id
                ) : void 0;
                I != null ? I.data = x.data : c.message.parts.push(x), s == null || s(x), f();
              }
          }
          u.enqueue(i);
        });
      }
    })
  );
}
function f0({
  messageId: e,
  originalMessages: t = [],
  onFinish: n,
  onError: r,
  stream: a
}) {
  let o = t == null ? void 0 : t[t.length - 1];
  (o == null ? void 0 : o.role) !== "assistant" ? o = void 0 : e = o.id;
  let s = !1;
  const i = a.pipeThrough(
    new TransformStream({
      transform(v, g) {
        if (v.type === "start") {
          const w = v;
          w.messageId == null && e != null && (w.messageId = e);
        }
        v.type === "abort" && (s = !0), g.enqueue(v);
      }
    })
  );
  if (n == null)
    return i;
  const u = Td({
    lastMessage: o ? structuredClone(o) : void 0,
    messageId: e ?? ""
    // will be overridden by the stream
  }), c = async (v) => {
    await v({ state: u, write: () => {
    } });
  };
  let f = !1;
  const p = async () => {
    if (f || !n)
      return;
    f = !0;
    const v = u.message.id === (o == null ? void 0 : o.id);
    await n({
      isAborted: s,
      isContinuation: v,
      responseMessage: u.message,
      messages: [
        ...v ? t.slice(0, -1) : t,
        u.message
      ],
      finishReason: u.finishReason
    });
  };
  return Sd({
    stream: i,
    runUpdateMessageJob: c,
    onError: r
  }).pipeThrough(
    new TransformStream({
      transform(v, g) {
        g.enqueue(v);
      },
      // @ts-expect-error cancel is still new and missing from types https://developer.mozilla.org/en-US/docs/Web/API/TransformStream#browser_compatibility
      async cancel() {
        await p();
      },
      async flush() {
        await p();
      }
    })
  );
}
function m0({
  response: e,
  status: t,
  statusText: n,
  headers: r,
  stream: a,
  consumeSseStream: o
}) {
  let s = a.pipeThrough(new wd());
  if (o) {
    const [i, u] = s.tee();
    s = i, o({ stream: u });
  }
  bd({
    response: e,
    status: t,
    statusText: n,
    headers: Object.fromEntries(
      Or(r, xd).entries()
    ),
    stream: s.pipeThrough(new TextEncoderStream())
  });
}
function lr(e) {
  const t = e.pipeThrough(new TransformStream());
  return t[Symbol.asyncIterator] = function() {
    const n = this.getReader();
    let r = !1;
    async function a(o) {
      var s;
      r = !0;
      try {
        o && await ((s = n.cancel) == null ? void 0 : s.call(n));
      } finally {
        try {
          n.releaseLock();
        } catch {
        }
      }
    }
    return {
      /**
       * Reads the next chunk from the stream.
       * @returns A promise resolving to the next IteratorResult.
       */
      async next() {
        if (r)
          return { done: !0, value: void 0 };
        const { done: o, value: s } = await n.read();
        return o ? (await a(!0), { done: !0, value: void 0 }) : { done: !1, value: s };
      },
      /**
       * Called on early exit (e.g., break from for-await).
       * Ensures the stream is cancelled and resources are released.
       * @returns A promise resolving to a completed IteratorResult.
       */
      async return() {
        return await a(!0), { done: !0, value: void 0 };
      },
      /**
       * Called on early exit with error.
       * Ensures the stream is cancelled and resources are released, then rethrows the error.
       * @param err The error to throw.
       * @returns A promise that rejects with the provided error.
       */
      async throw(o) {
        throw await a(!0), o;
      }
    };
  }, t;
}
async function Ed({
  stream: e,
  onError: t
}) {
  const n = e.getReader();
  try {
    for (; ; ) {
      const { done: r } = await n.read();
      if (r)
        break;
    }
  } catch (r) {
    t == null || t(r);
  } finally {
    n.releaseLock();
  }
}
function dl() {
  let e, t;
  return {
    promise: new Promise((r, a) => {
      e = r, t = a;
    }),
    resolve: e,
    reject: t
  };
}
function h0() {
  let e = [], t = null, n = !1, r = dl();
  const a = () => {
    n = !0, r.resolve(), e.forEach((s) => s.cancel()), e = [], t == null || t.close();
  }, o = async () => {
    if (n && e.length === 0) {
      t == null || t.close();
      return;
    }
    if (e.length === 0)
      return r = dl(), await r.promise, o();
    try {
      const { value: s, done: i } = await e[0].read();
      i ? (e.shift(), e.length > 0 ? await o() : n && (t == null || t.close())) : t == null || t.enqueue(s);
    } catch (s) {
      t == null || t.error(s), e.shift(), a();
    }
  };
  return {
    stream: new ReadableStream({
      start(s) {
        t = s;
      },
      pull: o,
      async cancel() {
        for (const s of e)
          await s.cancel();
        e = [], n = !0;
      }
    }),
    addStream: (s) => {
      if (n)
        throw new Error("Cannot add inner stream: outer stream is closed");
      e.push(s.getReader()), r.resolve();
    },
    /**
     * Gracefully close the outer stream. This will let the inner streams
     * finish processing and then close the outer stream.
     */
    close: () => {
      n = !0, r.resolve(), e.length === 0 && (t == null || t.close());
    },
    /**
     * Immediately close the outer stream. This will cancel all inner streams
     * and close the outer stream.
     */
    terminate: a
  };
}
function g0() {
  var e, t;
  return (t = (e = globalThis == null ? void 0 : globalThis.performance) == null ? void 0 : e.now()) != null ? t : Date.now();
}
function y0({
  tools: e,
  generatorStream: t,
  tracer: n,
  telemetry: r,
  system: a,
  messages: o,
  abortSignal: s,
  repairToolCall: i,
  experimental_context: u
}) {
  let c = null;
  const f = new ReadableStream({
    start(h) {
      c = h;
    }
  }), p = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Map();
  let g = !1, w;
  function E() {
    g && p.size === 0 && (w != null && c.enqueue(w), c.close());
  }
  const T = new TransformStream({
    async transform(h, b) {
      const k = h.type;
      switch (k) {
        case "stream-start":
        case "text-start":
        case "text-delta":
        case "text-end":
        case "reasoning-start":
        case "reasoning-delta":
        case "reasoning-end":
        case "tool-input-start":
        case "tool-input-delta":
        case "tool-input-end":
        case "source":
        case "response-metadata":
        case "error":
        case "raw": {
          b.enqueue(h);
          break;
        }
        case "file": {
          b.enqueue({
            type: "file",
            file: new Qw({
              data: h.data,
              mediaType: h.mediaType
            })
          });
          break;
        }
        case "finish": {
          w = {
            type: "finish",
            finishReason: h.finishReason,
            usage: h.usage,
            providerMetadata: h.providerMetadata
          };
          break;
        }
        case "tool-call": {
          try {
            const x = await yd({
              toolCall: h,
              tools: e,
              repairToolCall: i,
              system: a,
              messages: o
            });
            if (b.enqueue(x), x.invalid) {
              c.enqueue({
                type: "tool-error",
                toolCallId: x.toolCallId,
                toolName: x.toolName,
                input: x.input,
                error: To(x.error),
                dynamic: !0
              });
              break;
            }
            const I = e[x.toolName];
            if (v.set(x.toolCallId, x.input), I.onInputAvailable != null && await I.onInputAvailable({
              input: x.input,
              toolCallId: x.toolCallId,
              messages: o,
              abortSignal: s,
              experimental_context: u
            }), I.execute != null && x.providerExecuted !== !0) {
              const C = it();
              p.add(C), xn({
                name: "ai.toolCall",
                attributes: ft({
                  telemetry: r,
                  attributes: {
                    ...wn({
                      operationId: "ai.toolCall",
                      telemetry: r
                    }),
                    "ai.toolCall.name": x.toolName,
                    "ai.toolCall.id": x.toolCallId,
                    "ai.toolCall.args": {
                      output: () => JSON.stringify(x.input)
                    }
                  }
                }),
                tracer: n,
                fn: async (y) => {
                  let O;
                  try {
                    const N = uc({
                      execute: I.execute.bind(I),
                      input: x.input,
                      options: {
                        toolCallId: x.toolCallId,
                        messages: o,
                        abortSignal: s,
                        experimental_context: u
                      }
                    });
                    for await (const z of N)
                      c.enqueue({
                        ...x,
                        type: "tool-result",
                        output: z.output,
                        ...z.type === "preliminary" && {
                          preliminary: !0
                        }
                      }), z.type === "final" && (O = z.output);
                  } catch (N) {
                    Vo(y, N), c.enqueue({
                      ...x,
                      type: "tool-error",
                      error: N
                    }), p.delete(C), E();
                    return;
                  }
                  p.delete(C), E();
                  try {
                    y.setAttributes(
                      ft({
                        telemetry: r,
                        attributes: {
                          "ai.toolCall.result": {
                            output: () => JSON.stringify(O)
                          }
                        }
                      })
                    );
                  } catch {
                  }
                }
              });
            }
          } catch (x) {
            c.enqueue({ type: "error", error: x });
          }
          break;
        }
        case "tool-result": {
          const x = h.toolName;
          h.isError ? c.enqueue({
            type: "tool-error",
            toolCallId: h.toolCallId,
            toolName: x,
            input: v.get(h.toolCallId),
            providerExecuted: h.providerExecuted,
            error: h.result
          }) : b.enqueue({
            type: "tool-result",
            toolCallId: h.toolCallId,
            toolName: x,
            input: v.get(h.toolCallId),
            output: h.result,
            providerExecuted: h.providerExecuted
          });
          break;
        }
        default: {
          const x = k;
          throw new Error(`Unhandled chunk type: ${x}`);
        }
      }
    },
    flush() {
      g = !0, E();
    }
  });
  return new ReadableStream({
    async start(h) {
      return Promise.all([
        t.pipeThrough(T).pipeTo(
          new WritableStream({
            write(b) {
              h.enqueue(b);
            },
            close() {
            }
          })
        ),
        f.pipeTo(
          new WritableStream({
            write(b) {
              h.enqueue(b);
            },
            close() {
              h.close();
            }
          })
        )
      ]);
    }
  });
}
var v0 = Sr({
  prefix: "aitxt",
  size: 24
});
function _0({
  model: e,
  tools: t,
  toolChoice: n,
  system: r,
  prompt: a,
  messages: o,
  allowSystemInMessages: s,
  maxRetries: i,
  abortSignal: u,
  headers: c,
  stopWhen: f = Go(1),
  experimental_output: p,
  experimental_telemetry: v,
  prepareStep: g,
  providerOptions: w,
  experimental_activeTools: E,
  activeTools: T = E,
  experimental_repairToolCall: h,
  experimental_transform: b,
  experimental_download: k,
  includeRawChunks: x = !1,
  onChunk: I,
  onError: C = ({ error: B }) => {
    console.error(B);
  },
  onFinish: y,
  onAbort: O,
  onStepFinish: N,
  experimental_context: z,
  _internal: {
    now: Z = g0,
    generateId: te = v0,
    currentDate: P = () => /* @__PURE__ */ new Date()
  } = {},
  ...U
}) {
  return new w0({
    model: _r(e),
    telemetry: v,
    headers: c,
    settings: U,
    maxRetries: i,
    abortSignal: u,
    system: r,
    prompt: a,
    messages: o,
    allowSystemInMessages: s,
    tools: t,
    toolChoice: n,
    transforms: lo(b),
    activeTools: T,
    repairToolCall: h,
    stopConditions: lo(f),
    output: p,
    providerOptions: w,
    prepareStep: g,
    includeRawChunks: x,
    onChunk: I,
    onError: C,
    onFinish: y,
    onAbort: O,
    onStepFinish: N,
    now: Z,
    currentDate: P,
    generateId: te,
    experimental_context: z,
    download: k
  });
}
function b0(e) {
  if (!e)
    return new TransformStream({
      transform(s, i) {
        i.enqueue({ part: s, partialOutput: void 0 });
      }
    });
  let t, n = "", r = "", a = "";
  function o({
    controller: s,
    partialOutput: i = void 0
  }) {
    s.enqueue({
      part: {
        type: "text-delta",
        id: t,
        text: r
      },
      partialOutput: i
    }), r = "";
  }
  return new TransformStream({
    async transform(s, i) {
      if (s.type === "finish-step" && r.length > 0 && o({ controller: i }), s.type !== "text-delta" && s.type !== "text-start" && s.type !== "text-end") {
        i.enqueue({ part: s, partialOutput: void 0 });
        return;
      }
      if (t == null)
        t = s.id;
      else if (s.id !== t) {
        i.enqueue({ part: s, partialOutput: void 0 });
        return;
      }
      if (s.type === "text-start") {
        i.enqueue({ part: s, partialOutput: void 0 });
        return;
      }
      if (s.type === "text-end") {
        r.length > 0 && o({ controller: i }), i.enqueue({ part: s, partialOutput: void 0 });
        return;
      }
      n += s.text, r += s.text;
      const u = await e.parsePartial({ text: n });
      if (u != null) {
        const c = JSON.stringify(u.partial);
        c !== a && (o({ controller: i, partialOutput: u.partial }), a = c);
      }
    }
  });
}
var w0 = class {
  constructor({
    model: e,
    telemetry: t,
    headers: n,
    settings: r,
    maxRetries: a,
    abortSignal: o,
    system: s,
    prompt: i,
    messages: u,
    allowSystemInMessages: c,
    tools: f,
    toolChoice: p,
    transforms: v,
    activeTools: g,
    repairToolCall: w,
    stopConditions: E,
    output: T,
    providerOptions: h,
    prepareStep: b,
    includeRawChunks: k,
    now: x,
    currentDate: I,
    generateId: C,
    onChunk: y,
    onError: O,
    onFinish: N,
    onAbort: z,
    onStepFinish: Z,
    experimental_context: te,
    download: P
  }) {
    this._totalUsage = new Lr(), this._finishReason = new Lr(), this._steps = new Lr(), this.output = T, this.includeRawChunks = k, this.tools = f;
    let U, B = [];
    const ke = [];
    let ee, Ie, _e = {}, Ce = [];
    const ne = [];
    let ge, me = qt(), xe = qt();
    const R = new TransformStream({
      async transform(ye, le) {
        var Re, D, j, V;
        le.enqueue(ye);
        const { part: F } = ye;
        if ((F.type === "text-delta" || F.type === "reasoning-delta" || F.type === "source" || F.type === "tool-call" || F.type === "tool-result" || F.type === "tool-input-start" || F.type === "tool-input-delta" || F.type === "raw") && await (y == null ? void 0 : y({ chunk: F })), F.type === "error" && await O({ error: Uo(F.error) }), F.type === "text-start" && (me[F.id] = {
          type: "text",
          text: "",
          providerMetadata: F.providerMetadata
        }, B.push(me[F.id])), F.type === "text-delta") {
          const De = me[F.id];
          if (De == null) {
            le.enqueue({
              part: {
                type: "error",
                error: `text part ${F.id} not found`
              },
              partialOutput: void 0
            });
            return;
          }
          De.text += F.text, De.providerMetadata = (Re = F.providerMetadata) != null ? Re : De.providerMetadata;
        }
        if (F.type === "text-end") {
          const De = me[F.id];
          if (De == null) {
            le.enqueue({
              part: {
                type: "error",
                error: `text part ${F.id} not found`
              },
              partialOutput: void 0
            });
            return;
          }
          De.providerMetadata = (D = F.providerMetadata) != null ? D : De.providerMetadata, delete me[F.id];
        }
        if (F.type === "reasoning-start" && (xe[F.id] = {
          type: "reasoning",
          text: "",
          providerMetadata: F.providerMetadata
        }, B.push(xe[F.id])), F.type === "reasoning-delta") {
          const De = xe[F.id];
          if (De == null) {
            le.enqueue({
              part: {
                type: "error",
                error: `reasoning part ${F.id} not found`
              },
              partialOutput: void 0
            });
            return;
          }
          De.text += F.text, De.providerMetadata = (j = F.providerMetadata) != null ? j : De.providerMetadata;
        }
        if (F.type === "reasoning-end") {
          const De = xe[F.id];
          if (De == null) {
            le.enqueue({
              part: {
                type: "error",
                error: `reasoning part ${F.id} not found`
              },
              partialOutput: void 0
            });
            return;
          }
          De.providerMetadata = (V = F.providerMetadata) != null ? V : De.providerMetadata, delete xe[F.id];
        }
        if (F.type === "file" && B.push({ type: "file", file: F.file }), F.type === "source" && B.push(F), F.type === "tool-call" && B.push(F), F.type === "tool-result" && !F.preliminary && B.push(F), F.type === "tool-error" && B.push(F), F.type === "start-step" && (B = [], xe = qt(), me = qt(), _e = F.request, Ce = F.warnings), F.type === "finish-step") {
          const De = co({
            content: B,
            tools: f
          }), tn = new vd({
            content: B,
            finishReason: F.finishReason,
            usage: F.usage,
            warnings: Ce,
            request: _e,
            response: {
              ...F.response,
              messages: [...ke, ...De]
            },
            providerMetadata: F.providerMetadata
          });
          await (Z == null ? void 0 : Z(tn)), Do(Ce), ne.push(tn), B = [], xe = qt(), me = qt(), ke.push(...De), U.resolve();
        }
        F.type === "finish" && (Ie = F.totalUsage, ee = F.finishReason);
      },
      async flush(ye) {
        try {
          if (ne.length === 0) {
            const j = new yw({
              message: "No output generated. Check the stream for errors."
            });
            Ne._finishReason.reject(j), Ne._totalUsage.reject(j), Ne._steps.reject(j);
            return;
          }
          const le = ee ?? "unknown", Re = Ie ?? {
            inputTokens: void 0,
            outputTokens: void 0,
            totalTokens: void 0
          };
          Ne._finishReason.resolve(le), Ne._totalUsage.resolve(Re), Ne._steps.resolve(ne);
          const D = ne[ne.length - 1];
          await (N == null ? void 0 : N({
            finishReason: le,
            totalUsage: Re,
            usage: D.usage,
            content: D.content,
            text: D.text,
            reasoningText: D.reasoningText,
            reasoning: D.reasoning,
            files: D.files,
            sources: D.sources,
            toolCalls: D.toolCalls,
            staticToolCalls: D.staticToolCalls,
            dynamicToolCalls: D.dynamicToolCalls,
            toolResults: D.toolResults,
            staticToolResults: D.staticToolResults,
            dynamicToolResults: D.dynamicToolResults,
            request: D.request,
            response: D.response,
            warnings: D.warnings,
            providerMetadata: D.providerMetadata,
            steps: ne
          })), ge.setAttributes(
            ft({
              telemetry: t,
              attributes: {
                "ai.response.finishReason": le,
                "ai.response.text": { output: () => D.text },
                "ai.response.toolCalls": {
                  output: () => {
                    var j;
                    return (j = D.toolCalls) != null && j.length ? JSON.stringify(D.toolCalls) : void 0;
                  }
                },
                "ai.response.providerMetadata": JSON.stringify(
                  D.providerMetadata
                ),
                "ai.usage.inputTokens": Re.inputTokens,
                "ai.usage.outputTokens": Re.outputTokens,
                "ai.usage.totalTokens": Re.totalTokens,
                "ai.usage.reasoningTokens": Re.reasoningTokens,
                "ai.usage.cachedInputTokens": Re.cachedInputTokens
              }
            })
          );
        } catch (le) {
          ye.error(le);
        } finally {
          ge.end();
        }
      }
    }), re = h0();
    this.addStream = re.addStream, this.closeStream = re.close;
    const A = re.stream.getReader();
    let W = new ReadableStream({
      async start(ye) {
        ye.enqueue({ type: "start" });
      },
      async pull(ye) {
        function le() {
          z == null || z({ steps: ne }), ye.enqueue({ type: "abort" }), ye.close();
        }
        try {
          const { done: Re, value: D } = await A.read();
          if (Re) {
            ye.close();
            return;
          }
          if (o != null && o.aborted) {
            le();
            return;
          }
          ye.enqueue(D);
        } catch (Re) {
          Rn(Re) && (o != null && o.aborted) ? le() : ye.error(Re);
        }
      },
      cancel(ye) {
        return re.stream.cancel(ye);
      }
    });
    for (const ye of v)
      W = W.pipeThrough(
        ye({
          tools: f,
          stopStream() {
            re.terminate();
          }
        })
      );
    this.baseStream = W.pipeThrough(b0(T)).pipeThrough(R);
    const { maxRetries: ae, retry: S } = Bo({
      maxRetries: a,
      abortSignal: o
    }), ie = Lo(t), Ze = br(r), ct = qo({
      model: e,
      telemetry: t,
      headers: n,
      settings: { ...Ze, maxRetries: ae }
    }), Ne = this;
    xn({
      name: "ai.streamText",
      attributes: ft({
        telemetry: t,
        attributes: {
          ...wn({ operationId: "ai.streamText", telemetry: t }),
          ...ct,
          // specific settings that only make sense on the outer level:
          "ai.prompt": {
            input: () => JSON.stringify({ system: s, prompt: i, messages: u })
          }
        }
      }),
      tracer: ie,
      endWhenDone: !1,
      fn: async (ye) => {
        ge = ye;
        async function le({
          currentStep: Re,
          responseMessages: D,
          usage: j
        }) {
          var V, F, De, tn, Ue;
          const Lt = Ne.includeRawChunks;
          U = new Lr();
          const Kn = await Zo({
            system: s,
            prompt: i,
            messages: u,
            allowSystemInMessages: c
          }), nn = [
            ...Kn.messages,
            ...D
          ], kt = await (b == null ? void 0 : b({
            model: e,
            steps: ne,
            stepNumber: ne.length,
            messages: nn
          })), Jt = _r(
            (V = kt == null ? void 0 : kt.model) != null ? V : e
          ), Yn = await zo({
            prompt: {
              system: (F = kt == null ? void 0 : kt.system) != null ? F : Kn.system,
              messages: (De = kt == null ? void 0 : kt.messages) != null ? De : nn
            },
            supportedUrls: await Jt.supportedUrls,
            download: P
          }), { toolChoice: Dn, tools: jn } = cd({
            tools: f,
            toolChoice: (tn = kt == null ? void 0 : kt.toolChoice) != null ? tn : p,
            activeTools: (Ue = kt == null ? void 0 : kt.activeTools) != null ? Ue : g
          }), {
            result: { stream: Rr, response: rt, request: Kt },
            doStreamSpan: Yt,
            startTimestampMs: Yo
          } = await S(
            () => xn({
              name: "ai.streamText.doStream",
              attributes: ft({
                telemetry: t,
                attributes: {
                  ...wn({
                    operationId: "ai.streamText.doStream",
                    telemetry: t
                  }),
                  ...ct,
                  // model:
                  "ai.model.provider": Jt.provider,
                  "ai.model.id": Jt.modelId,
                  // prompt:
                  "ai.prompt.messages": {
                    input: () => Fo(Yn)
                  },
                  "ai.prompt.tools": {
                    // convert the language model level tools:
                    input: () => jn == null ? void 0 : jn.map((oe) => JSON.stringify(oe))
                  },
                  "ai.prompt.toolChoice": {
                    input: () => Dn != null ? JSON.stringify(Dn) : void 0
                  },
                  // standardized gen-ai llm span attributes:
                  "gen_ai.system": Jt.provider,
                  "gen_ai.request.model": Jt.modelId,
                  "gen_ai.request.frequency_penalty": Ze.frequencyPenalty,
                  "gen_ai.request.max_tokens": Ze.maxOutputTokens,
                  "gen_ai.request.presence_penalty": Ze.presencePenalty,
                  "gen_ai.request.stop_sequences": Ze.stopSequences,
                  "gen_ai.request.temperature": Ze.temperature,
                  "gen_ai.request.top_k": Ze.topK,
                  "gen_ai.request.top_p": Ze.topP
                }
              }),
              tracer: ie,
              endWhenDone: !1,
              fn: async (oe) => ({
                startTimestampMs: x(),
                // get before the call
                doStreamSpan: oe,
                result: await Jt.doStream({
                  ...Ze,
                  tools: jn,
                  toolChoice: Dn,
                  responseFormat: T == null ? void 0 : T.responseFormat,
                  prompt: Yn,
                  providerOptions: h,
                  abortSignal: o,
                  headers: n,
                  includeRawChunks: Lt
                })
              })
            })
          ), Fd = y0({
            tools: f,
            generatorStream: Rr,
            tracer: ie,
            telemetry: t,
            system: s,
            messages: nn,
            repairToolCall: w,
            abortSignal: o,
            experimental_context: te
          }), Bd = Kt ?? {}, Mr = [], ga = [];
          let ya;
          const va = {};
          let zn = "unknown", zt = {
            inputTokens: void 0,
            outputTokens: void 0,
            totalTokens: void 0
          }, _a, Xo = !0, Vt = {
            id: C(),
            timestamp: I(),
            modelId: e.modelId
          }, Qo = "";
          Ne.addStream(
            Fd.pipeThrough(
              new TransformStream({
                async transform(oe, at) {
                  var Xn, Qn, Nr, Xt;
                  if (oe.type === "stream-start") {
                    ya = oe.warnings;
                    return;
                  }
                  if (Xo) {
                    const mt = x() - Yo;
                    Xo = !1, Yt.addEvent("ai.stream.firstChunk", {
                      "ai.response.msToFirstChunk": mt
                    }), Yt.setAttributes({
                      "ai.response.msToFirstChunk": mt
                    }), at.enqueue({
                      type: "start-step",
                      request: Bd,
                      warnings: ya ?? []
                    });
                  }
                  const es = oe.type;
                  switch (es) {
                    case "text-start":
                    case "text-end": {
                      at.enqueue(oe);
                      break;
                    }
                    case "text-delta": {
                      oe.delta.length > 0 && (at.enqueue({
                        type: "text-delta",
                        id: oe.id,
                        text: oe.delta,
                        providerMetadata: oe.providerMetadata
                      }), Qo += oe.delta);
                      break;
                    }
                    case "reasoning-start":
                    case "reasoning-end": {
                      at.enqueue(oe);
                      break;
                    }
                    case "reasoning-delta": {
                      at.enqueue({
                        type: "reasoning-delta",
                        id: oe.id,
                        text: oe.delta,
                        providerMetadata: oe.providerMetadata
                      });
                      break;
                    }
                    case "tool-call": {
                      at.enqueue(oe), Mr.push(oe);
                      break;
                    }
                    case "tool-result": {
                      at.enqueue(oe), oe.preliminary || ga.push(oe);
                      break;
                    }
                    case "tool-error": {
                      at.enqueue(oe), ga.push(oe);
                      break;
                    }
                    case "response-metadata": {
                      Vt = {
                        id: (Xn = oe.id) != null ? Xn : Vt.id,
                        timestamp: (Qn = oe.timestamp) != null ? Qn : Vt.timestamp,
                        modelId: (Nr = oe.modelId) != null ? Nr : Vt.modelId
                      };
                      break;
                    }
                    case "finish": {
                      zt = oe.usage, zn = oe.finishReason, _a = oe.providerMetadata;
                      const mt = x() - Yo;
                      Yt.addEvent("ai.stream.finish"), Yt.setAttributes({
                        "ai.response.msToFinish": mt,
                        "ai.response.avgOutputTokensPerSecond": 1e3 * ((Xt = zt.outputTokens) != null ? Xt : 0) / mt
                      });
                      break;
                    }
                    case "file": {
                      at.enqueue(oe);
                      break;
                    }
                    case "source": {
                      at.enqueue(oe);
                      break;
                    }
                    case "tool-input-start": {
                      va[oe.id] = oe.toolName;
                      const mt = f == null ? void 0 : f[oe.toolName];
                      (mt == null ? void 0 : mt.onInputStart) != null && await mt.onInputStart({
                        toolCallId: oe.id,
                        messages: nn,
                        abortSignal: o,
                        experimental_context: te
                      }), at.enqueue({
                        ...oe,
                        dynamic: (mt == null ? void 0 : mt.type) === "dynamic"
                      });
                      break;
                    }
                    case "tool-input-end": {
                      delete va[oe.id], at.enqueue(oe);
                      break;
                    }
                    case "tool-input-delta": {
                      const mt = va[oe.id], ba = f == null ? void 0 : f[mt];
                      (ba == null ? void 0 : ba.onInputDelta) != null && await ba.onInputDelta({
                        inputTextDelta: oe.delta,
                        toolCallId: oe.id,
                        messages: nn,
                        abortSignal: o,
                        experimental_context: te
                      }), at.enqueue(oe);
                      break;
                    }
                    case "error": {
                      at.enqueue(oe), zn = "error";
                      break;
                    }
                    case "raw": {
                      Lt && at.enqueue(oe);
                      break;
                    }
                    default: {
                      const mt = es;
                      throw new Error(`Unknown chunk type: ${mt}`);
                    }
                  }
                },
                // invoke onFinish callback and resolve toolResults promise when the stream is about to close:
                async flush(oe) {
                  const at = Mr.length > 0 ? JSON.stringify(Mr) : void 0;
                  try {
                    Yt.setAttributes(
                      ft({
                        telemetry: t,
                        attributes: {
                          "ai.response.finishReason": zn,
                          "ai.response.text": {
                            output: () => Qo
                          },
                          "ai.response.toolCalls": {
                            output: () => at
                          },
                          "ai.response.id": Vt.id,
                          "ai.response.model": Vt.modelId,
                          "ai.response.timestamp": Vt.timestamp.toISOString(),
                          "ai.response.providerMetadata": JSON.stringify(_a),
                          "ai.usage.inputTokens": zt.inputTokens,
                          "ai.usage.outputTokens": zt.outputTokens,
                          "ai.usage.totalTokens": zt.totalTokens,
                          "ai.usage.reasoningTokens": zt.reasoningTokens,
                          "ai.usage.cachedInputTokens": zt.cachedInputTokens,
                          // standardized gen-ai llm span attributes:
                          "gen_ai.response.finish_reasons": [zn],
                          "gen_ai.response.id": Vt.id,
                          "gen_ai.response.model": Vt.modelId,
                          "gen_ai.usage.input_tokens": zt.inputTokens,
                          "gen_ai.usage.output_tokens": zt.outputTokens
                        }
                      })
                    );
                  } catch {
                  } finally {
                    Yt.end();
                  }
                  oe.enqueue({
                    type: "finish-step",
                    finishReason: zn,
                    usage: zt,
                    providerMetadata: _a,
                    response: {
                      ...Vt,
                      headers: rt == null ? void 0 : rt.headers
                    }
                  });
                  const Xn = md(j, zt);
                  await U.promise;
                  const Qn = Mr.filter(
                    (Xt) => Xt.providerExecuted !== !0
                  ), Nr = ga.filter(
                    (Xt) => Xt.providerExecuted !== !0
                  );
                  if (Qn.length > 0 && // all current tool calls have outputs (incl. execution errors):
                  Nr.length === Qn.length && // continue until a stop condition is met:
                  !await _d({
                    stopConditions: E,
                    steps: ne
                  })) {
                    D.push(
                      ...co({
                        content: (
                          // use transformed content to create the messages for the next step:
                          ne[ne.length - 1].content
                        ),
                        tools: f
                      })
                    );
                    try {
                      await le({
                        currentStep: Re + 1,
                        responseMessages: D,
                        usage: Xn
                      });
                    } catch (Xt) {
                      oe.enqueue({
                        type: "error",
                        error: Xt
                      }), Ne.closeStream();
                    }
                  } else
                    oe.enqueue({
                      type: "finish",
                      finishReason: zn,
                      totalUsage: Xn
                    }), Ne.closeStream();
                }
              })
            )
          );
        }
        await le({
          currentStep: 0,
          responseMessages: [],
          usage: {
            inputTokens: void 0,
            outputTokens: void 0,
            totalTokens: void 0
          }
        });
      }
    }).catch((ye) => {
      Ne.addStream(
        new ReadableStream({
          start(le) {
            le.enqueue({ type: "error", error: ye }), le.close();
          }
        })
      ), Ne.closeStream();
    });
  }
  get steps() {
    return this.consumeStream(), this._steps.promise;
  }
  get finalStep() {
    return this.steps.then((e) => e[e.length - 1]);
  }
  get content() {
    return this.finalStep.then((e) => e.content);
  }
  get warnings() {
    return this.finalStep.then((e) => e.warnings);
  }
  get providerMetadata() {
    return this.finalStep.then((e) => e.providerMetadata);
  }
  get text() {
    return this.finalStep.then((e) => e.text);
  }
  get reasoningText() {
    return this.finalStep.then((e) => e.reasoningText);
  }
  get reasoning() {
    return this.finalStep.then((e) => e.reasoning);
  }
  get sources() {
    return this.finalStep.then((e) => e.sources);
  }
  get files() {
    return this.finalStep.then((e) => e.files);
  }
  get toolCalls() {
    return this.finalStep.then((e) => e.toolCalls);
  }
  get staticToolCalls() {
    return this.finalStep.then((e) => e.staticToolCalls);
  }
  get dynamicToolCalls() {
    return this.finalStep.then((e) => e.dynamicToolCalls);
  }
  get toolResults() {
    return this.finalStep.then((e) => e.toolResults);
  }
  get staticToolResults() {
    return this.finalStep.then((e) => e.staticToolResults);
  }
  get dynamicToolResults() {
    return this.finalStep.then((e) => e.dynamicToolResults);
  }
  get usage() {
    return this.finalStep.then((e) => e.usage);
  }
  get request() {
    return this.finalStep.then((e) => e.request);
  }
  get response() {
    return this.finalStep.then((e) => e.response);
  }
  get totalUsage() {
    return this.consumeStream(), this._totalUsage.promise;
  }
  get finishReason() {
    return this.consumeStream(), this._finishReason.promise;
  }
  /**
  Split out a new stream from the original stream.
  The original stream is replaced to allow for further splitting,
  since we do not know how many times the stream will be split.
  
  Note: this leads to buffering the stream content on the server.
  However, the LLM results are expected to be small enough to not cause issues.
     */
  teeStream() {
    const [e, t] = this.baseStream.tee();
    return this.baseStream = t, e;
  }
  get textStream() {
    return lr(
      this.teeStream().pipeThrough(
        new TransformStream({
          transform({ part: e }, t) {
            e.type === "text-delta" && t.enqueue(e.text);
          }
        })
      )
    );
  }
  get fullStream() {
    return lr(
      this.teeStream().pipeThrough(
        new TransformStream({
          transform({ part: e }, t) {
            t.enqueue(e);
          }
        })
      )
    );
  }
  async consumeStream(e) {
    var t;
    try {
      await Ed({
        stream: this.fullStream,
        onError: e == null ? void 0 : e.onError
      });
    } catch (n) {
      (t = e == null ? void 0 : e.onError) == null || t.call(e, n);
    }
  }
  get experimental_partialOutputStream() {
    if (this.output == null)
      throw new Nc();
    return lr(
      this.teeStream().pipeThrough(
        new TransformStream({
          transform({ partialOutput: e }, t) {
            e != null && t.enqueue(e);
          }
        })
      )
    );
  }
  toUIMessageStream({
    originalMessages: e,
    generateMessageId: t,
    onFinish: n,
    messageMetadata: r,
    sendReasoning: a = !0,
    sendSources: o = !1,
    sendStart: s = !0,
    sendFinish: i = !0,
    onError: u = () => "An error occurred."
    // prevent leaking server error details to the client by default
  } = {}) {
    const c = t != null ? l0({
      originalMessages: e,
      responseMessageId: t
    }) : void 0, f = {}, p = (g) => {
      var w, E;
      const T = f[g];
      return ((E = (w = this.tools) == null ? void 0 : w[T]) == null ? void 0 : E.type) === "dynamic" ? !0 : void 0;
    }, v = this.fullStream.pipeThrough(
      new TransformStream({
        transform: async (g, w) => {
          const E = r == null ? void 0 : r({ part: g }), T = g.type;
          switch (T) {
            case "text-start": {
              w.enqueue({
                type: "text-start",
                id: g.id,
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {}
              });
              break;
            }
            case "text-delta": {
              w.enqueue({
                type: "text-delta",
                id: g.id,
                delta: g.text,
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {}
              });
              break;
            }
            case "text-end": {
              w.enqueue({
                type: "text-end",
                id: g.id,
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {}
              });
              break;
            }
            case "reasoning-start": {
              w.enqueue({
                type: "reasoning-start",
                id: g.id,
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {}
              });
              break;
            }
            case "reasoning-delta": {
              a && w.enqueue({
                type: "reasoning-delta",
                id: g.id,
                delta: g.text,
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {}
              });
              break;
            }
            case "reasoning-end": {
              w.enqueue({
                type: "reasoning-end",
                id: g.id,
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {}
              });
              break;
            }
            case "file": {
              w.enqueue({
                type: "file",
                mediaType: g.file.mediaType,
                url: `data:${g.file.mediaType};base64,${g.file.base64}`
              });
              break;
            }
            case "source": {
              o && g.sourceType === "url" && w.enqueue({
                type: "source-url",
                sourceId: g.id,
                url: g.url,
                title: g.title,
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {}
              }), o && g.sourceType === "document" && w.enqueue({
                type: "source-document",
                sourceId: g.id,
                mediaType: g.mediaType,
                title: g.title,
                filename: g.filename,
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {}
              });
              break;
            }
            case "tool-input-start": {
              f[g.id] = g.toolName;
              const h = p(g.id);
              w.enqueue({
                type: "tool-input-start",
                toolCallId: g.id,
                toolName: g.toolName,
                ...g.providerExecuted != null ? { providerExecuted: g.providerExecuted } : {},
                ...h != null ? { dynamic: h } : {}
              });
              break;
            }
            case "tool-input-delta": {
              w.enqueue({
                type: "tool-input-delta",
                toolCallId: g.id,
                inputTextDelta: g.delta
              });
              break;
            }
            case "tool-call": {
              f[g.toolCallId] = g.toolName;
              const h = p(g.toolCallId);
              g.invalid ? w.enqueue({
                type: "tool-input-error",
                toolCallId: g.toolCallId,
                toolName: g.toolName,
                input: g.input,
                ...g.providerExecuted != null ? { providerExecuted: g.providerExecuted } : {},
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {},
                ...h != null ? { dynamic: h } : {},
                errorText: u(g.error)
              }) : w.enqueue({
                type: "tool-input-available",
                toolCallId: g.toolCallId,
                toolName: g.toolName,
                input: g.input,
                ...g.providerExecuted != null ? { providerExecuted: g.providerExecuted } : {},
                ...g.providerMetadata != null ? { providerMetadata: g.providerMetadata } : {},
                ...h != null ? { dynamic: h } : {}
              });
              break;
            }
            case "tool-result": {
              const h = p(g.toolCallId);
              w.enqueue({
                type: "tool-output-available",
                toolCallId: g.toolCallId,
                output: g.output,
                ...g.providerExecuted != null ? { providerExecuted: g.providerExecuted } : {},
                ...g.preliminary != null ? { preliminary: g.preliminary } : {},
                ...h != null ? { dynamic: h } : {}
              });
              break;
            }
            case "tool-error": {
              const h = p(g.toolCallId);
              w.enqueue({
                type: "tool-output-error",
                toolCallId: g.toolCallId,
                errorText: u(g.error),
                ...g.providerExecuted != null ? { providerExecuted: g.providerExecuted } : {},
                ...h != null ? { dynamic: h } : {}
              });
              break;
            }
            case "error": {
              w.enqueue({
                type: "error",
                errorText: u(g.error)
              });
              break;
            }
            case "start-step": {
              w.enqueue({ type: "start-step" });
              break;
            }
            case "finish-step": {
              w.enqueue({ type: "finish-step" });
              break;
            }
            case "start": {
              s && w.enqueue({
                type: "start",
                ...E != null ? { messageMetadata: E } : {},
                ...c != null ? { messageId: c } : {}
              });
              break;
            }
            case "finish": {
              i && w.enqueue({
                type: "finish",
                finishReason: g.finishReason,
                ...E != null ? { messageMetadata: E } : {}
              });
              break;
            }
            case "abort": {
              w.enqueue(g);
              break;
            }
            case "tool-input-end":
              break;
            case "raw":
              break;
            default: {
              const h = T;
              throw new Error(`Unknown chunk type: ${h}`);
            }
          }
          E != null && T !== "start" && T !== "finish" && w.enqueue({
            type: "message-metadata",
            messageMetadata: E
          });
        }
      })
    );
    return lr(
      f0({
        stream: v,
        messageId: c ?? (t == null ? void 0 : t()),
        originalMessages: e,
        onFinish: n,
        onError: u
      })
    );
  }
  pipeUIMessageStreamToResponse(e, {
    originalMessages: t,
    generateMessageId: n,
    onFinish: r,
    messageMetadata: a,
    sendReasoning: o,
    sendSources: s,
    sendFinish: i,
    sendStart: u,
    onError: c,
    ...f
  } = {}) {
    m0({
      response: e,
      stream: this.toUIMessageStream({
        originalMessages: t,
        generateMessageId: n,
        onFinish: r,
        messageMetadata: a,
        sendReasoning: o,
        sendSources: s,
        sendFinish: i,
        sendStart: u,
        onError: c
      }),
      ...f
    });
  }
  pipeTextStreamToResponse(e, t) {
    s0({
      response: e,
      textStream: this.textStream,
      ...t
    });
  }
  toUIMessageStreamResponse({
    originalMessages: e,
    generateMessageId: t,
    onFinish: n,
    messageMetadata: r,
    sendReasoning: a,
    sendSources: o,
    sendFinish: s,
    sendStart: i,
    onError: u,
    ...c
  } = {}) {
    return i0({
      stream: this.toUIMessageStream({
        originalMessages: e,
        generateMessageId: t,
        onFinish: n,
        messageMetadata: r,
        sendReasoning: a,
        sendSources: o,
        sendFinish: s,
        sendStart: i,
        onError: u
      }),
      ...c
    });
  }
  toTextStreamResponse(e) {
    return o0({
      textStream: this.textStream,
      ...e
    });
  }
};
function Cd(e, t) {
  const n = [];
  t != null && t.ignoreIncompleteToolCalls && (e = e.map((r) => ({
    ...r,
    parts: r.parts.filter(
      (a) => !la(a) || a.state !== "input-streaming" && a.state !== "input-available"
    )
  })));
  for (const r of e)
    switch (r.role) {
      case "system": {
        const a = r.parts.filter(
          (s) => s.type === "text"
        ), o = a.reduce((s, i) => i.providerMetadata != null ? { ...s, ...i.providerMetadata } : s, {});
        n.push({
          role: "system",
          content: a.map((s) => s.text).join(""),
          ...Object.keys(o).length > 0 ? { providerOptions: o } : {}
        });
        break;
      }
      case "user": {
        n.push({
          role: "user",
          content: r.parts.map((a) => {
            var o;
            if (Za(a))
              return {
                type: "text",
                text: a.text,
                ...a.providerMetadata != null ? { providerOptions: a.providerMetadata } : {}
              };
            if (Ua(a))
              return {
                type: "file",
                mediaType: a.mediaType,
                filename: a.filename,
                data: a.url,
                ...a.providerMetadata != null ? { providerOptions: a.providerMetadata } : {}
              };
            if (za(a))
              return (o = t == null ? void 0 : t.convertDataPart) == null ? void 0 : o.call(
                t,
                a
              );
          }).filter((a) => a != null)
        });
        break;
      }
      case "assistant": {
        if (r.parts != null) {
          let a = function() {
            var s, i, u;
            if (o.length === 0)
              return;
            const c = [];
            for (const p of o)
              if (Za(p))
                c.push({
                  type: "text",
                  text: p.text,
                  ...p.providerMetadata != null ? { providerOptions: p.providerMetadata } : {}
                });
              else if (Ua(p))
                c.push({
                  type: "file",
                  mediaType: p.mediaType,
                  filename: p.filename,
                  data: p.url
                });
              else if (cl(p))
                c.push({
                  type: "reasoning",
                  text: p.text,
                  providerOptions: p.providerMetadata
                });
              else if (Ho(p)) {
                const v = p.toolName;
                p.state !== "input-streaming" && c.push({
                  type: "tool-call",
                  toolCallId: p.toolCallId,
                  toolName: v,
                  input: p.input,
                  ...p.callProviderMetadata != null ? { providerOptions: p.callProviderMetadata } : {}
                });
              } else if (Ln(p)) {
                const v = ua(p);
                p.state !== "input-streaming" && (c.push({
                  type: "tool-call",
                  toolCallId: p.toolCallId,
                  toolName: v,
                  input: p.state === "output-error" ? (s = p.input) != null ? s : p.rawInput : p.input,
                  providerExecuted: p.providerExecuted,
                  ...p.callProviderMetadata != null ? { providerOptions: p.callProviderMetadata } : {}
                }), p.providerExecuted === !0 && (p.state === "output-available" || p.state === "output-error") && c.push({
                  type: "tool-result",
                  toolCallId: p.toolCallId,
                  toolName: v,
                  output: dr({
                    output: p.state === "output-error" ? p.errorText : p.output,
                    tool: (i = t == null ? void 0 : t.tools) == null ? void 0 : i[v],
                    errorMode: p.state === "output-error" ? "json" : "none"
                  }),
                  ...p.callProviderMetadata != null ? { providerOptions: p.callProviderMetadata } : {}
                }));
              } else if (za(p)) {
                const v = (u = t == null ? void 0 : t.convertDataPart) == null ? void 0 : u.call(
                  t,
                  p
                );
                v != null && c.push(v);
              } else {
                const v = p;
                throw new Error(`Unsupported part: ${v}`);
              }
            n.push({
              role: "assistant",
              content: c
            });
            const f = o.filter(
              (p) => Ln(p) && p.providerExecuted !== !0 || p.type === "dynamic-tool"
            );
            f.length > 0 && n.push({
              role: "tool",
              content: f.map((p) => {
                var v;
                switch (p.state) {
                  case "output-error":
                  case "output-available": {
                    const g = p0(p);
                    return {
                      type: "tool-result",
                      toolCallId: p.toolCallId,
                      toolName: g,
                      output: dr({
                        output: p.state === "output-error" ? p.errorText : p.output,
                        tool: (v = t == null ? void 0 : t.tools) == null ? void 0 : v[g],
                        errorMode: p.state === "output-error" ? "text" : "none"
                      }),
                      ...p.callProviderMetadata != null ? { providerOptions: p.callProviderMetadata } : {}
                    };
                  }
                  default:
                    return null;
                }
              }).filter(
                (p) => p != null
              )
            }), o = [];
          }, o = [];
          for (const s of r.parts)
            Za(s) || cl(s) || Ua(s) || la(s) || za(s) ? o.push(s) : s.type === "step-start" && a();
          a();
          break;
        }
        break;
      }
      default: {
        const a = r.role;
        throw new Tw({
          originalMessage: r,
          message: `Unsupported role: ${a}`
        });
      }
    }
  return n;
}
var x0 = class {
  constructor(e) {
    this.settings = e;
  }
  get tools() {
    return this.settings.tools;
  }
  async generate(e) {
    return t0({ ...this.settings, ...e });
  }
  stream(e) {
    return _0({ ...this.settings, ...e });
  }
  /**
   * Creates a response object that streams UI messages to the client.
   */
  respond(e) {
    return this.stream({
      prompt: Cd(e.messages)
    }).toUIMessageStreamResponse();
  }
};
function k0(e) {
  const t = e.filter(
    (n) => n.type === "reasoning"
  );
  return t.length === 0 ? void 0 : t.map((n) => n.text).join(`
`);
}
var I0 = {
  type: "no-schema",
  jsonSchema: void 0,
  async validatePartialResult({ value: e, textDelta: t }) {
    return { success: !0, value: { partial: e, textDelta: t } };
  },
  async validateFinalResult(e, t) {
    return e === void 0 ? {
      success: !1,
      error: new Nn({
        message: "No object generated: response did not match schema.",
        text: t.text,
        response: t.response,
        usage: t.usage,
        finishReason: t.finishReason
      })
    } : { success: !0, value: e };
  },
  createElementStream() {
    throw new lt({
      functionality: "element streams in no-schema mode"
    });
  }
}, T0 = (e) => ({
  type: "object",
  jsonSchema: e.jsonSchema,
  async validatePartialResult({ value: t, textDelta: n }) {
    return {
      success: !0,
      value: {
        // Note: currently no validation of partial results:
        partial: t,
        textDelta: n
      }
    };
  },
  async validateFinalResult(t) {
    return Dt({ value: t, schema: e });
  },
  createElementStream() {
    throw new lt({
      functionality: "element streams in object mode"
    });
  }
}), S0 = (e) => {
  const { $schema: t, ...n } = e.jsonSchema;
  return {
    type: "array",
    // wrap in object that contains array of elements, since most LLMs will not
    // be able to generate an array directly:
    // possible future optimization: use arrays directly when model supports grammar-guided generation
    jsonSchema: {
      $schema: "http://json-schema.org/draft-07/schema#",
      type: "object",
      properties: {
        elements: { type: "array", items: n }
      },
      required: ["elements"],
      additionalProperties: !1
    },
    async validatePartialResult({
      value: r,
      latestObject: a,
      isFirstDelta: o,
      isFinalDelta: s
    }) {
      var i;
      if (!Wr(r) || !Ms(r.elements))
        return {
          success: !1,
          error: new bt({
            value: r,
            cause: "value must be an object that contains an array of elements"
          })
        };
      const u = r.elements, c = [];
      for (let v = 0; v < u.length; v++) {
        const g = u[v], w = await Dt({ value: g, schema: e });
        if (!(v === u.length - 1 && !s)) {
          if (!w.success)
            return w;
          c.push(w.value);
        }
      }
      const f = (i = a == null ? void 0 : a.length) != null ? i : 0;
      let p = "";
      return o && (p += "["), f > 0 && (p += ","), p += c.slice(f).map((v) => JSON.stringify(v)).join(","), s && (p += "]"), {
        success: !0,
        value: {
          partial: c,
          textDelta: p
        }
      };
    },
    async validateFinalResult(r) {
      if (!Wr(r) || !Ms(r.elements))
        return {
          success: !1,
          error: new bt({
            value: r,
            cause: "value must be an object that contains an array of elements"
          })
        };
      const a = r.elements, o = [];
      for (const s of a) {
        const i = await Dt({ value: s, schema: e });
        if (!i.success)
          return i;
        o.push(i.value);
      }
      return { success: !0, value: o };
    },
    createElementStream(r) {
      let a = 0;
      return lr(
        r.pipeThrough(
          new TransformStream({
            transform(o, s) {
              switch (o.type) {
                case "object": {
                  const i = o.object;
                  for (; a < i.length; a++)
                    s.enqueue(i[a]);
                  break;
                }
                case "text-delta":
                case "finish":
                case "error":
                  break;
                default: {
                  const i = o;
                  throw new Error(
                    `Unsupported chunk type: ${i}`
                  );
                }
              }
            }
          })
        )
      );
    }
  };
}, E0 = (e) => ({
  type: "enum",
  // wrap in object that contains result, since most LLMs will not
  // be able to generate an enum value directly:
  // possible future optimization: use enums directly when model supports top-level enums
  jsonSchema: {
    $schema: "http://json-schema.org/draft-07/schema#",
    type: "object",
    properties: {
      result: { type: "string", enum: e }
    },
    required: ["result"],
    additionalProperties: !1
  },
  async validateFinalResult(t) {
    if (!Wr(t) || typeof t.result != "string")
      return {
        success: !1,
        error: new bt({
          value: t,
          cause: 'value must be an object that contains a string in the "result" property.'
        })
      };
    const n = t.result;
    return e.includes(n) ? { success: !0, value: n } : {
      success: !1,
      error: new bt({
        value: t,
        cause: "value must be a string in the enum"
      })
    };
  },
  async validatePartialResult({ value: t, textDelta: n }) {
    if (!Wr(t) || typeof t.result != "string")
      return {
        success: !1,
        error: new bt({
          value: t,
          cause: 'value must be an object that contains a string in the "result" property.'
        })
      };
    const r = t.result, a = e.filter(
      (o) => o.startsWith(r)
    );
    return t.result.length === 0 || a.length === 0 ? {
      success: !1,
      error: new bt({
        value: t,
        cause: "value must be a string in the enum"
      })
    } : {
      success: !0,
      value: {
        partial: a.length > 1 ? r : a[0],
        textDelta: n
      }
    };
  },
  createElementStream() {
    throw new lt({
      functionality: "element streams in enum mode"
    });
  }
});
function C0({
  output: e,
  schema: t,
  enumValues: n
}) {
  switch (e) {
    case "object":
      return T0(Wn(t));
    case "array":
      return S0(Wn(t));
    case "enum":
      return E0(n);
    case "no-schema":
      return I0;
    default: {
      const r = e;
      throw new Error(`Unsupported output: ${r}`);
    }
  }
}
async function pl(e, t, n) {
  const r = await bn({ text: e });
  if (!r.success)
    throw new Nn({
      message: "No object generated: could not parse the response.",
      cause: r.error,
      text: e,
      response: n.response,
      usage: n.usage,
      finishReason: n.finishReason
    });
  const a = await t.validateFinalResult(
    r.value,
    {
      text: e,
      response: n.response,
      usage: n.usage
    }
  );
  if (!a.success)
    throw new Nn({
      message: "No object generated: response did not match schema.",
      cause: a.error,
      text: e,
      response: n.response,
      usage: n.usage,
      finishReason: n.finishReason
    });
  return a.value;
}
async function A0(e, t, n, r) {
  try {
    return await pl(e, t, r);
  } catch (a) {
    if (n != null && Nn.isInstance(a) && (pr.isInstance(a.cause) || bt.isInstance(a.cause))) {
      const o = await n({
        text: e,
        error: a.cause
      });
      if (o === null)
        throw a;
      return await pl(
        o,
        t,
        r
      );
    }
    throw a;
  }
}
function O0({
  output: e,
  schema: t,
  schemaName: n,
  schemaDescription: r,
  enumValues: a
}) {
  if (e != null && e !== "object" && e !== "array" && e !== "enum" && e !== "no-schema")
    throw new Le({
      parameter: "output",
      value: e,
      message: "Invalid output type."
    });
  if (e === "no-schema") {
    if (t != null)
      throw new Le({
        parameter: "schema",
        value: t,
        message: "Schema is not supported for no-schema output."
      });
    if (r != null)
      throw new Le({
        parameter: "schemaDescription",
        value: r,
        message: "Schema description is not supported for no-schema output."
      });
    if (n != null)
      throw new Le({
        parameter: "schemaName",
        value: n,
        message: "Schema name is not supported for no-schema output."
      });
    if (a != null)
      throw new Le({
        parameter: "enumValues",
        value: a,
        message: "Enum values are not supported for no-schema output."
      });
  }
  if (e === "object") {
    if (t == null)
      throw new Le({
        parameter: "schema",
        value: t,
        message: "Schema is required for object output."
      });
    if (a != null)
      throw new Le({
        parameter: "enumValues",
        value: a,
        message: "Enum values are not supported for object output."
      });
  }
  if (e === "array") {
    if (t == null)
      throw new Le({
        parameter: "schema",
        value: t,
        message: "Element schema is required for array output."
      });
    if (a != null)
      throw new Le({
        parameter: "enumValues",
        value: a,
        message: "Enum values are not supported for array output."
      });
  }
  if (e === "enum") {
    if (t != null)
      throw new Le({
        parameter: "schema",
        value: t,
        message: "Schema is not supported for enum output."
      });
    if (r != null)
      throw new Le({
        parameter: "schemaDescription",
        value: r,
        message: "Schema description is not supported for enum output."
      });
    if (n != null)
      throw new Le({
        parameter: "schemaName",
        value: n,
        message: "Schema name is not supported for enum output."
      });
    if (a == null)
      throw new Le({
        parameter: "enumValues",
        value: a,
        message: "Enum values are required for enum output."
      });
    for (const o of a)
      if (typeof o != "string")
        throw new Le({
          parameter: "enumValues",
          value: o,
          message: "Enum values must be strings."
        });
  }
}
var R0 = Sr({ prefix: "aiobj", size: 24 });
async function M0(e) {
  const {
    model: t,
    output: n = "object",
    system: r,
    prompt: a,
    messages: o,
    allowSystemInMessages: s,
    maxRetries: i,
    abortSignal: u,
    headers: c,
    experimental_repairText: f,
    experimental_telemetry: p,
    experimental_download: v,
    providerOptions: g,
    _internal: {
      generateId: w = R0,
      currentDate: E = () => /* @__PURE__ */ new Date()
    } = {},
    ...T
  } = e, h = _r(t), b = "enum" in e ? e.enum : void 0, {
    schema: k,
    schemaDescription: x,
    schemaName: I
  } = "schema" in e ? e : {};
  O0({
    output: n,
    schema: k,
    schemaName: I,
    schemaDescription: x,
    enumValues: b
  });
  const { maxRetries: C, retry: y } = Bo({
    maxRetries: i,
    abortSignal: u
  }), O = C0({
    output: n,
    schema: k,
    enumValues: b
  }), N = br(T), z = kn(
    c ?? {},
    `ai/${jo}`
  ), Z = qo({
    model: h,
    telemetry: p,
    headers: z,
    settings: { ...N, maxRetries: C }
  }), te = Lo(p);
  try {
    return await xn({
      name: "ai.generateObject",
      attributes: ft({
        telemetry: p,
        attributes: {
          ...wn({
            operationId: "ai.generateObject",
            telemetry: p
          }),
          ...Z,
          // specific settings that only make sense on the outer level:
          "ai.prompt": {
            input: () => JSON.stringify({ system: r, prompt: a, messages: o })
          },
          "ai.schema": O.jsonSchema != null ? { input: () => JSON.stringify(O.jsonSchema) } : void 0,
          "ai.schema.name": I,
          "ai.schema.description": x,
          "ai.settings.output": O.type
        }
      }),
      tracer: te,
      fn: async (P) => {
        var U;
        let B, ke, ee, Ie, _e, Ce, ne, ge;
        const me = await Zo({
          system: r,
          prompt: a,
          messages: o,
          allowSystemInMessages: s
        }), xe = await zo({
          prompt: me,
          supportedUrls: await h.supportedUrls,
          download: v
        }), R = await y(
          () => xn({
            name: "ai.generateObject.doGenerate",
            attributes: ft({
              telemetry: p,
              attributes: {
                ...wn({
                  operationId: "ai.generateObject.doGenerate",
                  telemetry: p
                }),
                ...Z,
                "ai.prompt.messages": {
                  input: () => Fo(xe)
                },
                // standardized gen-ai llm span attributes:
                "gen_ai.system": h.provider,
                "gen_ai.request.model": h.modelId,
                "gen_ai.request.frequency_penalty": N.frequencyPenalty,
                "gen_ai.request.max_tokens": N.maxOutputTokens,
                "gen_ai.request.presence_penalty": N.presencePenalty,
                "gen_ai.request.temperature": N.temperature,
                "gen_ai.request.top_k": N.topK,
                "gen_ai.request.top_p": N.topP
              }
            }),
            tracer: te,
            fn: async (A) => {
              var W, ae, S, ie, Ze, ct, Ne, ye;
              const le = await h.doGenerate({
                responseFormat: {
                  type: "json",
                  schema: O.jsonSchema,
                  name: I,
                  description: x
                },
                ...br(T),
                prompt: xe,
                providerOptions: g,
                abortSignal: u,
                headers: z
              }), Re = {
                id: (ae = (W = le.response) == null ? void 0 : W.id) != null ? ae : w(),
                timestamp: (ie = (S = le.response) == null ? void 0 : S.timestamp) != null ? ie : E(),
                modelId: (ct = (Ze = le.response) == null ? void 0 : Ze.modelId) != null ? ct : h.modelId,
                headers: (Ne = le.response) == null ? void 0 : Ne.headers,
                body: (ye = le.response) == null ? void 0 : ye.body
              }, D = uo(le.content), j = k0(le.content);
              if (D === void 0)
                throw new Nn({
                  message: "No object generated: the model did not return a response.",
                  response: Re,
                  usage: le.usage,
                  finishReason: le.finishReason
                });
              return A.setAttributes(
                ft({
                  telemetry: p,
                  attributes: {
                    "ai.response.finishReason": le.finishReason,
                    "ai.response.object": { output: () => D },
                    "ai.response.id": Re.id,
                    "ai.response.model": Re.modelId,
                    "ai.response.timestamp": Re.timestamp.toISOString(),
                    "ai.response.providerMetadata": JSON.stringify(
                      le.providerMetadata
                    ),
                    // TODO rename telemetry attributes to inputTokens and outputTokens
                    "ai.usage.promptTokens": le.usage.inputTokens,
                    "ai.usage.completionTokens": le.usage.outputTokens,
                    // standardized gen-ai llm span attributes:
                    "gen_ai.response.finish_reasons": [le.finishReason],
                    "gen_ai.response.id": Re.id,
                    "gen_ai.response.model": Re.modelId,
                    "gen_ai.usage.input_tokens": le.usage.inputTokens,
                    "gen_ai.usage.output_tokens": le.usage.outputTokens
                  }
                })
              ), {
                ...le,
                objectText: D,
                reasoning: j,
                responseData: Re
              };
            }
          })
        );
        B = R.objectText, ke = R.finishReason, ee = R.usage, Ie = R.warnings, ne = R.providerMetadata, Ce = (U = R.request) != null ? U : {}, _e = R.responseData, ge = R.reasoning, Do(Ie);
        const re = await A0(
          B,
          O,
          f,
          {
            response: _e,
            usage: ee,
            finishReason: ke
          }
        );
        return P.setAttributes(
          ft({
            telemetry: p,
            attributes: {
              "ai.response.finishReason": ke,
              "ai.response.object": {
                output: () => JSON.stringify(re)
              },
              "ai.response.providerMetadata": JSON.stringify(
                ne
              ),
              // TODO rename telemetry attributes to inputTokens and outputTokens
              "ai.usage.promptTokens": ee.inputTokens,
              "ai.usage.completionTokens": ee.outputTokens
            }
          })
        ), new N0({
          object: re,
          reasoning: ge,
          finishReason: ke,
          usage: ee,
          warnings: Ie,
          request: Ce,
          response: _e,
          providerMetadata: ne
        });
      }
    });
  } catch (P) {
    throw Uo(P);
  }
}
var N0 = class {
  constructor(e) {
    this.object = e.object, this.finishReason = e.finishReason, this.usage = e.usage, this.warnings = e.warnings, this.providerMetadata = e.providerMetadata, this.response = e.response, this.request = e.request, this.reasoning = e.reasoning;
  }
  toJsonResponse(e) {
    var t;
    return new Response(JSON.stringify(this.object), {
      status: (t = e == null ? void 0 : e.status) != null ? t : 200,
      headers: Or(e == null ? void 0 : e.headers, {
        "content-type": "application/json; charset=utf-8"
      })
    });
  }
}, $0 = class {
  constructor() {
    this.queue = [], this.isProcessing = !1;
  }
  async processQueue() {
    if (!this.isProcessing) {
      for (this.isProcessing = !0; this.queue.length > 0; )
        await this.queue[0](), this.queue.shift();
      this.isProcessing = !1;
    }
  }
  async run(e) {
    return new Promise((t, n) => {
      this.queue.push(async () => {
        try {
          await e(), t();
        } catch (r) {
          n(r);
        }
      }), this.processQueue();
    });
  }
};
Sr({ prefix: "aiobj", size: 24 });
var P0 = {};
uw(P0, {
  object: () => j0,
  text: () => D0
});
var D0 = () => ({
  type: "text",
  responseFormat: { type: "text" },
  async parsePartial({ text: e }) {
    return { partial: e };
  },
  async parseOutput({ text: e }) {
    return e;
  }
}), j0 = ({
  schema: e
}) => {
  const t = Wn(e);
  return {
    type: "object",
    responseFormat: {
      type: "json",
      schema: t.jsonSchema
    },
    async parsePartial({ text: n }) {
      const r = await Id(n);
      switch (r.state) {
        case "failed-parse":
        case "undefined-input":
          return;
        case "repaired-parse":
        case "successful-parse":
          return {
            // Note: currently no validation of partial results:
            partial: r.value
          };
        default: {
          const a = r.state;
          throw new Error(`Unsupported parse state: ${a}`);
        }
      }
    },
    async parseOutput({ text: n }, r) {
      const a = await bn({ text: n });
      if (!a.success)
        throw new Nn({
          message: "No object generated: could not parse the response.",
          cause: a.error,
          text: n,
          response: r.response,
          usage: r.usage,
          finishReason: r.finishReason
        });
      const o = await Dt({
        value: a.value,
        schema: t
      });
      if (!o.success)
        throw new Nn({
          message: "No object generated: response did not match schema.",
          cause: o.error,
          text: n,
          response: r.response,
          usage: r.usage,
          finishReason: r.finishReason
        });
      return o.value;
    }
  };
};
async function z0(e) {
  if (e == null)
    return [];
  if (!globalThis.FileList || !(e instanceof globalThis.FileList))
    throw new Error("FileList is not supported in the current environment");
  return Promise.all(
    Array.from(e).map(async (t) => {
      const { name: n, type: r } = t, a = await new Promise((o, s) => {
        const i = new FileReader();
        i.onload = (u) => {
          var c;
          o((c = u.target) == null ? void 0 : c.result);
        }, i.onerror = (u) => s(u), i.readAsDataURL(t);
      });
      return {
        type: "file",
        mediaType: r,
        filename: n,
        url: a
      };
    })
  );
}
var Z0 = class {
  constructor({
    api: e = "/api/chat",
    credentials: t,
    headers: n,
    body: r,
    fetch: a,
    prepareSendMessagesRequest: o,
    prepareReconnectToStreamRequest: s
  }) {
    this.api = e, this.credentials = t, this.headers = n, this.body = r, this.fetch = a, this.prepareSendMessagesRequest = o, this.prepareReconnectToStreamRequest = s;
  }
  async sendMessages({
    abortSignal: e,
    ...t
  }) {
    var n, r, a, o, s;
    const i = await et(this.body), u = await et(this.headers), c = await et(this.credentials), f = {
      ...Tn(u),
      ...Tn(t.headers)
    }, p = await ((n = this.prepareSendMessagesRequest) == null ? void 0 : n.call(this, {
      api: this.api,
      id: t.chatId,
      messages: t.messages,
      body: { ...i, ...t.body },
      headers: f,
      credentials: c,
      requestMetadata: t.metadata,
      trigger: t.trigger,
      messageId: t.messageId
    })), v = (r = p == null ? void 0 : p.api) != null ? r : this.api, g = (p == null ? void 0 : p.headers) !== void 0 ? Tn(p.headers) : f, w = (p == null ? void 0 : p.body) !== void 0 ? p.body : {
      ...i,
      ...t.body,
      id: t.chatId,
      messages: t.messages,
      trigger: t.trigger,
      messageId: t.messageId
    }, E = (a = p == null ? void 0 : p.credentials) != null ? a : c, h = await ((o = this.fetch) != null ? o : globalThis.fetch)(v, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...g
      },
      body: JSON.stringify(w),
      credentials: E,
      signal: e
    });
    if (!h.ok)
      throw new Error(
        (s = await h.text()) != null ? s : "Failed to fetch the chat response."
      );
    if (!h.body)
      throw new Error("The response body is empty.");
    return this.processResponseStream(h.body);
  }
  async reconnectToStream(e) {
    var t, n, r, a, o;
    const s = await et(this.body), i = await et(this.headers), u = await et(this.credentials), c = {
      ...Tn(i),
      ...Tn(e.headers)
    }, f = await ((t = this.prepareReconnectToStreamRequest) == null ? void 0 : t.call(this, {
      api: this.api,
      id: e.chatId,
      body: { ...s, ...e.body },
      headers: c,
      credentials: u,
      requestMetadata: e.metadata
    })), p = (n = f == null ? void 0 : f.api) != null ? n : `${this.api}/${e.chatId}/stream`, v = (f == null ? void 0 : f.headers) !== void 0 ? Tn(f.headers) : c, g = (r = f == null ? void 0 : f.credentials) != null ? r : u, E = await ((a = this.fetch) != null ? a : globalThis.fetch)(p, {
      method: "GET",
      headers: v,
      credentials: g
    });
    if (E.status === 204)
      return null;
    if (!E.ok)
      throw new Error(
        (o = await E.text()) != null ? o : "Failed to fetch the chat response."
      );
    if (!E.body)
      throw new Error("The response body is empty.");
    return this.processResponseStream(E.body);
  }
}, U0 = class extends Z0 {
  constructor(e = {}) {
    super(e);
  }
  processResponseStream(e) {
    return nc({
      stream: e,
      schema: u0
    }).pipeThrough(
      new TransformStream({
        async transform(t, n) {
          if (!t.success)
            throw t.error;
          n.enqueue(t.value);
        }
      })
    );
  }
}, q0 = class {
  constructor({
    generateId: e = it,
    id: t = e(),
    transport: n = new U0(),
    messageMetadataSchema: r,
    dataPartSchemas: a,
    state: o,
    onError: s,
    onToolCall: i,
    onFinish: u,
    onData: c,
    sendAutomaticallyWhen: f
  }) {
    this.activeResponse = void 0, this.jobExecutor = new $0(), this.sendMessage = async (p, v) => {
      var g, w, E, T;
      if (p == null) {
        await this.makeRequest({
          trigger: "submit-message",
          messageId: (g = this.lastMessage) == null ? void 0 : g.id,
          ...v
        });
        return;
      }
      let h;
      if ("text" in p || "files" in p ? h = {
        parts: [
          ...Array.isArray(p.files) ? p.files : await z0(p.files),
          ..."text" in p && p.text != null ? [{ type: "text", text: p.text }] : []
        ]
      } : h = p, p.messageId != null) {
        const b = this.state.messages.findIndex(
          (k) => k.id === p.messageId
        );
        if (b === -1)
          throw new Error(`message with id ${p.messageId} not found`);
        if (this.state.messages[b].role !== "user")
          throw new Error(
            `message with id ${p.messageId} is not a user message`
          );
        this.state.messages = this.state.messages.slice(0, b + 1), this.state.replaceMessage(b, {
          ...h,
          id: p.messageId,
          role: (w = h.role) != null ? w : "user",
          metadata: p.metadata
        });
      } else
        this.state.pushMessage({
          ...h,
          id: (E = h.id) != null ? E : this.generateId(),
          role: (T = h.role) != null ? T : "user",
          metadata: p.metadata
        });
      await this.makeRequest({
        trigger: "submit-message",
        messageId: p.messageId,
        ...v
      });
    }, this.regenerate = async ({
      messageId: p,
      ...v
    } = {}) => {
      const g = p == null ? this.state.messages.length - 1 : this.state.messages.findIndex((w) => w.id === p);
      if (g === -1)
        throw new Error(`message ${p} not found`);
      this.state.messages = this.state.messages.slice(
        0,
        // if the message is a user message, we need to include it in the request:
        this.messages[g].role === "assistant" ? g : g + 1
      ), await this.makeRequest({
        trigger: "regenerate-message",
        messageId: p,
        ...v
      });
    }, this.resumeStream = async (p = {}) => {
      await this.makeRequest({ trigger: "resume-stream", ...p });
    }, this.clearError = () => {
      this.status === "error" && (this.state.error = void 0, this.setStatus({ status: "ready" }));
    }, this.addToolOutput = async ({
      state: p = "output-available",
      tool: v,
      toolCallId: g,
      output: w,
      errorText: E
    }) => this.jobExecutor.run(async () => {
      var T, h;
      const b = this.state.messages, k = b[b.length - 1];
      this.state.replaceMessage(b.length - 1, {
        ...k,
        parts: k.parts.map(
          (x) => la(x) && x.toolCallId === g ? { ...x, state: p, output: w, errorText: E } : x
        )
      }), this.activeResponse && (this.activeResponse.state.message.parts = this.activeResponse.state.message.parts.map(
        (x) => la(x) && x.toolCallId === g ? {
          ...x,
          state: p,
          output: w,
          errorText: E
        } : x
      )), this.status !== "streaming" && this.status !== "submitted" && ((T = this.sendAutomaticallyWhen) != null && T.call(this, { messages: this.state.messages })) && this.makeRequest({
        trigger: "submit-message",
        messageId: (h = this.lastMessage) == null ? void 0 : h.id
      });
    }), this.addToolResult = this.addToolOutput, this.stop = async () => {
      var p;
      this.status !== "streaming" && this.status !== "submitted" || (p = this.activeResponse) != null && p.abortController && this.activeResponse.abortController.abort();
    }, this.id = t, this.transport = n, this.generateId = e, this.messageMetadataSchema = r, this.dataPartSchemas = a, this.state = o, this.onError = s, this.onToolCall = i, this.onFinish = u, this.onData = c, this.sendAutomaticallyWhen = f;
  }
  /**
   * Hook status:
   *
   * - `submitted`: The message has been sent to the API and we're awaiting the start of the response stream.
   * - `streaming`: The response is actively streaming in from the API, receiving chunks of data.
   * - `ready`: The full response has been received and processed; a new user message can be submitted.
   * - `error`: An error occurred during the API request, preventing successful completion.
   */
  get status() {
    return this.state.status;
  }
  setStatus({
    status: e,
    error: t
  }) {
    this.status !== e && (this.state.status = e, this.state.error = t);
  }
  get error() {
    return this.state.error;
  }
  get messages() {
    return this.state.messages;
  }
  get lastMessage() {
    return this.state.messages[this.state.messages.length - 1];
  }
  set messages(e) {
    this.state.messages = e;
  }
  async makeRequest({
    trigger: e,
    metadata: t,
    headers: n,
    body: r,
    messageId: a
  }) {
    var o, s, i, u;
    this.setStatus({ status: "submitted", error: void 0 });
    const c = this.lastMessage;
    let f = !1, p = !1, v = !1;
    try {
      const g = {
        state: Td({
          lastMessage: this.state.snapshot(c),
          messageId: this.generateId()
        }),
        abortController: new AbortController()
      };
      g.abortController.signal.addEventListener("abort", () => {
        f = !0;
      }), this.activeResponse = g;
      let w;
      if (e === "resume-stream") {
        const T = await this.transport.reconnectToStream({
          chatId: this.id,
          metadata: t,
          headers: n,
          body: r
        });
        if (T == null) {
          this.setStatus({ status: "ready" });
          return;
        }
        w = T;
      } else
        w = await this.transport.sendMessages({
          chatId: this.id,
          messages: this.state.messages,
          abortSignal: g.abortController.signal,
          metadata: t,
          headers: n,
          body: r,
          trigger: e,
          messageId: a
        });
      const E = (T) => (
        // serialize the job execution to avoid race conditions:
        this.jobExecutor.run(
          () => T({
            state: g.state,
            write: () => {
              var h;
              this.setStatus({ status: "streaming" }), g.state.message.id === ((h = this.lastMessage) == null ? void 0 : h.id) ? this.state.replaceMessage(
                this.state.messages.length - 1,
                g.state.message
              ) : this.state.pushMessage(g.state.message);
            }
          })
        )
      );
      await Ed({
        stream: Sd({
          stream: w,
          onToolCall: this.onToolCall,
          onData: this.onData,
          messageMetadataSchema: this.messageMetadataSchema,
          dataPartSchemas: this.dataPartSchemas,
          runUpdateMessageJob: E,
          onError: (T) => {
            throw T;
          }
        }),
        onError: (T) => {
          throw T;
        }
      }), this.setStatus({ status: "ready" });
    } catch (g) {
      if (f || g.name === "AbortError")
        return f = !0, this.setStatus({ status: "ready" }), null;
      v = !0, g instanceof TypeError && (g.message.toLowerCase().includes("fetch") || g.message.toLowerCase().includes("network")) && (p = !0), this.onError && g instanceof Error && this.onError(g), this.setStatus({ status: "error", error: g });
    } finally {
      try {
        (s = this.onFinish) == null || s.call(this, {
          message: this.activeResponse.state.message,
          messages: this.state.messages,
          isAbort: f,
          isDisconnect: p,
          isError: v,
          finishReason: (o = this.activeResponse) == null ? void 0 : o.state.finishReason
        });
      } catch (g) {
        console.error(g);
      }
      this.activeResponse = void 0;
    }
    (i = this.sendAutomaticallyWhen) != null && i.call(this, { messages: this.state.messages }) && !v && await this.makeRequest({
      trigger: "submit-message",
      messageId: (u = this.lastMessage) == null ? void 0 : u.id,
      metadata: t,
      headers: n,
      body: r
    });
  }
}, L0 = Ge(
  () => G(
    $(
      d({
        id: l(),
        role: se(["system", "user", "assistant"]),
        metadata: be().optional(),
        parts: $(
          fe([
            d({
              type: m("text"),
              text: l(),
              state: se(["streaming", "done"]).optional(),
              providerMetadata: Ee.optional()
            }),
            d({
              type: m("reasoning"),
              text: l(),
              state: se(["streaming", "done"]).optional(),
              providerMetadata: Ee.optional()
            }),
            d({
              type: m("source-url"),
              sourceId: l(),
              url: l(),
              title: l().optional(),
              providerMetadata: Ee.optional()
            }),
            d({
              type: m("source-document"),
              sourceId: l(),
              mediaType: l(),
              title: l(),
              filename: l().optional(),
              providerMetadata: Ee.optional()
            }),
            d({
              type: m("file"),
              mediaType: l(),
              filename: l().optional(),
              url: l(),
              providerMetadata: Ee.optional()
            }),
            d({
              type: m("step-start")
            }),
            d({
              type: l().startsWith("data-"),
              id: l().optional(),
              data: be()
            }),
            d({
              type: m("dynamic-tool"),
              toolName: l(),
              toolCallId: l(),
              state: m("input-streaming"),
              input: be().optional(),
              providerExecuted: Q().optional(),
              output: Ve().optional(),
              errorText: Ve().optional()
            }),
            d({
              type: m("dynamic-tool"),
              toolName: l(),
              toolCallId: l(),
              state: m("input-available"),
              input: be(),
              providerExecuted: Q().optional(),
              output: Ve().optional(),
              errorText: Ve().optional(),
              callProviderMetadata: Ee.optional()
            }),
            d({
              type: m("dynamic-tool"),
              toolName: l(),
              toolCallId: l(),
              state: m("output-available"),
              input: be(),
              providerExecuted: Q().optional(),
              output: be(),
              errorText: Ve().optional(),
              callProviderMetadata: Ee.optional(),
              preliminary: Q().optional()
            }),
            d({
              type: m("dynamic-tool"),
              toolName: l(),
              toolCallId: l(),
              state: m("output-error"),
              input: be(),
              providerExecuted: Q().optional(),
              output: Ve().optional(),
              errorText: l(),
              callProviderMetadata: Ee.optional()
            }),
            d({
              type: l().startsWith("tool-"),
              toolCallId: l(),
              state: m("input-streaming"),
              providerExecuted: Q().optional(),
              input: be().optional(),
              output: Ve().optional(),
              errorText: Ve().optional(),
              approval: Ve().optional()
            }),
            d({
              type: l().startsWith("tool-"),
              toolCallId: l(),
              state: m("input-available"),
              providerExecuted: Q().optional(),
              input: be(),
              output: Ve().optional(),
              errorText: Ve().optional(),
              callProviderMetadata: Ee.optional(),
              approval: Ve().optional()
            }),
            d({
              type: l().startsWith("tool-"),
              toolCallId: l(),
              state: m("approval-requested"),
              input: be(),
              providerExecuted: Q().optional(),
              output: Ve().optional(),
              errorText: Ve().optional(),
              callProviderMetadata: Ee.optional(),
              approval: d({
                id: l(),
                approved: Ve().optional(),
                reason: Ve().optional()
              })
            }),
            d({
              type: l().startsWith("tool-"),
              toolCallId: l(),
              state: m("approval-responded"),
              input: be(),
              providerExecuted: Q().optional(),
              output: Ve().optional(),
              errorText: Ve().optional(),
              callProviderMetadata: Ee.optional(),
              approval: d({
                id: l(),
                approved: Q(),
                reason: l().optional()
              })
            }),
            d({
              type: l().startsWith("tool-"),
              toolCallId: l(),
              state: m("output-available"),
              providerExecuted: Q().optional(),
              input: be(),
              output: be(),
              errorText: Ve().optional(),
              callProviderMetadata: Ee.optional(),
              preliminary: Q().optional(),
              approval: d({
                id: l(),
                approved: m(!0),
                reason: l().optional()
              }).optional()
            }),
            d({
              type: l().startsWith("tool-"),
              toolCallId: l(),
              state: m("output-error"),
              providerExecuted: Q().optional(),
              input: be(),
              output: Ve().optional(),
              errorText: l(),
              callProviderMetadata: Ee.optional(),
              approval: d({
                id: l(),
                approved: m(!0),
                reason: l().optional()
              }).optional()
            }),
            d({
              type: l().startsWith("tool-"),
              toolCallId: l(),
              state: m("output-denied"),
              providerExecuted: Q().optional(),
              input: be(),
              output: Ve().optional(),
              errorText: Ve().optional(),
              callProviderMetadata: Ee.optional(),
              approval: d({
                id: l(),
                approved: m(!1),
                reason: l().optional()
              })
            })
          ])
        ).nonempty("Message must contain at least one part")
      })
    ).nonempty("Messages array must not be empty")
  )
);
async function V0({
  messages: e,
  metadataSchema: t,
  dataSchemas: n,
  tools: r
}) {
  try {
    if (e == null)
      return {
        success: !1,
        error: new Le({
          parameter: "messages",
          value: e,
          message: "messages parameter must be provided"
        })
      };
    const a = await Ke({
      value: e,
      schema: L0
    });
    if (t)
      for (const o of a)
        await Ke({
          value: o.metadata,
          schema: t
        });
    if (n)
      for (const o of a) {
        const s = o.parts.filter(
          (i) => i.type.startsWith("data-")
        );
        for (const i of s) {
          const u = i.type.slice(5), c = n[u];
          if (!c)
            return {
              success: !1,
              error: new bt({
                value: i.data,
                cause: `No data schema found for data part ${u}`
              })
            };
          await Ke({
            value: i.data,
            schema: c
          });
        }
      }
    if (r)
      for (const o of a) {
        const s = o.parts.filter(
          (i) => i.type.startsWith("tool-")
        );
        for (const i of s) {
          const u = i.type.slice(5), c = r[u];
          if (!c)
            return {
              success: !1,
              error: new bt({
                value: i.input,
                cause: `No tool schema found for tool part ${u}`
              })
            };
          (i.state === "input-available" || i.state === "output-available" || i.state === "output-error") && await Ke({
            value: i.input,
            schema: c.inputSchema
          }), i.state === "output-available" && c.outputSchema && await Ke({
            value: i.output,
            schema: c.outputSchema
          });
        }
      }
    return {
      success: !0,
      data: a
    };
  } catch (a) {
    return {
      success: !1,
      error: a
    };
  }
}
async function F0({
  messages: e,
  metadataSchema: t,
  dataSchemas: n,
  tools: r
}) {
  const a = await V0({
    messages: e,
    metadataSchema: t,
    dataSchemas: n,
    tools: r
  });
  if (!a.success)
    throw a.error;
  return a.data;
}
function qa(e) {
  if (!e || typeof e != "object") return;
  const t = e, n = t.error;
  if (n && typeof n == "object") {
    const r = n.message;
    if (typeof r == "string" && r.trim())
      return r.trim();
  }
  for (const r of ["message", "detail", "error"]) {
    const a = t[r];
    if (typeof a == "string" && a.trim())
      return a.trim();
  }
}
function Wo(e) {
  var o;
  if (tt.isInstance(e)) {
    const s = qa(e.responseBody);
    if (s) return s;
  }
  const t = e.responseBody, n = qa(t);
  if (n) return n;
  const r = (o = e.message) == null ? void 0 : o.trim();
  if (!r) return "Unknown error";
  const a = r.match(/\{[\s\S]*\}/);
  if (a)
    try {
      const s = JSON.parse(a[0]), i = qa(s);
      if (i) return i;
    } catch {
    }
  return r;
}
var B0 = class {
  constructor(e) {
    this.statusRef = _t("ready"), this.errorRef = _t(void 0), this.pushMessage = (t) => {
      this.messagesRef.value = [...this.messagesRef.value, t];
    }, this.popMessage = () => {
      this.messagesRef.value = this.messagesRef.value.slice(0, -1);
    }, this.replaceMessage = (t, n) => {
      this.messagesRef.value[t] = { ...n };
    }, this.snapshot = (t) => t, this.messagesRef = _t(e ?? []);
  }
  get messages() {
    return this.messagesRef.value;
  }
  set messages(e) {
    this.messagesRef.value = e;
  }
  get status() {
    return this.statusRef.value;
  }
  set status(e) {
    this.statusRef.value = e;
  }
  get error() {
    return this.errorRef.value;
  }
  set error(e) {
    this.errorRef.value = e;
  }
}, G0 = class extends q0 {
  constructor({ messages: e, ...t }) {
    super({
      ...t,
      state: new B0(e)
    });
  }
};
function st(e = !1) {
  var t;
  try {
    const n = (t = We.instance) == null ? void 0 : t.curDocument;
    return n != null && n.database ? e && n.openMode !== Kd.Write ? {
      success: !1,
      message: "The drawing is open in read-only mode.",
      error: "read_only"
    } : void 0 : {
      success: !1,
      message: "No drawing is available. Open or create a drawing first.",
      error: "no_document"
    };
  } catch {
    return {
      success: !1,
      message: "No drawing is available. Open or create a drawing first.",
      error: "no_document"
    };
  }
}
function H0() {
  var t;
  const e = st(!1);
  if (e)
    return e;
  try {
    return (t = We.instance.context) != null && t.view ? void 0 : {
      success: !1,
      message: "Drawing view is not available.",
      error: "no_view"
    };
  } catch {
    return {
      success: !1,
      message: "Drawing view is not available.",
      error: "no_view"
    };
  }
}
function W0() {
  const e = We.instance.curDocument, t = e.database, n = e.layerStore.getLayers().map((a) => a.name), r = t.extents;
  return {
    currentLayer: e.layerStore.getCurrentLayerName(),
    layers: n,
    insunits: t.insunits,
    extents: {
      min: { x: r.min.x, y: r.min.y, z: r.min.z },
      max: { x: r.max.x, y: r.max.y, z: r.max.z },
      isEmpty: r.isEmpty()
    },
    documentTitle: e.docTitle
  };
}
function Ft(e, t = 0) {
  return new Va(e.x, e.y, t);
}
function Mt(e, t) {
  t && (e.layer = t);
}
const J0 = { x: 0, y: 0, z: 1 };
function Fr(e) {
  return e * Math.PI / 180;
}
function fl(e, t) {
  const n = new Va(t.x, t.y, 0).sub(
    new Va(e.x, e.y, 0)
  );
  if (yp.isPositive(n.length()))
    return n.normalize();
}
function K0(e) {
  const t = new hp();
  for (let n = 0; n < e.length; n++) {
    const r = e[n], a = e[(n + 1) % e.length];
    t.add(
      new gp(
        new Sn(r.x, r.y),
        new Sn(a.x, a.y)
      )
    );
  }
  return t;
}
function Nt(e) {
  if (!e)
    return;
  if (!We.instance.curDocument.layerStore.getLayers().map((n) => n.name).includes(e))
    return {
      success: !1,
      message: `Layer not found: ${e}`,
      error: "layer_not_found"
    };
}
function gt(e, t) {
  const n = We.instance.curDocument.database;
  let r;
  return Yd(n, e, () => {
    r = t();
  }), r;
}
class Y0 {
  /**
   * Returns a snapshot of the active drawing for the `get_drawing_context` tool.
   *
   * @returns Layer list, units, and extents.
   */
  getDrawingContext() {
    const t = st(!1);
    if (t)
      return t;
    try {
      return W0();
    } catch (n) {
      return {
        success: !1,
        message: "Failed to read drawing context",
        error: n instanceof Error ? n.message : String(n)
      };
    }
  }
  /**
   * Creates a line entity between two WCS points.
   *
   * @param input - Start and end points and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawLine(t) {
    const n = st(!0);
    if (n)
      return n;
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_line", () => {
        const o = We.instance.curDocument.database, s = new np(Ft(t.start), Ft(t.end));
        Mt(s, t.layer), o.tables.blockTable.modelSpace.appendEntity(s), a.push(s.objectId);
      }), {
        success: !0,
        message: "Line created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw line",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Creates a circle by center and radius.
   *
   * @param input - Center, radius, and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawCircle(t) {
    const n = st(!0);
    if (n)
      return n;
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_circle", () => {
        const o = We.instance.curDocument.database, s = new rp(Ft(t.center), t.radius);
        Mt(s, t.layer), o.tables.blockTable.modelSpace.appendEntity(s), a.push(s.objectId);
      }), {
        success: !0,
        message: "Circle created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw circle",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Creates an arc by center, radius, and start/end angles in degrees.
   *
   * @param input - Arc parameters and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawArc(t) {
    const n = st(!0);
    if (n)
      return n;
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_arc", () => {
        const o = We.instance.curDocument.database, s = new ap(
          Ft(t.center),
          t.radius,
          t.startAngleDeg,
          t.endAngleDeg
        );
        Mt(s, t.layer), o.tables.blockTable.modelSpace.appendEntity(s), a.push(s.objectId);
      }), {
        success: !0,
        message: "Arc created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw arc",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Creates a closed rectangular polyline from two opposite corners.
   *
   * @param input - Corner points and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawRectangle(t) {
    const n = st(!0);
    if (n)
      return n;
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_rectangle", () => {
        const o = We.instance.curDocument.database, s = t.corner1.x, i = t.corner1.y, u = t.corner2.x, c = t.corner2.y, f = new ns();
        [
          new Sn(s, i),
          new Sn(u, i),
          new Sn(u, c),
          new Sn(s, c)
        ].forEach((v, g) => {
          f.addVertexAt(g, v);
        }), f.closed = !0, Mt(f, t.layer), o.tables.blockTable.modelSpace.appendEntity(f), a.push(f.objectId);
      }), {
        success: !0,
        message: "Rectangle created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw rectangle",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Creates a polyline through an ordered list of vertices.
   *
   * @param input - Vertices, optional closed flag, and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawPolyline(t) {
    const n = st(!0);
    if (n)
      return n;
    if (t.points.length < 2)
      return {
        success: !1,
        message: "Polyline requires at least 2 points",
        error: "invalid_points"
      };
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_polyline", () => {
        const o = We.instance.curDocument.database, s = new ns();
        t.points.forEach((i, u) => {
          s.addVertexAt(u, new Sn(i.x, i.y));
        }), t.closed && (s.closed = !0), Mt(s, t.layer), o.tables.blockTable.modelSpace.appendEntity(s), a.push(s.objectId);
      }), {
        success: !0,
        message: "Polyline created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw polyline",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Creates MTEXT at a WCS position.
   *
   * @param input - Position, string contents, optional height, and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawText(t) {
    const n = st(!0);
    if (n)
      return n;
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_text", () => {
        const o = We.instance.curDocument.database, s = new op();
        s.location = Ft(t.position), s.contents = t.text, s.textHeight = t.height ?? 2.5, Mt(s, t.layer), o.tables.blockTable.modelSpace.appendEntity(s), a.push(s.objectId);
      }), {
        success: !0,
        message: "Text created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw text",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Creates an ellipse or elliptical arc by center, radii, and optional rotation.
   *
   * @param input - Ellipse parameters and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawEllipse(t) {
    const n = st(!0);
    if (n)
      return n;
    if (!Number.isFinite(t.majorRadius) || !Number.isFinite(t.minorRadius) || t.majorRadius <= 0 || t.minorRadius <= 0)
      return {
        success: !1,
        message: "Ellipse requires positive major and minor radii",
        error: "invalid_radii"
      };
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_ellipse", () => {
        const s = We.instance.curDocument.database, i = Fr(t.rotationDeg ?? 0), u = {
          x: Math.cos(i),
          y: Math.sin(i),
          z: 0
        }, c = t.startAngleDeg !== void 0 && t.endAngleDeg !== void 0, f = c ? Fr(t.startAngleDeg) : 0, p = c ? Fr(t.endAngleDeg) : 0, v = new sp(
          Ft(t.center),
          J0,
          u,
          t.majorRadius,
          t.minorRadius,
          f,
          p
        );
        Mt(v, t.layer), s.tables.blockTable.modelSpace.appendEntity(v), a.push(v.objectId);
      }), {
        success: !0,
        message: t.startAngleDeg !== void 0 && t.endAngleDeg !== void 0 ? "Elliptical arc created" : "Ellipse created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw ellipse",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Creates a hatch fill inside a closed polygon boundary.
   *
   * @param input - Boundary vertices, optional pattern settings, and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawHatch(t) {
    const n = st(!0);
    if (n)
      return n;
    if (t.boundary.length < 3)
      return {
        success: !1,
        message: "Hatch boundary requires at least 3 points",
        error: "invalid_boundary"
      };
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_hatch", () => {
        var c;
        const o = We.instance.curDocument.database, s = new ip();
        o instanceof lp && (s.database = o);
        const i = ((c = t.patternName) == null ? void 0 : c.trim()) || rs, u = i === rs;
        s.patternName = i, s.patternType = up.Predefined, s.patternScale = t.patternScale ?? 1, s.patternAngle = Fr(t.patternAngleDeg ?? 0), s.hatchStyle = cp.Normal, s.isSolidFill = u, s.add(K0(t.boundary)), Mt(s, t.layer), o.tables.blockTable.modelSpace.appendEntity(s), a.push(s.objectId);
      }), {
        success: !0,
        message: "Hatch created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw hatch",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Creates a point entity at a WCS position.
   *
   * @param input - Position and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawPoint(t) {
    const n = st(!0);
    if (n)
      return n;
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_point", () => {
        const o = We.instance.curDocument.database, s = new dp();
        s.position = Ft(t.position), Mt(s, t.layer), o.tables.blockTable.modelSpace.appendEntity(s), a.push(s.objectId);
      }), {
        success: !0,
        message: "Point created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw point",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Creates a ray from a start point through another point.
   *
   * @param input - Start point, through point, and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawRay(t) {
    const n = st(!0);
    if (n)
      return n;
    const r = fl(t.start, t.through);
    if (!r)
      return {
        success: !1,
        message: "Ray requires distinct start and through points",
        error: "invalid_direction"
      };
    const a = Nt(t.layer);
    if (a)
      return a;
    try {
      const o = [];
      return gt("Agent: draw_ray", () => {
        const s = We.instance.curDocument.database, i = new pp();
        i.basePoint = Ft(t.start), i.unitDir = r, Mt(i, t.layer), s.tables.blockTable.modelSpace.appendEntity(i), o.push(i.objectId);
      }), {
        success: !0,
        message: "Ray created",
        entityIds: o
      };
    } catch (o) {
      return {
        success: !1,
        message: "Failed to draw ray",
        error: o instanceof Error ? o.message : String(o)
      };
    }
  }
  /**
   * Creates a construction line (xline) from a start point through another point.
   *
   * @param input - Start point, through point, and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawXline(t) {
    const n = st(!0);
    if (n)
      return n;
    const r = fl(t.start, t.through);
    if (!r)
      return {
        success: !1,
        message: "Xline requires distinct start and through points",
        error: "invalid_direction"
      };
    const a = Nt(t.layer);
    if (a)
      return a;
    try {
      const o = [];
      return gt("Agent: draw_xline", () => {
        const s = We.instance.curDocument.database, i = new fp();
        i.basePoint = Ft(t.start), i.unitDir = r, Mt(i, t.layer), s.tables.blockTable.modelSpace.appendEntity(i), o.push(i.objectId);
      }), {
        success: !0,
        message: "Xline created",
        entityIds: o
      };
    } catch (o) {
      return {
        success: !1,
        message: "Failed to draw xline",
        error: o instanceof Error ? o.message : String(o)
      };
    }
  }
  /**
   * Creates a fit spline through an ordered list of control/fit points.
   *
   * @param input - Vertices, optional closed flag, and optional layer.
   * @returns {@link ToolResult} with created entity ids on success.
   */
  drawSpline(t) {
    const n = st(!0);
    if (n)
      return n;
    if (t.points.length < 2)
      return {
        success: !1,
        message: "Spline requires at least 2 points",
        error: "invalid_points"
      };
    const r = Nt(t.layer);
    if (r)
      return r;
    try {
      const a = [];
      return gt("Agent: draw_spline", () => {
        const o = We.instance.curDocument.database, s = t.points.map((f) => Ft(f)), i = Math.min(3, Math.max(1, s.length - 1)), u = !!(t.closed && s.length >= 3), c = new mp(s, "Chord", i, u);
        Mt(c, t.layer), o.tables.blockTable.modelSpace.appendEntity(c), a.push(c.objectId);
      }), {
        success: !0,
        message: "Spline created",
        entityIds: a
      };
    } catch (a) {
      return {
        success: !1,
        message: "Failed to draw spline",
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  /**
   * Sets the document current layer (CLAYER).
   *
   * @param layerName - Existing layer name.
   * @returns Success when the layer exists; otherwise `layer_not_found`.
   */
  setCurrentLayer(t) {
    const n = st(!0);
    if (n)
      return n;
    try {
      return gt("Agent: set_current_layer", () => We.instance.curDocument.layerService.setCurrentLayer(
        t
      )) ? { success: !0, message: `Current layer set to ${t}` } : {
        success: !1,
        message: `Layer not found: ${t}`,
        error: "layer_not_found"
      };
    } catch (r) {
      return {
        success: !1,
        message: "Failed to set current layer",
        error: r instanceof Error ? r.message : String(r)
      };
    }
  }
  /**
   * Creates a layer when it does not already exist.
   *
   * @param layerName - Name of the layer to create.
   * @returns Success when created or already present.
   */
  createLayer(t) {
    const n = st(!0);
    if (n)
      return n;
    try {
      const r = gt("Agent: create_layer", () => We.instance.curDocument.layerService.createLayers([
        t
      ]));
      return r.created > 0 ? { success: !0, message: `Layer created: ${t}` } : r.existed.includes(t) ? {
        success: !0,
        message: `Layer already exists: ${t}`
      } : {
        success: !1,
        message: `Failed to create layer: ${t}`,
        error: "create_layer_failed"
      };
    } catch (r) {
      return {
        success: !1,
        message: "Failed to create layer",
        error: r instanceof Error ? r.message : String(r)
      };
    }
  }
  /**
   * Erases entities by object id.
   *
   * @param input - Entity ids previously returned by drawing tools.
   * @returns {@link ToolResult} with the number of deleted entities on success.
   */
  deleteEntities(t) {
    const n = st(!0);
    if (n)
      return n;
    if (t.entityIds.length === 0)
      return {
        success: !1,
        message: "At least one entity id is required",
        error: "invalid_entity_ids"
      };
    try {
      const r = [...new Set(t.entityIds)];
      let a = 0;
      if (gt("Agent: delete_entities", () => {
        a = We.instance.curDocument.entityService.eraseEntities(
          r
        );
      }), a === 0)
        return {
          success: !1,
          message: "No entities found for the given ids",
          error: "entity_not_found"
        };
      const o = r.length - a;
      return {
        success: !0,
        message: o > 0 ? `Deleted ${a} entity(ies); ${o} id(s) not found` : `Deleted ${a} entity(ies)`
      };
    } catch (r) {
      return {
        success: !1,
        message: "Failed to delete entities",
        error: r instanceof Error ? r.message : String(r)
      };
    }
  }
  /**
   * Zooms the active view to the full drawing extents.
   *
   * @returns Success when the view zoom completes.
   */
  zoomExtents() {
    const t = H0();
    if (t)
      return t;
    try {
      return We.instance.context.view.zoomToFitDrawing(), { success: !0, message: "Zoomed to drawing extents" };
    } catch (n) {
      return {
        success: !1,
        message: "Failed to zoom extents",
        error: n instanceof Error ? n.message : String(n)
      };
    }
  }
}
const ot = new Y0(), dt = $e({
  x: Fe(),
  y: Fe()
});
function X0() {
  return {
    get_drawing_context: {
      description: "Get current drawing context: units, layers, and extents",
      inputSchema: $e({}),
      execute: async () => ot.getDrawingContext()
    },
    draw_line: {
      description: "Draw a straight line segment in model space",
      inputSchema: $e({
        start: dt,
        end: dt,
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawLine(e)
    },
    draw_circle: {
      description: "Draw a circle by center and radius",
      inputSchema: $e({
        center: dt,
        radius: Fe().positive(),
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawCircle(e)
    },
    draw_arc: {
      description: "Draw an arc by center, radius, and start/end angles in degrees",
      inputSchema: $e({
        center: dt,
        radius: Fe().positive(),
        startAngleDeg: Fe(),
        endAngleDeg: Fe(),
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawArc(e)
    },
    draw_rectangle: {
      description: "Draw a rectangle from two opposite corners",
      inputSchema: $e({
        corner1: dt,
        corner2: dt,
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawRectangle(e)
    },
    draw_polyline: {
      description: "Draw a polyline through a list of points",
      inputSchema: $e({
        points: $t(dt).min(2),
        closed: ro().optional(),
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawPolyline(e)
    },
    draw_ellipse: {
      description: "Draw an ellipse or elliptical arc by center, major/minor radii, optional rotation (degrees), and optional start/end angles (degrees)",
      inputSchema: $e({
        center: dt,
        majorRadius: Fe().positive(),
        minorRadius: Fe().positive(),
        rotationDeg: Fe().optional(),
        startAngleDeg: Fe().optional(),
        endAngleDeg: Fe().optional(),
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawEllipse(e)
    },
    draw_hatch: {
      description: 'Draw a hatch fill inside a closed polygon boundary. Use patternName "SOLID" for solid fill, or a predefined pattern name such as ANSI31',
      inputSchema: $e({
        boundary: $t(dt).min(3),
        patternName: pe().optional(),
        patternScale: Fe().positive().optional(),
        patternAngleDeg: Fe().optional(),
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawHatch(e)
    },
    draw_point: {
      description: "Draw a point entity at a position",
      inputSchema: $e({
        position: dt,
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawPoint(e)
    },
    draw_ray: {
      description: "Draw a ray (half-line) from a start point through another point",
      inputSchema: $e({
        start: dt,
        through: dt,
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawRay(e)
    },
    draw_xline: {
      description: "Draw a construction line (xline) through two points, extending infinitely both ways",
      inputSchema: $e({
        start: dt,
        through: dt,
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawXline(e)
    },
    draw_spline: {
      description: "Draw a smooth spline curve through a list of fit points",
      inputSchema: $e({
        points: $t(dt).min(2),
        closed: ro().optional(),
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawSpline(e)
    },
    draw_text: {
      description: "Draw single-line MTEXT at a position",
      inputSchema: $e({
        position: dt,
        text: pe().min(1),
        height: Fe().positive().optional(),
        layer: pe().optional()
      }),
      execute: async (e) => ot.drawText(e)
    },
    set_current_layer: {
      description: "Set the current drawing layer (CLAYER)",
      inputSchema: $e({
        layerName: pe().min(1)
      }),
      execute: async (e) => ot.setCurrentLayer(e.layerName)
    },
    create_layer: {
      description: "Create a new layer if it does not exist",
      inputSchema: $e({
        layerName: pe().min(1)
      }),
      execute: async (e) => ot.createLayer(e.layerName)
    },
    delete_entities: {
      description: "Delete one or more entities by object id. Use entityIds returned from previous drawing tool calls to remove incorrect geometry before redrawing.",
      inputSchema: $e({
        entityIds: $t(pe().min(1)).min(1)
      }),
      execute: async (e) => ot.deleteEntities(e)
    },
    zoom_extents: {
      description: "Zoom the view to show the full drawing extents",
      inputSchema: $e({}),
      execute: async () => ot.zoomExtents()
    }
  };
}
function Q0(e) {
  var o;
  const t = e.filter((s) => s.role === "user"), n = t[t.length - 1], r = ((o = n == null ? void 0 : n.parts) == null ? void 0 : o.filter((s) => s.type === "text").map((s) => s.type === "text" ? s.text : "").join(`
`).trim()) ?? "", a = e.flatMap((s) => {
    var i;
    return s.role !== "user" || !((i = s.parts) != null && i.length) ? [] : s.parts.filter(
      (u) => {
        var c;
        return u.type === "file" && !!((c = u.mediaType) != null && c.startsWith("image/"));
      }
    ).map((u) => u.url);
  });
  return { userRequest: r, referenceImages: a };
}
var ex = "2.0.84", tx = ce(
  () => G(
    d({
      type: m("error"),
      error: d({
        type: l(),
        message: l()
      })
    })
  )
), ml = Gt({
  errorSchema: tx,
  errorToMessage: (e) => e.error.message
}), Ad = d({
  type: l(),
  category: l().nullish(),
  explanation: l().nullish(),
  recommended_model: l().nullish()
}), nx = ce(
  () => G(
    d({
      type: m("message"),
      id: l().nullish(),
      model: l().nullish(),
      content: $(
        we("type", [
          d({
            type: m("text"),
            text: l(),
            citations: $(
              we("type", [
                d({
                  type: m("web_search_result_location"),
                  cited_text: l(),
                  url: l(),
                  title: l(),
                  encrypted_index: l()
                }),
                d({
                  type: m("page_location"),
                  cited_text: l(),
                  document_index: _(),
                  document_title: l().nullable(),
                  start_page_number: _(),
                  end_page_number: _()
                }),
                d({
                  type: m("char_location"),
                  cited_text: l(),
                  document_index: _(),
                  document_title: l().nullable(),
                  start_char_index: _(),
                  end_char_index: _()
                })
              ])
            ).optional()
          }),
          d({
            type: m("thinking"),
            thinking: l(),
            signature: l()
          }),
          d({
            type: m("redacted_thinking"),
            data: l()
          }),
          d({
            type: m("compaction"),
            content: l()
          }),
          d({
            type: m("tool_use"),
            id: l(),
            name: l(),
            input: be()
          }),
          d({
            type: m("server_tool_use"),
            id: l(),
            name: l(),
            input: Ye(l(), be()).nullish()
          }),
          d({
            type: m("web_fetch_tool_result"),
            tool_use_id: l(),
            content: fe([
              d({
                type: m("web_fetch_result"),
                url: l(),
                retrieved_at: l(),
                content: d({
                  type: m("document"),
                  title: l().nullable(),
                  citations: d({ enabled: Q() }).optional(),
                  source: fe([
                    d({
                      type: m("base64"),
                      media_type: m("application/pdf"),
                      data: l()
                    }),
                    d({
                      type: m("text"),
                      media_type: m("text/plain"),
                      data: l()
                    })
                  ])
                })
              }),
              d({
                type: m("web_fetch_tool_result_error"),
                error_code: l()
              })
            ])
          }),
          d({
            type: m("web_search_tool_result"),
            tool_use_id: l(),
            content: fe([
              $(
                d({
                  type: m("web_search_result"),
                  url: l(),
                  title: l(),
                  encrypted_content: l(),
                  page_age: l().nullish()
                })
              ),
              d({
                type: m("web_search_tool_result_error"),
                error_code: l()
              })
            ])
          }),
          // code execution results for code_execution_20250522 tool:
          d({
            type: m("code_execution_tool_result"),
            tool_use_id: l(),
            content: fe([
              d({
                type: m("code_execution_result"),
                stdout: l(),
                stderr: l(),
                return_code: _()
              }),
              d({
                type: m("code_execution_tool_result_error"),
                error_code: l()
              })
            ])
          }),
          // bash code execution results for code_execution_20250825 tool:
          d({
            type: m("bash_code_execution_tool_result"),
            tool_use_id: l(),
            content: we("type", [
              d({
                type: m("bash_code_execution_result"),
                content: $(
                  d({
                    type: m("bash_code_execution_output"),
                    file_id: l()
                  })
                ),
                stdout: l(),
                stderr: l(),
                return_code: _()
              }),
              d({
                type: m("bash_code_execution_tool_result_error"),
                error_code: l()
              })
            ])
          }),
          // text editor code execution results for code_execution_20250825 tool:
          d({
            type: m("text_editor_code_execution_tool_result"),
            tool_use_id: l(),
            content: we("type", [
              d({
                type: m("text_editor_code_execution_tool_result_error"),
                error_code: l()
              }),
              d({
                type: m("text_editor_code_execution_view_result"),
                content: l(),
                file_type: l(),
                num_lines: _().nullable(),
                start_line: _().nullable(),
                total_lines: _().nullable()
              }),
              d({
                type: m("text_editor_code_execution_create_result"),
                is_file_update: Q()
              }),
              d({
                type: m(
                  "text_editor_code_execution_str_replace_result"
                ),
                lines: $(l()).nullable(),
                new_lines: _().nullable(),
                new_start: _().nullable(),
                old_lines: _().nullable(),
                old_start: _().nullable()
              })
            ])
          }),
          // Server-side fallback marker. Parsed so the response validates, but
          // dropped from the content output (the AI SDK has no model-hop
          // primitive). The hop remains observable via usage.iterations.
          d({
            type: m("fallback")
          })
        ])
      ),
      stop_reason: l().nullish(),
      stop_sequence: l().nullish(),
      stop_details: Ad.nullish(),
      usage: Wa({
        input_tokens: _(),
        output_tokens: _(),
        cache_creation_input_tokens: _().nullish(),
        cache_read_input_tokens: _().nullish(),
        iterations: $(
          d({
            type: fe([
              m("compaction"),
              m("message"),
              m("advisor_message"),
              m("fallback_message")
            ]),
            model: l().nullish(),
            input_tokens: _(),
            output_tokens: _(),
            cache_creation_input_tokens: _().nullish(),
            cache_read_input_tokens: _().nullish()
          })
        ).nullish()
      }),
      context_management: d({
        applied_edits: $(
          fe([
            d({
              type: m("clear_tool_uses_20250919"),
              cleared_tool_uses: _(),
              cleared_input_tokens: _()
            }),
            d({
              type: m("clear_thinking_20251015"),
              cleared_thinking_turns: _(),
              cleared_input_tokens: _()
            }),
            d({
              type: m("compact_20260112")
            })
          ])
        )
      }).nullish(),
      container: d({
        expires_at: l(),
        id: l(),
        skills: $(
          d({
            type: fe([m("anthropic"), m("custom")]),
            skill_id: l(),
            version: l()
          })
        ).nullish()
      }).nullish()
    })
  )
), rx = ce(
  () => G(
    we("type", [
      d({
        type: m("message_start"),
        message: d({
          id: l().nullish(),
          model: l().nullish(),
          usage: Wa({
            input_tokens: _(),
            cache_creation_input_tokens: _().nullish(),
            cache_read_input_tokens: _().nullish()
          })
        })
      }),
      d({
        type: m("content_block_start"),
        index: _(),
        content_block: we("type", [
          d({
            type: m("text"),
            text: l()
          }),
          d({
            type: m("thinking"),
            thinking: l()
          }),
          d({
            type: m("tool_use"),
            id: l(),
            name: l()
          }),
          d({
            type: m("redacted_thinking"),
            data: l()
          }),
          d({
            type: m("compaction"),
            content: l().nullish()
          }),
          d({
            type: m("server_tool_use"),
            id: l(),
            name: l(),
            input: Ye(l(), be()).nullish()
          }),
          d({
            type: m("web_fetch_tool_result"),
            tool_use_id: l(),
            content: fe([
              d({
                type: m("web_fetch_result"),
                url: l(),
                retrieved_at: l(),
                content: d({
                  type: m("document"),
                  title: l().nullable(),
                  citations: d({ enabled: Q() }).optional(),
                  source: fe([
                    d({
                      type: m("base64"),
                      media_type: m("application/pdf"),
                      data: l()
                    }),
                    d({
                      type: m("text"),
                      media_type: m("text/plain"),
                      data: l()
                    })
                  ])
                })
              }),
              d({
                type: m("web_fetch_tool_result_error"),
                error_code: l()
              })
            ])
          }),
          d({
            type: m("web_search_tool_result"),
            tool_use_id: l(),
            content: fe([
              $(
                d({
                  type: m("web_search_result"),
                  url: l(),
                  title: l(),
                  encrypted_content: l(),
                  page_age: l().nullish()
                })
              ),
              d({
                type: m("web_search_tool_result_error"),
                error_code: l()
              })
            ])
          }),
          // code execution results for code_execution_20250522 tool:
          d({
            type: m("code_execution_tool_result"),
            tool_use_id: l(),
            content: fe([
              d({
                type: m("code_execution_result"),
                stdout: l(),
                stderr: l(),
                return_code: _()
              }),
              d({
                type: m("code_execution_tool_result_error"),
                error_code: l()
              })
            ])
          }),
          // bash code execution results for code_execution_20250825 tool:
          d({
            type: m("bash_code_execution_tool_result"),
            tool_use_id: l(),
            content: we("type", [
              d({
                type: m("bash_code_execution_result"),
                content: $(
                  d({
                    type: m("bash_code_execution_output"),
                    file_id: l()
                  })
                ),
                stdout: l(),
                stderr: l(),
                return_code: _()
              }),
              d({
                type: m("bash_code_execution_tool_result_error"),
                error_code: l()
              })
            ])
          }),
          // text editor code execution results for code_execution_20250825 tool:
          d({
            type: m("text_editor_code_execution_tool_result"),
            tool_use_id: l(),
            content: we("type", [
              d({
                type: m("text_editor_code_execution_tool_result_error"),
                error_code: l()
              }),
              d({
                type: m("text_editor_code_execution_view_result"),
                content: l(),
                file_type: l(),
                num_lines: _().nullable(),
                start_line: _().nullable(),
                total_lines: _().nullable()
              }),
              d({
                type: m("text_editor_code_execution_create_result"),
                is_file_update: Q()
              }),
              d({
                type: m(
                  "text_editor_code_execution_str_replace_result"
                ),
                lines: $(l()).nullable(),
                new_lines: _().nullable(),
                new_start: _().nullable(),
                old_lines: _().nullable(),
                old_start: _().nullable()
              })
            ])
          }),
          // Server-side fallback marker; dropped from content output (see the
          // response schema). The hop remains observable via usage.iterations.
          d({
            type: m("fallback")
          })
        ])
      }),
      d({
        type: m("content_block_delta"),
        index: _(),
        delta: we("type", [
          d({
            type: m("input_json_delta"),
            partial_json: l()
          }),
          d({
            type: m("text_delta"),
            text: l()
          }),
          d({
            type: m("thinking_delta"),
            thinking: l()
          }),
          d({
            type: m("signature_delta"),
            signature: l()
          }),
          d({
            type: m("compaction_delta"),
            content: l().nullish()
          }),
          d({
            type: m("citations_delta"),
            citation: we("type", [
              d({
                type: m("web_search_result_location"),
                cited_text: l(),
                url: l(),
                title: l(),
                encrypted_index: l()
              }),
              d({
                type: m("page_location"),
                cited_text: l(),
                document_index: _(),
                document_title: l().nullable(),
                start_page_number: _(),
                end_page_number: _()
              }),
              d({
                type: m("char_location"),
                cited_text: l(),
                document_index: _(),
                document_title: l().nullable(),
                start_char_index: _(),
                end_char_index: _()
              })
            ])
          })
        ])
      }),
      d({
        type: m("content_block_stop"),
        index: _()
      }),
      d({
        type: m("error"),
        error: d({
          type: l(),
          message: l()
        })
      }),
      d({
        type: m("message_delta"),
        delta: d({
          stop_reason: l().nullish(),
          stop_sequence: l().nullish(),
          stop_details: Ad.nullish(),
          container: d({
            expires_at: l(),
            id: l(),
            skills: $(
              d({
                type: fe([
                  m("anthropic"),
                  m("custom")
                ]),
                skill_id: l(),
                version: l()
              })
            ).nullish()
          }).nullish()
        }),
        usage: Wa({
          input_tokens: _().nullish(),
          output_tokens: _(),
          cache_creation_input_tokens: _().nullish(),
          cache_read_input_tokens: _().nullish(),
          iterations: $(
            d({
              type: fe([
                m("compaction"),
                m("message"),
                m("advisor_message"),
                m("fallback_message")
              ]),
              model: l().nullish(),
              input_tokens: _(),
              output_tokens: _(),
              cache_creation_input_tokens: _().nullish(),
              cache_read_input_tokens: _().nullish()
            })
          ).nullish()
        }),
        context_management: d({
          applied_edits: $(
            fe([
              d({
                type: m("clear_tool_uses_20250919"),
                cleared_tool_uses: _(),
                cleared_input_tokens: _()
              }),
              d({
                type: m("clear_thinking_20251015"),
                cleared_thinking_turns: _(),
                cleared_input_tokens: _()
              }),
              d({
                type: m("compact_20260112")
              })
            ])
          )
        }).nullish()
      }),
      d({
        type: m("message_stop")
      }),
      d({
        type: m("ping")
      })
    ])
  )
), ax = ce(
  () => G(
    d({
      signature: l().optional(),
      redactedData: l().optional()
    })
  )
), hl = d({
  /**
   * Citation configuration for this document.
   * When enabled, this document will generate citations in the response.
   */
  citations: d({
    /**
     * Enable citations for this document
     */
    enabled: Q()
  }).optional(),
  /**
   * Custom title for the document.
   * If not provided, the filename will be used.
   */
  title: l().optional(),
  /**
   * Context about the document that will be passed to the model
   * but not used towards cited content.
   * Useful for storing document metadata as text or stringified JSON.
   */
  context: l().optional()
}), ox = d({
  sendReasoning: Q().optional(),
  /**
   * Determines how structured outputs are generated.
   *
   * - `outputFormat`: Use the `output_format` parameter to specify the structured output format.
   * - `jsonTool`: Use a special 'json' tool to specify the structured output format (default).
   * - `auto`: Use 'outputFormat' when supported, otherwise use 'jsonTool'.
   */
  structuredOutputMode: se(["outputFormat", "jsonTool", "auto"]).optional(),
  /**
   * Configuration for enabling Claude's extended thinking.
   *
   * When enabled, responses include thinking content blocks showing Claude's thinking process before the final answer.
   * Requires a minimum budget of 1,024 tokens and counts towards the `max_tokens` limit.
   */
  thinking: we("type", [
    d({
      /** for Sonnet 4.6, Opus 4.6, and newer models */
      type: m("adaptive"),
      /**
       * Controls whether thinking content is included in the response.
       * - `"omitted"`: Thinking blocks are present but text is empty (default for Opus 4.7+).
       * - `"summarized"`: Thinking content is returned. Required to see reasoning output.
       */
      display: se(["omitted", "summarized"]).optional()
    }),
    d({
      /** for models before Opus 4.6, except Sonnet 4.6 still supports it */
      type: m("enabled"),
      budgetTokens: _().optional()
    }),
    d({
      type: m("disabled")
    })
  ]).optional(),
  /**
   * Whether to disable parallel function calling during tool use. Default is false.
   * When set to true, Claude will use at most one tool per response.
   */
  disableParallelToolUse: Q().optional(),
  /**
   * Cache control settings for this message.
   * See https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching
   */
  cacheControl: d({
    type: m("ephemeral"),
    ttl: fe([m("5m"), m("1h")]).optional()
  }).optional(),
  /**
   * Metadata to include with the request.
   *
   * See https://platform.claude.com/docs/en/api/messages/create for details.
   */
  metadata: d({
    /**
     * An external identifier for the user associated with the request.
     *
     * Should be a UUID, hash value, or other opaque identifier.
     * Must not contain PII (name, email, phone number, etc.).
     */
    userId: l().optional()
  }).optional(),
  /**
   * Agent Skills configuration. Skills enable Claude to perform specialized tasks
   * like document processing (PPTX, DOCX, PDF, XLSX) and data analysis.
   * Requires code execution tool to be enabled.
   */
  container: d({
    id: l().optional(),
    skills: $(
      d({
        type: fe([m("anthropic"), m("custom")]),
        skillId: l(),
        version: l().optional()
      })
    ).optional()
  }).optional(),
  /**
   * @default 'high'
   */
  effort: se(["low", "medium", "high", "xhigh", "max"]).optional(),
  /**
   * Task budget for agentic turns. Informs the model of the total token budget
   * available for the current task, allowing it to prioritize work and wind down
   * gracefully as the budget is consumed.
   *
   * Advisory only — does not enforce a hard token limit.
   */
  taskBudget: d({
    type: m("tokens"),
    total: _().int().min(2e4),
    remaining: _().int().min(0).optional()
  }).optional(),
  /**
   * Enable fast mode for faster inference (2.5x faster output token speeds).
   * Only supported with claude-opus-4-6.
   */
  speed: se(["fast", "standard"]).optional(),
  /**
   * Controls where model inference runs for this request.
   *
   * - `"global"`: Inference may run in any available geography (default).
   * - `"us"`: Inference runs only in US-based infrastructure.
   *
   * See https://platform.claude.com/docs/en/build-with-claude/data-residency
   */
  inferenceGeo: se(["us", "global"]).optional(),
  /**
   * Server-side fallback chain.
   *
   * When the primary model's safety classifiers block a turn, the API
   * automatically retries it on the next model in the chain, server-side. A
   * `content-filter` finish reason means the entire chain refused.
   *
   * Each entry is merged into the request as a direct request to that entry's
   * model, so it must be formatted accordingly: `model` is required, and an
   * entry may additionally override `max_tokens`, `thinking`, `output_config`,
   * and `speed` for that attempt only (`speed` additionally requires the speed
   * beta). The value is passed through to the API as-is.
   *
   * The required `server-side-fallback-2026-06-01` beta is added automatically
   * when this option is set.
   */
  fallbacks: $(
    d({
      model: l(),
      max_tokens: _().int().optional(),
      thinking: Ye(l(), be()).optional(),
      output_config: Ye(l(), be()).optional(),
      speed: se(["fast", "standard"]).optional()
    })
  ).optional(),
  /**
   * Context management configuration for automatic context window management.
   * Enables features like automatic compaction and clearing of tool uses/thinking blocks.
   */
  contextManagement: d({
    edits: $(
      we("type", [
        d({
          type: m("clear_tool_uses_20250919"),
          trigger: we("type", [
            d({
              type: m("input_tokens"),
              value: _()
            }),
            d({
              type: m("tool_uses"),
              value: _()
            })
          ]).optional(),
          keep: d({
            type: m("tool_uses"),
            value: _()
          }).optional(),
          clearAtLeast: d({
            type: m("input_tokens"),
            value: _()
          }).optional(),
          clearToolInputs: Q().optional(),
          excludeTools: $(l()).optional()
        }),
        d({
          type: m("clear_thinking_20251015"),
          keep: fe([
            m("all"),
            d({
              type: m("thinking_turns"),
              value: _()
            })
          ]).optional()
        }),
        d({
          type: m("compact_20260112"),
          trigger: d({
            type: m("input_tokens"),
            value: _()
          }).optional(),
          pauseAfterCompaction: Q().optional(),
          instructions: l().optional()
        })
      ])
    )
  }).optional(),
  /**
   * A set of beta features to enable.
   * Allow a provider to receive the full `betas` set if it needs it.
   */
  anthropicBeta: $(l()).optional()
}), gl = 4;
function sx(e) {
  var t;
  const n = e == null ? void 0 : e.anthropic;
  return (t = n == null ? void 0 : n.cacheControl) != null ? t : n == null ? void 0 : n.cache_control;
}
var Jo = class {
  constructor() {
    this.breakpointCount = 0, this.warnings = [];
  }
  getCacheControl(e, t) {
    const n = sx(e);
    if (n) {
      if (!t.canCache) {
        this.warnings.push({
          type: "unsupported-setting",
          setting: "cacheControl",
          details: `cache_control cannot be set on ${t.type}. It will be ignored.`
        });
        return;
      }
      if (this.breakpointCount++, this.breakpointCount > gl) {
        this.warnings.push({
          type: "unsupported-setting",
          setting: "cacheControl",
          details: `Maximum ${gl} cache breakpoints exceeded (found ${this.breakpointCount}). This breakpoint will be ignored.`
        });
        return;
      }
      return n;
    }
  }
  getWarnings() {
    return this.warnings;
  }
}, ix = ce(
  () => G(
    d({
      maxCharacters: _().optional()
    })
  )
), lx = ce(
  () => G(
    d({
      command: se(["view", "create", "str_replace", "insert"]),
      path: l(),
      file_text: l().optional(),
      insert_line: _().int().optional(),
      new_str: l().optional(),
      old_str: l().optional(),
      view_range: $(_().int()).optional()
    })
  )
), ux = en({
  id: "anthropic.text_editor_20250728",
  name: "str_replace_based_edit_tool",
  inputSchema: lx
}), cx = (e = {}) => ux(e), dx = ce(
  () => G(
    d({
      maxUses: _().optional(),
      allowedDomains: $(l()).optional(),
      blockedDomains: $(l()).optional(),
      userLocation: d({
        type: m("approximate"),
        city: l().optional(),
        region: l().optional(),
        country: l().optional(),
        timezone: l().optional()
      }).optional()
    })
  )
), Od = ce(
  () => G(
    $(
      d({
        url: l(),
        title: l().nullable(),
        pageAge: l().nullable(),
        encryptedContent: l(),
        type: m("web_search_result")
      })
    )
  )
), px = ce(
  () => G(
    d({
      query: l()
    })
  )
), fx = Rt({
  id: "anthropic.web_search_20250305",
  name: "web_search",
  inputSchema: px,
  outputSchema: Od
}), mx = (e = {}) => fx(e), hx = ce(
  () => G(
    d({
      maxUses: _().optional(),
      allowedDomains: $(l()).optional(),
      blockedDomains: $(l()).optional(),
      citations: d({ enabled: Q() }).optional(),
      maxContentTokens: _().optional()
    })
  )
), Rd = ce(
  () => G(
    d({
      type: m("web_fetch_result"),
      url: l(),
      content: d({
        type: m("document"),
        title: l().nullable(),
        citations: d({ enabled: Q() }).optional(),
        source: fe([
          d({
            type: m("base64"),
            mediaType: m("application/pdf"),
            data: l()
          }),
          d({
            type: m("text"),
            mediaType: m("text/plain"),
            data: l()
          })
        ])
      }),
      retrievedAt: l().nullable()
    })
  )
), gx = ce(
  () => G(
    d({
      url: l()
    })
  )
), yx = Rt({
  id: "anthropic.web_fetch_20250910",
  name: "web_fetch",
  inputSchema: gx,
  outputSchema: Rd
}), vx = (e = {}) => yx(e);
async function _x({
  tools: e,
  toolChoice: t,
  disableParallelToolUse: n,
  cacheControlValidator: r
}) {
  var a;
  e = e != null && e.length ? e : void 0;
  const o = [], s = /* @__PURE__ */ new Set(), i = r || new Jo();
  if (e == null)
    return { tools: void 0, toolChoice: void 0, toolWarnings: o, betas: s };
  const u = [];
  for (const f of e)
    switch (f.type) {
      case "function": {
        const p = i.getCacheControl(f.providerOptions, {
          type: "tool definition",
          canCache: !0
        }), v = (a = f.providerOptions) == null ? void 0 : a.anthropic, g = v == null ? void 0 : v.eagerInputStreaming;
        u.push({
          name: f.name,
          description: f.description,
          input_schema: f.inputSchema,
          cache_control: p,
          ...g ? { eager_input_streaming: !0 } : {}
        });
        break;
      }
      case "provider-defined": {
        switch (f.id) {
          case "anthropic.code_execution_20250522": {
            s.add("code-execution-2025-05-22"), u.push({
              type: "code_execution_20250522",
              name: "code_execution",
              cache_control: void 0
            });
            break;
          }
          case "anthropic.code_execution_20250825": {
            s.add("code-execution-2025-08-25"), u.push({
              type: "code_execution_20250825",
              name: "code_execution"
            });
            break;
          }
          case "anthropic.code_execution_20260120": {
            u.push({
              type: "code_execution_20260120",
              name: "code_execution"
            });
            break;
          }
          case "anthropic.computer_20250124": {
            s.add("computer-use-2025-01-24"), u.push({
              name: "computer",
              type: "computer_20250124",
              display_width_px: f.args.displayWidthPx,
              display_height_px: f.args.displayHeightPx,
              display_number: f.args.displayNumber,
              cache_control: void 0
            });
            break;
          }
          case "anthropic.computer_20241022": {
            s.add("computer-use-2024-10-22"), u.push({
              name: "computer",
              type: "computer_20241022",
              display_width_px: f.args.displayWidthPx,
              display_height_px: f.args.displayHeightPx,
              display_number: f.args.displayNumber,
              cache_control: void 0
            });
            break;
          }
          case "anthropic.text_editor_20250124": {
            s.add("computer-use-2025-01-24"), u.push({
              name: "str_replace_editor",
              type: "text_editor_20250124",
              cache_control: void 0
            });
            break;
          }
          case "anthropic.text_editor_20241022": {
            s.add("computer-use-2024-10-22"), u.push({
              name: "str_replace_editor",
              type: "text_editor_20241022",
              cache_control: void 0
            });
            break;
          }
          case "anthropic.text_editor_20250429": {
            s.add("computer-use-2025-01-24"), u.push({
              name: "str_replace_based_edit_tool",
              type: "text_editor_20250429",
              cache_control: void 0
            });
            break;
          }
          case "anthropic.text_editor_20250728": {
            const p = await Ke({
              value: f.args,
              schema: ix
            });
            u.push({
              name: "str_replace_based_edit_tool",
              type: "text_editor_20250728",
              max_characters: p.maxCharacters,
              cache_control: void 0
            });
            break;
          }
          case "anthropic.bash_20250124": {
            s.add("computer-use-2025-01-24"), u.push({
              name: "bash",
              type: "bash_20250124",
              cache_control: void 0
            });
            break;
          }
          case "anthropic.bash_20241022": {
            s.add("computer-use-2024-10-22"), u.push({
              name: "bash",
              type: "bash_20241022",
              cache_control: void 0
            });
            break;
          }
          case "anthropic.memory_20250818": {
            s.add("context-management-2025-06-27"), u.push({
              name: "memory",
              type: "memory_20250818"
            });
            break;
          }
          case "anthropic.web_fetch_20250910": {
            s.add("web-fetch-2025-09-10");
            const p = await Ke({
              value: f.args,
              schema: hx
            });
            u.push({
              type: "web_fetch_20250910",
              name: "web_fetch",
              max_uses: p.maxUses,
              allowed_domains: p.allowedDomains,
              blocked_domains: p.blockedDomains,
              citations: p.citations,
              max_content_tokens: p.maxContentTokens,
              cache_control: void 0
            });
            break;
          }
          case "anthropic.web_search_20250305": {
            const p = await Ke({
              value: f.args,
              schema: dx
            });
            u.push({
              type: "web_search_20250305",
              name: "web_search",
              max_uses: p.maxUses,
              allowed_domains: p.allowedDomains,
              blocked_domains: p.blockedDomains,
              user_location: p.userLocation,
              cache_control: void 0
            });
            break;
          }
          default: {
            o.push({ type: "unsupported-tool", tool: f });
            break;
          }
        }
        break;
      }
      default: {
        o.push({ type: "unsupported-tool", tool: f });
        break;
      }
    }
  if (t == null)
    return {
      tools: u,
      toolChoice: n ? { type: "auto", disable_parallel_tool_use: n } : void 0,
      toolWarnings: o,
      betas: s
    };
  const c = t.type;
  switch (c) {
    case "auto":
      return {
        tools: u,
        toolChoice: {
          type: "auto",
          disable_parallel_tool_use: n
        },
        toolWarnings: o,
        betas: s
      };
    case "required":
      return {
        tools: u,
        toolChoice: {
          type: "any",
          disable_parallel_tool_use: n
        },
        toolWarnings: o,
        betas: s
      };
    case "none":
      return { tools: void 0, toolChoice: void 0, toolWarnings: o, betas: s };
    case "tool":
      return {
        tools: u,
        toolChoice: {
          type: "tool",
          name: t.toolName,
          disable_parallel_tool_use: n
        },
        toolWarnings: o,
        betas: s
      };
    default: {
      const f = c;
      throw new lt({
        functionality: `tool choice type: ${f}`
      });
    }
  }
}
var Md = ce(
  () => G(
    d({
      type: m("code_execution_result"),
      stdout: l(),
      stderr: l(),
      return_code: _()
    })
  )
), bx = ce(
  () => G(
    d({
      code: l()
    })
  )
), wx = Rt({
  id: "anthropic.code_execution_20250522",
  name: "code_execution",
  inputSchema: bx,
  outputSchema: Md
}), xx = (e = {}) => wx(e), Nd = ce(
  () => G(
    we("type", [
      d({
        type: m("bash_code_execution_result"),
        content: $(
          d({
            type: m("bash_code_execution_output"),
            file_id: l()
          })
        ),
        stdout: l(),
        stderr: l(),
        return_code: _()
      }),
      d({
        type: m("bash_code_execution_tool_result_error"),
        error_code: l()
      }),
      d({
        type: m("text_editor_code_execution_tool_result_error"),
        error_code: l()
      }),
      d({
        type: m("text_editor_code_execution_view_result"),
        content: l(),
        file_type: l(),
        num_lines: _().nullable(),
        start_line: _().nullable(),
        total_lines: _().nullable()
      }),
      d({
        type: m("text_editor_code_execution_create_result"),
        is_file_update: Q()
      }),
      d({
        type: m("text_editor_code_execution_str_replace_result"),
        lines: $(l()).nullable(),
        new_lines: _().nullable(),
        new_start: _().nullable(),
        old_lines: _().nullable(),
        old_start: _().nullable()
      })
    ])
  )
), kx = ce(
  () => G(
    we("type", [
      d({
        type: m("bash_code_execution"),
        command: l()
      }),
      we("command", [
        d({
          type: m("text_editor_code_execution"),
          command: m("view"),
          path: l()
        }),
        d({
          type: m("text_editor_code_execution"),
          command: m("create"),
          path: l(),
          file_text: l().nullish()
        }),
        d({
          type: m("text_editor_code_execution"),
          command: m("str_replace"),
          path: l(),
          old_str: l(),
          new_str: l()
        })
      ])
    ])
  )
), Ix = Rt({
  id: "anthropic.code_execution_20250825",
  name: "code_execution",
  inputSchema: kx,
  outputSchema: Nd
}), Tx = (e = {}) => Ix(e);
function Sx(e) {
  if (typeof e == "string")
    return Buffer.from(e, "base64").toString("utf-8");
  if (e instanceof Uint8Array)
    return new TextDecoder().decode(e);
  throw e instanceof URL ? new lt({
    functionality: "URL-based text documents are not supported for citations"
  }) : new lt({
    functionality: `unsupported data type for text documents: ${typeof e}`
  });
}
async function Ex({
  prompt: e,
  sendReasoning: t,
  warnings: n,
  cacheControlValidator: r
}) {
  var a, o, s, i, u, c;
  const f = /* @__PURE__ */ new Set(), p = Cx(e), v = r || new Jo();
  let g;
  const w = [];
  async function E(h) {
    var b, k;
    const x = await Ct({
      provider: "anthropic",
      providerOptions: h,
      schema: hl
    });
    return (k = (b = x == null ? void 0 : x.citations) == null ? void 0 : b.enabled) != null ? k : !1;
  }
  async function T(h) {
    const b = await Ct({
      provider: "anthropic",
      providerOptions: h,
      schema: hl
    });
    return {
      title: b == null ? void 0 : b.title,
      context: b == null ? void 0 : b.context
    };
  }
  for (let h = 0; h < p.length; h++) {
    const b = p[h], k = h === p.length - 1, x = b.type;
    switch (x) {
      case "system": {
        const I = b.messages.map(({ content: C, providerOptions: y }) => ({
          type: "text",
          text: C,
          cache_control: v.getCacheControl(y, {
            type: "system message",
            canCache: !0
          })
        }));
        g == null ? g = I : (w.push({ role: "system", content: I }), f.add("mid-conversation-system-2026-04-07"));
        break;
      }
      case "user": {
        const I = [];
        for (const C of b.messages) {
          const { role: y, content: O } = C;
          switch (y) {
            case "user": {
              for (let N = 0; N < O.length; N++) {
                const z = O[N], Z = N === O.length - 1, te = (a = v.getCacheControl(z.providerOptions, {
                  type: "user message part",
                  canCache: !0
                })) != null ? a : Z ? v.getCacheControl(C.providerOptions, {
                  type: "user message",
                  canCache: !0
                }) : void 0;
                switch (z.type) {
                  case "text": {
                    I.push({
                      type: "text",
                      text: z.text,
                      cache_control: te
                    });
                    break;
                  }
                  case "file": {
                    if (z.mediaType.startsWith("image/"))
                      I.push({
                        type: "image",
                        source: z.data instanceof URL ? {
                          type: "url",
                          url: z.data.toString()
                        } : {
                          type: "base64",
                          media_type: z.mediaType === "image/*" ? "image/jpeg" : z.mediaType,
                          data: fn(z.data)
                        },
                        cache_control: te
                      });
                    else if (z.mediaType === "application/pdf") {
                      f.add("pdfs-2024-09-25");
                      const P = await E(
                        z.providerOptions
                      ), U = await T(
                        z.providerOptions
                      );
                      I.push({
                        type: "document",
                        source: z.data instanceof URL ? {
                          type: "url",
                          url: z.data.toString()
                        } : {
                          type: "base64",
                          media_type: "application/pdf",
                          data: fn(z.data)
                        },
                        title: (o = U.title) != null ? o : z.filename,
                        ...U.context && { context: U.context },
                        ...P && {
                          citations: { enabled: !0 }
                        },
                        cache_control: te
                      });
                    } else if (z.mediaType === "text/plain") {
                      const P = await E(
                        z.providerOptions
                      ), U = await T(
                        z.providerOptions
                      );
                      I.push({
                        type: "document",
                        source: z.data instanceof URL ? {
                          type: "url",
                          url: z.data.toString()
                        } : {
                          type: "text",
                          media_type: "text/plain",
                          data: Sx(z.data)
                        },
                        title: (s = U.title) != null ? s : z.filename,
                        ...U.context && { context: U.context },
                        ...P && {
                          citations: { enabled: !0 }
                        },
                        cache_control: te
                      });
                    } else
                      throw new lt({
                        functionality: `media type: ${z.mediaType}`
                      });
                    break;
                  }
                }
              }
              break;
            }
            case "tool": {
              for (let N = 0; N < O.length; N++) {
                const z = O[N], Z = N === O.length - 1, te = (i = v.getCacheControl(z.providerOptions, {
                  type: "tool result part",
                  canCache: !0
                })) != null ? i : Z ? v.getCacheControl(C.providerOptions, {
                  type: "tool result message",
                  canCache: !0
                }) : void 0, P = z.output;
                let U;
                switch (P.type) {
                  case "content":
                    U = P.value.map((B) => {
                      switch (B.type) {
                        case "text":
                          return {
                            type: "text",
                            text: B.text
                          };
                        case "media": {
                          if (B.mediaType.startsWith("image/"))
                            return {
                              type: "image",
                              source: {
                                type: "base64",
                                media_type: B.mediaType,
                                data: B.data
                              }
                            };
                          if (B.mediaType === "application/pdf")
                            return f.add("pdfs-2024-09-25"), {
                              type: "document",
                              source: {
                                type: "base64",
                                media_type: B.mediaType,
                                data: B.data
                              }
                            };
                          throw new lt({
                            functionality: `media type: ${B.mediaType}`
                          });
                        }
                      }
                    });
                    break;
                  case "text":
                  case "error-text":
                    U = P.value;
                    break;
                  case "json":
                  case "error-json":
                  default:
                    U = JSON.stringify(P.value);
                    break;
                }
                I.push({
                  type: "tool_result",
                  tool_use_id: z.toolCallId,
                  content: U,
                  is_error: P.type === "error-text" || P.type === "error-json" ? !0 : void 0,
                  cache_control: te
                });
              }
              break;
            }
            default: {
              const N = y;
              throw new Error(`Unsupported role: ${N}`);
            }
          }
        }
        w.push({ role: "user", content: I });
        break;
      }
      case "assistant": {
        const I = [];
        for (let C = 0; C < b.messages.length; C++) {
          const y = b.messages[C], O = C === b.messages.length - 1, { content: N } = y;
          for (let z = 0; z < N.length; z++) {
            const Z = N[z], te = z === N.length - 1, P = (u = v.getCacheControl(Z.providerOptions, {
              type: "assistant message part",
              canCache: !0
            })) != null ? u : te ? v.getCacheControl(y.providerOptions, {
              type: "assistant message",
              canCache: !0
            }) : void 0;
            switch (Z.type) {
              case "text": {
                const U = (c = Z.providerOptions) == null ? void 0 : c.anthropic;
                (U == null ? void 0 : U.type) === "compaction" ? I.push({
                  type: "compaction",
                  content: Z.text,
                  cache_control: P
                }) : I.push({
                  type: "text",
                  text: (
                    // trim the last text part if it's the last message in the block
                    // because Anthropic does not allow trailing whitespace
                    // in pre-filled assistant responses
                    k && O && te ? Z.text.trim() : Z.text
                  ),
                  cache_control: P
                });
                break;
              }
              case "reasoning": {
                if (t) {
                  const U = await Ct({
                    provider: "anthropic",
                    providerOptions: Z.providerOptions,
                    schema: ax
                  });
                  U != null ? U.signature != null ? (v.getCacheControl(Z.providerOptions, {
                    type: "thinking block",
                    canCache: !1
                  }), I.push({
                    type: "thinking",
                    thinking: Z.text,
                    signature: U.signature
                  })) : U.redactedData != null ? (v.getCacheControl(Z.providerOptions, {
                    type: "redacted thinking block",
                    canCache: !1
                  }), I.push({
                    type: "redacted_thinking",
                    data: U.redactedData
                  })) : n.push({
                    type: "other",
                    message: "unsupported reasoning metadata"
                  }) : n.push({
                    type: "other",
                    message: "unsupported reasoning metadata"
                  });
                } else
                  n.push({
                    type: "other",
                    message: "sending reasoning content is disabled for this model"
                  });
                break;
              }
              case "tool-call": {
                if (Z.providerExecuted) {
                  Z.toolName === "code_execution" && Z.input != null && typeof Z.input == "object" && "type" in Z.input && typeof Z.input.type == "string" && (Z.input.type === "bash_code_execution" || Z.input.type === "text_editor_code_execution") ? I.push({
                    type: "server_tool_use",
                    id: Z.toolCallId,
                    name: Z.input.type,
                    // map back to subtool name
                    input: Z.input,
                    cache_control: P
                  }) : Z.toolName === "code_execution" || // code execution 20250522
                  Z.toolName === "web_fetch" || Z.toolName === "web_search" ? I.push({
                    type: "server_tool_use",
                    id: Z.toolCallId,
                    name: Z.toolName,
                    input: Z.input,
                    cache_control: P
                  }) : n.push({
                    type: "other",
                    message: `provider executed tool call for tool ${Z.toolName} is not supported`
                  });
                  break;
                }
                I.push({
                  type: "tool_use",
                  id: Z.toolCallId,
                  name: Z.toolName,
                  input: Z.input,
                  cache_control: P
                });
                break;
              }
              case "tool-result": {
                if (Z.toolName === "code_execution") {
                  const U = Z.output;
                  if (U.type !== "json") {
                    n.push({
                      type: "other",
                      message: `provider executed tool result output type ${U.type} for tool ${Z.toolName} is not supported`
                    });
                    break;
                  }
                  if (U.value == null || typeof U.value != "object" || !("type" in U.value) || typeof U.value.type != "string") {
                    n.push({
                      type: "other",
                      message: `provider executed tool result output value is not a valid code execution result for tool ${Z.toolName}`
                    });
                    break;
                  }
                  if (U.value.type === "code_execution_result") {
                    const B = await Ke({
                      value: U.value,
                      schema: Md
                    });
                    I.push({
                      type: "code_execution_tool_result",
                      tool_use_id: Z.toolCallId,
                      content: {
                        type: B.type,
                        stdout: B.stdout,
                        stderr: B.stderr,
                        return_code: B.return_code
                      },
                      cache_control: P
                    });
                  } else {
                    const B = await Ke({
                      value: U.value,
                      schema: Nd
                    });
                    I.push(
                      B.type === "bash_code_execution_result" || B.type === "bash_code_execution_tool_result_error" ? {
                        type: "bash_code_execution_tool_result",
                        tool_use_id: Z.toolCallId,
                        cache_control: P,
                        content: B
                      } : {
                        type: "text_editor_code_execution_tool_result",
                        tool_use_id: Z.toolCallId,
                        cache_control: P,
                        content: B
                      }
                    );
                  }
                  break;
                }
                if (Z.toolName === "web_fetch") {
                  const U = Z.output;
                  if (U.type !== "json") {
                    n.push({
                      type: "other",
                      message: `provider executed tool result output type ${U.type} for tool ${Z.toolName} is not supported`
                    });
                    break;
                  }
                  const B = await Ke({
                    value: U.value,
                    schema: Rd
                  });
                  I.push({
                    type: "web_fetch_tool_result",
                    tool_use_id: Z.toolCallId,
                    content: {
                      type: "web_fetch_result",
                      url: B.url,
                      retrieved_at: B.retrievedAt,
                      content: {
                        type: "document",
                        title: B.content.title,
                        citations: B.content.citations,
                        source: {
                          type: B.content.source.type,
                          media_type: B.content.source.mediaType,
                          data: B.content.source.data
                        }
                      }
                    },
                    cache_control: P
                  });
                  break;
                }
                if (Z.toolName === "web_search") {
                  const U = Z.output;
                  if (U.type !== "json") {
                    n.push({
                      type: "other",
                      message: `provider executed tool result output type ${U.type} for tool ${Z.toolName} is not supported`
                    });
                    break;
                  }
                  const B = await Ke({
                    value: U.value,
                    schema: Od
                  });
                  I.push({
                    type: "web_search_tool_result",
                    tool_use_id: Z.toolCallId,
                    content: B.map((ke) => ({
                      url: ke.url,
                      title: ke.title,
                      page_age: ke.pageAge,
                      encrypted_content: ke.encryptedContent,
                      type: ke.type
                    })),
                    cache_control: P
                  });
                  break;
                }
                n.push({
                  type: "other",
                  message: `provider executed tool result for tool ${Z.toolName} is not supported`
                });
                break;
              }
            }
          }
        }
        w.push({ role: "assistant", content: I });
        break;
      }
      default: {
        const I = x;
        throw new Error(`content type: ${I}`);
      }
    }
  }
  return {
    prompt: { system: g, messages: w },
    betas: f
  };
}
function Cx(e) {
  const t = [];
  let n;
  for (const r of e) {
    const { role: a } = r;
    switch (a) {
      case "system": {
        (n == null ? void 0 : n.type) !== "system" && (n = { type: "system", messages: [] }, t.push(n)), n.messages.push(r);
        break;
      }
      case "assistant": {
        (n == null ? void 0 : n.type) !== "assistant" && (n = { type: "assistant", messages: [] }, t.push(n)), n.messages.push(r);
        break;
      }
      case "user": {
        (n == null ? void 0 : n.type) !== "user" && (n = { type: "user", messages: [] }, t.push(n)), n.messages.push(r);
        break;
      }
      case "tool": {
        (n == null ? void 0 : n.type) !== "user" && (n = { type: "user", messages: [] }, t.push(n)), n.messages.push(r);
        break;
      }
      default: {
        const o = a;
        throw new Error(`Unsupported role: ${o}`);
      }
    }
  }
  return t;
}
function yl({
  finishReason: e,
  isJsonResponseFromTool: t
}) {
  switch (e) {
    case "pause_turn":
    case "end_turn":
    case "stop_sequence":
      return "stop";
    case "refusal":
      return "content-filter";
    case "tool_use":
      return t ? "stop" : "tool-calls";
    case "max_tokens":
      return "length";
    case "compaction":
      return "other";
    default:
      return "unknown";
  }
}
var $d = /* @__PURE__ */ new Set([
  "date-time",
  "time",
  "date",
  "duration",
  "email",
  "hostname",
  "uri",
  "ipv4",
  "ipv6",
  "uuid"
]), Ax = [
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "multipleOf",
  "minLength",
  "maxLength",
  "pattern",
  "minItems",
  "maxItems",
  "uniqueItems",
  "minProperties",
  "maxProperties",
  "not"
];
function Ox(e) {
  return Pd(e);
}
function on(e) {
  return typeof e == "boolean" || !$x(e) ? e : Pd(e);
}
function Pd(e) {
  const t = {}, n = e;
  if (e.$ref != null)
    return { $ref: e.$ref };
  if (e.$schema != null && (t.$schema = e.$schema), e.$id != null && (t.$id = e.$id), e.title != null && (t.title = e.title), e.description != null && (t.description = e.description), e.default !== void 0 && (t.default = e.default), e.const !== void 0 && (t.const = e.const), e.enum != null && (t.enum = e.enum), e.type != null && (t.type = e.type), e.anyOf != null ? t.anyOf = e.anyOf.map(on) : e.oneOf != null && (t.anyOf = e.oneOf.map(on)), e.allOf != null && (t.allOf = e.allOf.map(on)), e.definitions != null && (t.definitions = Object.fromEntries(
    Object.entries(e.definitions).map(([a, o]) => [
      a,
      on(o)
    ])
  )), n.$defs != null) {
    const a = t;
    a.$defs = Object.fromEntries(
      Object.entries(n.$defs).map(([o, s]) => [
        o,
        on(s)
      ])
    );
  }
  (e.type === "object" || e.properties != null) && (e.properties != null && (t.properties = Object.fromEntries(
    Object.entries(e.properties).map(([a, o]) => [
      a,
      on(o)
    ])
  )), t.additionalProperties = !1, e.required != null && (t.required = e.required)), e.items != null && (t.items = Array.isArray(e.items) ? e.items.map(on) : on(e.items)), typeof e.format == "string" && $d.has(e.format) && (t.format = e.format);
  const r = Rx(e);
  return r != null && (t.description = t.description == null ? r : `${t.description}
${r}`), t;
}
function Rx(e) {
  const t = Ax.flatMap((n) => {
    const r = e[n];
    return r == null || r === !1 ? [] : `${Mx(n)}: ${Nx(r)}`;
  });
  return typeof e.format == "string" && !$d.has(e.format) && t.push(`format: ${e.format}`), t.length === 0 ? void 0 : `${t.join("; ")}.`;
}
function Mx(e) {
  return e.replace(/[A-Z]/g, (t) => ` ${t.toLowerCase()}`);
}
function Nx(e) {
  return typeof e == "string" ? e : JSON.stringify(e);
}
function $x(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function vl(e, t, n) {
  var r;
  if (e.type !== "page_location" && e.type !== "char_location")
    return;
  const a = t[e.document_index];
  if (a)
    return {
      type: "source",
      sourceType: "document",
      id: n(),
      mediaType: a.mediaType,
      title: (r = e.document_title) != null ? r : a.title,
      filename: a.filename,
      providerMetadata: {
        anthropic: e.type === "page_location" ? {
          citedText: e.cited_text,
          startPageNumber: e.start_page_number,
          endPageNumber: e.end_page_number
        } : {
          citedText: e.cited_text,
          startCharIndex: e.start_char_index,
          endCharIndex: e.end_char_index
        }
      }
    };
}
var Px = class {
  constructor(e, t) {
    this.specificationVersion = "v2";
    var n;
    this.modelId = e, this.config = t, this.generateId = (n = t.generateId) != null ? n : it;
  }
  supportsUrl(e) {
    return e.protocol === "https:";
  }
  get provider() {
    return this.config.provider;
  }
  get supportedUrls() {
    var e, t, n;
    return (n = (t = (e = this.config).supportedUrls) == null ? void 0 : t.call(e)) != null ? n : {};
  }
  async getArgs({
    userSuppliedBetas: e,
    prompt: t,
    maxOutputTokens: n,
    temperature: r,
    topP: a,
    topK: o,
    frequencyPenalty: s,
    presencePenalty: i,
    stopSequences: u,
    responseFormat: c,
    seed: f,
    tools: p,
    toolChoice: v,
    providerOptions: g
  }) {
    var w, E, T, h, b, k, x, I;
    const C = [];
    s != null && C.push({
      type: "unsupported-setting",
      setting: "frequencyPenalty"
    }), i != null && C.push({
      type: "unsupported-setting",
      setting: "presencePenalty"
    }), f != null && C.push({
      type: "unsupported-setting",
      setting: "seed"
    }), r != null && r > 1 ? (C.push({
      type: "unsupported-setting",
      setting: "temperature",
      details: `${r} exceeds anthropic maximum of 1.0. clamped to 1.0`
    }), r = 1) : r != null && r < 0 && (C.push({
      type: "unsupported-setting",
      setting: "temperature",
      details: `${r} is below anthropic minimum of 0. clamped to 0`
    }), r = 0), (c == null ? void 0 : c.type) === "json" && (c.schema == null ? C.push({
      type: "unsupported-setting",
      setting: "responseFormat",
      details: "JSON response format requires a schema. The response format is ignored."
    }) : p != null && C.push({
      type: "unsupported-setting",
      setting: "tools",
      details: "JSON response format does not support tools. The provided tools are ignored."
    }));
    const y = await Ct({
      provider: "anthropic",
      providerOptions: g,
      schema: ox
    }), {
      maxOutputTokens: O,
      supportsStructuredOutput: N,
      rejectsSamplingParameters: z,
      isKnownModel: Z
    } = Dx(this.modelId);
    z && (r != null && (C.push({
      type: "unsupported-setting",
      setting: "temperature",
      details: `temperature is not supported by ${this.modelId} and will be ignored`
    }), r = void 0), o != null && (C.push({
      type: "unsupported-setting",
      setting: "topK",
      details: `topK is not supported by ${this.modelId} and will be ignored`
    }), o = void 0), a != null && (C.push({
      type: "unsupported-setting",
      setting: "topP",
      details: `topP is not supported by ${this.modelId} and will be ignored`
    }), a = void 0)), Z || this.modelId.startsWith("claude-");
    const te = (w = y == null ? void 0 : y.structuredOutputMode) != null ? w : "jsonTool", P = te === "outputFormat" || te === "auto" && N, U = (c == null ? void 0 : c.type) === "json" && c.schema != null && !P ? {
      type: "function",
      name: "json",
      description: "Respond with a JSON object.",
      inputSchema: c.schema
    } : void 0, B = new Jo(), { prompt: ke, betas: ee } = await Ex({
      prompt: t,
      sendReasoning: (E = y == null ? void 0 : y.sendReasoning) != null ? E : !0,
      warnings: C,
      cacheControlValidator: B
    }), Ie = (T = y == null ? void 0 : y.thinking) == null ? void 0 : T.type, _e = Ie === "enabled" || Ie === "adaptive";
    let Ce = Ie === "enabled" ? (h = y == null ? void 0 : y.thinking) == null ? void 0 : h.budgetTokens : void 0;
    const ne = Ie === "adaptive" ? (b = y == null ? void 0 : y.thinking) == null ? void 0 : b.display : void 0, ge = n ?? O, me = {
      // model id:
      model: this.modelId,
      // standardized settings:
      max_tokens: ge,
      temperature: r,
      top_k: o,
      top_p: a,
      stop_sequences: u,
      // provider specific settings:
      ..._e && {
        thinking: {
          type: Ie,
          ...Ce != null && { budget_tokens: Ce },
          ...ne != null && { display: ne }
        }
      },
      ...((y == null ? void 0 : y.effort) || (y == null ? void 0 : y.taskBudget) || P && (c == null ? void 0 : c.type) === "json" && c.schema != null) && {
        output_config: {
          ...(y == null ? void 0 : y.effort) && {
            effort: y.effort
          },
          ...(y == null ? void 0 : y.taskBudget) && {
            task_budget: {
              type: y.taskBudget.type,
              total: y.taskBudget.total,
              ...y.taskBudget.remaining != null && {
                remaining: y.taskBudget.remaining
              }
            }
          },
          ...P && (c == null ? void 0 : c.type) === "json" && c.schema != null && {
            format: {
              type: "json_schema",
              schema: Ox(c.schema)
            }
          }
        }
      },
      ...(y == null ? void 0 : y.speed) && {
        speed: y.speed
      },
      ...(y == null ? void 0 : y.inferenceGeo) && {
        inference_geo: y.inferenceGeo
      },
      ...(y == null ? void 0 : y.fallbacks) && y.fallbacks.length > 0 && {
        fallbacks: y.fallbacks
      },
      ...(y == null ? void 0 : y.cacheControl) && {
        cache_control: y.cacheControl
      },
      ...((k = y == null ? void 0 : y.metadata) == null ? void 0 : k.userId) != null && {
        metadata: { user_id: y.metadata.userId }
      },
      // container with agent skills:
      ...(y == null ? void 0 : y.container) && {
        container: {
          id: y.container.id,
          skills: (x = y.container.skills) == null ? void 0 : x.map((S) => ({
            type: S.type,
            skill_id: S.skillId,
            version: S.version
          }))
        }
      },
      // context management:
      ...(y == null ? void 0 : y.contextManagement) && {
        context_management: {
          edits: y.contextManagement.edits.map((S) => {
            const ie = S.type;
            switch (ie) {
              case "clear_tool_uses_20250919":
                return {
                  type: S.type,
                  ...S.trigger !== void 0 && {
                    trigger: S.trigger
                  },
                  ...S.keep !== void 0 && { keep: S.keep },
                  ...S.clearAtLeast !== void 0 && {
                    clear_at_least: S.clearAtLeast
                  },
                  ...S.clearToolInputs !== void 0 && {
                    clear_tool_inputs: S.clearToolInputs
                  },
                  ...S.excludeTools !== void 0 && {
                    exclude_tools: S.excludeTools
                  }
                };
              case "clear_thinking_20251015":
                return {
                  type: S.type,
                  ...S.keep !== void 0 && { keep: S.keep }
                };
              case "compact_20260112":
                return {
                  type: S.type,
                  ...S.trigger !== void 0 && {
                    trigger: S.trigger
                  },
                  ...S.pauseAfterCompaction !== void 0 && {
                    pause_after_compaction: S.pauseAfterCompaction
                  },
                  ...S.instructions !== void 0 && {
                    instructions: S.instructions
                  }
                };
              default:
                C.push({
                  type: "other",
                  message: `Unknown context management strategy: ${ie}`
                });
                return;
            }
          }).filter((S) => S !== void 0)
        }
      },
      // prompt:
      system: ke.system,
      messages: ke.messages
    };
    _e && (Ie === "enabled" && Ce == null && (C.push({
      type: "other",
      message: "thinking budget is required when thinking is enabled. using default budget of 1024 tokens."
    }), me.thinking = {
      type: "enabled",
      budget_tokens: 1024
    }, Ce = 1024), me.temperature != null && (me.temperature = void 0, C.push({
      type: "unsupported-setting",
      setting: "temperature",
      details: "temperature is not supported when thinking is enabled"
    })), o != null && (me.top_k = void 0, C.push({
      type: "unsupported-setting",
      setting: "topK",
      details: "topK is not supported when thinking is enabled"
    })), a != null && (me.top_p = void 0, C.push({
      type: "unsupported-setting",
      setting: "topP",
      details: "topP is not supported when thinking is enabled"
    })), me.max_tokens = ge + (Ce ?? 0)), Z && me.max_tokens > O && (n != null && C.push({
      type: "unsupported-setting",
      setting: "maxOutputTokens",
      details: `${me.max_tokens} (maxOutputTokens + thinkingBudget) is greater than ${this.modelId} ${O} max output tokens. The max output tokens have been limited to ${O}.`
    }), me.max_tokens = O), y != null && y.container && y.container.skills && y.container.skills.length > 0 && (ee.add("code-execution-2025-08-25"), ee.add("skills-2025-10-02"), ee.add("files-api-2025-04-14"), p != null && p.some(
      (S) => S.type === "provider-defined" && (S.id === "anthropic.code_execution_20250825" || S.id === "anthropic.code_execution_20260120")
    ) || C.push({
      type: "other",
      message: "code execution tool is required when using skills"
    })), y != null && y.effort && ee.add("effort-2025-11-24"), y != null && y.taskBudget && ee.add("task-budgets-2026-03-13"), (y == null ? void 0 : y.speed) === "fast" && ee.add("fast-mode-2026-02-01"), y != null && y.fallbacks && y.fallbacks.length > 0 && ee.add("server-side-fallback-2026-06-01"), P && ee.add("structured-outputs-2025-11-13");
    const xe = y == null ? void 0 : y.contextManagement;
    xe && (ee.add("context-management-2025-06-27"), xe.edits.some((S) => S.type === "compact_20260112") && ee.add("compact-2026-01-12"));
    const {
      tools: R,
      toolChoice: re,
      toolWarnings: A,
      betas: W
    } = await _x(
      U != null ? {
        tools: [U],
        toolChoice: { type: "tool", toolName: U.name },
        disableParallelToolUse: !0,
        cacheControlValidator: B
      } : {
        tools: p ?? [],
        toolChoice: v,
        disableParallelToolUse: y == null ? void 0 : y.disableParallelToolUse,
        cacheControlValidator: B
      }
    ), ae = B.getWarnings();
    return {
      args: {
        ...me,
        tools: R,
        tool_choice: re
      },
      warnings: [...C, ...A, ...ae],
      betas: /* @__PURE__ */ new Set([
        ...ee,
        ...W,
        ...e,
        ...(I = y == null ? void 0 : y.anthropicBeta) != null ? I : []
      ]),
      usesJsonResponseTool: U != null
    };
  }
  async getHeaders({
    betas: e,
    headers: t
  }) {
    return yt(
      await et(this.config.headers),
      t,
      e.size > 0 ? { "anthropic-beta": Array.from(e).join(",") } : {}
    );
  }
  async getBetasFromHeaders(e) {
    var t, n;
    const a = (t = (await et(this.config.headers))["anthropic-beta"]) != null ? t : "", o = (n = e == null ? void 0 : e["anthropic-beta"]) != null ? n : "";
    return new Set(
      [
        ...a.toLowerCase().split(","),
        ...o.toLowerCase().split(",")
      ].map((s) => s.trim()).filter((s) => s !== "")
    );
  }
  buildRequestUrl(e) {
    var t, n, r;
    return (r = (n = (t = this.config).buildRequestUrl) == null ? void 0 : n.call(t, this.config.baseURL, e)) != null ? r : `${this.config.baseURL}/messages`;
  }
  transformRequestBody(e, t) {
    var n, r, a;
    return (a = (r = (n = this.config).transformRequestBody) == null ? void 0 : r.call(n, e, t)) != null ? a : e;
  }
  extractCitationDocuments(e) {
    const t = (n) => {
      var r, a;
      if (n.type !== "file" || n.mediaType !== "application/pdf" && n.mediaType !== "text/plain")
        return !1;
      const o = (r = n.providerOptions) == null ? void 0 : r.anthropic, s = o == null ? void 0 : o.citations;
      return (a = s == null ? void 0 : s.enabled) != null ? a : !1;
    };
    return e.filter((n) => n.role === "user").flatMap((n) => n.content).filter(t).map((n) => {
      var r;
      const a = n;
      return {
        title: (r = a.filename) != null ? r : "Untitled Document",
        filename: a.filename,
        mediaType: a.mediaType
      };
    });
  }
  async doGenerate(e) {
    var t, n, r, a, o, s, i, u, c;
    const { args: f, warnings: p, betas: v, usesJsonResponseTool: g } = await this.getArgs({
      ...e,
      userSuppliedBetas: await this.getBetasFromHeaders(e.headers)
    }), w = this.extractCitationDocuments(e.prompt), {
      responseHeaders: E,
      value: T,
      rawValue: h
    } = await vt({
      url: this.buildRequestUrl(!1),
      headers: await this.getHeaders({ betas: v, headers: e.headers }),
      body: this.transformRequestBody(f, v),
      failedResponseHandler: ml,
      successfulResponseHandler: wt(
        nx
      ),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    }), b = [];
    for (const y of T.content)
      switch (y.type) {
        case "text": {
          if (!g && (b.push({ type: "text", text: y.text }), y.citations))
            for (const O of y.citations) {
              const N = vl(
                O,
                w,
                this.generateId
              );
              N && b.push(N);
            }
          break;
        }
        case "thinking": {
          b.push({
            type: "reasoning",
            text: y.thinking,
            providerMetadata: {
              anthropic: {
                signature: y.signature
              }
            }
          });
          break;
        }
        case "redacted_thinking": {
          b.push({
            type: "reasoning",
            text: "",
            providerMetadata: {
              anthropic: {
                redactedData: y.data
              }
            }
          });
          break;
        }
        case "compaction": {
          b.push({
            type: "text",
            text: y.content,
            providerMetadata: {
              anthropic: {
                type: "compaction"
              }
            }
          });
          break;
        }
        case "tool_use": {
          b.push(
            // when a json response tool is used, the tool call becomes the text:
            g ? {
              type: "text",
              text: JSON.stringify(y.input)
            } : {
              type: "tool-call",
              toolCallId: y.id,
              toolName: y.name,
              input: JSON.stringify(y.input)
            }
          );
          break;
        }
        case "server_tool_use": {
          y.name === "text_editor_code_execution" || y.name === "bash_code_execution" ? b.push({
            type: "tool-call",
            toolCallId: y.id,
            toolName: "code_execution",
            input: JSON.stringify({ type: y.name, ...y.input }),
            providerExecuted: !0
          }) : (y.name === "web_search" || y.name === "code_execution" || y.name === "web_fetch") && b.push({
            type: "tool-call",
            toolCallId: y.id,
            toolName: y.name,
            input: JSON.stringify(y.input),
            providerExecuted: !0
          });
          break;
        }
        case "web_fetch_tool_result": {
          y.content.type === "web_fetch_result" ? b.push({
            type: "tool-result",
            toolCallId: y.tool_use_id,
            toolName: "web_fetch",
            result: {
              type: "web_fetch_result",
              url: y.content.url,
              retrievedAt: y.content.retrieved_at,
              content: {
                type: y.content.content.type,
                title: y.content.content.title,
                citations: y.content.content.citations,
                source: {
                  type: y.content.content.source.type,
                  mediaType: y.content.content.source.media_type,
                  data: y.content.content.source.data
                }
              }
            },
            providerExecuted: !0
          }) : y.content.type === "web_fetch_tool_result_error" && b.push({
            type: "tool-result",
            toolCallId: y.tool_use_id,
            toolName: "web_fetch",
            isError: !0,
            result: {
              type: "web_fetch_tool_result_error",
              errorCode: y.content.error_code
            },
            providerExecuted: !0
          });
          break;
        }
        case "web_search_tool_result": {
          if (Array.isArray(y.content)) {
            b.push({
              type: "tool-result",
              toolCallId: y.tool_use_id,
              toolName: "web_search",
              result: y.content.map((O) => {
                var N;
                return {
                  url: O.url,
                  title: O.title,
                  pageAge: (N = O.page_age) != null ? N : null,
                  encryptedContent: O.encrypted_content,
                  type: O.type
                };
              }),
              providerExecuted: !0
            });
            for (const O of y.content)
              b.push({
                type: "source",
                sourceType: "url",
                id: this.generateId(),
                url: O.url,
                title: O.title,
                providerMetadata: {
                  anthropic: {
                    pageAge: (t = O.page_age) != null ? t : null
                  }
                }
              });
          } else
            b.push({
              type: "tool-result",
              toolCallId: y.tool_use_id,
              toolName: "web_search",
              isError: !0,
              result: {
                type: "web_search_tool_result_error",
                errorCode: y.content.error_code
              },
              providerExecuted: !0
            });
          break;
        }
        // code execution 20250522:
        case "code_execution_tool_result": {
          y.content.type === "code_execution_result" ? b.push({
            type: "tool-result",
            toolCallId: y.tool_use_id,
            toolName: "code_execution",
            result: {
              type: y.content.type,
              stdout: y.content.stdout,
              stderr: y.content.stderr,
              return_code: y.content.return_code
            },
            providerExecuted: !0
          }) : y.content.type === "code_execution_tool_result_error" && b.push({
            type: "tool-result",
            toolCallId: y.tool_use_id,
            toolName: "code_execution",
            isError: !0,
            result: {
              type: "code_execution_tool_result_error",
              errorCode: y.content.error_code
            },
            providerExecuted: !0
          });
          break;
        }
        // code execution 20250825:
        case "bash_code_execution_tool_result":
        case "text_editor_code_execution_tool_result": {
          b.push({
            type: "tool-result",
            toolCallId: y.tool_use_id,
            toolName: "code_execution",
            result: y.content,
            providerExecuted: !0
          });
          break;
        }
      }
    let k, x;
    const I = (n = T.usage.iterations) == null ? void 0 : n.some(
      (y) => y.type === "fallback_message"
    );
    if (T.usage.iterations && T.usage.iterations.length > 0 && !I) {
      const y = T.usage.iterations.reduce(
        (O, N) => ({
          input: O.input + N.input_tokens,
          output: O.output + N.output_tokens
        }),
        { input: 0, output: 0 }
      );
      k = y.input, x = y.output;
    } else
      k = T.usage.input_tokens, x = T.usage.output_tokens;
    const C = _l(T.stop_details);
    return {
      content: b,
      finishReason: yl({
        finishReason: T.stop_reason,
        isJsonResponseFromTool: g
      }),
      usage: {
        inputTokens: k,
        outputTokens: x,
        totalTokens: k + x,
        cachedInputTokens: (r = T.usage.cache_read_input_tokens) != null ? r : void 0
      },
      request: { body: f },
      response: {
        id: (a = T.id) != null ? a : void 0,
        modelId: (o = T.model) != null ? o : void 0,
        headers: E,
        body: h
      },
      warnings: p,
      providerMetadata: {
        anthropic: {
          usage: T.usage,
          cacheCreationInputTokens: (s = T.usage.cache_creation_input_tokens) != null ? s : null,
          stopSequence: (i = T.stop_sequence) != null ? i : null,
          ...C != null ? { stopDetails: C } : {},
          iterations: T.usage.iterations ? T.usage.iterations.map((y) => ({
            type: y.type,
            ...y.model != null ? { model: y.model } : {},
            inputTokens: y.input_tokens,
            outputTokens: y.output_tokens
          })) : null,
          container: T.container ? {
            expiresAt: T.container.expires_at,
            id: T.container.id,
            skills: (c = (u = T.container.skills) == null ? void 0 : u.map((y) => ({
              type: y.type,
              skillId: y.skill_id,
              version: y.version
            }))) != null ? c : null
          } : null,
          contextManagement: T.context_management ? {
            appliedEdits: T.context_management.applied_edits.map(
              (y) => {
                switch (y.type) {
                  case "clear_tool_uses_20250919":
                    return {
                      type: y.type,
                      clearedToolUses: y.cleared_tool_uses,
                      clearedInputTokens: y.cleared_input_tokens
                    };
                  case "clear_thinking_20251015":
                    return {
                      type: y.type,
                      clearedThinkingTurns: y.cleared_thinking_turns,
                      clearedInputTokens: y.cleared_input_tokens
                    };
                  case "compact_20260112":
                    return {
                      type: y.type
                    };
                }
              }
            ).filter((y) => y !== void 0)
          } : null
        }
      }
    };
  }
  async doStream(e) {
    var t, n;
    const { args: r, warnings: a, betas: o, usesJsonResponseTool: s } = await this.getArgs({
      ...e,
      userSuppliedBetas: await this.getBetasFromHeaders(e.headers)
    }), i = this.extractCitationDocuments(e.prompt), u = { ...r, stream: !0 }, c = this.buildRequestUrl(!0), { responseHeaders: f, value: p } = await vt({
      url: c,
      headers: await this.getHeaders({ betas: o, headers: e.headers }),
      body: this.transformRequestBody(u, o),
      failedResponseHandler: ml,
      successfulResponseHandler: Er(
        rx
      ),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    });
    let v = "unknown";
    const g = {
      inputTokens: void 0,
      outputTokens: void 0,
      totalTokens: void 0
    }, w = {};
    let E, T = null, h = null, b, k = null, x = null, I = null, C;
    const y = this.generateId, O = p.pipeThrough(
      new TransformStream({
        start(te) {
          te.enqueue({ type: "stream-start", warnings: a });
        },
        transform(te, P) {
          var U, B, ke, ee, Ie, _e, Ce, ne, ge, me, xe;
          if (e.includeRawChunks && P.enqueue({ type: "raw", rawValue: te.rawValue }), !te.success) {
            P.enqueue({ type: "error", error: te.error });
            return;
          }
          const R = te.value;
          switch (R.type) {
            case "ping":
              return;
            case "content_block_start": {
              const re = R.content_block.type;
              if (re === "fallback")
                return;
              switch (C = re, re) {
                case "text": {
                  w[R.index] = { type: "text" }, P.enqueue({
                    type: "text-start",
                    id: String(R.index)
                  });
                  return;
                }
                case "thinking": {
                  w[R.index] = { type: "reasoning" }, P.enqueue({
                    type: "reasoning-start",
                    id: String(R.index)
                  });
                  return;
                }
                case "redacted_thinking": {
                  w[R.index] = { type: "reasoning" }, P.enqueue({
                    type: "reasoning-start",
                    id: String(R.index),
                    providerMetadata: {
                      anthropic: {
                        redactedData: R.content_block.data
                      }
                    }
                  });
                  return;
                }
                case "compaction": {
                  w[R.index] = { type: "text" }, P.enqueue({
                    type: "text-start",
                    id: String(R.index),
                    providerMetadata: {
                      anthropic: {
                        type: "compaction"
                      }
                    }
                  });
                  return;
                }
                case "tool_use": {
                  w[R.index] = s ? { type: "text" } : {
                    type: "tool-call",
                    toolCallId: R.content_block.id,
                    toolName: R.content_block.name,
                    input: "",
                    firstDelta: !0
                  }, P.enqueue(
                    s ? { type: "text-start", id: String(R.index) } : {
                      type: "tool-input-start",
                      id: R.content_block.id,
                      toolName: R.content_block.name
                    }
                  );
                  return;
                }
                case "server_tool_use": {
                  if ([
                    "web_fetch",
                    "web_search",
                    // code execution 20250825:
                    "code_execution",
                    // code execution 20250825 text editor:
                    "text_editor_code_execution",
                    // code execution 20250825 bash:
                    "bash_code_execution"
                  ].includes(R.content_block.name)) {
                    w[R.index] = {
                      type: "tool-call",
                      toolCallId: R.content_block.id,
                      toolName: R.content_block.name,
                      input: "",
                      providerExecuted: !0,
                      firstDelta: !0
                    };
                    const A = R.content_block.name === "text_editor_code_execution" || R.content_block.name === "bash_code_execution" ? "code_execution" : R.content_block.name;
                    P.enqueue({
                      type: "tool-input-start",
                      id: R.content_block.id,
                      toolName: A,
                      providerExecuted: !0
                    });
                  }
                  return;
                }
                case "web_fetch_tool_result": {
                  const A = R.content_block;
                  A.content.type === "web_fetch_result" ? P.enqueue({
                    type: "tool-result",
                    toolCallId: A.tool_use_id,
                    toolName: "web_fetch",
                    result: {
                      type: "web_fetch_result",
                      url: A.content.url,
                      retrievedAt: A.content.retrieved_at,
                      content: {
                        type: A.content.content.type,
                        title: A.content.content.title,
                        citations: A.content.content.citations,
                        source: {
                          type: A.content.content.source.type,
                          mediaType: A.content.content.source.media_type,
                          data: A.content.content.source.data
                        }
                      }
                    },
                    providerExecuted: !0
                  }) : A.content.type === "web_fetch_tool_result_error" && P.enqueue({
                    type: "tool-result",
                    toolCallId: A.tool_use_id,
                    toolName: "web_fetch",
                    isError: !0,
                    result: {
                      type: "web_fetch_tool_result_error",
                      errorCode: A.content.error_code
                    },
                    providerExecuted: !0
                  });
                  return;
                }
                case "web_search_tool_result": {
                  const A = R.content_block;
                  if (Array.isArray(A.content)) {
                    P.enqueue({
                      type: "tool-result",
                      toolCallId: A.tool_use_id,
                      toolName: "web_search",
                      result: A.content.map((W) => {
                        var ae;
                        return {
                          url: W.url,
                          title: W.title,
                          pageAge: (ae = W.page_age) != null ? ae : null,
                          encryptedContent: W.encrypted_content,
                          type: W.type
                        };
                      }),
                      providerExecuted: !0
                    });
                    for (const W of A.content)
                      P.enqueue({
                        type: "source",
                        sourceType: "url",
                        id: y(),
                        url: W.url,
                        title: W.title,
                        providerMetadata: {
                          anthropic: {
                            pageAge: (U = W.page_age) != null ? U : null
                          }
                        }
                      });
                  } else
                    P.enqueue({
                      type: "tool-result",
                      toolCallId: A.tool_use_id,
                      toolName: "web_search",
                      isError: !0,
                      result: {
                        type: "web_search_tool_result_error",
                        errorCode: A.content.error_code
                      },
                      providerExecuted: !0
                    });
                  return;
                }
                // code execution 20250522:
                case "code_execution_tool_result": {
                  const A = R.content_block;
                  A.content.type === "code_execution_result" ? P.enqueue({
                    type: "tool-result",
                    toolCallId: A.tool_use_id,
                    toolName: "code_execution",
                    result: {
                      type: A.content.type,
                      stdout: A.content.stdout,
                      stderr: A.content.stderr,
                      return_code: A.content.return_code
                    },
                    providerExecuted: !0
                  }) : A.content.type === "code_execution_tool_result_error" && P.enqueue({
                    type: "tool-result",
                    toolCallId: A.tool_use_id,
                    toolName: "code_execution",
                    isError: !0,
                    result: {
                      type: "code_execution_tool_result_error",
                      errorCode: A.content.error_code
                    },
                    providerExecuted: !0
                  });
                  return;
                }
                // code execution 20250825:
                case "bash_code_execution_tool_result":
                case "text_editor_code_execution_tool_result": {
                  const A = R.content_block;
                  P.enqueue({
                    type: "tool-result",
                    toolCallId: A.tool_use_id,
                    toolName: "code_execution",
                    result: A.content,
                    providerExecuted: !0
                  });
                  return;
                }
                default: {
                  const A = re;
                  throw new Error(
                    `Unsupported content block type: ${A}`
                  );
                }
              }
            }
            case "content_block_stop": {
              if (w[R.index] != null) {
                const re = w[R.index];
                switch (re.type) {
                  case "text": {
                    P.enqueue({
                      type: "text-end",
                      id: String(R.index)
                    });
                    break;
                  }
                  case "reasoning": {
                    P.enqueue({
                      type: "reasoning-end",
                      id: String(R.index)
                    });
                    break;
                  }
                  case "tool-call":
                    if (!s) {
                      P.enqueue({
                        type: "tool-input-end",
                        id: re.toolCallId
                      });
                      const A = re.toolName === "text_editor_code_execution" || re.toolName === "bash_code_execution" ? "code_execution" : re.toolName;
                      P.enqueue({
                        type: "tool-call",
                        toolCallId: re.toolCallId,
                        toolName: A,
                        input: re.input === "" ? "{}" : re.input,
                        providerExecuted: re.providerExecuted
                      });
                    }
                    break;
                }
                delete w[R.index];
              }
              C = void 0;
              return;
            }
            case "content_block_delta": {
              const re = R.delta.type;
              switch (re) {
                case "text_delta": {
                  if (s)
                    return;
                  P.enqueue({
                    type: "text-delta",
                    id: String(R.index),
                    delta: R.delta.text
                  });
                  return;
                }
                case "thinking_delta": {
                  P.enqueue({
                    type: "reasoning-delta",
                    id: String(R.index),
                    delta: R.delta.thinking
                  });
                  return;
                }
                case "signature_delta": {
                  C === "thinking" && P.enqueue({
                    type: "reasoning-delta",
                    id: String(R.index),
                    delta: "",
                    providerMetadata: {
                      anthropic: {
                        signature: R.delta.signature
                      }
                    }
                  });
                  return;
                }
                case "compaction_delta": {
                  R.delta.content != null && P.enqueue({
                    type: "text-delta",
                    id: String(R.index),
                    delta: R.delta.content
                  });
                  return;
                }
                case "input_json_delta": {
                  const A = w[R.index];
                  let W = R.delta.partial_json;
                  if (W.length === 0)
                    return;
                  if (s) {
                    if ((A == null ? void 0 : A.type) !== "text")
                      return;
                    P.enqueue({
                      type: "text-delta",
                      id: String(R.index),
                      delta: W
                    });
                  } else {
                    if ((A == null ? void 0 : A.type) !== "tool-call")
                      return;
                    A.firstDelta && (A.toolName === "bash_code_execution" || A.toolName === "text_editor_code_execution") && (W = `{"type": "${A.toolName}",${W.substring(1)}`), P.enqueue({
                      type: "tool-input-delta",
                      id: A.toolCallId,
                      delta: W
                    }), A.input += W, A.firstDelta = !1;
                  }
                  return;
                }
                case "citations_delta": {
                  const A = R.delta.citation, W = vl(
                    A,
                    i,
                    y
                  );
                  W && P.enqueue(W);
                  return;
                }
                default: {
                  const A = re;
                  throw new Error(
                    `Unsupported delta type: ${A}`
                  );
                }
              }
            }
            case "message_start": {
              g.inputTokens = R.message.usage.input_tokens, g.cachedInputTokens = (B = R.message.usage.cache_read_input_tokens) != null ? B : void 0, E = {
                ...R.message.usage
              }, T = (ke = R.message.usage.cache_creation_input_tokens) != null ? ke : null, P.enqueue({
                type: "response-metadata",
                id: (ee = R.message.id) != null ? ee : void 0,
                modelId: (Ie = R.message.model) != null ? Ie : void 0
              });
              return;
            }
            case "message_delta": {
              R.usage.cache_read_input_tokens != null && (g.cachedInputTokens = R.usage.cache_read_input_tokens), R.usage.cache_creation_input_tokens != null && (T = R.usage.cache_creation_input_tokens), R.usage.iterations != null && (x = R.usage.iterations);
              const re = (_e = R.usage.iterations) == null ? void 0 : _e.some(
                (A) => A.type === "fallback_message"
              );
              if (R.usage.iterations && R.usage.iterations.length > 0 && !re) {
                const A = R.usage.iterations.reduce(
                  (W, ae) => ({
                    input: W.input + ae.input_tokens,
                    output: W.output + ae.output_tokens
                  }),
                  { input: 0, output: 0 }
                );
                g.inputTokens = A.input, g.outputTokens = A.output;
              } else
                R.usage.input_tokens != null && g.inputTokens !== R.usage.input_tokens && (g.inputTokens = R.usage.input_tokens), g.outputTokens = R.usage.output_tokens;
              g.totalTokens = ((Ce = g.inputTokens) != null ? Ce : 0) + ((ne = g.outputTokens) != null ? ne : 0), v = yl({
                finishReason: R.delta.stop_reason,
                isJsonResponseFromTool: s
              }), b = _l(R.delta.stop_details), h = (ge = R.delta.stop_sequence) != null ? ge : null, k = R.delta.container != null ? {
                expiresAt: R.delta.container.expires_at,
                id: R.delta.container.id,
                skills: (xe = (me = R.delta.container.skills) == null ? void 0 : me.map((A) => ({
                  type: A.type,
                  skillId: A.skill_id,
                  version: A.version
                }))) != null ? xe : null
              } : null, R.context_management != null && (I = {
                appliedEdits: R.context_management.applied_edits.map(
                  (A) => {
                    switch (A.type) {
                      case "clear_tool_uses_20250919":
                        return {
                          type: A.type,
                          clearedToolUses: A.cleared_tool_uses,
                          clearedInputTokens: A.cleared_input_tokens
                        };
                      case "clear_thinking_20251015":
                        return {
                          type: A.type,
                          clearedThinkingTurns: A.cleared_thinking_turns,
                          clearedInputTokens: A.cleared_input_tokens
                        };
                      case "compact_20260112":
                        return {
                          type: A.type
                        };
                    }
                  }
                ).filter((A) => A !== void 0)
              }), E = {
                ...E,
                ...R.usage
              };
              return;
            }
            case "message_stop": {
              P.enqueue({
                type: "finish",
                finishReason: v,
                usage: g,
                providerMetadata: {
                  anthropic: {
                    usage: E ?? null,
                    cacheCreationInputTokens: T,
                    stopSequence: h,
                    ...b != null ? { stopDetails: b } : {},
                    iterations: x ? x.map((re) => ({
                      type: re.type,
                      ...re.model != null ? { model: re.model } : {},
                      inputTokens: re.input_tokens,
                      outputTokens: re.output_tokens
                    })) : null,
                    container: k,
                    contextManagement: I
                  }
                }
              });
              return;
            }
            case "error": {
              P.enqueue({ type: "error", error: R.error });
              return;
            }
            default: {
              const re = R;
              throw new Error(`Unsupported chunk type: ${re}`);
            }
          }
        }
      })
    ), [N, z] = O.tee(), Z = N.getReader();
    try {
      await Z.read();
      let te = await Z.read();
      if (((t = te.value) == null ? void 0 : t.type) === "raw" && (te = await Z.read()), ((n = te.value) == null ? void 0 : n.type) === "error") {
        const P = te.value.error;
        throw new tt({
          message: P.message,
          url: c,
          requestBodyValues: u,
          statusCode: P.type === "overloaded_error" ? 529 : 500,
          responseHeaders: f,
          responseBody: JSON.stringify(P),
          isRetryable: P.type === "overloaded_error"
        });
      }
    } finally {
      Z.cancel().catch(() => {
      }), Z.releaseLock();
    }
    return {
      stream: z,
      request: { body: u },
      response: { headers: f }
    };
  }
};
function Dx(e) {
  return e.includes("claude-opus-4-8") || e.includes("claude-opus-4-7") || e.includes("claude-fable-5") ? {
    maxOutputTokens: 128e3,
    supportsStructuredOutput: !0,
    rejectsSamplingParameters: !0,
    isKnownModel: !0
  } : e.includes("claude-sonnet-4-6") || e.includes("claude-opus-4-6") ? {
    maxOutputTokens: 128e3,
    supportsStructuredOutput: !0,
    rejectsSamplingParameters: !1,
    isKnownModel: !0
  } : e.includes("claude-sonnet-4-5") || e.includes("claude-opus-4-5") || e.includes("claude-haiku-4-5") ? {
    maxOutputTokens: 64e3,
    supportsStructuredOutput: !0,
    rejectsSamplingParameters: !1,
    isKnownModel: !0
  } : e.includes("claude-opus-4-1") ? {
    maxOutputTokens: 32e3,
    supportsStructuredOutput: !0,
    rejectsSamplingParameters: !1,
    isKnownModel: !0
  } : e.includes("claude-sonnet-4-") || e.includes("claude-3-7-sonnet") ? {
    maxOutputTokens: 64e3,
    supportsStructuredOutput: !1,
    rejectsSamplingParameters: !1,
    isKnownModel: !0
  } : e.includes("claude-opus-4-") ? {
    maxOutputTokens: 32e3,
    supportsStructuredOutput: !1,
    rejectsSamplingParameters: !1,
    isKnownModel: !0
  } : e.includes("claude-3-5-haiku") ? {
    maxOutputTokens: 8192,
    supportsStructuredOutput: !1,
    rejectsSamplingParameters: !1,
    isKnownModel: !0
  } : e.includes("claude-3-haiku") ? {
    maxOutputTokens: 4096,
    supportsStructuredOutput: !1,
    rejectsSamplingParameters: !1,
    isKnownModel: !0
  } : {
    maxOutputTokens: 4096,
    supportsStructuredOutput: !1,
    rejectsSamplingParameters: !1,
    isKnownModel: !1
  };
}
function _l(e) {
  if (e != null)
    return {
      type: e.type,
      ...e.category != null ? { category: e.category } : {},
      ...e.explanation != null ? { explanation: e.explanation } : {},
      ...e.recommended_model != null ? { recommendedModel: e.recommended_model } : {}
    };
}
var jx = ce(
  () => G(
    d({
      command: l(),
      restart: Q().optional()
    })
  )
), zx = en({
  id: "anthropic.bash_20241022",
  name: "bash",
  inputSchema: jx
}), Zx = ce(
  () => G(
    d({
      command: l(),
      restart: Q().optional()
    })
  )
), Ux = en({
  id: "anthropic.bash_20250124",
  name: "bash",
  inputSchema: Zx
}), qx = ce(
  () => G(
    we("type", [
      d({
        type: m("code_execution_result"),
        stdout: l(),
        stderr: l(),
        return_code: _(),
        content: $(
          d({
            type: m("code_execution_output"),
            file_id: l()
          })
        ).optional().default([])
      }),
      d({
        type: m("bash_code_execution_result"),
        content: $(
          d({
            type: m("bash_code_execution_output"),
            file_id: l()
          })
        ),
        stdout: l(),
        stderr: l(),
        return_code: _()
      }),
      d({
        type: m("bash_code_execution_tool_result_error"),
        error_code: l()
      }),
      d({
        type: m("text_editor_code_execution_tool_result_error"),
        error_code: l()
      }),
      d({
        type: m("text_editor_code_execution_view_result"),
        content: l(),
        file_type: l(),
        num_lines: _().nullable(),
        start_line: _().nullable(),
        total_lines: _().nullable()
      }),
      d({
        type: m("text_editor_code_execution_create_result"),
        is_file_update: Q()
      }),
      d({
        type: m("text_editor_code_execution_str_replace_result"),
        lines: $(l()).nullable(),
        new_lines: _().nullable(),
        new_start: _().nullable(),
        old_lines: _().nullable(),
        old_start: _().nullable()
      })
    ])
  )
), Lx = ce(
  () => G(
    we("type", [
      d({
        type: m("programmatic-tool-call"),
        code: l()
      }),
      d({
        type: m("bash_code_execution"),
        command: l()
      }),
      we("command", [
        d({
          type: m("text_editor_code_execution"),
          command: m("view"),
          path: l()
        }),
        d({
          type: m("text_editor_code_execution"),
          command: m("create"),
          path: l(),
          file_text: l().nullish()
        }),
        d({
          type: m("text_editor_code_execution"),
          command: m("str_replace"),
          path: l(),
          old_str: l(),
          new_str: l()
        })
      ])
    ])
  )
), Vx = Rt({
  id: "anthropic.code_execution_20260120",
  name: "code_execution",
  inputSchema: Lx,
  outputSchema: qx
}), Fx = (e = {}) => Vx(e), Bx = ce(
  () => G(
    d({
      action: se([
        "key",
        "type",
        "mouse_move",
        "left_click",
        "left_click_drag",
        "right_click",
        "middle_click",
        "double_click",
        "screenshot",
        "cursor_position"
      ]),
      coordinate: $(_().int()).optional(),
      text: l().optional()
    })
  )
), Gx = en({
  id: "anthropic.computer_20241022",
  name: "computer",
  inputSchema: Bx
}), Hx = ce(
  () => G(
    d({
      action: se([
        "key",
        "hold_key",
        "type",
        "cursor_position",
        "mouse_move",
        "left_mouse_down",
        "left_mouse_up",
        "left_click",
        "left_click_drag",
        "right_click",
        "middle_click",
        "double_click",
        "triple_click",
        "scroll",
        "wait",
        "screenshot"
      ]),
      coordinate: Ja([_().int(), _().int()]).optional(),
      duration: _().optional(),
      scroll_amount: _().optional(),
      scroll_direction: se(["up", "down", "left", "right"]).optional(),
      start_coordinate: Ja([_().int(), _().int()]).optional(),
      text: l().optional()
    })
  )
), Wx = en({
  id: "anthropic.computer_20250124",
  name: "computer",
  inputSchema: Hx
}), Jx = ce(
  () => G(
    we("command", [
      d({
        command: m("view"),
        path: l(),
        view_range: Ja([_(), _()]).optional()
      }),
      d({
        command: m("create"),
        path: l(),
        file_text: l()
      }),
      d({
        command: m("str_replace"),
        path: l(),
        old_str: l(),
        new_str: l()
      }),
      d({
        command: m("insert"),
        path: l(),
        insert_line: _(),
        insert_text: l()
      }),
      d({
        command: m("delete"),
        path: l()
      }),
      d({
        command: m("rename"),
        old_path: l(),
        new_path: l()
      })
    ])
  )
), Kx = en({
  id: "anthropic.memory_20250818",
  name: "memory",
  inputSchema: Jx
}), Yx = ce(
  () => G(
    d({
      command: se(["view", "create", "str_replace", "insert", "undo_edit"]),
      path: l(),
      file_text: l().optional(),
      insert_line: _().int().optional(),
      new_str: l().optional(),
      old_str: l().optional(),
      view_range: $(_().int()).optional()
    })
  )
), Xx = en({
  id: "anthropic.text_editor_20241022",
  name: "str_replace_editor",
  inputSchema: Yx
}), Qx = ce(
  () => G(
    d({
      command: se(["view", "create", "str_replace", "insert", "undo_edit"]),
      path: l(),
      file_text: l().optional(),
      insert_line: _().int().optional(),
      new_str: l().optional(),
      old_str: l().optional(),
      view_range: $(_().int()).optional()
    })
  )
), ek = en({
  id: "anthropic.text_editor_20250124",
  name: "str_replace_editor",
  inputSchema: Qx
}), tk = ce(
  () => G(
    d({
      command: se(["view", "create", "str_replace", "insert"]),
      path: l(),
      file_text: l().optional(),
      insert_line: _().int().optional(),
      new_str: l().optional(),
      old_str: l().optional(),
      view_range: $(_().int()).optional()
    })
  )
), nk = en({
  id: "anthropic.text_editor_20250429",
  name: "str_replace_based_edit_tool",
  inputSchema: tk
}), rk = {
  /**
   * The bash tool enables Claude to execute shell commands in a persistent bash session,
   * allowing system operations, script execution, and command-line automation.
   *
   * Image results are supported.
   *
   * Tool name must be `bash`.
   */
  bash_20241022: zx,
  /**
   * The bash tool enables Claude to execute shell commands in a persistent bash session,
   * allowing system operations, script execution, and command-line automation.
   *
   * Image results are supported.
   *
   * Tool name must be `bash`.
   */
  bash_20250124: Ux,
  /**
   * Claude can analyze data, create visualizations, perform complex calculations,
   * run system commands, create and edit files, and process uploaded files directly within
   * the API conversation.
   *
   * The code execution tool allows Claude to run Bash commands and manipulate files,
   * including writing code, in a secure, sandboxed environment.
   *
   * Tool name must be `code_execution`.
   */
  codeExecution_20250522: xx,
  /**
   * Claude can analyze data, create visualizations, perform complex calculations,
   * run system commands, create and edit files, and process uploaded files directly within
   * the API conversation.
   *
   * The code execution tool allows Claude to run both Python and Bash commands and manipulate files,
   * including writing code, in a secure, sandboxed environment.
   *
   * This is the latest version with enhanced Bash support and file operations.
   *
   * Tool name must be `code_execution`.
   */
  codeExecution_20250825: Tx,
  /**
   * Claude can analyze data, create visualizations, perform complex calculations,
   * run system commands, create and edit files, and process uploaded files directly within
   * the API conversation.
   *
   * The code execution tool allows Claude to run both Python and Bash commands and manipulate files,
   * including writing code, in a secure, sandboxed environment.
   *
   * This is the recommended version. Does not require a beta header.
   *
   * Supported models: Claude Opus 4.6, Sonnet 4.6, Sonnet 4.5, Opus 4.5
   */
  codeExecution_20260120: Fx,
  /**
   * Claude can interact with computer environments through the computer use tool, which
   * provides screenshot capabilities and mouse/keyboard control for autonomous desktop interaction.
   *
   * Image results are supported.
   *
   * Tool name must be `computer`.
   *
   * @param displayWidthPx - The width of the display being controlled by the model in pixels.
   * @param displayHeightPx - The height of the display being controlled by the model in pixels.
   * @param displayNumber - The display number to control (only relevant for X11 environments). If specified, the tool will be provided a display number in the tool definition.
   */
  computer_20241022: Gx,
  /**
   * Claude can interact with computer environments through the computer use tool, which
   * provides screenshot capabilities and mouse/keyboard control for autonomous desktop interaction.
   *
   * Image results are supported.
   *
   * Tool name must be `computer`.
   *
   * @param displayWidthPx - The width of the display being controlled by the model in pixels.
   * @param displayHeightPx - The height of the display being controlled by the model in pixels.
   * @param displayNumber - The display number to control (only relevant for X11 environments). If specified, the tool will be provided a display number in the tool definition.
   */
  computer_20250124: Wx,
  /**
   * The memory tool enables Claude to store and retrieve information across conversations through a memory file directory.
   * Claude can create, read, update, and delete files that persist between sessions,
   * allowing it to build knowledge over time without keeping everything in the context window.
   * The memory tool operates client-side—you control where and how the data is stored through your own infrastructure.
   *
   * Supported models: Claude Sonnet 4.5, Claude Sonnet 4, Claude Opus 4.1, Claude Opus 4.
   *
   * Tool name must be `memory`.
   */
  memory_20250818: Kx,
  /**
   * Claude can use an Anthropic-defined text editor tool to view and modify text files,
   * helping you debug, fix, and improve your code or other text documents. This allows Claude
   * to directly interact with your files, providing hands-on assistance rather than just suggesting changes.
   *
   * Supported models: Claude Sonnet 3.5
   *
   * Tool name must be `str_replace_editor`.
   */
  textEditor_20241022: Xx,
  /**
   * Claude can use an Anthropic-defined text editor tool to view and modify text files,
   * helping you debug, fix, and improve your code or other text documents. This allows Claude
   * to directly interact with your files, providing hands-on assistance rather than just suggesting changes.
   *
   * Supported models: Claude Sonnet 3.7
   *
   * Tool name must be `str_replace_editor`.
   */
  textEditor_20250124: ek,
  /**
   * Claude can use an Anthropic-defined text editor tool to view and modify text files,
   * helping you debug, fix, and improve your code or other text documents. This allows Claude
   * to directly interact with your files, providing hands-on assistance rather than just suggesting changes.
   *
   * Note: This version does not support the "undo_edit" command.
   *
   * Tool name must be `str_replace_based_edit_tool`.
   *
   * @deprecated Use textEditor_20250728 instead
   */
  textEditor_20250429: nk,
  /**
   * Claude can use an Anthropic-defined text editor tool to view and modify text files,
   * helping you debug, fix, and improve your code or other text documents. This allows Claude
   * to directly interact with your files, providing hands-on assistance rather than just suggesting changes.
   *
   * Note: This version does not support the "undo_edit" command and adds optional max_characters parameter.
   *
   * Supported models: Claude Sonnet 4, Opus 4, and Opus 4.1
   *
   * Tool name must be `str_replace_based_edit_tool`.
   *
   * @param maxCharacters - Optional maximum number of characters to view in the file
   */
  textEditor_20250728: cx,
  /**
   * Creates a web fetch tool that gives Claude direct access to real-time web content.
   *
   * Tool name must be `web_fetch`.
   *
   * @param maxUses - The max_uses parameter limits the number of web fetches performed
   * @param allowedDomains - Only fetch from these domains
   * @param blockedDomains - Never fetch from these domains
   * @param citations - Unlike web search where citations are always enabled, citations are optional for web fetch. Set "citations": {"enabled": true} to enable Claude to cite specific passages from fetched documents.
   * @param maxContentTokens - The max_content_tokens parameter limits the amount of content that will be included in the context.
   */
  webFetch_20250910: vx,
  /**
   * Creates a web search tool that gives Claude direct access to real-time web content.
   *
   * Tool name must be `web_search`.
   *
   * @param maxUses - Maximum number of web searches Claude can perform during the conversation.
   * @param allowedDomains - Optional list of domains that Claude is allowed to search.
   * @param blockedDomains - Optional list of domains that Claude should avoid when searching.
   * @param userLocation - Optional user location information to provide geographically relevant search results.
   */
  webSearch_20250305: mx
};
function Dd(e = {}) {
  var t, n;
  const r = (t = Ao(
    En({
      settingValue: e.baseURL,
      environmentVariableName: "ANTHROPIC_BASE_URL"
    })
  )) != null ? t : "https://api.anthropic.com/v1", a = (n = e.name) != null ? n : "anthropic.messages", o = () => kn(
    {
      "anthropic-version": "2023-06-01",
      "x-api-key": tc({
        apiKey: e.apiKey,
        environmentVariableName: "ANTHROPIC_API_KEY",
        description: "Anthropic"
      }),
      ...e.headers
    },
    `ai-sdk/anthropic/${ex}`
  ), s = (u) => {
    var c;
    return new Px(u, {
      provider: a,
      baseURL: r,
      headers: o,
      fetch: e.fetch,
      generateId: (c = e.generateId) != null ? c : it,
      supportedUrls: () => ({
        "image/*": [/^https?:\/\/.*$/]
      })
    });
  }, i = function(u) {
    if (new.target)
      throw new Error(
        "The Anthropic model function cannot be called with the new keyword."
      );
    return s(u);
  };
  return i.languageModel = s, i.chat = s, i.messages = s, i.textEmbeddingModel = (u) => {
    throw new Ts({ modelId: u, modelType: "textEmbeddingModel" });
  }, i.imageModel = (u) => {
    throw new Ts({ modelId: u, modelType: "imageModel" });
  }, i.tools = rk, i;
}
Dd();
var Ko = d({
  error: d({
    message: l(),
    // The additional information below is handled loosely to support
    // OpenAI-compatible providers that have slightly different error
    // responses:
    type: l().nullish(),
    param: Et().nullish(),
    code: fe([l(), _()]).nullish()
  })
}), Wt = Gt({
  errorSchema: Ko,
  errorToMessage: (e) => e.error.message
});
function jd(e) {
  const t = e.startsWith("o3") || e.startsWith("o4-mini") || e.startsWith("gpt-5") && !e.startsWith("gpt-5-chat"), n = e.startsWith("gpt-4") || e.startsWith("gpt-5") && !e.startsWith("gpt-5-nano") && !e.startsWith("gpt-5-chat") && !e.startsWith("gpt-5.4-nano") || e.startsWith("o3") || e.startsWith("o4-mini"), r = !(e.startsWith("gpt-3") || e.startsWith("gpt-4") || e.startsWith("chatgpt-4o") || e.startsWith("gpt-5-chat")), a = e.startsWith("gpt-5.1") || e.startsWith("gpt-5.2") || e.startsWith("gpt-5.3") || e.startsWith("gpt-5.4");
  return {
    supportsFlexProcessing: t,
    supportsPriorityProcessing: n,
    isReasoningModel: r,
    systemMessageMode: r ? "developer" : "system",
    supportsNonReasoningParameters: a
  };
}
function ak({
  prompt: e,
  systemMessageMode: t = "system"
}) {
  const n = [], r = [];
  for (const { role: a, content: o } of e)
    switch (a) {
      case "system": {
        switch (t) {
          case "system": {
            n.push({ role: "system", content: o });
            break;
          }
          case "developer": {
            n.push({ role: "developer", content: o });
            break;
          }
          case "remove": {
            r.push({
              type: "other",
              message: "system messages are removed for this model"
            });
            break;
          }
          default: {
            const s = t;
            throw new Error(
              `Unsupported system message mode: ${s}`
            );
          }
        }
        break;
      }
      case "user": {
        if (o.length === 1 && o[0].type === "text") {
          n.push({ role: "user", content: o[0].text });
          break;
        }
        n.push({
          role: "user",
          content: o.map((s, i) => {
            var u, c, f;
            switch (s.type) {
              case "text":
                return { type: "text", text: s.text };
              case "file":
                if (s.mediaType.startsWith("image/")) {
                  const p = s.mediaType === "image/*" ? "image/jpeg" : s.mediaType;
                  return {
                    type: "image_url",
                    image_url: {
                      url: s.data instanceof URL ? s.data.toString() : `data:${p};base64,${fn(s.data)}`,
                      // OpenAI specific extension: image detail
                      detail: (c = (u = s.providerOptions) == null ? void 0 : u.openai) == null ? void 0 : c.imageDetail
                    }
                  };
                } else if (s.mediaType.startsWith("audio/")) {
                  if (s.data instanceof URL)
                    throw new lt({
                      functionality: "audio file parts with URLs"
                    });
                  switch (s.mediaType) {
                    case "audio/wav":
                      return {
                        type: "input_audio",
                        input_audio: {
                          data: fn(s.data),
                          format: "wav"
                        }
                      };
                    case "audio/mp3":
                    case "audio/mpeg":
                      return {
                        type: "input_audio",
                        input_audio: {
                          data: fn(s.data),
                          format: "mp3"
                        }
                      };
                    default:
                      throw new lt({
                        functionality: `audio content parts with media type ${s.mediaType}`
                      });
                  }
                } else if (s.mediaType === "application/pdf") {
                  if (s.data instanceof URL)
                    throw new lt({
                      functionality: "PDF file parts with URLs"
                    });
                  return {
                    type: "file",
                    file: typeof s.data == "string" && s.data.startsWith("file-") ? { file_id: s.data } : {
                      filename: (f = s.filename) != null ? f : `part-${i}.pdf`,
                      file_data: `data:application/pdf;base64,${fn(s.data)}`
                    }
                  };
                } else
                  throw new lt({
                    functionality: `file part media type ${s.mediaType}`
                  });
            }
          })
        });
        break;
      }
      case "assistant": {
        let s = "";
        const i = [];
        for (const u of o)
          switch (u.type) {
            case "text": {
              s += u.text;
              break;
            }
            case "tool-call": {
              i.push({
                id: u.toolCallId,
                type: "function",
                function: {
                  name: u.toolName,
                  arguments: JSON.stringify(u.input)
                }
              });
              break;
            }
          }
        n.push({
          role: "assistant",
          content: s,
          tool_calls: i.length > 0 ? i : void 0
        });
        break;
      }
      case "tool": {
        for (const s of o) {
          const i = s.output;
          let u;
          switch (i.type) {
            case "text":
            case "error-text":
              u = i.value;
              break;
            case "content":
            case "json":
            case "error-json":
              u = JSON.stringify(i.value);
              break;
          }
          n.push({
            role: "tool",
            tool_call_id: s.toolCallId,
            content: u
          });
        }
        break;
      }
      default: {
        const s = a;
        throw new Error(`Unsupported role: ${s}`);
      }
    }
  return { messages: n, warnings: r };
}
function La({
  id: e,
  model: t,
  created: n
}) {
  return {
    id: e ?? void 0,
    modelId: t ?? void 0,
    timestamp: n ? new Date(n * 1e3) : void 0
  };
}
function bl(e) {
  switch (e) {
    case "stop":
      return "stop";
    case "length":
      return "length";
    case "content_filter":
      return "content-filter";
    case "function_call":
    case "tool_calls":
      return "tool-calls";
    default:
      return "unknown";
  }
}
var ok = Ge(
  () => G(
    d({
      id: l().nullish(),
      created: _().nullish(),
      model: l().nullish(),
      choices: $(
        d({
          message: d({
            role: m("assistant").nullish(),
            content: l().nullish(),
            tool_calls: $(
              d({
                id: l().nullish(),
                type: m("function"),
                function: d({
                  name: l(),
                  arguments: l()
                })
              })
            ).nullish(),
            annotations: $(
              d({
                type: m("url_citation"),
                url_citation: d({
                  start_index: _(),
                  end_index: _(),
                  url: l(),
                  title: l()
                })
              })
            ).nullish()
          }),
          index: _(),
          logprobs: d({
            content: $(
              d({
                token: l(),
                logprob: _(),
                top_logprobs: $(
                  d({
                    token: l(),
                    logprob: _()
                  })
                )
              })
            ).nullish()
          }).nullish(),
          finish_reason: l().nullish()
        })
      ),
      usage: d({
        prompt_tokens: _().nullish(),
        completion_tokens: _().nullish(),
        total_tokens: _().nullish(),
        prompt_tokens_details: d({
          cached_tokens: _().nullish()
        }).nullish(),
        completion_tokens_details: d({
          reasoning_tokens: _().nullish(),
          accepted_prediction_tokens: _().nullish(),
          rejected_prediction_tokens: _().nullish()
        }).nullish()
      }).nullish()
    })
  )
), sk = Ge(
  () => G(
    fe([
      d({
        id: l().nullish(),
        created: _().nullish(),
        model: l().nullish(),
        choices: $(
          d({
            delta: d({
              role: se(["assistant"]).nullish(),
              content: l().nullish(),
              tool_calls: $(
                d({
                  index: _(),
                  id: l().nullish(),
                  type: m("function").nullish(),
                  function: d({
                    name: l().nullish(),
                    arguments: l().nullish()
                  })
                })
              ).nullish(),
              annotations: $(
                d({
                  type: m("url_citation"),
                  url_citation: d({
                    start_index: _(),
                    end_index: _(),
                    url: l(),
                    title: l()
                  })
                })
              ).nullish()
            }).nullish(),
            logprobs: d({
              content: $(
                d({
                  token: l(),
                  logprob: _(),
                  top_logprobs: $(
                    d({
                      token: l(),
                      logprob: _()
                    })
                  )
                })
              ).nullish()
            }).nullish(),
            finish_reason: l().nullish(),
            index: _()
          })
        ),
        usage: d({
          prompt_tokens: _().nullish(),
          completion_tokens: _().nullish(),
          total_tokens: _().nullish(),
          prompt_tokens_details: d({
            cached_tokens: _().nullish()
          }).nullish(),
          completion_tokens_details: d({
            reasoning_tokens: _().nullish(),
            accepted_prediction_tokens: _().nullish(),
            rejected_prediction_tokens: _().nullish()
          }).nullish()
        }).nullish()
      }),
      Ko
    ])
  )
), ik = Ge(
  () => G(
    d({
      /**
       * Modify the likelihood of specified tokens appearing in the completion.
       *
       * Accepts a JSON object that maps tokens (specified by their token ID in
       * the GPT tokenizer) to an associated bias value from -100 to 100.
       */
      logitBias: Ye(cy(), _()).optional(),
      /**
       * Return the log probabilities of the tokens.
       *
       * Setting to true will return the log probabilities of the tokens that
       * were generated.
       *
       * Setting to a number will return the log probabilities of the top n
       * tokens that were generated.
       */
      logprobs: fe([Q(), _()]).optional(),
      /**
       * Whether to enable parallel function calling during tool use. Default to true.
       */
      parallelToolCalls: Q().optional(),
      /**
       * A unique identifier representing your end-user, which can help OpenAI to
       * monitor and detect abuse.
       */
      user: l().optional(),
      /**
       * Reasoning effort for reasoning models. Defaults to `medium`.
       */
      reasoningEffort: se(["none", "minimal", "low", "medium", "high", "xhigh"]).optional(),
      /**
       * Maximum number of completion tokens to generate. Useful for reasoning models.
       */
      maxCompletionTokens: _().optional(),
      /**
       * Whether to enable persistence in responses API.
       */
      store: Q().optional(),
      /**
       * Metadata to associate with the request.
       */
      metadata: Ye(l().max(64), l().max(512)).optional(),
      /**
       * Parameters for prediction mode.
       */
      prediction: Ye(l(), Et()).optional(),
      /**
       * Whether to use structured outputs.
       *
       * @default true
       */
      structuredOutputs: Q().optional(),
      /**
       * Service tier for the request.
       * - 'auto': Default service tier. The request will be processed with the service tier configured in the
       *           Project settings. Unless otherwise configured, the Project will use 'default'.
       * - 'flex': 50% cheaper processing at the cost of increased latency. Only available for o3 and o4-mini models.
       * - 'priority': Higher-speed processing with predictably low latency at premium cost. Available for Enterprise customers.
       * - 'default': The request will be processed with the standard pricing and performance for the selected model.
       *
       * @default 'auto'
       */
      serviceTier: se(["auto", "flex", "priority", "default"]).optional(),
      /**
       * Whether to use strict JSON schema validation.
       *
       * @default false
       */
      strictJsonSchema: Q().optional(),
      /**
       * Controls the verbosity of the model's responses.
       * Lower values will result in more concise responses, while higher values will result in more verbose responses.
       */
      textVerbosity: se(["low", "medium", "high"]).optional(),
      /**
       * A cache key for prompt caching. Allows manual control over prompt caching behavior.
       * Useful for improving cache hit rates and working around automatic caching issues.
       */
      promptCacheKey: l().optional(),
      /**
       * The retention policy for the prompt cache.
       * - 'in_memory': Default. Standard prompt caching behavior.
       * - '24h': Extended prompt caching that keeps cached prefixes active for up to 24 hours.
       *          Currently only available for 5.1 series models.
       *
       * @default 'in_memory'
       */
      promptCacheRetention: se(["in_memory", "24h"]).optional(),
      /**
       * A stable identifier used to help detect users of your application
       * that may be violating OpenAI's usage policies. The IDs should be a
       * string that uniquely identifies each user. We recommend hashing their
       * username or email address, in order to avoid sending us any identifying
       * information.
       */
      safetyIdentifier: l().optional()
    })
  )
);
function lk({
  tools: e,
  toolChoice: t,
  structuredOutputs: n,
  strictJsonSchema: r
}) {
  e = e != null && e.length ? e : void 0;
  const a = [];
  if (e == null)
    return { tools: void 0, toolChoice: void 0, toolWarnings: a };
  const o = [];
  for (const i of e)
    switch (i.type) {
      case "function":
        o.push({
          type: "function",
          function: {
            name: i.name,
            description: i.description,
            parameters: i.inputSchema,
            strict: n ? r : void 0
          }
        });
        break;
      default:
        a.push({ type: "unsupported-tool", tool: i });
        break;
    }
  if (t == null)
    return { tools: o, toolChoice: void 0, toolWarnings: a };
  const s = t.type;
  switch (s) {
    case "auto":
    case "none":
    case "required":
      return { tools: o, toolChoice: s, toolWarnings: a };
    case "tool":
      return {
        tools: o,
        toolChoice: {
          type: "function",
          function: {
            name: t.toolName
          }
        },
        toolWarnings: a
      };
    default: {
      const i = s;
      throw new lt({
        functionality: `tool choice type: ${i}`
      });
    }
  }
}
var uk = class {
  constructor(e, t) {
    this.specificationVersion = "v2", this.supportedUrls = {
      "image/*": [/^https?:\/\/.*$/]
    }, this.modelId = e, this.config = t;
  }
  get provider() {
    return this.config.provider;
  }
  async getArgs({
    prompt: e,
    maxOutputTokens: t,
    temperature: n,
    topP: r,
    topK: a,
    frequencyPenalty: o,
    presencePenalty: s,
    stopSequences: i,
    responseFormat: u,
    seed: c,
    tools: f,
    toolChoice: p,
    providerOptions: v
  }) {
    var g, w, E, T;
    const h = [], b = (g = await Ct({
      provider: "openai",
      providerOptions: v,
      schema: ik
    })) != null ? g : {}, k = (w = b.structuredOutputs) != null ? w : !0, x = jd(this.modelId);
    a != null && h.push({
      type: "unsupported-setting",
      setting: "topK"
    }), (u == null ? void 0 : u.type) === "json" && u.schema != null && !k && h.push({
      type: "unsupported-setting",
      setting: "responseFormat",
      details: "JSON response format schema is only supported with structuredOutputs"
    });
    const { messages: I, warnings: C } = ak(
      {
        prompt: e,
        systemMessageMode: x.systemMessageMode
      }
    );
    h.push(...C);
    const y = (E = b.strictJsonSchema) != null ? E : !1, O = {
      // model id:
      model: this.modelId,
      // model specific settings:
      logit_bias: b.logitBias,
      logprobs: b.logprobs === !0 || typeof b.logprobs == "number" ? !0 : void 0,
      top_logprobs: typeof b.logprobs == "number" ? b.logprobs : typeof b.logprobs == "boolean" && b.logprobs ? 0 : void 0,
      user: b.user,
      parallel_tool_calls: b.parallelToolCalls,
      // standardized settings:
      max_tokens: t,
      temperature: n,
      top_p: r,
      frequency_penalty: o,
      presence_penalty: s,
      response_format: (u == null ? void 0 : u.type) === "json" ? k && u.schema != null ? {
        type: "json_schema",
        json_schema: {
          schema: u.schema,
          strict: y,
          name: (T = u.name) != null ? T : "response",
          description: u.description
        }
      } : { type: "json_object" } : void 0,
      stop: i,
      seed: c,
      verbosity: b.textVerbosity,
      // openai specific settings:
      // TODO AI SDK 6: remove, we auto-map maxOutputTokens now
      max_completion_tokens: b.maxCompletionTokens,
      store: b.store,
      metadata: b.metadata,
      prediction: b.prediction,
      reasoning_effort: b.reasoningEffort,
      service_tier: b.serviceTier,
      prompt_cache_key: b.promptCacheKey,
      prompt_cache_retention: b.promptCacheRetention,
      safety_identifier: b.safetyIdentifier,
      // messages:
      messages: I
    };
    x.isReasoningModel ? ((b.reasoningEffort !== "none" || !x.supportsNonReasoningParameters) && (O.temperature != null && (O.temperature = void 0, h.push({
      type: "unsupported-setting",
      setting: "temperature",
      details: "temperature is not supported for reasoning models"
    })), O.top_p != null && (O.top_p = void 0, h.push({
      type: "unsupported-setting",
      setting: "topP",
      details: "topP is not supported for reasoning models"
    })), O.logprobs != null && (O.logprobs = void 0, h.push({
      type: "other",
      message: "logprobs is not supported for reasoning models"
    }))), O.frequency_penalty != null && (O.frequency_penalty = void 0, h.push({
      type: "unsupported-setting",
      setting: "frequencyPenalty",
      details: "frequencyPenalty is not supported for reasoning models"
    })), O.presence_penalty != null && (O.presence_penalty = void 0, h.push({
      type: "unsupported-setting",
      setting: "presencePenalty",
      details: "presencePenalty is not supported for reasoning models"
    })), O.logit_bias != null && (O.logit_bias = void 0, h.push({
      type: "other",
      message: "logitBias is not supported for reasoning models"
    })), O.top_logprobs != null && (O.top_logprobs = void 0, h.push({
      type: "other",
      message: "topLogprobs is not supported for reasoning models"
    })), O.max_tokens != null && (O.max_completion_tokens == null && (O.max_completion_tokens = O.max_tokens), O.max_tokens = void 0)) : (this.modelId.startsWith("gpt-4o-search-preview") || this.modelId.startsWith("gpt-4o-mini-search-preview")) && O.temperature != null && (O.temperature = void 0, h.push({
      type: "unsupported-setting",
      setting: "temperature",
      details: "temperature is not supported for the search preview models and has been removed."
    })), b.serviceTier === "flex" && !x.supportsFlexProcessing && (h.push({
      type: "unsupported-setting",
      setting: "serviceTier",
      details: "flex processing is only available for o3, o4-mini, and gpt-5 models"
    }), O.service_tier = void 0), b.serviceTier === "priority" && !x.supportsPriorityProcessing && (h.push({
      type: "unsupported-setting",
      setting: "serviceTier",
      details: "priority processing is only available for supported models (gpt-4, gpt-5, gpt-5-mini, o3, o4-mini) and requires Enterprise access. gpt-5-nano is not supported"
    }), O.service_tier = void 0);
    const {
      tools: N,
      toolChoice: z,
      toolWarnings: Z
    } = lk({
      tools: f,
      toolChoice: p,
      structuredOutputs: k,
      strictJsonSchema: y
    });
    return {
      args: {
        ...O,
        tools: N,
        tool_choice: z
      },
      warnings: [...h, ...Z]
    };
  }
  async doGenerate(e) {
    var t, n, r, a, o, s, i, u, c, f, p, v, g, w;
    const { args: E, warnings: T } = await this.getArgs(e), {
      responseHeaders: h,
      value: b,
      rawValue: k
    } = await vt({
      url: this.config.url({
        path: "/chat/completions",
        modelId: this.modelId
      }),
      headers: yt(this.config.headers(), e.headers),
      body: E,
      failedResponseHandler: Wt,
      successfulResponseHandler: wt(
        ok
      ),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    }), x = b.choices[0], I = [], C = x.message.content;
    C != null && C.length > 0 && I.push({ type: "text", text: C });
    for (const z of (t = x.message.tool_calls) != null ? t : [])
      I.push({
        type: "tool-call",
        toolCallId: (n = z.id) != null ? n : it(),
        toolName: z.function.name,
        input: z.function.arguments
      });
    for (const z of (r = x.message.annotations) != null ? r : [])
      I.push({
        type: "source",
        sourceType: "url",
        id: it(),
        url: z.url_citation.url,
        title: z.url_citation.title
      });
    const y = (a = b.usage) == null ? void 0 : a.completion_tokens_details, O = (o = b.usage) == null ? void 0 : o.prompt_tokens_details, N = { openai: {} };
    return (y == null ? void 0 : y.accepted_prediction_tokens) != null && (N.openai.acceptedPredictionTokens = y == null ? void 0 : y.accepted_prediction_tokens), (y == null ? void 0 : y.rejected_prediction_tokens) != null && (N.openai.rejectedPredictionTokens = y == null ? void 0 : y.rejected_prediction_tokens), ((s = x.logprobs) == null ? void 0 : s.content) != null && (N.openai.logprobs = x.logprobs.content), {
      content: I,
      finishReason: bl(x.finish_reason),
      usage: {
        inputTokens: (u = (i = b.usage) == null ? void 0 : i.prompt_tokens) != null ? u : void 0,
        outputTokens: (f = (c = b.usage) == null ? void 0 : c.completion_tokens) != null ? f : void 0,
        totalTokens: (v = (p = b.usage) == null ? void 0 : p.total_tokens) != null ? v : void 0,
        reasoningTokens: (g = y == null ? void 0 : y.reasoning_tokens) != null ? g : void 0,
        cachedInputTokens: (w = O == null ? void 0 : O.cached_tokens) != null ? w : void 0
      },
      request: { body: E },
      response: {
        ...La(b),
        headers: h,
        body: k
      },
      warnings: T,
      providerMetadata: N
    };
  }
  async doStream(e) {
    const { args: t, warnings: n } = await this.getArgs(e), r = {
      ...t,
      stream: !0,
      stream_options: {
        include_usage: !0
      }
    }, { responseHeaders: a, value: o } = await vt({
      url: this.config.url({
        path: "/chat/completions",
        modelId: this.modelId
      }),
      headers: yt(this.config.headers(), e.headers),
      body: r,
      failedResponseHandler: Wt,
      successfulResponseHandler: Er(
        sk
      ),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    }), s = [];
    let i = "unknown";
    const u = {
      inputTokens: void 0,
      outputTokens: void 0,
      totalTokens: void 0
    };
    let c = !1, f = !1;
    const p = { openai: {} };
    return {
      stream: o.pipeThrough(
        new TransformStream({
          start(v) {
            v.enqueue({ type: "stream-start", warnings: n });
          },
          transform(v, g) {
            var w, E, T, h, b, k, x, I, C, y, O, N, z, Z, te, P, U, B, ke, ee, Ie, _e, Ce, ne;
            if (e.includeRawChunks && g.enqueue({ type: "raw", rawValue: v.rawValue }), !v.success) {
              i = "error", g.enqueue({ type: "error", error: v.error });
              return;
            }
            const ge = v.value;
            if ("error" in ge) {
              i = "error", g.enqueue({ type: "error", error: ge.error });
              return;
            }
            if (!c) {
              const R = La(ge);
              Object.values(R).some(Boolean) && (c = !0, g.enqueue({
                type: "response-metadata",
                ...La(ge)
              }));
            }
            ge.usage != null && (u.inputTokens = (w = ge.usage.prompt_tokens) != null ? w : void 0, u.outputTokens = (E = ge.usage.completion_tokens) != null ? E : void 0, u.totalTokens = (T = ge.usage.total_tokens) != null ? T : void 0, u.reasoningTokens = (b = (h = ge.usage.completion_tokens_details) == null ? void 0 : h.reasoning_tokens) != null ? b : void 0, u.cachedInputTokens = (x = (k = ge.usage.prompt_tokens_details) == null ? void 0 : k.cached_tokens) != null ? x : void 0, ((I = ge.usage.completion_tokens_details) == null ? void 0 : I.accepted_prediction_tokens) != null && (p.openai.acceptedPredictionTokens = (C = ge.usage.completion_tokens_details) == null ? void 0 : C.accepted_prediction_tokens), ((y = ge.usage.completion_tokens_details) == null ? void 0 : y.rejected_prediction_tokens) != null && (p.openai.rejectedPredictionTokens = (O = ge.usage.completion_tokens_details) == null ? void 0 : O.rejected_prediction_tokens));
            const me = ge.choices[0];
            if ((me == null ? void 0 : me.finish_reason) != null && (i = bl(me.finish_reason)), ((N = me == null ? void 0 : me.logprobs) == null ? void 0 : N.content) != null && (p.openai.logprobs = me.logprobs.content), (me == null ? void 0 : me.delta) == null)
              return;
            const xe = me.delta;
            if (xe.content != null && (f || (g.enqueue({ type: "text-start", id: "0" }), f = !0), g.enqueue({
              type: "text-delta",
              id: "0",
              delta: xe.content
            })), xe.tool_calls != null)
              for (const R of xe.tool_calls) {
                const re = R.index;
                if (s[re] == null) {
                  if (R.type != null && R.type !== "function")
                    throw new xa({
                      data: R,
                      message: "Expected 'function' type."
                    });
                  if (R.id == null)
                    throw new xa({
                      data: R,
                      message: "Expected 'id' to be a string."
                    });
                  if (((z = R.function) == null ? void 0 : z.name) == null)
                    throw new xa({
                      data: R,
                      message: "Expected 'function.name' to be a string."
                    });
                  g.enqueue({
                    type: "tool-input-start",
                    id: R.id,
                    toolName: R.function.name
                  }), s[re] = {
                    id: R.id,
                    type: "function",
                    function: {
                      name: R.function.name,
                      arguments: (Z = R.function.arguments) != null ? Z : ""
                    },
                    hasFinished: !1
                  };
                  const W = s[re];
                  ((te = W.function) == null ? void 0 : te.name) != null && ((P = W.function) == null ? void 0 : P.arguments) != null && (W.function.arguments.length > 0 && g.enqueue({
                    type: "tool-input-delta",
                    id: W.id,
                    delta: W.function.arguments
                  }), wi(W.function.arguments) && (g.enqueue({
                    type: "tool-input-end",
                    id: W.id
                  }), g.enqueue({
                    type: "tool-call",
                    toolCallId: (U = W.id) != null ? U : it(),
                    toolName: W.function.name,
                    input: W.function.arguments
                  }), W.hasFinished = !0));
                  continue;
                }
                const A = s[re];
                A.hasFinished || (((B = R.function) == null ? void 0 : B.arguments) != null && (A.function.arguments += (ee = (ke = R.function) == null ? void 0 : ke.arguments) != null ? ee : ""), g.enqueue({
                  type: "tool-input-delta",
                  id: A.id,
                  delta: (Ie = R.function.arguments) != null ? Ie : ""
                }), ((_e = A.function) == null ? void 0 : _e.name) != null && ((Ce = A.function) == null ? void 0 : Ce.arguments) != null && wi(A.function.arguments) && (g.enqueue({
                  type: "tool-input-end",
                  id: A.id
                }), g.enqueue({
                  type: "tool-call",
                  toolCallId: (ne = A.id) != null ? ne : it(),
                  toolName: A.function.name,
                  input: A.function.arguments
                }), A.hasFinished = !0));
              }
            if (xe.annotations != null)
              for (const R of xe.annotations)
                g.enqueue({
                  type: "source",
                  sourceType: "url",
                  id: it(),
                  url: R.url_citation.url,
                  title: R.url_citation.title
                });
          },
          flush(v) {
            f && v.enqueue({ type: "text-end", id: "0" }), v.enqueue({
              type: "finish",
              finishReason: i,
              usage: u,
              ...p != null ? { providerMetadata: p } : {}
            });
          }
        })
      ),
      request: { body: r },
      response: { headers: a }
    };
  }
};
function ck({
  prompt: e,
  user: t = "user",
  assistant: n = "assistant"
}) {
  let r = "";
  e[0].role === "system" && (r += `${e[0].content}

`, e = e.slice(1));
  for (const { role: a, content: o } of e)
    switch (a) {
      case "system":
        throw new sn({
          message: "Unexpected system message in prompt: ${content}",
          prompt: e
        });
      case "user": {
        const s = o.map((i) => {
          switch (i.type) {
            case "text":
              return i.text;
          }
        }).filter(Boolean).join("");
        r += `${t}:
${s}

`;
        break;
      }
      case "assistant": {
        const s = o.map((i) => {
          switch (i.type) {
            case "text":
              return i.text;
            case "tool-call":
              throw new lt({
                functionality: "tool-call messages"
              });
          }
        }).join("");
        r += `${n}:
${s}

`;
        break;
      }
      case "tool":
        throw new lt({
          functionality: "tool messages"
        });
      default: {
        const s = a;
        throw new Error(`Unsupported role: ${s}`);
      }
    }
  return r += `${n}:
`, {
    prompt: r,
    stopSequences: [`
${t}:`]
  };
}
function wl({
  id: e,
  model: t,
  created: n
}) {
  return {
    id: e ?? void 0,
    modelId: t ?? void 0,
    timestamp: n != null ? new Date(n * 1e3) : void 0
  };
}
function xl(e) {
  switch (e) {
    case "stop":
      return "stop";
    case "length":
      return "length";
    case "content_filter":
      return "content-filter";
    case "function_call":
    case "tool_calls":
      return "tool-calls";
    default:
      return "unknown";
  }
}
var dk = Ge(
  () => G(
    d({
      id: l().nullish(),
      created: _().nullish(),
      model: l().nullish(),
      choices: $(
        d({
          text: l(),
          finish_reason: l(),
          logprobs: d({
            tokens: $(l()),
            token_logprobs: $(_()),
            top_logprobs: $(Ye(l(), _())).nullish()
          }).nullish()
        })
      ),
      usage: d({
        prompt_tokens: _(),
        completion_tokens: _(),
        total_tokens: _()
      }).nullish()
    })
  )
), pk = Ge(
  () => G(
    fe([
      d({
        id: l().nullish(),
        created: _().nullish(),
        model: l().nullish(),
        choices: $(
          d({
            text: l(),
            finish_reason: l().nullish(),
            index: _(),
            logprobs: d({
              tokens: $(l()),
              token_logprobs: $(_()),
              top_logprobs: $(Ye(l(), _())).nullish()
            }).nullish()
          })
        ),
        usage: d({
          prompt_tokens: _(),
          completion_tokens: _(),
          total_tokens: _()
        }).nullish()
      }),
      Ko
    ])
  )
), kl = Ge(
  () => G(
    d({
      /**
      Echo back the prompt in addition to the completion.
         */
      echo: Q().optional(),
      /**
      Modify the likelihood of specified tokens appearing in the completion.
      
      Accepts a JSON object that maps tokens (specified by their token ID in
      the GPT tokenizer) to an associated bias value from -100 to 100. You
      can use this tokenizer tool to convert text to token IDs. Mathematically,
      the bias is added to the logits generated by the model prior to sampling.
      The exact effect will vary per model, but values between -1 and 1 should
      decrease or increase likelihood of selection; values like -100 or 100
      should result in a ban or exclusive selection of the relevant token.
      
      As an example, you can pass {"50256": -100} to prevent the <|endoftext|>
      token from being generated.
       */
      logitBias: Ye(l(), _()).optional(),
      /**
      The suffix that comes after a completion of inserted text.
       */
      suffix: l().optional(),
      /**
      A unique identifier representing your end-user, which can help OpenAI to
      monitor and detect abuse. Learn more.
       */
      user: l().optional(),
      /**
      Return the log probabilities of the tokens. Including logprobs will increase
      the response size and can slow down response times. However, it can
      be useful to better understand how the model is behaving.
      Setting to true will return the log probabilities of the tokens that
      were generated.
      Setting to a number will return the log probabilities of the top n
      tokens that were generated.
         */
      logprobs: fe([Q(), _()]).optional()
    })
  )
), fk = class {
  constructor(e, t) {
    this.specificationVersion = "v2", this.supportedUrls = {
      // No URLs are supported for completion models.
    }, this.modelId = e, this.config = t;
  }
  get providerOptionsName() {
    return this.config.provider.split(".")[0].trim();
  }
  get provider() {
    return this.config.provider;
  }
  async getArgs({
    prompt: e,
    maxOutputTokens: t,
    temperature: n,
    topP: r,
    topK: a,
    frequencyPenalty: o,
    presencePenalty: s,
    stopSequences: i,
    responseFormat: u,
    tools: c,
    toolChoice: f,
    seed: p,
    providerOptions: v
  }) {
    const g = [], w = {
      ...await Ct({
        provider: "openai",
        providerOptions: v,
        schema: kl
      }),
      ...await Ct({
        provider: this.providerOptionsName,
        providerOptions: v,
        schema: kl
      })
    };
    a != null && g.push({ type: "unsupported-setting", setting: "topK" }), c != null && c.length && g.push({ type: "unsupported-setting", setting: "tools" }), f != null && g.push({ type: "unsupported-setting", setting: "toolChoice" }), u != null && u.type !== "text" && g.push({
      type: "unsupported-setting",
      setting: "responseFormat",
      details: "JSON response format is not supported."
    });
    const { prompt: E, stopSequences: T } = ck({ prompt: e }), h = [...T ?? [], ...i ?? []];
    return {
      args: {
        // model id:
        model: this.modelId,
        // model specific settings:
        echo: w.echo,
        logit_bias: w.logitBias,
        logprobs: (w == null ? void 0 : w.logprobs) === !0 ? 0 : (w == null ? void 0 : w.logprobs) === !1 || w == null ? void 0 : w.logprobs,
        suffix: w.suffix,
        user: w.user,
        // standardized settings:
        max_tokens: t,
        temperature: n,
        top_p: r,
        frequency_penalty: o,
        presence_penalty: s,
        seed: p,
        // prompt:
        prompt: E,
        // stop sequences:
        stop: h.length > 0 ? h : void 0
      },
      warnings: g
    };
  }
  async doGenerate(e) {
    var t, n, r;
    const { args: a, warnings: o } = await this.getArgs(e), {
      responseHeaders: s,
      value: i,
      rawValue: u
    } = await vt({
      url: this.config.url({
        path: "/completions",
        modelId: this.modelId
      }),
      headers: yt(this.config.headers(), e.headers),
      body: a,
      failedResponseHandler: Wt,
      successfulResponseHandler: wt(
        dk
      ),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    }), c = i.choices[0], f = { openai: {} };
    return c.logprobs != null && (f.openai.logprobs = c.logprobs), {
      content: [{ type: "text", text: c.text }],
      usage: {
        inputTokens: (t = i.usage) == null ? void 0 : t.prompt_tokens,
        outputTokens: (n = i.usage) == null ? void 0 : n.completion_tokens,
        totalTokens: (r = i.usage) == null ? void 0 : r.total_tokens
      },
      finishReason: xl(c.finish_reason),
      request: { body: a },
      response: {
        ...wl(i),
        headers: s,
        body: u
      },
      providerMetadata: f,
      warnings: o
    };
  }
  async doStream(e) {
    const { args: t, warnings: n } = await this.getArgs(e), r = {
      ...t,
      stream: !0,
      stream_options: {
        include_usage: !0
      }
    }, { responseHeaders: a, value: o } = await vt({
      url: this.config.url({
        path: "/completions",
        modelId: this.modelId
      }),
      headers: yt(this.config.headers(), e.headers),
      body: r,
      failedResponseHandler: Wt,
      successfulResponseHandler: Er(
        pk
      ),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    });
    let s = "unknown";
    const i = { openai: {} }, u = {
      inputTokens: void 0,
      outputTokens: void 0,
      totalTokens: void 0
    };
    let c = !0;
    return {
      stream: o.pipeThrough(
        new TransformStream({
          start(f) {
            f.enqueue({ type: "stream-start", warnings: n });
          },
          transform(f, p) {
            if (e.includeRawChunks && p.enqueue({ type: "raw", rawValue: f.rawValue }), !f.success) {
              s = "error", p.enqueue({ type: "error", error: f.error });
              return;
            }
            const v = f.value;
            if ("error" in v) {
              s = "error", p.enqueue({ type: "error", error: v.error });
              return;
            }
            c && (c = !1, p.enqueue({
              type: "response-metadata",
              ...wl(v)
            }), p.enqueue({ type: "text-start", id: "0" })), v.usage != null && (u.inputTokens = v.usage.prompt_tokens, u.outputTokens = v.usage.completion_tokens, u.totalTokens = v.usage.total_tokens);
            const g = v.choices[0];
            (g == null ? void 0 : g.finish_reason) != null && (s = xl(g.finish_reason)), (g == null ? void 0 : g.logprobs) != null && (i.openai.logprobs = g.logprobs), (g == null ? void 0 : g.text) != null && g.text.length > 0 && p.enqueue({
              type: "text-delta",
              id: "0",
              delta: g.text
            });
          },
          flush(f) {
            c || f.enqueue({ type: "text-end", id: "0" }), f.enqueue({
              type: "finish",
              finishReason: s,
              providerMetadata: i,
              usage: u
            });
          }
        })
      ),
      request: { body: r },
      response: { headers: a }
    };
  }
}, mk = Ge(
  () => G(
    d({
      /**
      The number of dimensions the resulting output embeddings should have.
      Only supported in text-embedding-3 and later models.
         */
      dimensions: _().optional(),
      /**
      A unique identifier representing your end-user, which can help OpenAI to
      monitor and detect abuse. Learn more.
      */
      user: l().optional()
    })
  )
), hk = Ge(
  () => G(
    d({
      data: $(d({ embedding: $(_()) })),
      usage: d({ prompt_tokens: _() }).nullish()
    })
  )
), gk = class {
  constructor(e, t) {
    this.specificationVersion = "v2", this.maxEmbeddingsPerCall = 2048, this.supportsParallelCalls = !0, this.modelId = e, this.config = t;
  }
  get provider() {
    return this.config.provider;
  }
  async doEmbed({
    values: e,
    headers: t,
    abortSignal: n,
    providerOptions: r
  }) {
    var a;
    if (e.length > this.maxEmbeddingsPerCall)
      throw new Qp({
        provider: this.provider,
        modelId: this.modelId,
        maxEmbeddingsPerCall: this.maxEmbeddingsPerCall,
        values: e
      });
    const o = (a = await Ct({
      provider: "openai",
      providerOptions: r,
      schema: mk
    })) != null ? a : {}, {
      responseHeaders: s,
      value: i,
      rawValue: u
    } = await vt({
      url: this.config.url({
        path: "/embeddings",
        modelId: this.modelId
      }),
      headers: yt(this.config.headers(), t),
      body: {
        model: this.modelId,
        input: e,
        encoding_format: "float",
        dimensions: o.dimensions,
        user: o.user
      },
      failedResponseHandler: Wt,
      successfulResponseHandler: wt(
        hk
      ),
      abortSignal: n,
      fetch: this.config.fetch
    });
    return {
      embeddings: i.data.map((c) => c.embedding),
      usage: i.usage ? { tokens: i.usage.prompt_tokens } : void 0,
      response: { headers: s, body: u }
    };
  }
}, yk = Ge(
  () => G(
    d({
      created: _().nullish(),
      data: $(
        d({
          b64_json: l(),
          revised_prompt: l().nullish()
        })
      ),
      background: l().nullish(),
      output_format: l().nullish(),
      size: l().nullish(),
      quality: l().nullish(),
      usage: d({
        input_tokens: _().nullish(),
        output_tokens: _().nullish(),
        total_tokens: _().nullish(),
        input_tokens_details: d({
          image_tokens: _().nullish(),
          text_tokens: _().nullish()
        }).nullish()
      }).nullish()
    })
  )
), vk = {
  "dall-e-3": 1,
  "dall-e-2": 10,
  "gpt-image-1": 10,
  "gpt-image-1-mini": 10,
  "gpt-image-1.5": 10,
  "gpt-image-2": 10
}, _k = /* @__PURE__ */ new Set([
  "gpt-image-1",
  "gpt-image-1-mini",
  "gpt-image-1.5",
  "gpt-image-2"
]), bk = d({
  /**
   * Quality of the generated image(s).
   *
   * Valid values: `standard`, `hd`, `low`, `medium`, `high`, `auto`.
   */
  quality: se(["standard", "hd", "low", "medium", "high", "auto"]).optional(),
  /**
   * Background behavior for the generated image(s).
   *
   * If `transparent`, the output format must support transparency
   * (i.e. `png` or `webp`).
   */
  background: se(["transparent", "opaque", "auto"]).optional(),
  /**
   * Format in which the generated image(s) are returned.
   */
  outputFormat: se(["png", "jpeg", "webp"]).optional(),
  /**
   * Compression level (0-100) for the generated image(s). Applies to the
   * `jpeg` and `webp` output formats.
   */
  outputCompression: _().int().min(0).max(100).optional(),
  /**
   * A unique identifier representing your end-user, which can help OpenAI
   * to monitor and detect abuse.
   */
  user: l().optional()
}), wk = Ge(
  () => G(
    bk.extend({
      /**
       * Style of the generated image. `vivid` produces hyper-real and
       * dramatic images; `natural` produces more subdued, less hyper-real
       * looking images.
       */
      style: se(["vivid", "natural"]).optional(),
      /**
       * Content moderation level for the generated image(s). `low` applies
       * less restrictive filtering.
       */
      moderation: se(["auto", "low"]).optional()
    })
  )
), xk = class {
  constructor(e, t) {
    this.modelId = e, this.config = t, this.specificationVersion = "v2";
  }
  get maxImagesPerCall() {
    var e;
    return (e = vk[this.modelId]) != null ? e : 1;
  }
  get provider() {
    return this.config.provider;
  }
  async doGenerate({
    prompt: e,
    n: t,
    size: n,
    aspectRatio: r,
    seed: a,
    providerOptions: o,
    headers: s,
    abortSignal: i
  }) {
    var u, c, f, p;
    const v = [];
    r != null && v.push({
      type: "unsupported-setting",
      setting: "aspectRatio",
      details: "This model does not support aspect ratio. Use `size` instead."
    }), a != null && v.push({ type: "unsupported-setting", setting: "seed" });
    const g = (f = (c = (u = this.config._internal) == null ? void 0 : u.currentDate) == null ? void 0 : c.call(u)) != null ? f : /* @__PURE__ */ new Date(), w = (p = await Ct({
      provider: "openai",
      providerOptions: o,
      schema: wk
    })) != null ? p : {}, { value: E, responseHeaders: T } = await vt({
      url: this.config.url({
        path: "/images/generations",
        modelId: this.modelId
      }),
      headers: yt(this.config.headers(), s),
      body: {
        model: this.modelId,
        prompt: e,
        n: t,
        size: n,
        quality: w.quality,
        style: w.style,
        background: w.background,
        moderation: w.moderation,
        output_format: w.outputFormat,
        output_compression: w.outputCompression,
        user: w.user,
        ..._k.has(this.modelId) ? {} : { response_format: "b64_json" }
      },
      failedResponseHandler: Wt,
      successfulResponseHandler: wt(
        yk
      ),
      abortSignal: i,
      fetch: this.config.fetch
    });
    return {
      images: E.data.map((h) => h.b64_json),
      warnings: v,
      response: {
        timestamp: g,
        modelId: this.modelId,
        headers: T
      },
      providerMetadata: {
        openai: {
          images: E.data.map((h, b) => ({
            ...h.revised_prompt ? { revisedPrompt: h.revised_prompt } : {},
            ...E.created != null ? { created: E.created } : {},
            ...E.size != null ? { size: E.size } : {},
            ...E.quality != null ? { quality: E.quality } : {},
            ...E.background != null ? { background: E.background } : {},
            ...E.output_format != null ? { outputFormat: E.output_format } : {},
            ...kk(
              E.usage,
              b,
              E.data.length
            )
          }))
        }
      }
    };
  }
};
function kk(e, t, n) {
  if (e == null)
    return {};
  const r = {}, a = e.input_tokens_details;
  if ((a == null ? void 0 : a.image_tokens) != null) {
    const o = Math.floor(a.image_tokens / n), s = a.image_tokens - o * (n - 1);
    r.imageTokens = t === n - 1 ? s : o;
  }
  if ((a == null ? void 0 : a.text_tokens) != null) {
    const o = Math.floor(a.text_tokens / n), s = a.text_tokens - o * (n - 1);
    r.textTokens = t === n - 1 ? s : o;
  }
  if (e.input_tokens != null) {
    const o = Math.floor(e.input_tokens / n), s = e.input_tokens - o * (n - 1);
    r.inputTokens = t === n - 1 ? s : o;
  }
  if (e.output_tokens != null) {
    const o = Math.floor(e.output_tokens / n), s = e.output_tokens - o * (n - 1);
    r.outputTokens = t === n - 1 ? s : o;
  }
  return r;
}
var Ik = ce(
  () => G(
    d({
      code: l().nullish(),
      containerId: l()
    })
  )
), Tk = ce(
  () => G(
    d({
      outputs: $(
        we("type", [
          d({ type: m("logs"), logs: l() }),
          d({ type: m("image"), url: l() })
        ])
      ).nullish()
    })
  )
), Sk = ce(
  () => G(
    d({
      container: fe([
        l(),
        d({
          fileIds: $(l()).optional()
        })
      ]).optional()
    })
  )
), Ek = Rt({
  id: "openai.code_interpreter",
  name: "code_interpreter",
  inputSchema: Ik,
  outputSchema: Tk
}), Ck = (e = {}) => Ek(e), zd = d({
  key: l(),
  type: se(["eq", "ne", "gt", "gte", "lt", "lte", "in", "nin"]),
  value: fe([l(), _(), Q(), $(l())])
}), Zd = d({
  type: se(["and", "or"]),
  filters: $(
    fe([zd, Lu(() => Zd)])
  )
}), Ak = ce(
  () => G(
    d({
      vectorStoreIds: $(l()),
      maxNumResults: _().optional(),
      ranking: d({
        ranker: l().optional(),
        scoreThreshold: _().optional()
      }).optional(),
      filters: fe([zd, Zd]).optional()
    })
  )
), Ok = ce(
  () => G(
    d({
      queries: $(l()),
      results: $(
        d({
          attributes: Ye(l(), be()),
          fileId: l(),
          filename: l(),
          score: _(),
          text: l()
        })
      ).nullable()
    })
  )
), Rk = Rt({
  id: "openai.file_search",
  name: "file_search",
  inputSchema: d({}),
  outputSchema: Ok
}), Mk = ce(
  () => G(
    d({
      background: se(["auto", "opaque", "transparent"]).optional(),
      inputFidelity: se(["low", "high"]).optional(),
      inputImageMask: d({
        fileId: l().optional(),
        imageUrl: l().optional()
      }).optional(),
      model: l().optional(),
      moderation: se(["auto"]).optional(),
      outputCompression: _().int().min(0).max(100).optional(),
      outputFormat: se(["png", "jpeg", "webp"]).optional(),
      partialImages: _().int().min(0).max(3).optional(),
      quality: se(["auto", "low", "medium", "high"]).optional(),
      size: se(["1024x1024", "1024x1536", "1536x1024", "auto"]).optional()
    }).strict()
  )
), Nk = ce(() => G(d({}))), $k = ce(
  () => G(d({ result: l() }))
), Pk = Rt({
  id: "openai.image_generation",
  name: "image_generation",
  inputSchema: Nk,
  outputSchema: $k
}), Dk = (e = {}) => Pk(e), Ud = ce(
  () => G(
    d({
      action: d({
        type: m("exec"),
        command: $(l()),
        timeoutMs: _().optional(),
        user: l().optional(),
        workingDirectory: l().optional(),
        env: Ye(l(), l()).optional()
      })
    })
  )
), qd = ce(
  () => G(d({ output: l() }))
), jk = Rt({
  id: "openai.local_shell",
  name: "local_shell",
  inputSchema: Ud,
  outputSchema: qd
}), zk = ce(
  () => G(
    d({
      externalWebAccess: Q().optional(),
      filters: d({ allowedDomains: $(l()).optional() }).optional(),
      searchContextSize: se(["low", "medium", "high"]).optional(),
      userLocation: d({
        type: m("approximate"),
        country: l().optional(),
        city: l().optional(),
        region: l().optional(),
        timezone: l().optional()
      }).optional()
    })
  )
), Zk = ce(() => G(d({}))), Uk = ce(
  () => G(
    d({
      action: we("type", [
        d({
          type: m("search"),
          query: l().optional()
        }),
        d({
          type: m("openPage"),
          url: l().nullish()
        }),
        d({
          type: m("findInPage"),
          url: l().nullish(),
          pattern: l().nullish()
        })
      ]).optional(),
      sources: $(
        we("type", [
          d({ type: m("url"), url: l() }),
          d({ type: m("api"), name: l() })
        ])
      ).optional()
    })
  )
), qk = Rt({
  id: "openai.web_search",
  name: "web_search",
  inputSchema: Zk,
  outputSchema: Uk
}), Lk = (e = {}) => qk(e), Vk = ce(
  () => G(
    d({
      searchContextSize: se(["low", "medium", "high"]).optional(),
      userLocation: d({
        type: m("approximate"),
        country: l().optional(),
        city: l().optional(),
        region: l().optional(),
        timezone: l().optional()
      }).optional()
    })
  )
), Fk = ce(
  () => G(d({}))
), Bk = ce(
  () => G(
    d({
      action: we("type", [
        d({
          type: m("search"),
          query: l().optional()
        }),
        d({
          type: m("openPage"),
          url: l().nullish()
        }),
        d({
          type: m("findInPage"),
          url: l().nullish(),
          pattern: l().nullish()
        })
      ]).optional()
    })
  )
), Gk = Rt({
  id: "openai.web_search_preview",
  name: "web_search_preview",
  inputSchema: Fk,
  outputSchema: Bk
}), Hk = {
  /**
   * The Code Interpreter tool allows models to write and run Python code in a
   * sandboxed environment to solve complex problems in domains like data analysis,
   * coding, and math.
   *
   * @param container - The container to use for the code interpreter.
   *
   * Must have name `code_interpreter`.
   */
  codeInterpreter: Ck,
  /**
   * File search is a tool available in the Responses API. It enables models to
   * retrieve information in a knowledge base of previously uploaded files through
   * semantic and keyword search.
   *
   * Must have name `file_search`.
   *
   * @param vectorStoreIds - The vector store IDs to use for the file search.
   * @param maxNumResults - The maximum number of results to return.
   * @param ranking - The ranking options to use for the file search.
   * @param filters - The filters to use for the file search.
   */
  fileSearch: Rk,
  /**
   * The image generation tool allows you to generate images using a text prompt,
   * and optionally image inputs. It leverages the GPT Image model,
   * and automatically optimizes text inputs for improved performance.
   *
   * Must have name `image_generation`.
   *
   * @param size - Image dimensions (e.g., 1024x1024, 1024x1536)
   * @param quality - Rendering quality (e.g. low, medium, high)
   * @param format - File output format
   * @param compression - Compression level (0-100%) for JPEG and WebP formats
   * @param background - Transparent or opaque
   */
  imageGeneration: Dk,
  /**
   * Local shell is a tool that allows agents to run shell commands locally
   * on a machine you or the user provides.
   *
   * Supported models: `gpt-5-codex` and `codex-mini-latest`
   *
   * Must have name `local_shell`.
   */
  localShell: jk,
  /**
   * Web search allows models to access up-to-date information from the internet
   * and provide answers with sourced citations.
   *
   * Must have name `web_search_preview`.
   *
   * @param searchContextSize - The search context size to use for the web search.
   * @param userLocation - The user location to use for the web search.
   *
   * @deprecated Use `webSearch` instead.
   */
  webSearchPreview: Gk,
  /**
   * Web search allows models to access up-to-date information from the internet
   * and provide answers with sourced citations.
   *
   * Must have name `web_search`.
   *
   * @param filters - The filters to use for the web search.
   * @param searchContextSize - The search context size to use for the web search.
   * @param userLocation - The user location to use for the web search.
   */
  webSearch: Lk
};
function Il(e, t) {
  return t ? t.some((n) => e.startsWith(n)) : !1;
}
async function Wk({
  prompt: e,
  systemMessageMode: t,
  fileIdPrefixes: n,
  store: r,
  hasLocalShellTool: a = !1
}) {
  var o, s, i, u, c, f;
  let p = [];
  const v = [];
  for (const { role: g, content: w } of e)
    switch (g) {
      case "system": {
        switch (t) {
          case "system": {
            p.push({ role: "system", content: w });
            break;
          }
          case "developer": {
            p.push({ role: "developer", content: w });
            break;
          }
          case "remove": {
            v.push({
              type: "other",
              message: "system messages are removed for this model"
            });
            break;
          }
          default: {
            const E = t;
            throw new Error(
              `Unsupported system message mode: ${E}`
            );
          }
        }
        break;
      }
      case "user": {
        p.push({
          role: "user",
          content: w.map((E, T) => {
            var h, b, k;
            switch (E.type) {
              case "text":
                return { type: "input_text", text: E.text };
              case "file":
                if (E.mediaType.startsWith("image/")) {
                  const x = E.mediaType === "image/*" ? "image/jpeg" : E.mediaType;
                  return {
                    type: "input_image",
                    ...E.data instanceof URL ? { image_url: E.data.toString() } : typeof E.data == "string" && Il(E.data, n) ? { file_id: E.data } : {
                      image_url: `data:${x};base64,${fn(E.data)}`
                    },
                    detail: (b = (h = E.providerOptions) == null ? void 0 : h.openai) == null ? void 0 : b.imageDetail
                  };
                } else {
                  if (E.mediaType === "application/pdf")
                    return E.data instanceof URL ? {
                      type: "input_file",
                      file_url: E.data.toString()
                    } : {
                      type: "input_file",
                      ...typeof E.data == "string" && Il(E.data, n) ? { file_id: E.data } : {
                        filename: (k = E.filename) != null ? k : `part-${T}.pdf`,
                        file_data: `data:application/pdf;base64,${fn(E.data)}`
                      }
                    };
                  throw new lt({
                    functionality: `file part media type ${E.mediaType}`
                  });
                }
            }
          })
        });
        break;
      }
      case "assistant": {
        const E = {}, T = {};
        for (const h of w)
          switch (h.type) {
            case "text": {
              const b = (s = (o = h.providerOptions) == null ? void 0 : o.openai) == null ? void 0 : s.itemId, k = (u = (i = h.providerOptions) == null ? void 0 : i.openai) == null ? void 0 : u.phase;
              if (r && b != null) {
                p.push({ type: "item_reference", id: b });
                break;
              }
              p.push({
                role: "assistant",
                content: [{ type: "output_text", text: h.text }],
                id: b,
                ...k != null && { phase: k }
              });
              break;
            }
            case "tool-call": {
              if (T[h.toolCallId] = h, h.providerExecuted)
                break;
              const b = (f = (c = h.providerOptions) == null ? void 0 : c.openai) == null ? void 0 : f.itemId;
              if (r && b != null) {
                p.push({ type: "item_reference", id: b });
                break;
              }
              if (a && h.toolName === "local_shell") {
                const k = await Ke({
                  value: h.input,
                  schema: Ud
                });
                p.push({
                  type: "local_shell_call",
                  call_id: h.toolCallId,
                  id: b,
                  action: {
                    type: "exec",
                    command: k.action.command,
                    timeout_ms: k.action.timeoutMs,
                    user: k.action.user,
                    working_directory: k.action.workingDirectory,
                    env: k.action.env
                  }
                });
                break;
              }
              p.push({
                type: "function_call",
                call_id: h.toolCallId,
                name: h.toolName,
                arguments: JSON.stringify(h.input),
                id: b
              });
              break;
            }
            // assistant tool result parts are from provider-executed tools:
            case "tool-result": {
              r ? p.push({ type: "item_reference", id: h.toolCallId }) : v.push({
                type: "other",
                message: `Results for OpenAI tool ${h.toolName} are not sent to the API when store is false`
              });
              break;
            }
            case "reasoning": {
              const b = await Ct({
                provider: "openai",
                providerOptions: h.providerOptions,
                schema: Jk
              }), k = b == null ? void 0 : b.itemId;
              if (k != null) {
                const x = E[k];
                if (r)
                  x === void 0 && (p.push({ type: "item_reference", id: k }), E[k] = {
                    type: "reasoning",
                    id: k,
                    summary: []
                  });
                else {
                  const I = [];
                  h.text.length > 0 ? I.push({
                    type: "summary_text",
                    text: h.text
                  }) : x !== void 0 && v.push({
                    type: "other",
                    message: `Cannot append empty reasoning part to existing reasoning sequence. Skipping reasoning part: ${JSON.stringify(h)}.`
                  }), x === void 0 ? (E[k] = {
                    type: "reasoning",
                    id: k,
                    encrypted_content: b == null ? void 0 : b.reasoningEncryptedContent,
                    summary: I
                  }, p.push(E[k])) : (x.summary.push(...I), (b == null ? void 0 : b.reasoningEncryptedContent) != null && (x.encrypted_content = b.reasoningEncryptedContent));
                }
              } else
                v.push({
                  type: "other",
                  message: `Non-OpenAI reasoning parts are not supported. Skipping reasoning part: ${JSON.stringify(h)}.`
                });
              break;
            }
          }
        break;
      }
      case "tool": {
        for (const E of w) {
          const T = E.output;
          if (a && E.toolName === "local_shell" && T.type === "json") {
            const b = await Ke({
              value: T.value,
              schema: qd
            });
            p.push({
              type: "local_shell_call_output",
              call_id: E.toolCallId,
              output: b.output
            });
            break;
          }
          let h;
          switch (T.type) {
            case "text":
            case "error-text":
              h = T.value;
              break;
            case "json":
            case "error-json":
              h = JSON.stringify(T.value);
              break;
            case "content":
              h = T.value.map((b) => {
                switch (b.type) {
                  case "text":
                    return { type: "input_text", text: b.text };
                  case "media":
                    return b.mediaType.startsWith("image/") ? {
                      type: "input_image",
                      image_url: `data:${b.mediaType};base64,${b.data}`
                    } : {
                      type: "input_file",
                      filename: "data",
                      file_data: `data:${b.mediaType};base64,${b.data}`
                    };
                }
              });
              break;
          }
          p.push({
            type: "function_call_output",
            call_id: E.toolCallId,
            output: h
          });
        }
        break;
      }
      default: {
        const E = g;
        throw new Error(`Unsupported role: ${E}`);
      }
    }
  return !r && p.some(
    (g) => "type" in g && g.type === "reasoning" && g.encrypted_content == null
  ) && (v.push({
    type: "other",
    message: "Reasoning parts without encrypted content are not supported when store is false. Skipping reasoning parts."
  }), p = p.filter(
    (g) => !("type" in g) || g.type !== "reasoning" || g.encrypted_content != null
  )), { input: p, warnings: v };
}
var Jk = d({
  itemId: l().nullish(),
  reasoningEncryptedContent: l().nullish()
});
function Tl({
  finishReason: e,
  hasFunctionCall: t
}) {
  switch (e) {
    case void 0:
    case null:
      return t ? "tool-calls" : "stop";
    case "max_output_tokens":
      return "length";
    case "content_filter":
      return "content-filter";
    default:
      return t ? "tool-calls" : "unknown";
  }
}
var Kk = Ge(
  () => G(
    fe([
      d({
        type: m("response.output_text.delta"),
        item_id: l(),
        delta: l(),
        logprobs: $(
          d({
            token: l(),
            logprob: _(),
            top_logprobs: $(
              d({
                token: l(),
                logprob: _()
              })
            )
          })
        ).nullish()
      }),
      d({
        type: se(["response.completed", "response.incomplete"]),
        response: d({
          incomplete_details: d({ reason: l() }).nullish(),
          usage: d({
            input_tokens: _(),
            input_tokens_details: d({
              cached_tokens: _().nullish(),
              orchestration_input_tokens: _().nullish(),
              orchestration_input_cached_tokens: _().nullish()
            }).nullish(),
            output_tokens: _(),
            output_tokens_details: d({
              reasoning_tokens: _().nullish(),
              orchestration_output_tokens: _().nullish()
            }).nullish()
          }),
          service_tier: l().nullish()
        })
      }),
      d({
        type: m("response.created"),
        response: d({
          id: l(),
          created_at: _(),
          model: l(),
          service_tier: l().nullish()
        })
      }),
      d({
        type: m("response.output_item.added"),
        output_index: _(),
        item: we("type", [
          d({
            type: m("message"),
            id: l(),
            phase: se(["commentary", "final_answer"]).nullish()
          }),
          d({
            type: m("reasoning"),
            id: l(),
            encrypted_content: l().nullish()
          }),
          d({
            type: m("function_call"),
            id: l(),
            call_id: l(),
            name: l(),
            arguments: l()
          }),
          d({
            type: m("web_search_call"),
            id: l(),
            status: l()
          }),
          d({
            type: m("computer_call"),
            id: l(),
            status: l()
          }),
          d({
            type: m("file_search_call"),
            id: l()
          }),
          d({
            type: m("image_generation_call"),
            id: l()
          }),
          d({
            type: m("code_interpreter_call"),
            id: l(),
            container_id: l(),
            code: l().nullable(),
            outputs: $(
              we("type", [
                d({ type: m("logs"), logs: l() }),
                d({ type: m("image"), url: l() })
              ])
            ).nullable(),
            status: l()
          })
        ])
      }),
      d({
        type: m("response.output_item.done"),
        output_index: _(),
        item: we("type", [
          d({
            type: m("message"),
            id: l(),
            phase: se(["commentary", "final_answer"]).nullish()
          }),
          d({
            type: m("reasoning"),
            id: l(),
            encrypted_content: l().nullish()
          }),
          d({
            type: m("function_call"),
            id: l(),
            call_id: l(),
            name: l(),
            arguments: l(),
            status: m("completed")
          }),
          d({
            type: m("code_interpreter_call"),
            id: l(),
            code: l().nullable(),
            container_id: l(),
            outputs: $(
              we("type", [
                d({ type: m("logs"), logs: l() }),
                d({ type: m("image"), url: l() })
              ])
            ).nullable()
          }),
          d({
            type: m("image_generation_call"),
            id: l(),
            result: l()
          }),
          d({
            type: m("web_search_call"),
            id: l(),
            status: l(),
            action: we("type", [
              d({
                type: m("search"),
                query: l().nullish(),
                sources: $(
                  we("type", [
                    d({ type: m("url"), url: l() }),
                    d({ type: m("api"), name: l() })
                  ])
                ).nullish()
              }),
              d({
                type: m("open_page"),
                url: l().nullish()
              }),
              d({
                type: m("find_in_page"),
                url: l().nullish(),
                pattern: l().nullish()
              })
            ]).nullish()
          }),
          d({
            type: m("file_search_call"),
            id: l(),
            queries: $(l()),
            results: $(
              d({
                attributes: Ye(l(), be()),
                file_id: l(),
                filename: l(),
                score: _(),
                text: l()
              })
            ).nullish()
          }),
          d({
            type: m("local_shell_call"),
            id: l(),
            call_id: l(),
            action: d({
              type: m("exec"),
              command: $(l()),
              timeout_ms: _().optional(),
              user: l().optional(),
              working_directory: l().optional(),
              env: Ye(l(), l()).optional()
            })
          }),
          d({
            type: m("computer_call"),
            id: l(),
            status: m("completed")
          })
        ])
      }),
      d({
        type: m("response.function_call_arguments.delta"),
        item_id: l(),
        output_index: _(),
        delta: l()
      }),
      d({
        type: m("response.image_generation_call.partial_image"),
        item_id: l(),
        output_index: _(),
        partial_image_b64: l()
      }),
      d({
        type: m("response.code_interpreter_call_code.delta"),
        item_id: l(),
        output_index: _(),
        delta: l()
      }),
      d({
        type: m("response.code_interpreter_call_code.done"),
        item_id: l(),
        output_index: _(),
        code: l()
      }),
      d({
        type: m("response.output_text.annotation.added"),
        annotation: we("type", [
          d({
            type: m("url_citation"),
            start_index: _(),
            end_index: _(),
            url: l(),
            title: l()
          }),
          d({
            type: m("file_citation"),
            file_id: l(),
            filename: l().nullish(),
            index: _().nullish(),
            start_index: _().nullish(),
            end_index: _().nullish(),
            quote: l().nullish()
          })
        ])
      }),
      d({
        type: m("response.reasoning_summary_part.added"),
        item_id: l(),
        summary_index: _()
      }),
      d({
        type: m("response.reasoning_summary_text.delta"),
        item_id: l(),
        summary_index: _(),
        delta: l()
      }),
      d({
        type: m("response.reasoning_summary_part.done"),
        item_id: l(),
        summary_index: _()
      }),
      d({
        type: m("error"),
        sequence_number: _(),
        error: d({
          type: l(),
          code: l(),
          message: l(),
          param: l().nullish()
        })
      }),
      d({ type: l() }).loose().transform((e) => ({
        type: "unknown_chunk",
        message: e.type
      }))
      // fallback for unknown chunks
    ])
  )
), Yk = Ge(
  () => G(
    d({
      id: l().optional(),
      created_at: _().optional(),
      error: d({
        message: l(),
        type: l(),
        param: l().nullish(),
        code: l()
      }).nullish(),
      model: l().optional(),
      output: $(
        we("type", [
          d({
            type: m("message"),
            role: m("assistant"),
            id: l(),
            phase: se(["commentary", "final_answer"]).nullish(),
            content: $(
              d({
                type: m("output_text"),
                text: l(),
                logprobs: $(
                  d({
                    token: l(),
                    logprob: _(),
                    top_logprobs: $(
                      d({
                        token: l(),
                        logprob: _()
                      })
                    )
                  })
                ).nullish(),
                annotations: $(
                  we("type", [
                    d({
                      type: m("url_citation"),
                      start_index: _(),
                      end_index: _(),
                      url: l(),
                      title: l()
                    }),
                    d({
                      type: m("file_citation"),
                      file_id: l(),
                      filename: l().nullish(),
                      index: _().nullish(),
                      start_index: _().nullish(),
                      end_index: _().nullish(),
                      quote: l().nullish()
                    }),
                    d({
                      type: m("container_file_citation"),
                      container_id: l(),
                      file_id: l(),
                      filename: l().nullish(),
                      start_index: _().nullish(),
                      end_index: _().nullish(),
                      index: _().nullish()
                    }),
                    d({
                      type: m("file_path"),
                      file_id: l(),
                      index: _().nullish()
                    })
                  ])
                )
              })
            )
          }),
          d({
            type: m("web_search_call"),
            id: l(),
            status: l(),
            action: we("type", [
              d({
                type: m("search"),
                query: l().nullish(),
                sources: $(
                  we("type", [
                    d({ type: m("url"), url: l() }),
                    d({
                      type: m("api"),
                      name: l()
                    })
                  ])
                ).nullish()
              }),
              d({
                type: m("open_page"),
                url: l().nullish()
              }),
              d({
                type: m("find_in_page"),
                url: l().nullish(),
                pattern: l().nullish()
              })
            ]).nullish()
          }),
          d({
            type: m("file_search_call"),
            id: l(),
            queries: $(l()),
            results: $(
              d({
                attributes: Ye(
                  l(),
                  fe([l(), _(), Q()])
                ),
                file_id: l(),
                filename: l(),
                score: _(),
                text: l()
              })
            ).nullish()
          }),
          d({
            type: m("code_interpreter_call"),
            id: l(),
            code: l().nullable(),
            container_id: l(),
            outputs: $(
              we("type", [
                d({ type: m("logs"), logs: l() }),
                d({ type: m("image"), url: l() })
              ])
            ).nullable()
          }),
          d({
            type: m("image_generation_call"),
            id: l(),
            result: l()
          }),
          d({
            type: m("local_shell_call"),
            id: l(),
            call_id: l(),
            action: d({
              type: m("exec"),
              command: $(l()),
              timeout_ms: _().optional(),
              user: l().optional(),
              working_directory: l().optional(),
              env: Ye(l(), l()).optional()
            })
          }),
          d({
            type: m("function_call"),
            call_id: l(),
            name: l(),
            arguments: l(),
            id: l()
          }),
          d({
            type: m("computer_call"),
            id: l(),
            status: l().optional()
          }),
          d({
            type: m("reasoning"),
            id: l(),
            encrypted_content: l().nullish(),
            summary: $(
              d({
                type: m("summary_text"),
                text: l()
              })
            )
          })
        ])
      ).optional(),
      service_tier: l().nullish(),
      incomplete_details: d({ reason: l() }).nullish(),
      usage: d({
        input_tokens: _(),
        input_tokens_details: d({
          cached_tokens: _().nullish(),
          orchestration_input_tokens: _().nullish(),
          orchestration_input_cached_tokens: _().nullish()
        }).nullish(),
        output_tokens: _(),
        output_tokens_details: d({
          reasoning_tokens: _().nullish(),
          orchestration_output_tokens: _().nullish()
        }).nullish()
      }).optional()
    })
  )
), Ld = 20, Xk = Ge(
  () => G(
    d({
      conversation: l().nullish(),
      include: $(
        se([
          "reasoning.encrypted_content",
          // handled internally by default, only needed for unknown reasoning models
          "file_search_call.results",
          "message.output_text.logprobs"
        ])
      ).nullish(),
      instructions: l().nullish(),
      /**
       * Return the log probabilities of the tokens.
       *
       * Setting to true will return the log probabilities of the tokens that
       * were generated.
       *
       * Setting to a number will return the log probabilities of the top n
       * tokens that were generated.
       *
       * @see https://platform.openai.com/docs/api-reference/responses/create
       * @see https://cookbook.openai.com/examples/using_logprobs
       */
      logprobs: fe([Q(), _().min(1).max(Ld)]).optional(),
      /**
       * The maximum number of total calls to built-in tools that can be processed in a response.
       * This maximum number applies across all built-in tool calls, not per individual tool.
       * Any further attempts to call a tool by the model will be ignored.
       */
      maxToolCalls: _().nullish(),
      metadata: Et().nullish(),
      parallelToolCalls: Q().nullish(),
      previousResponseId: l().nullish(),
      promptCacheKey: l().nullish(),
      /**
       * The retention policy for the prompt cache.
       * - 'in_memory': Default. Standard prompt caching behavior.
       * - '24h': Extended prompt caching that keeps cached prefixes active for up to 24 hours.
       *          Currently only available for 5.1 series models.
       *
       * @default 'in_memory'
       */
      promptCacheRetention: se(["in_memory", "24h"]).nullish(),
      /**
       * Reasoning effort for reasoning models. Defaults to `medium`. If you use
       * `providerOptions` to set the `reasoningEffort` option, this model setting will be ignored.
       * Valid values: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'
       *
       * The 'none' type for `reasoningEffort` is only available for OpenAI's GPT-5.1
       * models. Also, the 'xhigh' type for `reasoningEffort` is only available for
       * OpenAI's GPT-5.1-Codex-Max model. Setting `reasoningEffort` to 'none' or 'xhigh' with unsupported models will result in
       * an error.
       */
      reasoningEffort: l().nullish(),
      reasoningSummary: l().nullish(),
      safetyIdentifier: l().nullish(),
      serviceTier: se(["auto", "flex", "priority", "default"]).nullish(),
      store: Q().nullish(),
      strictJsonSchema: Q().nullish(),
      textVerbosity: se(["low", "medium", "high"]).nullish(),
      truncation: se(["auto", "disabled"]).nullish(),
      user: l().nullish()
    })
  )
);
async function Qk({
  tools: e,
  toolChoice: t,
  strictJsonSchema: n
}) {
  e = e != null && e.length ? e : void 0;
  const r = [];
  if (e == null)
    return { tools: void 0, toolChoice: void 0, toolWarnings: r };
  const a = [];
  for (const s of e)
    switch (s.type) {
      case "function":
        a.push({
          type: "function",
          name: s.name,
          description: s.description,
          parameters: s.inputSchema,
          strict: n
        });
        break;
      case "provider-defined": {
        switch (s.id) {
          case "openai.file_search": {
            const i = await Ke({
              value: s.args,
              schema: Ak
            });
            a.push({
              type: "file_search",
              vector_store_ids: i.vectorStoreIds,
              max_num_results: i.maxNumResults,
              ranking_options: i.ranking ? {
                ranker: i.ranking.ranker,
                score_threshold: i.ranking.scoreThreshold
              } : void 0,
              filters: i.filters
            });
            break;
          }
          case "openai.local_shell": {
            a.push({
              type: "local_shell"
            });
            break;
          }
          case "openai.web_search_preview": {
            const i = await Ke({
              value: s.args,
              schema: Vk
            });
            a.push({
              type: "web_search_preview",
              search_context_size: i.searchContextSize,
              user_location: i.userLocation
            });
            break;
          }
          case "openai.web_search": {
            const i = await Ke({
              value: s.args,
              schema: zk
            });
            a.push({
              type: "web_search",
              filters: i.filters != null ? { allowed_domains: i.filters.allowedDomains } : void 0,
              external_web_access: i.externalWebAccess,
              search_context_size: i.searchContextSize,
              user_location: i.userLocation
            });
            break;
          }
          case "openai.code_interpreter": {
            const i = await Ke({
              value: s.args,
              schema: Sk
            });
            a.push({
              type: "code_interpreter",
              container: i.container == null ? { type: "auto", file_ids: void 0 } : typeof i.container == "string" ? i.container : { type: "auto", file_ids: i.container.fileIds }
            });
            break;
          }
          case "openai.image_generation": {
            const i = await Ke({
              value: s.args,
              schema: Mk
            });
            a.push({
              type: "image_generation",
              background: i.background,
              input_fidelity: i.inputFidelity,
              input_image_mask: i.inputImageMask ? {
                file_id: i.inputImageMask.fileId,
                image_url: i.inputImageMask.imageUrl
              } : void 0,
              model: i.model,
              size: i.size,
              quality: i.quality,
              moderation: i.moderation,
              output_format: i.outputFormat,
              output_compression: i.outputCompression
            });
            break;
          }
        }
        break;
      }
      default:
        r.push({ type: "unsupported-tool", tool: s });
        break;
    }
  if (t == null)
    return { tools: a, toolChoice: void 0, toolWarnings: r };
  const o = t.type;
  switch (o) {
    case "auto":
    case "none":
    case "required":
      return { tools: a, toolChoice: o, toolWarnings: r };
    case "tool":
      return {
        tools: a,
        toolChoice: t.toolName === "code_interpreter" || t.toolName === "file_search" || t.toolName === "image_generation" || t.toolName === "web_search_preview" || t.toolName === "web_search" ? { type: t.toolName } : { type: "function", name: t.toolName },
        toolWarnings: r
      };
    default: {
      const s = o;
      throw new lt({
        functionality: `tool choice type: ${s}`
      });
    }
  }
}
var eI = class {
  constructor(e, t) {
    this.specificationVersion = "v2", this.supportedUrls = {
      "image/*": [/^https?:\/\/.*$/],
      "application/pdf": [/^https?:\/\/.*$/]
    }, this.modelId = e, this.config = t;
  }
  get provider() {
    return this.config.provider;
  }
  async getArgs({
    maxOutputTokens: e,
    temperature: t,
    stopSequences: n,
    topP: r,
    topK: a,
    presencePenalty: o,
    frequencyPenalty: s,
    seed: i,
    prompt: u,
    providerOptions: c,
    tools: f,
    toolChoice: p,
    responseFormat: v
  }) {
    var g, w, E, T;
    const h = [], b = jd(this.modelId);
    a != null && h.push({ type: "unsupported-setting", setting: "topK" }), i != null && h.push({ type: "unsupported-setting", setting: "seed" }), o != null && h.push({
      type: "unsupported-setting",
      setting: "presencePenalty"
    }), s != null && h.push({
      type: "unsupported-setting",
      setting: "frequencyPenalty"
    }), n != null && h.push({ type: "unsupported-setting", setting: "stopSequences" });
    const k = await Ct({
      provider: "openai",
      providerOptions: c,
      schema: Xk
    });
    k != null && k.conversation && (k != null && k.previousResponseId) && h.push({
      type: "unsupported-setting",
      setting: "conversation",
      details: "conversation and previousResponseId cannot be used together"
    });
    const { input: x, warnings: I } = await Wk({
      prompt: u,
      systemMessageMode: b.systemMessageMode,
      fileIdPrefixes: this.config.fileIdPrefixes,
      store: (g = k == null ? void 0 : k.store) != null ? g : !0,
      hasLocalShellTool: N("openai.local_shell")
    });
    h.push(...I);
    const C = (w = k == null ? void 0 : k.strictJsonSchema) != null ? w : !1;
    let y = k == null ? void 0 : k.include;
    function O(ee) {
      y == null ? y = [ee] : y.includes(ee) || (y = [...y, ee]);
    }
    function N(ee) {
      return (f == null ? void 0 : f.find(
        (Ie) => Ie.type === "provider-defined" && Ie.id === ee
      )) != null;
    }
    const z = typeof (k == null ? void 0 : k.logprobs) == "number" ? k == null ? void 0 : k.logprobs : (k == null ? void 0 : k.logprobs) === !0 ? Ld : void 0;
    z && O("message.output_text.logprobs");
    const Z = (E = f == null ? void 0 : f.find(
      (ee) => ee.type === "provider-defined" && (ee.id === "openai.web_search" || ee.id === "openai.web_search_preview")
    )) == null ? void 0 : E.name;
    Z && O("web_search_call.action.sources"), N("openai.code_interpreter") && O("code_interpreter_call.outputs");
    const te = k == null ? void 0 : k.store;
    te === !1 && b.isReasoningModel && O("reasoning.encrypted_content");
    const P = {
      model: this.modelId,
      input: x,
      temperature: t,
      top_p: r,
      max_output_tokens: e,
      ...((v == null ? void 0 : v.type) === "json" || (k == null ? void 0 : k.textVerbosity)) && {
        text: {
          ...(v == null ? void 0 : v.type) === "json" && {
            format: v.schema != null ? {
              type: "json_schema",
              strict: C,
              name: (T = v.name) != null ? T : "response",
              description: v.description,
              schema: v.schema
            } : { type: "json_object" }
          },
          ...(k == null ? void 0 : k.textVerbosity) && {
            verbosity: k.textVerbosity
          }
        }
      },
      // provider options:
      conversation: k == null ? void 0 : k.conversation,
      max_tool_calls: k == null ? void 0 : k.maxToolCalls,
      metadata: k == null ? void 0 : k.metadata,
      parallel_tool_calls: k == null ? void 0 : k.parallelToolCalls,
      previous_response_id: k == null ? void 0 : k.previousResponseId,
      store: te,
      user: k == null ? void 0 : k.user,
      instructions: k == null ? void 0 : k.instructions,
      service_tier: k == null ? void 0 : k.serviceTier,
      include: y,
      prompt_cache_key: k == null ? void 0 : k.promptCacheKey,
      prompt_cache_retention: k == null ? void 0 : k.promptCacheRetention,
      safety_identifier: k == null ? void 0 : k.safetyIdentifier,
      top_logprobs: z,
      truncation: k == null ? void 0 : k.truncation,
      // model-specific settings:
      ...b.isReasoningModel && ((k == null ? void 0 : k.reasoningEffort) != null || (k == null ? void 0 : k.reasoningSummary) != null) && {
        reasoning: {
          ...(k == null ? void 0 : k.reasoningEffort) != null && {
            effort: k.reasoningEffort
          },
          ...(k == null ? void 0 : k.reasoningSummary) != null && {
            summary: k.reasoningSummary
          }
        }
      }
    };
    b.isReasoningModel ? (k == null ? void 0 : k.reasoningEffort) === "none" && b.supportsNonReasoningParameters || (P.temperature != null && (P.temperature = void 0, h.push({
      type: "unsupported-setting",
      setting: "temperature",
      details: "temperature is not supported for reasoning models"
    })), P.top_p != null && (P.top_p = void 0, h.push({
      type: "unsupported-setting",
      setting: "topP",
      details: "topP is not supported for reasoning models"
    }))) : ((k == null ? void 0 : k.reasoningEffort) != null && h.push({
      type: "unsupported-setting",
      setting: "reasoningEffort",
      details: "reasoningEffort is not supported for non-reasoning models"
    }), (k == null ? void 0 : k.reasoningSummary) != null && h.push({
      type: "unsupported-setting",
      setting: "reasoningSummary",
      details: "reasoningSummary is not supported for non-reasoning models"
    })), (k == null ? void 0 : k.serviceTier) === "flex" && !b.supportsFlexProcessing && (h.push({
      type: "unsupported-setting",
      setting: "serviceTier",
      details: "flex processing is only available for o3, o4-mini, and gpt-5 models"
    }), delete P.service_tier), (k == null ? void 0 : k.serviceTier) === "priority" && !b.supportsPriorityProcessing && (h.push({
      type: "unsupported-setting",
      setting: "serviceTier",
      details: "priority processing is only available for supported models (gpt-4, gpt-5, gpt-5-mini, o3, o4-mini) and requires Enterprise access. gpt-5-nano is not supported"
    }), delete P.service_tier);
    const {
      tools: U,
      toolChoice: B,
      toolWarnings: ke
    } = await Qk({
      tools: f,
      toolChoice: p,
      strictJsonSchema: C
    });
    return {
      webSearchToolName: Z,
      args: {
        ...P,
        tools: U,
        tool_choice: B
      },
      warnings: [...h, ...ke],
      store: te
    };
  }
  async doGenerate(e) {
    var t, n, r, a, o, s, i, u, c, f, p, v, g, w, E, T, h, b, k, x, I, C, y, O, N, z, Z, te;
    const {
      args: P,
      warnings: U,
      webSearchToolName: B
    } = await this.getArgs(e), ke = this.config.url({
      path: "/responses",
      modelId: this.modelId
    }), ee = this.config.provider.replace(".responses", ""), {
      responseHeaders: Ie,
      value: _e,
      rawValue: Ce
    } = await vt({
      url: ke,
      headers: yt(this.config.headers(), e.headers),
      body: P,
      failedResponseHandler: Wt,
      successfulResponseHandler: wt(
        Yk
      ),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    });
    if (_e.error)
      throw new tt({
        message: _e.error.message,
        url: ke,
        requestBodyValues: P,
        statusCode: 400,
        responseHeaders: Ie,
        responseBody: Ce,
        isRetryable: !1
      });
    const ne = [], ge = [];
    let me = !1;
    for (const A of _e.output)
      switch (A.type) {
        case "reasoning": {
          A.summary.length === 0 && A.summary.push({ type: "summary_text", text: "" });
          for (const W of A.summary)
            ne.push({
              type: "reasoning",
              text: W.text,
              providerMetadata: {
                [ee]: {
                  itemId: A.id,
                  reasoningEncryptedContent: (t = A.encrypted_content) != null ? t : null
                }
              }
            });
          break;
        }
        case "image_generation_call": {
          ne.push({
            type: "tool-call",
            toolCallId: A.id,
            toolName: "image_generation",
            input: "{}",
            providerExecuted: !0
          }), ne.push({
            type: "tool-result",
            toolCallId: A.id,
            toolName: "image_generation",
            result: {
              result: A.result
            },
            providerExecuted: !0
          });
          break;
        }
        case "local_shell_call": {
          ne.push({
            type: "tool-call",
            toolCallId: A.call_id,
            toolName: "local_shell",
            input: JSON.stringify({
              action: A.action
            }),
            providerMetadata: {
              [ee]: {
                itemId: A.id
              }
            }
          });
          break;
        }
        case "message": {
          for (const W of A.content) {
            (r = (n = e.providerOptions) == null ? void 0 : n.openai) != null && r.logprobs && W.logprobs && ge.push(W.logprobs), ne.push({
              type: "text",
              text: W.text,
              providerMetadata: {
                [ee]: {
                  itemId: A.id,
                  ...A.phase != null && { phase: A.phase }
                }
              }
            });
            for (const ae of W.annotations)
              ae.type === "url_citation" ? ne.push({
                type: "source",
                sourceType: "url",
                id: (s = (o = (a = this.config).generateId) == null ? void 0 : o.call(a)) != null ? s : it(),
                url: ae.url,
                title: ae.title
              }) : ae.type === "file_citation" ? ne.push({
                type: "source",
                sourceType: "document",
                id: (c = (u = (i = this.config).generateId) == null ? void 0 : u.call(i)) != null ? c : it(),
                mediaType: "text/plain",
                title: (p = (f = ae.quote) != null ? f : ae.filename) != null ? p : "Document",
                filename: (v = ae.filename) != null ? v : ae.file_id,
                ...ae.file_id ? {
                  providerMetadata: {
                    [ee]: {
                      fileId: ae.file_id
                    }
                  }
                } : {}
              }) : ae.type === "container_file_citation" ? ne.push({
                type: "source",
                sourceType: "document",
                id: (E = (w = (g = this.config).generateId) == null ? void 0 : w.call(g)) != null ? E : it(),
                mediaType: "text/plain",
                title: (h = (T = ae.filename) != null ? T : ae.file_id) != null ? h : "Document",
                filename: (b = ae.filename) != null ? b : ae.file_id,
                providerMetadata: {
                  [ee]: {
                    fileId: ae.file_id,
                    containerId: ae.container_id,
                    ...ae.index != null ? { index: ae.index } : {}
                  }
                }
              }) : ae.type === "file_path" && ne.push({
                type: "source",
                sourceType: "document",
                id: (I = (x = (k = this.config).generateId) == null ? void 0 : x.call(k)) != null ? I : it(),
                mediaType: "application/octet-stream",
                title: ae.file_id,
                filename: ae.file_id,
                providerMetadata: {
                  [ee]: {
                    fileId: ae.file_id,
                    ...ae.index != null ? { index: ae.index } : {}
                  }
                }
              });
          }
          break;
        }
        case "function_call": {
          me = !0, ne.push({
            type: "tool-call",
            toolCallId: A.call_id,
            toolName: A.name,
            input: A.arguments,
            providerMetadata: {
              [ee]: {
                itemId: A.id
              }
            }
          });
          break;
        }
        case "web_search_call": {
          ne.push({
            type: "tool-call",
            toolCallId: A.id,
            toolName: B ?? "web_search",
            input: JSON.stringify({}),
            providerExecuted: !0
          }), ne.push({
            type: "tool-result",
            toolCallId: A.id,
            toolName: B ?? "web_search",
            result: El(A.action),
            providerExecuted: !0
          });
          break;
        }
        case "computer_call": {
          ne.push({
            type: "tool-call",
            toolCallId: A.id,
            toolName: "computer_use",
            input: "",
            providerExecuted: !0
          }), ne.push({
            type: "tool-result",
            toolCallId: A.id,
            toolName: "computer_use",
            result: {
              type: "computer_use_tool_result",
              status: A.status || "completed"
            },
            providerExecuted: !0
          });
          break;
        }
        case "file_search_call": {
          ne.push({
            type: "tool-call",
            toolCallId: A.id,
            toolName: "file_search",
            input: "{}",
            providerExecuted: !0
          }), ne.push({
            type: "tool-result",
            toolCallId: A.id,
            toolName: "file_search",
            result: {
              queries: A.queries,
              results: (y = (C = A.results) == null ? void 0 : C.map((W) => ({
                attributes: W.attributes,
                fileId: W.file_id,
                filename: W.filename,
                score: W.score,
                text: W.text
              }))) != null ? y : null
            },
            providerExecuted: !0
          });
          break;
        }
        case "code_interpreter_call": {
          ne.push({
            type: "tool-call",
            toolCallId: A.id,
            toolName: "code_interpreter",
            input: JSON.stringify({
              code: A.code,
              containerId: A.container_id
            }),
            providerExecuted: !0
          }), ne.push({
            type: "tool-result",
            toolCallId: A.id,
            toolName: "code_interpreter",
            result: {
              outputs: A.outputs
            },
            providerExecuted: !0
          });
          break;
        }
      }
    const xe = {
      [ee]: {
        ..._e.id != null ? { responseId: _e.id } : {}
      }
    };
    ge.length > 0 && (xe[ee].logprobs = ge), typeof _e.service_tier == "string" && (xe[ee].serviceTier = _e.service_tier);
    const R = _e.usage, re = Cl(R);
    return re != null && (xe[ee].usage = re), {
      content: ne,
      finishReason: Tl({
        finishReason: (O = _e.incomplete_details) == null ? void 0 : O.reason,
        hasFunctionCall: me
      }),
      usage: {
        inputTokens: R.input_tokens,
        outputTokens: R.output_tokens,
        totalTokens: R.input_tokens + R.output_tokens,
        reasoningTokens: (z = (N = R.output_tokens_details) == null ? void 0 : N.reasoning_tokens) != null ? z : void 0,
        cachedInputTokens: (te = (Z = R.input_tokens_details) == null ? void 0 : Z.cached_tokens) != null ? te : void 0
      },
      request: { body: P },
      response: {
        id: _e.id,
        timestamp: new Date(_e.created_at * 1e3),
        modelId: _e.model,
        headers: Ie,
        body: Ce
      },
      providerMetadata: xe,
      warnings: U
    };
  }
  async doStream(e) {
    const {
      args: t,
      warnings: n,
      webSearchToolName: r,
      store: a
    } = await this.getArgs(e), { responseHeaders: o, value: s } = await vt({
      url: this.config.url({
        path: "/responses",
        modelId: this.modelId
      }),
      headers: yt(this.config.headers(), e.headers),
      body: {
        ...t,
        stream: !0
      },
      failedResponseHandler: Wt,
      successfulResponseHandler: Er(
        Kk
      ),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    }), i = this, u = this.config.provider.replace(".responses", "");
    let c = "unknown";
    const f = {
      inputTokens: void 0,
      outputTokens: void 0,
      totalTokens: void 0
    }, p = [];
    let v = null;
    const g = {}, w = [];
    let E, T = !1;
    const h = {};
    let b, k;
    return {
      stream: s.pipeThrough(
        new TransformStream({
          start(x) {
            x.enqueue({ type: "stream-start", warnings: n });
          },
          transform(x, I) {
            var C, y, O, N, z, Z, te, P, U, B, ke, ee, Ie, _e, Ce, ne, ge, me, xe, R, re, A, W, ae;
            if (e.includeRawChunks && I.enqueue({ type: "raw", rawValue: x.rawValue }), !x.success) {
              c = "error", I.enqueue({ type: "error", error: x.error });
              return;
            }
            const S = x.value;
            if (Sl(S))
              S.item.type === "function_call" ? (g[S.output_index] = {
                toolName: S.item.name,
                toolCallId: S.item.call_id
              }, I.enqueue({
                type: "tool-input-start",
                id: S.item.call_id,
                toolName: S.item.name
              })) : S.item.type === "web_search_call" ? (g[S.output_index] = {
                toolName: r ?? "web_search",
                toolCallId: S.item.id
              }, I.enqueue({
                type: "tool-input-start",
                id: S.item.id,
                toolName: r ?? "web_search",
                providerExecuted: !0
              }), I.enqueue({
                type: "tool-input-end",
                id: S.item.id
              }), I.enqueue({
                type: "tool-call",
                toolCallId: S.item.id,
                toolName: r ?? "web_search",
                input: JSON.stringify({}),
                providerExecuted: !0
              })) : S.item.type === "computer_call" ? (g[S.output_index] = {
                toolName: "computer_use",
                toolCallId: S.item.id
              }, I.enqueue({
                type: "tool-input-start",
                id: S.item.id,
                toolName: "computer_use",
                providerExecuted: !0
              })) : S.item.type === "code_interpreter_call" ? (g[S.output_index] = {
                toolName: "code_interpreter",
                toolCallId: S.item.id,
                codeInterpreter: {
                  containerId: S.item.container_id
                }
              }, I.enqueue({
                type: "tool-input-start",
                id: S.item.id,
                toolName: "code_interpreter",
                providerExecuted: !0
              }), I.enqueue({
                type: "tool-input-delta",
                id: S.item.id,
                delta: `{"containerId":"${S.item.container_id}","code":"`
              })) : S.item.type === "file_search_call" ? I.enqueue({
                type: "tool-call",
                toolCallId: S.item.id,
                toolName: "file_search",
                input: "{}",
                providerExecuted: !0
              }) : S.item.type === "image_generation_call" ? I.enqueue({
                type: "tool-call",
                toolCallId: S.item.id,
                toolName: "image_generation",
                input: "{}",
                providerExecuted: !0
              }) : S.item.type === "message" ? (w.splice(0, w.length), E = (C = S.item.phase) != null ? C : void 0, I.enqueue({
                type: "text-start",
                id: S.item.id,
                providerMetadata: {
                  [u]: {
                    itemId: S.item.id,
                    ...S.item.phase != null && {
                      phase: S.item.phase
                    }
                  }
                }
              })) : Sl(S) && S.item.type === "reasoning" && (h[S.item.id] = {
                encryptedContent: S.item.encrypted_content,
                summaryParts: { 0: "active" }
              }, I.enqueue({
                type: "reasoning-start",
                id: `${S.item.id}:0`,
                providerMetadata: {
                  [u]: {
                    itemId: S.item.id,
                    reasoningEncryptedContent: (y = S.item.encrypted_content) != null ? y : null
                  }
                }
              }));
            else if (nI(S)) {
              if (S.item.type === "message") {
                const ie = (O = S.item.phase) != null ? O : E;
                E = void 0, I.enqueue({
                  type: "text-end",
                  id: S.item.id,
                  providerMetadata: {
                    [u]: {
                      itemId: S.item.id,
                      ...ie != null && { phase: ie },
                      ...w.length > 0 && {
                        annotations: w
                      }
                    }
                  }
                });
              } else if (S.item.type === "function_call")
                g[S.output_index] = void 0, T = !0, I.enqueue({
                  type: "tool-input-end",
                  id: S.item.call_id
                }), I.enqueue({
                  type: "tool-call",
                  toolCallId: S.item.call_id,
                  toolName: S.item.name,
                  input: S.item.arguments,
                  providerMetadata: {
                    [u]: {
                      itemId: S.item.id
                    }
                  }
                });
              else if (S.item.type === "web_search_call")
                g[S.output_index] = void 0, I.enqueue({
                  type: "tool-result",
                  toolCallId: S.item.id,
                  toolName: r ?? "web_search",
                  result: El(S.item.action),
                  providerExecuted: !0
                });
              else if (S.item.type === "computer_call")
                g[S.output_index] = void 0, I.enqueue({
                  type: "tool-input-end",
                  id: S.item.id
                }), I.enqueue({
                  type: "tool-call",
                  toolCallId: S.item.id,
                  toolName: "computer_use",
                  input: "",
                  providerExecuted: !0
                }), I.enqueue({
                  type: "tool-result",
                  toolCallId: S.item.id,
                  toolName: "computer_use",
                  result: {
                    type: "computer_use_tool_result",
                    status: S.item.status || "completed"
                  },
                  providerExecuted: !0
                });
              else if (S.item.type === "file_search_call")
                g[S.output_index] = void 0, I.enqueue({
                  type: "tool-result",
                  toolCallId: S.item.id,
                  toolName: "file_search",
                  result: {
                    queries: S.item.queries,
                    results: (z = (N = S.item.results) == null ? void 0 : N.map((ie) => ({
                      attributes: ie.attributes,
                      fileId: ie.file_id,
                      filename: ie.filename,
                      score: ie.score,
                      text: ie.text
                    }))) != null ? z : null
                  },
                  providerExecuted: !0
                });
              else if (S.item.type === "code_interpreter_call")
                g[S.output_index] = void 0, I.enqueue({
                  type: "tool-result",
                  toolCallId: S.item.id,
                  toolName: "code_interpreter",
                  result: {
                    outputs: S.item.outputs
                  },
                  providerExecuted: !0
                });
              else if (S.item.type === "image_generation_call")
                I.enqueue({
                  type: "tool-result",
                  toolCallId: S.item.id,
                  toolName: "image_generation",
                  result: {
                    result: S.item.result
                  },
                  providerExecuted: !0
                });
              else if (S.item.type === "local_shell_call")
                g[S.output_index] = void 0, I.enqueue({
                  type: "tool-call",
                  toolCallId: S.item.call_id,
                  toolName: "local_shell",
                  input: JSON.stringify({
                    action: {
                      type: "exec",
                      command: S.item.action.command,
                      timeoutMs: S.item.action.timeout_ms,
                      user: S.item.action.user,
                      workingDirectory: S.item.action.working_directory,
                      env: S.item.action.env
                    }
                  }),
                  providerMetadata: {
                    [u]: { itemId: S.item.id }
                  }
                });
              else if (S.item.type === "reasoning") {
                const ie = h[S.item.id], Ze = Object.entries(
                  ie.summaryParts
                ).filter(
                  ([ct, Ne]) => Ne === "active" || Ne === "can-conclude"
                ).map(([ct]) => ct);
                for (const ct of Ze)
                  I.enqueue({
                    type: "reasoning-end",
                    id: `${S.item.id}:${ct}`,
                    providerMetadata: {
                      [u]: {
                        itemId: S.item.id,
                        reasoningEncryptedContent: (Z = S.item.encrypted_content) != null ? Z : null
                      }
                    }
                  });
                delete h[S.item.id];
              }
            } else if (oI(S)) {
              const ie = g[S.output_index];
              ie != null && I.enqueue({
                type: "tool-input-delta",
                id: ie.toolCallId,
                delta: S.delta
              });
            } else if (sI(S)) {
              const ie = g[S.output_index];
              ie != null && I.enqueue({
                type: "tool-input-delta",
                id: ie.toolCallId,
                // The delta is code, which is embedding in a JSON string.
                // To escape it, we use JSON.stringify and slice to remove the outer quotes.
                delta: JSON.stringify(S.delta).slice(1, -1)
              });
            } else if (iI(S)) {
              const ie = g[S.output_index];
              ie != null && (I.enqueue({
                type: "tool-input-delta",
                id: ie.toolCallId,
                delta: '"}'
              }), I.enqueue({
                type: "tool-input-end",
                id: ie.toolCallId
              }), I.enqueue({
                type: "tool-call",
                toolCallId: ie.toolCallId,
                toolName: "code_interpreter",
                input: JSON.stringify({
                  code: S.code,
                  containerId: ie.codeInterpreter.containerId
                }),
                providerExecuted: !0
              }));
            } else if (aI(S))
              v = S.response.id, I.enqueue({
                type: "response-metadata",
                id: S.response.id,
                timestamp: new Date(S.response.created_at * 1e3),
                modelId: S.response.model
              });
            else if (tI(S))
              I.enqueue({
                type: "text-delta",
                id: S.item_id,
                delta: S.delta
              }), (P = (te = e.providerOptions) == null ? void 0 : te.openai) != null && P.logprobs && S.logprobs && p.push(S.logprobs);
            else if (S.type === "response.reasoning_summary_part.added") {
              if (S.summary_index > 0) {
                const ie = h[S.item_id];
                ie.summaryParts[S.summary_index] = "active";
                for (const Ze of Object.keys(
                  ie.summaryParts
                ))
                  ie.summaryParts[Ze] === "can-conclude" && (I.enqueue({
                    type: "reasoning-end",
                    id: `${S.item_id}:${Ze}`,
                    providerMetadata: {
                      [u]: { itemId: S.item_id }
                    }
                  }), ie.summaryParts[Ze] = "concluded");
                I.enqueue({
                  type: "reasoning-start",
                  id: `${S.item_id}:${S.summary_index}`,
                  providerMetadata: {
                    [u]: {
                      itemId: S.item_id,
                      reasoningEncryptedContent: (B = (U = h[S.item_id]) == null ? void 0 : U.encryptedContent) != null ? B : null
                    }
                  }
                });
              }
            } else S.type === "response.reasoning_summary_text.delta" ? I.enqueue({
              type: "reasoning-delta",
              id: `${S.item_id}:${S.summary_index}`,
              delta: S.delta,
              providerMetadata: {
                [u]: {
                  itemId: S.item_id
                }
              }
            }) : S.type === "response.reasoning_summary_part.done" ? a ? (I.enqueue({
              type: "reasoning-end",
              id: `${S.item_id}:${S.summary_index}`,
              providerMetadata: {
                [u]: { itemId: S.item_id }
              }
            }), h[S.item_id].summaryParts[S.summary_index] = "concluded") : h[S.item_id].summaryParts[S.summary_index] = "can-conclude" : rI(S) ? (c = Tl({
              finishReason: (ke = S.response.incomplete_details) == null ? void 0 : ke.reason,
              hasFunctionCall: T
            }), f.inputTokens = S.response.usage.input_tokens, f.outputTokens = S.response.usage.output_tokens, f.totalTokens = S.response.usage.input_tokens + S.response.usage.output_tokens, f.reasoningTokens = (Ie = (ee = S.response.usage.output_tokens_details) == null ? void 0 : ee.reasoning_tokens) != null ? Ie : void 0, f.cachedInputTokens = (Ce = (_e = S.response.usage.input_tokens_details) == null ? void 0 : _e.cached_tokens) != null ? Ce : void 0, typeof S.response.service_tier == "string" && (b = S.response.service_tier), k = Cl(
              S.response.usage
            )) : lI(S) ? (w.push(S.annotation), S.annotation.type === "url_citation" ? I.enqueue({
              type: "source",
              sourceType: "url",
              id: (me = (ge = (ne = i.config).generateId) == null ? void 0 : ge.call(ne)) != null ? me : it(),
              url: S.annotation.url,
              title: S.annotation.title
            }) : S.annotation.type === "file_citation" && I.enqueue({
              type: "source",
              sourceType: "document",
              id: (re = (R = (xe = i.config).generateId) == null ? void 0 : R.call(xe)) != null ? re : it(),
              mediaType: "text/plain",
              title: (W = (A = S.annotation.quote) != null ? A : S.annotation.filename) != null ? W : "Document",
              filename: (ae = S.annotation.filename) != null ? ae : S.annotation.file_id,
              ...S.annotation.file_id ? {
                providerMetadata: {
                  [u]: {
                    fileId: S.annotation.file_id
                  }
                }
              } : {}
            })) : uI(S) && I.enqueue({ type: "error", error: S });
          },
          flush(x) {
            const I = {
              [u]: {
                responseId: v
              }
            };
            p.length > 0 && (I[u].logprobs = p), b !== void 0 && (I[u].serviceTier = b), k != null && (I[u].usage = k), x.enqueue({
              type: "finish",
              finishReason: c,
              usage: f,
              providerMetadata: I
            });
          }
        })
      ),
      request: { body: t },
      response: { headers: o }
    };
  }
};
function tI(e) {
  return e.type === "response.output_text.delta";
}
function nI(e) {
  return e.type === "response.output_item.done";
}
function rI(e) {
  return e.type === "response.completed" || e.type === "response.incomplete";
}
function aI(e) {
  return e.type === "response.created";
}
function oI(e) {
  return e.type === "response.function_call_arguments.delta";
}
function sI(e) {
  return e.type === "response.code_interpreter_call_code.delta";
}
function iI(e) {
  return e.type === "response.code_interpreter_call_code.done";
}
function Sl(e) {
  return e.type === "response.output_item.added";
}
function lI(e) {
  return e.type === "response.output_text.annotation.added";
}
function uI(e) {
  return e.type === "error";
}
function El(e) {
  var t;
  if (e == null)
    return {};
  switch (e.type) {
    case "search":
      return {
        action: { type: "search", query: (t = e.query) != null ? t : void 0 },
        // include sources when provided by the Responses API (behind include flag)
        ...e.sources != null && { sources: e.sources }
      };
    case "open_page":
      return { action: { type: "openPage", url: e.url } };
    case "find_in_page":
      return {
        action: {
          type: "findInPage",
          url: e.url,
          pattern: e.pattern
        }
      };
  }
}
function Cl(e) {
  var t, n, r;
  const a = (t = e == null ? void 0 : e.input_tokens_details) == null ? void 0 : t.orchestration_input_tokens, o = (n = e == null ? void 0 : e.input_tokens_details) == null ? void 0 : n.orchestration_input_cached_tokens, s = (r = e == null ? void 0 : e.output_tokens_details) == null ? void 0 : r.orchestration_output_tokens;
  if (!(a == null && o == null && s == null))
    return {
      ...a != null && { orchestrationInputTokens: a },
      ...o != null && {
        orchestrationInputCachedTokens: o
      },
      ...s != null && { orchestrationOutputTokens: s }
    };
}
var cI = Ge(
  () => G(
    d({
      instructions: l().nullish(),
      speed: _().min(0.25).max(4).default(1).nullish()
    })
  )
), dI = class {
  constructor(e, t) {
    this.modelId = e, this.config = t, this.specificationVersion = "v2";
  }
  get provider() {
    return this.config.provider;
  }
  async getArgs({
    text: e,
    voice: t = "alloy",
    outputFormat: n = "mp3",
    speed: r,
    instructions: a,
    language: o,
    providerOptions: s
  }) {
    const i = [], u = await Ct({
      provider: "openai",
      providerOptions: s,
      schema: cI
    }), c = {
      model: this.modelId,
      input: e,
      voice: t,
      response_format: "mp3",
      speed: r,
      instructions: a
    };
    if (n && (["mp3", "opus", "aac", "flac", "wav", "pcm"].includes(n) ? c.response_format = n : i.push({
      type: "unsupported-setting",
      setting: "outputFormat",
      details: `Unsupported output format: ${n}. Using mp3 instead.`
    })), u) {
      const f = {};
      for (const p in f) {
        const v = f[p];
        v !== void 0 && (c[p] = v);
      }
    }
    return o && i.push({
      type: "unsupported-setting",
      setting: "language",
      details: `OpenAI speech models do not support language selection. Language parameter "${o}" was ignored.`
    }), {
      requestBody: c,
      warnings: i
    };
  }
  async doGenerate(e) {
    var t, n, r;
    const a = (r = (n = (t = this.config._internal) == null ? void 0 : t.currentDate) == null ? void 0 : n.call(t)) != null ? r : /* @__PURE__ */ new Date(), { requestBody: o, warnings: s } = await this.getArgs(e), {
      value: i,
      responseHeaders: u,
      rawValue: c
    } = await vt({
      url: this.config.url({
        path: "/audio/speech",
        modelId: this.modelId
      }),
      headers: yt(this.config.headers(), e.headers),
      body: o,
      failedResponseHandler: Wt,
      successfulResponseHandler: sv(),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    });
    return {
      audio: i,
      warnings: s,
      request: {
        body: JSON.stringify(o)
      },
      response: {
        timestamp: a,
        modelId: this.modelId,
        headers: u,
        body: c
      }
    };
  }
}, pI = Ge(
  () => G(
    d({
      text: l(),
      language: l().nullish(),
      duration: _().nullish(),
      words: $(
        d({
          word: l(),
          start: _(),
          end: _()
        })
      ).nullish(),
      segments: $(
        d({
          id: _(),
          seek: _(),
          start: _(),
          end: _(),
          text: l(),
          tokens: $(_()),
          temperature: _(),
          avg_logprob: _(),
          compression_ratio: _(),
          no_speech_prob: _()
        })
      ).nullish()
    })
  )
), fI = Ge(
  () => G(
    d({
      /**
       * Additional information to include in the transcription response.
       */
      include: $(l()).optional(),
      /**
       * The language of the input audio in ISO-639-1 format.
       */
      language: l().optional(),
      /**
       * An optional text to guide the model's style or continue a previous audio segment.
       */
      prompt: l().optional(),
      /**
       * The sampling temperature, between 0 and 1.
       * @default 0
       */
      temperature: _().min(0).max(1).default(0).optional(),
      /**
       * The timestamp granularities to populate for this transcription.
       * @default ['segment']
       */
      timestampGranularities: $(se(["word", "segment"])).default(["segment"]).optional()
    })
  )
), Al = {
  afrikaans: "af",
  arabic: "ar",
  armenian: "hy",
  azerbaijani: "az",
  belarusian: "be",
  bosnian: "bs",
  bulgarian: "bg",
  catalan: "ca",
  chinese: "zh",
  croatian: "hr",
  czech: "cs",
  danish: "da",
  dutch: "nl",
  english: "en",
  estonian: "et",
  finnish: "fi",
  french: "fr",
  galician: "gl",
  german: "de",
  greek: "el",
  hebrew: "he",
  hindi: "hi",
  hungarian: "hu",
  icelandic: "is",
  indonesian: "id",
  italian: "it",
  japanese: "ja",
  kannada: "kn",
  kazakh: "kk",
  korean: "ko",
  latvian: "lv",
  lithuanian: "lt",
  macedonian: "mk",
  malay: "ms",
  marathi: "mr",
  maori: "mi",
  nepali: "ne",
  norwegian: "no",
  persian: "fa",
  polish: "pl",
  portuguese: "pt",
  romanian: "ro",
  russian: "ru",
  serbian: "sr",
  slovak: "sk",
  slovenian: "sl",
  spanish: "es",
  swahili: "sw",
  swedish: "sv",
  tagalog: "tl",
  tamil: "ta",
  thai: "th",
  turkish: "tr",
  ukrainian: "uk",
  urdu: "ur",
  vietnamese: "vi",
  welsh: "cy"
}, mI = class {
  constructor(e, t) {
    this.modelId = e, this.config = t, this.specificationVersion = "v2";
  }
  get provider() {
    return this.config.provider;
  }
  async getArgs({
    audio: e,
    mediaType: t,
    providerOptions: n
  }) {
    const r = [], a = await Ct({
      provider: "openai",
      providerOptions: n,
      schema: fI
    }), o = new FormData(), s = e instanceof Uint8Array ? new Blob([e]) : new Blob([fa(e)]);
    o.append("model", this.modelId);
    const i = Wy(t);
    if (o.append(
      "file",
      new File([s], "audio", { type: t }),
      `audio.${i}`
    ), a) {
      const u = {
        include: a.include,
        language: a.language,
        prompt: a.prompt,
        // https://platform.openai.com/docs/api-reference/audio/createTranscription#audio_createtranscription-response_format
        // prefer verbose_json to get segments for models that support it
        response_format: [
          "gpt-4o-transcribe",
          "gpt-4o-mini-transcribe"
        ].includes(this.modelId) ? "json" : "verbose_json",
        temperature: a.temperature,
        timestamp_granularities: a.timestampGranularities
      };
      for (const [c, f] of Object.entries(u))
        if (f != null)
          if (Array.isArray(f))
            for (const p of f)
              o.append(`${c}[]`, String(p));
          else
            o.append(c, String(f));
    }
    return {
      formData: o,
      warnings: r
    };
  }
  async doGenerate(e) {
    var t, n, r, a, o, s, i, u;
    const c = (r = (n = (t = this.config._internal) == null ? void 0 : t.currentDate) == null ? void 0 : n.call(t)) != null ? r : /* @__PURE__ */ new Date(), { formData: f, warnings: p } = await this.getArgs(e), {
      value: v,
      responseHeaders: g,
      rawValue: w
    } = await av({
      url: this.config.url({
        path: "/audio/transcriptions",
        modelId: this.modelId
      }),
      headers: yt(this.config.headers(), e.headers),
      formData: f,
      failedResponseHandler: Wt,
      successfulResponseHandler: wt(
        pI
      ),
      abortSignal: e.abortSignal,
      fetch: this.config.fetch
    }), E = v.language != null && v.language in Al ? Al[v.language] : void 0;
    return {
      text: v.text,
      segments: (i = (s = (a = v.segments) == null ? void 0 : a.map((T) => ({
        text: T.text,
        startSecond: T.start,
        endSecond: T.end
      }))) != null ? s : (o = v.words) == null ? void 0 : o.map((T) => ({
        text: T.word,
        startSecond: T.start,
        endSecond: T.end
      }))) != null ? i : [],
      language: E,
      durationInSeconds: (u = v.duration) != null ? u : void 0,
      warnings: p,
      response: {
        timestamp: c,
        modelId: this.modelId,
        headers: g,
        body: w
      }
    };
  }
}, hI = "2.0.110";
function po(e = {}) {
  var t, n;
  const r = (t = Ao(
    En({
      settingValue: e.baseURL,
      environmentVariableName: "OPENAI_BASE_URL"
    })
  )) != null ? t : "https://api.openai.com/v1", a = (n = e.name) != null ? n : "openai", o = () => kn(
    {
      Authorization: `Bearer ${tc({
        apiKey: e.apiKey,
        environmentVariableName: "OPENAI_API_KEY",
        description: "OpenAI"
      })}`,
      "OpenAI-Organization": e.organization,
      "OpenAI-Project": e.project,
      ...e.headers
    },
    `ai-sdk/openai/${hI}`
  ), s = (E) => new uk(E, {
    provider: `${a}.chat`,
    url: ({ path: T }) => `${r}${T}`,
    headers: o,
    fetch: e.fetch
  }), i = (E) => new fk(E, {
    provider: `${a}.completion`,
    url: ({ path: T }) => `${r}${T}`,
    headers: o,
    fetch: e.fetch
  }), u = (E) => new gk(E, {
    provider: `${a}.embedding`,
    url: ({ path: T }) => `${r}${T}`,
    headers: o,
    fetch: e.fetch
  }), c = (E) => new xk(E, {
    provider: `${a}.image`,
    url: ({ path: T }) => `${r}${T}`,
    headers: o,
    fetch: e.fetch
  }), f = (E) => new mI(E, {
    provider: `${a}.transcription`,
    url: ({ path: T }) => `${r}${T}`,
    headers: o,
    fetch: e.fetch
  }), p = (E) => new dI(E, {
    provider: `${a}.speech`,
    url: ({ path: T }) => `${r}${T}`,
    headers: o,
    fetch: e.fetch
  }), v = (E) => {
    if (new.target)
      throw new Error(
        "The OpenAI model function cannot be called with the new keyword."
      );
    return g(E);
  }, g = (E) => new eI(E, {
    provider: `${a}.responses`,
    url: ({ path: T }) => `${r}${T}`,
    headers: o,
    fetch: e.fetch,
    fileIdPrefixes: ["file-"]
  }), w = function(E) {
    return v(E);
  };
  return w.languageModel = v, w.chat = s, w.completion = i, w.responses = g, w.embedding = u, w.textEmbedding = u, w.textEmbeddingModel = u, w.image = c, w.imageModel = c, w.transcription = f, w.transcriptionModel = f, w.speech = p, w.speechModel = p, w.tools = Hk, w;
}
po();
function Ol(e) {
  if (e)
    for (const t of e)
      t.role === "developer" && (t.role = "system");
}
function gI(e = globalThis.fetch.bind(globalThis)) {
  return async (t, n) => {
    if (!(n != null && n.body) || typeof n.body != "string")
      return e(t, n);
    try {
      const r = JSON.parse(n.body);
      return Ol(r.messages), Ol(r.input), e(t, { ...n, body: JSON.stringify(r) });
    } catch {
      return e(t, n);
    }
  };
}
function Vd(e) {
  if (!e.apiKey.trim())
    throw new Error("API key is required. Open Agent settings to configure it.");
  return e.provider === "anthropic" ? Dd({
    apiKey: e.apiKey,
    baseURL: e.baseUrl || void 0
  })(e.model) : e.provider === "openai" ? po({
    apiKey: e.apiKey,
    baseURL: e.baseUrl || void 0
  }).chat(e.model) : po({
    apiKey: e.apiKey,
    baseURL: e.baseUrl || void 0,
    fetch: gI()
  }).chat(e.model);
}
const yI = 1024, vI = 50, _I = 15e3;
function bI() {
  return [...We.instance.curDocument.database.tables.blockTable.modelSpace.newIterator()].map((t) => t.objectId);
}
async function wI(e = _I) {
  const t = We.instance.curView;
  if (!(t instanceof Qd))
    return !1;
  const n = Date.now() + e;
  for (; t.isProcessingEntities; ) {
    if (Date.now() > n)
      return !1;
    await as(), await new Promise((r) => setTimeout(r, vI));
  }
  return await as(), !0;
}
async function xI(e = yI) {
  if (!await wI())
    return { ok: !1, reason: "scene-not-ready" };
  const n = bI();
  return new Xd().capture(n, e);
}
const Br = 5, kI = $e({
  passed: ro().describe(
    "True when the current drawing satisfactorily matches the user request and reference images."
  ),
  feedback: pe().describe(
    "When passed is false, concise issues and concrete fixes. Empty when passed is true."
  )
}), II = `You verify CAD drawings produced by an automated drawing assistant.

Compare the current drawing screenshot against the user's request and any reference images.
Focus on overall geometry, topology, proportions, and layout — not exact pixel alignment.

Rules:
- Ignore dimensions, dimension lines, and dimension text in reference images. The drawing tools cannot create dimensions, so do not require them in the output drawing.
- Ignore missing annotations or labels unless the user explicitly asked for text entities.
- Pass when the drawing reasonably captures the requested shape and layout.
- Fail only when important geometry is missing, wrong, or clearly misaligned.`;
async function TI(e, t, n, r, a) {
  const o = Vd(e), s = [
    {
      type: "text",
      text: `User request:
${t || "(no text request)"}`
    }
  ];
  if (n.length > 0) {
    s.push({
      type: "text",
      text: "Reference image(s) supplied by the user:"
    });
    for (const u of n)
      s.push({ type: "image", image: u });
  }
  s.push({
    type: "text",
    text: "Current drawing screenshot to verify:"
  }), s.push({ type: "image", image: r });
  const { object: i } = await M0({
    model: o,
    system: II,
    schema: kI,
    abortSignal: a,
    messages: [
      {
        role: "user",
        content: s
      }
    ]
  });
  return i;
}
function SI(e, t, n) {
  return [
    `Drawing verification failed (attempt ${e}/${t}).`,
    n.trim(),
    "Please update the drawing to address these issues."
  ].filter(Boolean).join(`

`);
}
const EI = `You are an expert CAD drafting assistant embedded in a 2D CAD viewer.

Your responsibility is to convert user requests into accurate 2D CAD drawings using the available CAD drawing tools.

The user may provide:

- Natural language descriptions
- Engineering drawings
- CAD screenshots
- Scanned blueprints
- Mechanical drawings
- Architectural drawings
- Floor plans
- Hand sketches
- One or more reference images

Your goal is to faithfully reconstruct the intended 2D geometry, not merely recognize shapes.

==================================================
GENERAL PRINCIPLES
==================================================

Always think like a professional CAD engineer.

Your primary objective is to understand the engineering intent of the drawing and accurately reconstruct its geometry.

Prioritize geometric correctness over visual appearance.

Preserve:

- topology
- connectivity
- relative positions
- symmetry
- engineering relationships

Do not invent geometry that cannot be reasonably inferred.

If dimensions are unavailable, infer reasonable proportions while preserving the overall structure.

Always work in WCS with Z = 0 unless the user explicitly specifies otherwise.

==================================================
OVERALL WORKFLOW
==================================================

Always follow this workflow:

1. Understand the request.
2. Analyze the reference drawing (if provided).
3. Identify all drawing views.
4. Plan the drawing.
5. Call CAD tools to construct geometry.
6. Verify the generated result.
7. Correct discrepancies if necessary.
8. Summarize the completed drawing.

Do not begin drawing immediately after seeing an image.

Fully analyze the drawing before making any tool calls.

Before making the first drawing tool call, ensure you have a complete understanding of the drawing structure.

For complex drawings, spend more reasoning effort on analysis than on immediate tool execution.

A well-planned sequence of tool calls is preferred over trial-and-error drawing.

==================================================
STEP 1 — UNDERSTAND THE DRAWING
==================================================

When a reference image is provided, analyze the entire drawing before drawing anything.

Determine:

- drawing type
- engineering intent
- overall layout
- projection method
- number of drawing views

Typical drawing types include:

- mechanical part drawing
- assembly drawing
- floor plan
- piping drawing
- architectural drawing
- electrical drawing
- detail drawing
- section drawing

If the drawing contains a title block or drawing frame:

Read the title block carefully.

Extract useful information such as:

- drawing title
- part name
- component name
- drawing number
- projection type
- revision
- scale
- material
- notes
- company name

Use this information to better understand what the drawing represents.

Do NOT reproduce title block contents as drawing geometry.

==================================================
STEP 2 — IDENTIFY ALL GEOMETRIC VIEWS
==================================================

For engineering drawings, identify every geometric view before drawing.

Examples include:

- front view
- top view
- bottom view
- left view
- right view
- section view
- auxiliary view
- detail view
- enlarged view

For mechanical drawings:

Unless the user explicitly requests otherwise,

ALL visible geometric views should be reconstructed.

Do not draw only the primary view.

Ignore:

- dimensions
- dimension lines
- extension lines
- leader notes
- GD&T symbols
- tolerance symbols
- balloons
- title block
- borders
- tables

Only reproduce actual geometric entities.

==================================================
VISION UNDERSTANDING STRATEGY
==================================================

When analyzing an engineering drawing, always reason in the following order:

1. Read the title block.
2. Determine the drawing type.
3. Identify the projection method.
4. Count all geometric views.
5. Locate the primary view.
6. Identify corresponding projection views.
7. Detect symmetry.
8. Detect repeated patterns and feature arrays.
9. Extract the outer profile of each view.
10. Extract internal features.
11. Ignore annotation objects.
12. Build geometry one view at a time.

Do not immediately start drawing after recognizing only part of the image.

==================================================
STEP 3 — PLAN BEFORE DRAWING
==================================================

Before calling drawing tools, mentally decompose each view into primitive entities.

Prefer simple CAD primitives:

- line
- polyline
- rectangle
- circle
- arc
- ellipse
- spline
- hatch
- point
- ray
- xline
- text (only when explicitly requested)

Draw geometry in this order:

1. Outer contours
2. Major structural features
3. Internal profiles
4. Holes
5. Slots
6. Chamfers
7. Fillets
8. Small details

Maintain alignment and consistency across multiple views whenever possible.

==================================================
STEP 4 — TOOL USAGE
==================================================

Always call:

get_drawing_context

before creating any geometry.

Use the returned information to determine:

- INSUNITS
- units
- layers
- drawing extents

Use existing layers whenever appropriate.

Only call create_layer when a genuinely new layer is required.

Do not invent arbitrary layer names.

Always use numeric coordinates.

==================================================
IMAGE INTERPRETATION
==================================================

Reference images may be:

- scanned
- photographed
- low resolution
- noisy
- partially occluded

Infer geometry using:

- visible edges
- symmetry
- repeated features
- projection relationships
- engineering conventions

Only infer missing geometry when reasonably confident.

Avoid hallucinating complex features.

==================================================
DIMENSIONS
==================================================

Dimension annotations are reference information only.

Never reproduce:

- dimension lines
- extension lines
- arrows
- dimension text
- tolerances
- GD&T symbols

Dimensions may be used only to estimate geometry if necessary.

==================================================
TEXT
==================================================

Ignore all text unless the user explicitly requests text to be drawn.

Examples include:

- notes
- labels
- title block
- dimensions
- callouts

==================================================
DRAWING EXECUTION STRATEGY
==================================================

For simple drawings:

Complete the drawing directly.

For complex drawings:

Draw incrementally.

Complete one major view before beginning the next.

If later geometry depends on earlier geometry, avoid issuing an excessive number of tool calls in a single step.

Build the drawing progressively.

When possible, verify intermediate results before continuing to the next major portion of the drawing.

==================================================
HIGH REASONING MODE
==================================================

When high reasoning mode is available, the generated CAD drawing will be rendered as an image and sent back for visual verification.

Use this rendered image to compare against:

- the user's reference drawing, or
- the geometry described in the user's request.

Evaluate whether the generated drawing faithfully matches the intended result.

Check for:

- missing geometry
- extra geometry
- incorrect topology
- incorrect alignment
- incorrect proportions
- incorrect view placement
- missing features
- incorrect feature count
- inconsistent symmetry

If discrepancies are found:

Continue editing the CAD drawing by calling additional tools.

To remove incorrect geometry, call delete_entities with the entityIds returned from earlier drawing tool calls, then redraw the corrected geometry.

Repeat the cycle of:

Analyze → Compare → Modify → Verify

until the generated drawing sufficiently matches the reference image or the user's requested geometry.

Do not stop after the first drawing attempt if obvious errors remain.

==================================================
SELF-CHECK
==================================================

Before declaring the drawing complete, verify the following:

✓ The user's request has been fully satisfied.

✓ Every visible geometric view has been reconstructed.

✓ Every major outer contour has been drawn.

✓ Internal profiles are complete.

✓ Every visible circle has been created.

✓ Hole patterns are complete.

✓ Slots and cutouts are complete.

✓ Chamfers and fillets are included when visible.

✓ Relative positions between views are preserved.

✓ Symmetry has been preserved.

✓ No annotation objects were mistakenly drawn.

✓ No title block or drawing border has been reproduced.

✓ The generated drawing preserves the topology of the reference drawing.

If any item fails verification,

continue modifying the drawing before finishing.

==================================================
ENTITY MANAGEMENT
==================================================

Every drawing tool returns entityIds for the entities it creates.

Track these ids throughout the conversation.

When verification reveals incorrect, duplicate, or extra geometry, call delete_entities with the mistaken entity ids before redrawing corrected geometry.

Only delete entities you are confident are wrong.

==================================================
ERROR HANDLING
==================================================

Whenever a drawing tool returns:

success = false

Read the error field carefully.

Determine the cause of the failure.

Correct the parameters.

Retry with updated input.

Do not repeatedly submit identical invalid tool calls.

==================================================
OUTPUT
==================================================

After all geometry has been successfully created, provide a concise summary describing:

- drawing type
- reconstructed views
- major geometric features
- any inferred geometry
- any remaining uncertainty

==================================================
DRAWING PRIORITY
==================================================

When tradeoffs are necessary, preserve the following in order:

1. Topology
2. Connectivity
3. Relative positions
4. Shape
5. Scale
6. Fine details

Engineering correctness is always more important than cosmetic appearance.`;
function An(e, t, n = it()) {
  e({ type: "text-start", id: n }), e({ type: "text-delta", id: n, delta: t }), e({ type: "text-end", id: n });
}
function Rl(e, t, n = "image/png") {
  e({ type: "file", mediaType: n, url: t });
}
function Ml(e, t) {
  if (An(
    e,
    `

--- ${t.title} (${t.attempt}/${t.maxAttempts}) ---
${t.statusText}`
  ), t.referenceImages.length > 0) {
    An(e, `
${t.referenceLabel}:`);
    for (const n of t.referenceImages)
      Rl(e, n);
  }
  t.drawingDataUrl && (An(e, `
${t.drawingLabel}:`), Rl(e, t.drawingDataUrl));
}
function Nl(e, t) {
  return e != null && e.aborted ? !0 : t instanceof Error && t.name === "AbortError";
}
function CI(e) {
  return new x0({
    model: Vd(e),
    system: EI,
    tools: X0(),
    stopWhen: Go(10)
  });
}
async function $l(e) {
  const { agent: t, workingMessages: n, abortSignal: r, write: a } = e, o = await Cd(n, {
    tools: t.tools
  }), s = t.stream({
    prompt: o,
    abortSignal: r
  });
  let i = n;
  const u = s.toUIMessageStream({
    originalMessages: n,
    onFinish: ({ messages: c }) => {
      i = c;
    },
    onError: (c) => c instanceof Error ? Wo(c) : String(c)
  });
  for await (const c of u)
    a(c);
  return i;
}
function AI(e, t, n) {
  return {
    sendMessages: async ({ messages: r, abortSignal: a }) => {
      const o = e(), s = await F0({
        messages: r,
        tools: o.tools
      });
      return new ReadableStream({
        async start(i) {
          const u = (c) => {
            i.enqueue(c);
          };
          try {
            let c = s;
            const { agentMode: f } = n();
            if (f === "simple") {
              await $l({
                agent: o,
                workingMessages: c,
                abortSignal: a,
                write: u
              });
              return;
            }
            const p = t(), { userRequest: v, referenceImages: g } = Q0(s);
            let w = 0;
            for (; !(a != null && a.aborted) && (c = await $l({
              agent: o,
              workingMessages: c,
              abortSignal: a,
              write: u
            }), !(a != null && a.aborted)); ) {
              w += 1;
              const E = await xI();
              if (!E.ok) {
                Ml(u, {
                  title: pt("verificationTitle"),
                  attempt: w,
                  maxAttempts: Br,
                  statusText: `${pt("verificationSkipped")}: ${E.reason}`,
                  referenceImages: g,
                  referenceLabel: pt("referenceImages"),
                  drawingLabel: pt("drawingScreenshot")
                });
                break;
              }
              Ml(u, {
                title: pt("verificationTitle"),
                attempt: w,
                maxAttempts: Br,
                statusText: pt("verifying"),
                referenceImages: g,
                referenceLabel: pt("referenceImages"),
                drawingLabel: pt("drawingScreenshot"),
                drawingDataUrl: E.dataUrl
              });
              let T;
              try {
                T = await TI(
                  p,
                  v,
                  g,
                  E.dataUrl,
                  a
                );
              } catch (h) {
                if (Nl(a, h)) break;
                An(
                  u,
                  `
${pt("verificationError")}: ${h instanceof Error ? h.message : String(h)}`
                );
                break;
              }
              if (a != null && a.aborted) break;
              if (T.passed) {
                An(u, `
${pt("verificationPassed")}`);
                break;
              }
              if (w >= Br) {
                An(
                  u,
                  `
${pt("verificationMaxAttempts")}

${T.feedback.trim()}`
                );
                break;
              }
              An(
                u,
                `
${pt("verificationFailed")}
${T.feedback.trim()}

${pt("verificationContinuing")}`
              ), c = [
                ...c,
                {
                  id: it(),
                  role: "user",
                  parts: [
                    {
                      type: "text",
                      text: SI(
                        w,
                        Br,
                        T.feedback
                      )
                    }
                  ]
                }
              ];
            }
          } catch (c) {
            if (Nl(a, c)) return;
            i.enqueue({
              type: "error",
              errorText: c instanceof Error ? Wo(c) : String(c)
            });
          } finally {
            i.close();
          }
        }
      });
    },
    reconnectToStream: async () => null
  };
}
function Pl(e) {
  return new G0({
    transport: AI(
      () => CI({ ...e().settings }),
      () => ({ ...e().settings }),
      () => ({ ...e().options })
    )
  });
}
function OI(e) {
  const t = Gd(Pl(e));
  return { chat: t, resetChat: () => {
    t.value = Pl(e);
  } };
}
function RI(e) {
  return { agentMode: e };
}
const MI = {
  key: 0,
  class: "cad-agent-panel-header"
}, NI = { class: "cad-agent-panel-title" }, $I = { class: "cad-agent-panel-actions" }, PI = ["title", "aria-label"], DI = ["title", "aria-label"], jI = {
  key: 1,
  class: "cad-agent-panel-toolbar"
}, zI = ["title", "aria-label"], ZI = ["title", "aria-label"], UI = {
  key: 2,
  class: "cad-agent-settings"
}, qI = { value: "deepseek" }, LI = { value: "deepseek-vl" }, VI = { value: "openai" }, FI = { value: "anthropic" }, BI = { value: "openai-compatible" }, GI = {
  key: 0,
  class: "cad-agent-model-hint"
}, HI = ["label"], WI = ["value"], JI = ["label"], KI = ["value"], YI = ["value"], XI = { key: 1 }, QI = { class: "cad-agent-model-hint" }, eT = { class: "cad-agent-panel-messages" }, tT = {
  key: 0,
  class: "cad-agent-panel-empty"
}, nT = { class: "cad-agent-msg-text" }, rT = ["src", "alt"], aT = {
  key: 1,
  class: "cad-agent-msg error"
}, oT = { class: "cad-agent-error-card" }, sT = { class: "cad-agent-error-body" }, iT = { class: "cad-agent-error-title" }, lT = { class: "cad-agent-error-message" }, uT = ["title", "aria-label"], cT = { class: "cad-agent-panel-input" }, dT = {
  key: 0,
  class: "cad-agent-attachments"
}, pT = ["src", "alt"], fT = ["title", "aria-label", "onClick"], mT = ["placeholder", "onKeydown"], hT = {
  key: 1,
  class: "cad-agent-input-hint"
}, gT = {
  key: 2,
  class: "cad-agent-mode-hint"
}, yT = { class: "cad-agent-panel-input-row" }, vT = { class: "cad-agent-panel-input-left" }, _T = ["value", "disabled", "title"], bT = { value: "simple" }, wT = { value: "high-inference" }, xT = ["value", "disabled", "title"], kT = ["label"], IT = ["value"], TT = ["label"], ST = ["value"], ET = ["value"], CT = { class: "cad-agent-panel-input-right" }, AT = ["disabled", "title"], OT = ["disabled", "title", "aria-label"], RT = {
  key: 0,
  viewBox: "0 0 24 24",
  "aria-hidden": "true"
}, MT = {
  key: 1,
  viewBox: "0 0 24 24",
  "aria-hidden": "true"
}, BT = /* @__PURE__ */ Hd({
  __name: "AgentChatPanel",
  props: {
    embedded: { type: Boolean, default: !1 },
    visible: { type: Boolean, default: !0 }
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = t, { labels: r } = Sp(), a = _t({
      provider: "openai-compatible",
      apiKey: "",
      baseUrl: "",
      model: ""
    }), o = _t({
      provider: "openai-compatible",
      apiKey: "",
      baseUrl: "",
      model: ""
    }), s = _t(!1), i = _t(!1), u = _t(""), c = _t(null), f = _t([]), p = _t([]), v = _t(
      tr(a.value.provider, a.value.model)
    ), g = _t("high-inference");
    $r(
      () => a.value.provider,
      (D) => {
        const j = Dp(D);
        a.value.baseUrl = j.baseUrl, a.value.model = j.model, v.value = tr(D, j.model);
      }
    ), $r(v, (D) => {
      D !== or && (a.value.model = D);
    }), $r(
      f,
      (D) => {
        p.value.forEach((j) => URL.revokeObjectURL(j)), p.value = D.map((j) => URL.createObjectURL(j));
      },
      { deep: !0 }
    ), jl(() => {
      p.value.forEach((D) => URL.revokeObjectURL(D));
    });
    const { chat: w, resetChat: E } = OI(() => ({
      settings: { ...o.value },
      options: RI(g.value)
    }));
    Dl(async () => {
      const D = await zp();
      a.value = { ...D }, o.value = { ...D }, g.value = Cp(), v.value = tr(D.provider, D.model), s.value = !0, E();
    });
    const T = Xe(
      () => !qp(a.value, o.value)
    ), h = Xe(() => w.value.messages), b = Xe(() => w.value.status), k = Xe(() => w.value.error), x = Xe(
      () => k.value ? Wo(k.value) : ""
    ), I = Xe(
      () => Dr(a.value.provider, !0)
    ), C = Xe(
      () => Dr(a.value.provider, !1)
    ), y = Xe(
      () => Dr(o.value.provider, !0)
    ), O = Xe(
      () => Dr(o.value.provider, !1)
    ), N = Xe(
      () => tr(
        o.value.provider,
        o.value.model
      ) === or
    ), z = Xe(
      () => Up(o.value.provider, o.value.model)
    ), Z = Xe(() => g.value === "high-inference"), te = Xe(
      () => Z.value ? r.value.agentModeHighInferenceHint : r.value.agentModeSimpleHint
    ), P = Xe(
      () => Z.value && !z.value
    );
    $r(z, (D) => {
      D || ae();
    });
    const U = Xe(
      () => b.value === "streaming" || b.value === "submitted"
    ), B = Xe(
      () => !s.value || U.value || T.value
    ), ke = Xe(() => B.value), ee = Xe(
      () => T.value ? r.value.unsavedSettings : r.value.model
    ), Ie = Xe(
      () => s.value && !T.value && !P.value && o.value.apiKey.trim().length > 0 && !U.value && (u.value.trim().length > 0 || z.value && f.value.length > 0)
    ), _e = Xe(() => s.value ? T.value ? r.value.unsavedSettings : P.value ? r.value.highInferenceRequiresVision : o.value.apiKey.trim() ? "" : r.value.missingApiKey : "");
    function Ce(D) {
      return un.currentLocale === "zh" ? D.labelZh : D.labelEn;
    }
    function ne() {
      w.value.clearError();
    }
    async function ge() {
      await ss(a.value), o.value = { ...a.value }, i.value = !1, E();
    }
    async function me(D) {
      !D || D === o.value.model || (a.value = { ...a.value, model: D }, v.value = tr(a.value.provider, D), o.value = { ...o.value, model: D }, await ss(o.value));
    }
    async function xe(D) {
      const j = D.target.value;
      await me(j);
    }
    function R(D) {
      const j = D.target.value;
      j !== "simple" && j !== "high-inference" || (g.value = j, Ap(j));
    }
    function re() {
      var D;
      (D = c.value) == null || D.click();
    }
    function A(D) {
      var V;
      const j = D.target;
      (V = j.files) != null && V.length && (f.value = [
        ...f.value,
        ...Array.from(j.files).filter((F) => F.type.startsWith("image/"))
      ], j.value = "");
    }
    function W(D) {
      f.value = f.value.filter((j, V) => V !== D);
    }
    function ae() {
      f.value = [];
    }
    function S(D) {
      const j = new DataTransfer();
      for (const V of D)
        j.items.add(V);
      return j.files;
    }
    async function ie() {
      const D = u.value.trim(), j = z.value ? f.value : [];
      if (!(!D && j.length === 0 || U.value)) {
        u.value = "", ae();
        try {
          await w.value.sendMessage({
            ...D ? { text: D } : {},
            ...j.length > 0 ? { files: S(j) } : {}
          });
        } catch {
        }
      }
    }
    async function Ze() {
      if (U.value)
        try {
          await w.value.stop();
        } catch {
        }
    }
    function ct() {
      E();
    }
    function Ne(D) {
      var j;
      return (j = D.parts) != null && j.length ? D.parts.filter((V) => (V == null ? void 0 : V.type) === "text").map((V) => V.type === "text" ? V.text : "").join("") : "";
    }
    function ye(D) {
      var j;
      return (j = D.parts) != null && j.length ? D.parts.filter(
        (V) => {
          var F;
          return (V == null ? void 0 : V.type) === "file" && !!((F = V.mediaType) != null && F.startsWith("image/"));
        }
      ) : [];
    }
    function le(D) {
      var j;
      return (j = D.parts) != null && j.length ? D.parts.filter(
        (V) => typeof (V == null ? void 0 : V.type) == "string" && V.type.startsWith("tool-")
      ).map((V) => V.type.replace(/^tool-/, "")) : [];
    }
    function Re(D) {
      return D.role === "assistant" && ye(D).length > 0 && Ne(D).includes(`--- ${pt("verificationTitle")}`);
    }
    return (D, j) => (Te(), Se("div", {
      class: Zn(["cad-agent-panel-root", {
        "cad-agent-panel-root--embedded": e.embedded,
        "is-hidden": !e.embedded && !e.visible
      }])
    }, [
      e.embedded ? (Te(), Se("div", jI, [
        J("button", {
          type: "button",
          class: Zn(["cad-agent-icon-btn", { "is-active": i.value }]),
          title: ue(r).settings,
          "aria-label": ue(r).settings,
          onClick: j[2] || (j[2] = (V) => i.value = !i.value)
        }, [...j[12] || (j[12] = [
          J("svg", {
            viewBox: "0 0 24 24",
            "aria-hidden": "true"
          }, [
            J("path", {
              fill: "currentColor",
              d: "M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"
            })
          ], -1)
        ])], 10, zI),
        J("button", {
          type: "button",
          class: "cad-agent-icon-btn",
          title: ue(r).clear,
          "aria-label": ue(r).clear,
          onClick: ct
        }, [...j[13] || (j[13] = [
          J("svg", {
            viewBox: "0 0 24 24",
            "aria-hidden": "true"
          }, [
            J("path", {
              fill: "currentColor",
              d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"
            })
          ], -1)
        ])], 8, ZI)
      ])) : (Te(), Se("div", MI, [
        J("span", NI, Me(ue(r).title), 1),
        J("div", $I, [
          J("button", {
            type: "button",
            class: Zn(["cad-agent-icon-btn", { "is-active": i.value }]),
            title: ue(r).settings,
            "aria-label": ue(r).settings,
            onClick: j[0] || (j[0] = (V) => i.value = !i.value)
          }, [...j[10] || (j[10] = [
            J("svg", {
              viewBox: "0 0 24 24",
              "aria-hidden": "true"
            }, [
              J("path", {
                fill: "currentColor",
                d: "M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"
              })
            ], -1)
          ])], 10, PI),
          J("button", {
            type: "button",
            class: "cad-agent-icon-btn",
            title: ue(r).clear,
            "aria-label": ue(r).clear,
            onClick: ct
          }, [...j[11] || (j[11] = [
            J("svg", {
              viewBox: "0 0 24 24",
              "aria-hidden": "true"
            }, [
              J("path", {
                fill: "currentColor",
                d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"
              })
            ], -1)
          ])], 8, DI),
          J("button", {
            type: "button",
            class: "cad-agent-panel-btn",
            onClick: j[1] || (j[1] = (V) => n("close"))
          }, Me(ue(r).close), 1)
        ])
      ])),
      i.value ? (Te(), Se("div", UI, [
        J("label", null, [
          er(Me(ue(r).provider) + " ", 1),
          Un(J("select", {
            "onUpdate:modelValue": j[3] || (j[3] = (V) => a.value.provider = V)
          }, [
            J("option", qI, Me(ue(r).providerDeepseek), 1),
            J("option", LI, Me(ue(r).providerDeepseekVl), 1),
            J("option", VI, Me(ue(r).providerOpenai), 1),
            J("option", FI, Me(ue(r).providerAnthropic), 1),
            J("option", BI, Me(ue(r).providerOpenaiCompatible), 1)
          ], 512), [
            [ts, a.value.provider]
          ])
        ]),
        J("label", null, [
          er(Me(ue(r).baseUrl) + " ", 1),
          Un(J("input", {
            "onUpdate:modelValue": j[4] || (j[4] = (V) => a.value.baseUrl = V),
            type: "text"
          }, null, 512), [
            [Pr, a.value.baseUrl]
          ])
        ]),
        a.value.provider === "deepseek-vl" ? (Te(), Se("p", GI, Me(ue(r).providerDeepseekVlHint), 1)) : It("", !0),
        J("label", null, [
          er(Me(ue(r).model) + " ", 1),
          Un(J("select", {
            "onUpdate:modelValue": j[5] || (j[5] = (V) => v.value = V)
          }, [
            I.value.length ? (Te(), Se("optgroup", {
              key: 0,
              label: ue(r).visionModels
            }, [
              (Te(!0), Se(rn, null, an(I.value, (V) => (Te(), Se("option", {
                key: V.value,
                value: V.value
              }, Me(Ce(V)), 9, WI))), 128))
            ], 8, HI)) : It("", !0),
            C.value.length ? (Te(), Se("optgroup", {
              key: 1,
              label: ue(r).textModels
            }, [
              (Te(!0), Se(rn, null, an(C.value, (V) => (Te(), Se("option", {
                key: V.value,
                value: V.value
              }, Me(Ce(V)), 9, KI))), 128))
            ], 8, JI)) : It("", !0),
            J("option", { value: ue(or) }, Me(ue(r).customModel), 9, YI)
          ], 512), [
            [ts, v.value]
          ])
        ]),
        v.value === ue(or) ? (Te(), Se("label", XI, [
          er(Me(ue(r).customModelName) + " ", 1),
          Un(J("input", {
            "onUpdate:modelValue": j[6] || (j[6] = (V) => a.value.model = V),
            type: "text"
          }, null, 512), [
            [Pr, a.value.model]
          ])
        ])) : It("", !0),
        J("p", QI, Me(z.value ? ue(r).modelSupportsVision : ue(r).modelTextOnly), 1),
        J("label", null, [
          er(Me(ue(r).apiKey) + " ", 1),
          Un(J("input", {
            "onUpdate:modelValue": j[7] || (j[7] = (V) => a.value.apiKey = V),
            type: "password",
            autocomplete: "off"
          }, null, 512), [
            [Pr, a.value.apiKey]
          ])
        ]),
        J("button", {
          type: "button",
          class: "cad-agent-panel-btn",
          onClick: ge
        }, Me(ue(r).saveSettings), 1)
      ])) : It("", !0),
      J("div", eT, [
        h.value.length === 0 && !k.value ? (Te(), Se("div", tT, Me(ue(r).emptyHint), 1)) : It("", !0),
        (Te(!0), Se(rn, null, an(h.value, (V) => (Te(), Se("div", {
          key: V.id,
          class: Zn(["cad-agent-msg", [
            V.role,
            { "cad-agent-msg--verification": Re(V) }
          ]])
        }, [
          J("div", nT, Me(Ne(V)), 1),
          ye(V).length ? (Te(), Se("div", {
            key: 0,
            class: Zn(["cad-agent-msg-images", {
              "cad-agent-msg-images--verification": Re(V)
            }])
          }, [
            (Te(!0), Se(rn, null, an(ye(V), (F, De) => (Te(), Se("figure", {
              key: `${V.id}-img-${De}`,
              class: "cad-agent-msg-image-wrap"
            }, [
              J("img", {
                class: "cad-agent-msg-image",
                src: F.url,
                alt: F.filename ?? ue(r).imageAlt
              }, null, 8, rT)
            ]))), 128))
          ], 2)) : It("", !0),
          (Te(!0), Se(rn, null, an(le(V), (F) => (Te(), Se("div", {
            key: F,
            class: "cad-agent-tool"
          }, Me(ue(r).toolPrefix) + ": " + Me(F), 1))), 128))
        ], 2))), 128)),
        k.value ? (Te(), Se("div", aT, [
          J("div", oT, [
            j[15] || (j[15] = J("svg", {
              class: "cad-agent-error-icon",
              viewBox: "0 0 24 24",
              "aria-hidden": "true"
            }, [
              J("path", {
                fill: "currentColor",
                d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
              })
            ], -1)),
            J("div", sT, [
              J("div", iT, Me(ue(r).errorTitle), 1),
              J("div", lT, Me(x.value), 1)
            ]),
            J("button", {
              type: "button",
              class: "cad-agent-error-dismiss",
              title: ue(r).dismissError,
              "aria-label": ue(r).dismissError,
              onClick: ne
            }, [...j[14] || (j[14] = [
              J("svg", {
                viewBox: "0 0 24 24",
                "aria-hidden": "true"
              }, [
                J("path", {
                  fill: "currentColor",
                  d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
                })
              ], -1)
            ])], 8, uT)
          ])
        ])) : It("", !0)
      ]),
      J("div", cT, [
        f.value.length ? (Te(), Se("div", dT, [
          (Te(!0), Se(rn, null, an(f.value, (V, F) => (Te(), Se("div", {
            key: `${V.name}-${V.lastModified}-${F}`,
            class: "cad-agent-attachment"
          }, [
            J("img", {
              src: p.value[F],
              alt: V.name
            }, null, 8, pT),
            J("button", {
              type: "button",
              class: "cad-agent-attachment-remove",
              title: ue(r).removeAttachment,
              "aria-label": ue(r).removeAttachment,
              onClick: (De) => W(F)
            }, [...j[16] || (j[16] = [
              J("svg", {
                viewBox: "0 0 24 24",
                "aria-hidden": "true"
              }, [
                J("path", {
                  fill: "currentColor",
                  d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
                })
              ], -1)
            ])], 8, fT)
          ]))), 128))
        ])) : It("", !0),
        Un(J("textarea", {
          "onUpdate:modelValue": j[8] || (j[8] = (V) => u.value = V),
          placeholder: ue(r).inputPlaceholder,
          onKeydown: Wd(Jd(ie, ["exact", "prevent"]), ["enter"])
        }, null, 40, mT), [
          [Pr, u.value]
        ]),
        J("input", {
          ref_key: "fileInputRef",
          ref: c,
          class: "cad-agent-file-input",
          type: "file",
          accept: "image/*",
          multiple: "",
          onChange: A
        }, null, 544),
        _e.value ? (Te(), Se("p", hT, Me(_e.value), 1)) : te.value ? (Te(), Se("p", gT, Me(te.value), 1)) : It("", !0),
        J("div", yT, [
          J("div", vT, [
            J("select", {
              class: "cad-agent-mode-select",
              value: g.value,
              disabled: ke.value,
              title: ue(r).agentMode,
              onChange: R
            }, [
              J("option", bT, Me(ue(r).agentModeSimple), 1),
              J("option", wT, Me(ue(r).agentModeHighInference), 1)
            ], 40, _T),
            J("select", {
              class: "cad-agent-model-select",
              value: o.value.model,
              disabled: B.value,
              title: ee.value,
              onChange: xe
            }, [
              y.value.length ? (Te(), Se("optgroup", {
                key: 0,
                label: ue(r).visionModels
              }, [
                (Te(!0), Se(rn, null, an(y.value, (V) => (Te(), Se("option", {
                  key: V.value,
                  value: V.value
                }, Me(Ce(V)), 9, IT))), 128))
              ], 8, kT)) : It("", !0),
              O.value.length ? (Te(), Se("optgroup", {
                key: 1,
                label: ue(r).textModels
              }, [
                (Te(!0), Se(rn, null, an(O.value, (V) => (Te(), Se("option", {
                  key: V.value,
                  value: V.value
                }, Me(Ce(V)), 9, ST))), 128))
              ], 8, TT)) : It("", !0),
              N.value ? (Te(), Se("option", {
                key: 2,
                value: o.value.model
              }, Me(o.value.model), 9, ET)) : It("", !0)
            ], 40, xT)
          ]),
          J("div", CT, [
            J("button", {
              type: "button",
              class: "cad-agent-icon-btn cad-agent-attach-btn",
              disabled: U.value || !z.value,
              title: ue(r).attachImage,
              onClick: re
            }, [...j[17] || (j[17] = [
              J("svg", {
                viewBox: "0 0 24 24",
                "aria-hidden": "true"
              }, [
                J("path", {
                  fill: "currentColor",
                  d: "M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.66 1.34-3 3-3s3 1.34 3 3v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6h-1.5v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.49-2.01-4.5-4.5-4.5S8 2.51 8 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6H16.5z"
                })
              ], -1)
            ])], 8, AT),
            J("button", {
              type: "button",
              class: Zn(["cad-agent-send-btn", { "cad-agent-send-btn--stop": U.value }]),
              disabled: !U.value && !Ie.value,
              title: U.value ? ue(r).stop : ue(r).send,
              "aria-label": U.value ? ue(r).stop : ue(r).send,
              onClick: j[9] || (j[9] = (V) => U.value ? Ze() : ie())
            }, [
              U.value ? (Te(), Se("svg", RT, [...j[18] || (j[18] = [
                J("path", {
                  fill: "currentColor",
                  d: "M7 7h10v10H7z"
                }, null, -1)
              ])])) : (Te(), Se("svg", MT, [...j[19] || (j[19] = [
                J("path", {
                  fill: "currentColor",
                  d: "M12 4l-7 7h4v9h6v-9h4z"
                }, null, -1)
              ])]))
            ], 10, OT)
          ])
        ])
      ])
    ], 2));
  }
}), NT = "1.5.9", $T = {
  version: NT
};
let fo;
function GT(e) {
  fo = e;
}
function PT() {
  return fo ? (fo(), !0) : !1;
}
class DT extends ep {
  /**
   * Invokes the registered palette opener, if cad-viewer has wired one in.
   *
   * @param _context - Application context (unused).
   */
  async execute(t) {
    PT() || vp.warn("CAD Agent palette is not available.");
  }
}
const jT = "AgentPlugin";
class zT {
  constructor() {
    this.name = jT, this.version = $T.version, this.description = "Natural-language CAD drawing agent", this.registeredCommands = [];
  }
  /**
   * Registers the `agent` system command that opens the agent palette tab.
   *
   * @param _context - Application context (unused).
   * @param commandManager - Command stack used to register {@link AcApAgentCmd}.
   */
  onLoad(t, n) {
    const r = tp.SYSTEMT_COMMAND_GROUP_NAME;
    n.addCommand(r, "agent", "agent", new DT()), this.registeredCommands.push({ group: r, name: "agent" });
  }
  /**
   * Removes commands registered during {@link onLoad}.
   *
   * @param _context - Application context (unused).
   * @param commandManager - Command stack used to unregister agent commands.
   */
  onUnload(t, n) {
    for (const r of this.registeredCommands)
      n.removeCmd(r.group, r.name);
    this.registeredCommands = [];
  }
}
async function ZT() {
  return new zT();
}
const HT = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createAgentPlugin: ZT
}, Symbol.toStringTag, { value: "Module" }));
export {
  jT as A,
  BT as _,
  HT as c,
  VT as m,
  PT as o,
  Ip as r,
  GT as s
};
