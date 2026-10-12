import { resolveAcExHtmlLocale } from './AcExHtmlI18n';
import { ACEX_HTML_SHELL_CSS, buildAcExHtmlShellBody } from './AcExHtmlShell';
import { encodeSnapshot, snapshotMimeType } from './AcExSnapshotCodec';
/**
 * Builds a self-contained HTML document with an embedded compressed snapshot
 * and inline viewer runtime.
 *
 * @param snapshot - Display snapshot to embed in a `<script id="mlcad-snapshot">` tag.
 * @param options - Page title override and viewer IIFE source.
 * @returns Complete HTML document string (DOCTYPE, shell markup, snapshot, runtime).
 */
export function packHtml(snapshot, options) {
    var _a, _b, _c, _d;
    var title = (_b = (_a = options.title) !== null && _a !== void 0 ? _a : snapshot.meta.title) !== null && _b !== void 0 ? _b : 'CAD Drawing';
    var encoded = encodeSnapshot(snapshot);
    var runtime = options.viewerRuntime;
    var mime = snapshotMimeType();
    var compression = encoded.compression;
    var loadingBg = "#".concat(snapshot.meta.background.toString(16).padStart(6, '0'));
    var htmlLang = (_c = resolveAcExHtmlLocale(snapshot.meta.locale)) !== null && _c !== void 0 ? _c : 'en';
    var viewerMode = (_d = snapshot.meta.viewerMode) !== null && _d !== void 0 ? _d : 'measure';
    return "<!DOCTYPE html>\n<html lang=\"".concat(htmlLang, "\">\n<head>\n  <meta charset=\"utf-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n  <meta name=\"generator\" content=\"mlightcad-cad-html-plugin\" />\n  <title>").concat(escapeHtml(title), "</title>\n  <style>").concat(ACEX_HTML_SHELL_CSS, "</style>\n</head>\n<body>\n").concat(buildAcExHtmlShellBody(loadingBg, viewerMode), "\n  <script id=\"mlcad-snapshot\" type=\"").concat(mime, "+").concat(compression, ";base64\">").concat(encoded.payload, "</script>\n  <script>").concat(escapeInlineScript(runtime), "</script>\n</body>\n</html>");
}
function escapeHtml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
/**
 * Escapes `</script>` sequences so inline script content cannot terminate
 * the surrounding HTML `<script>` element.
 *
 * @param code - Raw JavaScript source to embed in HTML.
 * @returns Escaped source safe for inline `<script>` bodies.
 */
function escapeInlineScript(code) {
    return code.replace(/<\/script/gi, '<\\/script');
}
//# sourceMappingURL=AcExHtmlPackager.js.map