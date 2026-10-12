import { acapCreateMlightcadIcon } from './AcApBrand';
/**
 * Displays a centered infinite circular loading indicator with optional text.
 *
 * Features:
 * - Framework-free — pure TypeScript & DOM
 * - Auto-injects required CSS once per document
 * - Shows/hides without removing DOM
 * - Dynamically update message text
 * - Optional mlightcad icon centered inside the spinner ring
 * - Safe for multiple instances
 *
 * @example
 * ```ts
 * const progress = new AcApProgress({ message: "Loading data…" });
 * progress.show();
 *
 * setTimeout(() => {
 *   progress.setMessage("Almost done…");
 * }, 1500);
 *
 * // progress.hide();
 * // progress.destroy();
 * ```
 */
var AcApProgress = /** @class */ (function () {
    /**
     * Creates a new fullscreen infinite progress indicator.
     *
     * @param options - Optional {@link AcApProgressOptions} controlling appearance & behavior
     */
    function AcApProgress(options) {
        if (options === void 0) { options = {}; }
        var _a, _b, _c, _d, _e, _f, _g, _h;
        var showBrand = (_a = options.showBrand) !== null && _a !== void 0 ? _a : true;
        this.options = {
            size: (_b = options.size) !== null && _b !== void 0 ? _b : (showBrand ? '72px' : '48px'),
            borderWidth: (_c = options.borderWidth) !== null && _c !== void 0 ? _c : (showBrand ? '4px' : '5px'),
            color: (_d = options.color) !== null && _d !== void 0 ? _d : 'var(--ml-ui-accent, #0b84ff)',
            host: (_e = options.host) !== null && _e !== void 0 ? _e : document.body,
            overlay: (_f = options.overlay) !== null && _f !== void 0 ? _f : true,
            overlayColor: (_g = options.overlayColor) !== null && _g !== void 0 ? _g : 'var(--ml-ui-overlay, rgba(0,0,0,0.5))',
            message: (_h = options.message) !== null && _h !== void 0 ? _h : '',
            showBrand: showBrand
        };
        if (!AcApProgress.stylesInjected) {
            this.injectStyles();
        }
        this.createDom();
    }
    /**
     * Makes the progress indicator visible.
     * The DOM remains mounted for efficiency.
     *
     * @returns The current {@link AcApProgress} instance (for chaining)
     */
    AcApProgress.prototype.show = function () {
        this.root.style.display = 'flex';
        return this;
    };
    /**
     * Hides the progress indicator without removing it from the DOM.
     *
     * @returns The current {@link AcApProgress} instance (for chaining)
     */
    AcApProgress.prototype.hide = function () {
        this.root.style.display = 'none';
        return this;
    };
    /**
     * Updates the displayed message text beneath the spinner.
     *
     * If the message is empty or undefined, the message element is hidden.
     *
     * @param text - New message text
     * @returns The current {@link AcApProgress} instance (for chaining)
     */
    AcApProgress.prototype.setMessage = function (text) {
        if (text === void 0) { text = ''; }
        this.messageEl.textContent = text;
        this.messageEl.style.display = text ? 'block' : 'none';
        return this;
    };
    /**
     * Updates the fullscreen overlay background color when overlay mode is on.
     *
     * @param color - CSS color for the dimming layer
     */
    AcApProgress.prototype.setOverlayColor = function (color) {
        if (this.options.overlay && this.root) {
            this.root.style.background = color;
        }
        return this;
    };
    /**
     * Completely removes the component from the DOM.
     * Safe to call multiple times.
     */
    AcApProgress.prototype.destroy = function () {
        var _a;
        if ((_a = this.root) === null || _a === void 0 ? void 0 : _a.parentNode) {
            this.root.parentNode.removeChild(this.root);
        }
    };
    /**
     * Creates required DOM elements and mounts them into configured host.
     * Called automatically by constructor.
     */
    AcApProgress.prototype.createDom = function () {
        var host = this.options.host;
        var hostPosition = getComputedStyle(host).position;
        if (hostPosition === 'static') {
            host.style.position = 'relative';
        }
        var root = document.createElement('div');
        root.className = 'ml-ccl-overlay';
        root.style.display = 'flex';
        root.style.background = this.options.overlay
            ? this.options.overlayColor
            : 'transparent';
        var stage = document.createElement('div');
        stage.className = 'ml-ccl-spinner-stage';
        stage.style.width = this.options.size;
        stage.style.height = this.options.size;
        var spinner = document.createElement('div');
        spinner.className = 'ml-ccl-spinner';
        spinner.style.borderWidth = this.options.borderWidth;
        spinner.style.borderTopColor = this.options.color;
        stage.appendChild(spinner);
        if (this.options.showBrand) {
            var icon = acapCreateMlightcadIcon({
                className: 'ml-ccl-spinner-icon',
                size: '60%'
            });
            stage.appendChild(icon);
            var message_1 = document.createElement('div');
            message_1.className = 'ml-ccl-message';
            message_1.textContent = this.options.message;
            message_1.style.display = this.options.message ? 'block' : 'none';
            var wrapper_1 = document.createElement('div');
            wrapper_1.className = 'ml-ccl-wrapper';
            wrapper_1.appendChild(stage);
            wrapper_1.appendChild(message_1);
            root.appendChild(wrapper_1);
            host.appendChild(root);
            this.root = root;
            this.spinner = spinner;
            this.messageEl = message_1;
            return;
        }
        var message = document.createElement('div');
        message.className = 'ml-ccl-message';
        message.textContent = this.options.message;
        message.style.display = this.options.message ? 'block' : 'none';
        var wrapper = document.createElement('div');
        wrapper.className = 'ml-ccl-wrapper';
        wrapper.appendChild(stage);
        wrapper.appendChild(message);
        root.appendChild(wrapper);
        host.appendChild(root);
        this.root = root;
        this.spinner = spinner;
        this.messageEl = message;
    };
    /**
     * Injects required CSS into the document `<head>` if not already present.
     * Called automatically and only once globally.
     */
    AcApProgress.prototype.injectStyles = function () {
        if (document.getElementById(AcApProgress.styleId)) {
            AcApProgress.stylesInjected = true;
            return;
        }
        var css = "\n  .ml-ccl-overlay {\n    position: absolute;\n    inset: 0;\n    display: none;\n    justify-content: center;\n    align-items: center;\n    z-index: 9999;\n    pointer-events: auto;\n    font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Helvetica, Arial;\n  }\n  \n  .ml-ccl-wrapper {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n  }\n\n  .ml-ccl-spinner-stage {\n    position: relative;\n    flex-shrink: 0;\n  }\n\n  .ml-ccl-spinner {\n    position: absolute;\n    inset: 0;\n    border-radius: 50%;\n    border-style: solid;\n    border-color: var(--ml-ui-border, rgba(0,0,0,0.25));\n    border-top-color: var(--ml-ui-accent, #0b84ff);\n    animation: ml-ccl-rotate 0.85s linear infinite;\n    box-sizing: border-box;\n  }\n\n  .ml-ccl-spinner-icon {\n    position: absolute;\n    inset: 0;\n    margin: auto;\n    display: inline-flex;\n    color: var(--ml-ui-accent, #0b84ff);\n    pointer-events: none;\n    user-select: none;\n  }\n\n  .ml-ccl-spinner-icon svg {\n    width: 100%;\n    height: 100%;\n    display: block;\n  }\n\n  .ml-ccl-message {\n    margin-top: 10px;\n    font-size: 14px;\n    color: var(--ml-ui-text, #FFF);\n    text-align: center;\n    user-select: none;\n  }\n  \n  @keyframes ml-ccl-rotate {\n    to { transform: rotate(360deg); }\n  }\n      ".trim();
        var style = document.createElement('style');
        style.id = AcApProgress.styleId;
        style.textContent = css;
        document.head.appendChild(style);
        AcApProgress.stylesInjected = true;
    };
    /**
     * ID assigned to the injected `<style>` element.
     * Used to ensure styles are only injected once.
     */
    AcApProgress.styleId = 'ml-ccl-loader-styles';
    /**
     * Tracks whether component CSS has already been injected.
     */
    AcApProgress.stylesInjected = false;
    return AcApProgress;
}());
export { AcApProgress };
//# sourceMappingURL=AcApProgress.js.map