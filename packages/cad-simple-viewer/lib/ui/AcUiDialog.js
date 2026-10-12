import { applyUiTheme, resolveUiTheme } from '../editor/global/AcEdUiTheme';
/**
 * Framework-free modal dialog base built with pure HTML and CSS.
 *
 * Subclasses fill {@link bodyEl} / {@link footerEl} and call {@link show}.
 */
var AcUiDialog = /** @class */ (function () {
    /**
     * Builds backdrop, header, body, and footer shell (not yet shown as a promise).
     *
     * @param options - Title, host, and close behavior
     */
    function AcUiDialog(options) {
        var _this = this;
        var _a, _b, _c, _d, _e, _f;
        this.disposed = false;
        AcUiDialog.ensureStyles();
        var host = (_a = options.host) !== null && _a !== void 0 ? _a : document.body;
        var titleId = (_b = options.titleId) !== null && _b !== void 0 ? _b : "ml-ui-dialog-title-".concat(AcUiDialog.nextTitleId++);
        this.closeOnEscape = (_c = options.closeOnEscape) !== null && _c !== void 0 ? _c : true;
        this.previouslyFocused =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
        this.backdrop = document.createElement('div');
        this.backdrop.className = 'ml-ui-dialog-backdrop';
        applyUiTheme((_d = options.theme) !== null && _d !== void 0 ? _d : resolveUiTheme(host), this.backdrop);
        if ((_e = options.closeOnBackdrop) !== null && _e !== void 0 ? _e : true) {
            this.backdrop.addEventListener('mousedown', function (event) {
                if (event.target === _this.backdrop)
                    _this.close();
            });
        }
        this.dialog = document.createElement('div');
        this.dialog.className = ['ml-ui-dialog', options.dialogClassName]
            .filter(Boolean)
            .join(' ');
        this.dialog.setAttribute('role', 'dialog');
        this.dialog.setAttribute('aria-modal', 'true');
        this.dialog.setAttribute('aria-labelledby', titleId);
        this.dialog.tabIndex = -1;
        this.dialog.addEventListener('mousedown', function (event) { return event.stopPropagation(); });
        var header = document.createElement('div');
        header.className = 'ml-ui-dialog-header';
        this.titleEl = document.createElement('div');
        this.titleEl.id = titleId;
        this.titleEl.className = 'ml-ui-dialog-title';
        this.titleEl.textContent = options.title;
        var closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'ml-ui-dialog-close';
        closeBtn.setAttribute('aria-label', (_f = options.closeLabel) !== null && _f !== void 0 ? _f : 'Close');
        closeBtn.textContent = '×';
        closeBtn.addEventListener('click', function () { return _this.close(); });
        header.appendChild(this.titleEl);
        header.appendChild(closeBtn);
        this.bodyEl = document.createElement('div');
        this.bodyEl.className = 'ml-ui-dialog-body';
        this.footerEl = document.createElement('div');
        this.footerEl.className = 'ml-ui-dialog-footer';
        this.dialog.appendChild(header);
        this.dialog.appendChild(this.bodyEl);
        this.dialog.appendChild(this.footerEl);
        this.backdrop.appendChild(this.dialog);
        host.appendChild(this.backdrop);
        this.onKeyDown = function (event) {
            if (event.key === 'Escape') {
                if (!_this.closeOnEscape)
                    return;
                event.preventDefault();
                _this.close();
                return;
            }
            if (event.key === 'Tab') {
                _this.trapFocus(event);
            }
        };
        window.addEventListener('keydown', this.onKeyDown);
    }
    /**
     * Returns a promise that resolves when the dialog is closed.
     * Safe to call multiple times; subsequent calls return the same promise.
     */
    AcUiDialog.prototype.show = function () {
        var _this = this;
        if (!this.openPromise) {
            this.openPromise = new Promise(function (resolve) {
                _this.resolve = resolve;
            });
        }
        return this.openPromise;
    };
    /**
     * Closes the dialog, removes DOM, and resolves the {@link show} promise.
     * Safe to call multiple times.
     */
    AcUiDialog.prototype.close = function () {
        var _a, _b;
        if (this.disposed)
            return;
        this.disposed = true;
        window.removeEventListener('keydown', this.onKeyDown);
        if (this.backdrop.parentNode) {
            this.backdrop.parentNode.removeChild(this.backdrop);
        }
        (_a = this.previouslyFocused) === null || _a === void 0 ? void 0 : _a.focus();
        (_b = this.resolve) === null || _b === void 0 ? void 0 : _b.call(this);
        this.resolve = undefined;
    };
    /**
     * Focuses an element after the current microtask (once the dialog is in the DOM).
     *
     * @param element - Element to focus
     */
    AcUiDialog.prototype.focusAfterOpen = function (element) {
        queueMicrotask(function () { return element.focus(); });
    };
    /**
     * Keeps Tab / Shift+Tab focus cycling inside the dialog panel.
     */
    AcUiDialog.prototype.trapFocus = function (event) {
        var focusable = this.getFocusableElements();
        if (focusable.length === 0) {
            event.preventDefault();
            this.dialog.focus();
            return;
        }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        var active = document.activeElement;
        if (event.shiftKey) {
            if (active === first || !this.dialog.contains(active)) {
                event.preventDefault();
                last.focus();
            }
            return;
        }
        if (active === last || !this.dialog.contains(active)) {
            event.preventDefault();
            first.focus();
        }
    };
    AcUiDialog.prototype.getFocusableElements = function () {
        var selector = [
            'a[href]',
            'button:not([disabled])',
            'textarea:not([disabled])',
            'input:not([disabled]):not([type="hidden"])',
            'select:not([disabled])',
            '[tabindex]:not([tabindex="-1"])'
        ].join(',');
        return Array.from(this.dialog.querySelectorAll(selector)).filter(function (el) {
            return !el.hasAttribute('disabled') &&
                el.getAttribute('aria-hidden') !== 'true' &&
                el.tabIndex >= 0 &&
                el.offsetParent !== null;
        });
    };
    /**
     * Injects shared dialog chrome CSS once per document.
     */
    AcUiDialog.ensureStyles = function () {
        if (AcUiDialog.stylesInjected)
            return;
        if (document.getElementById(AcUiDialog.styleId)) {
            AcUiDialog.stylesInjected = true;
            return;
        }
        var style = document.createElement('style');
        style.id = AcUiDialog.styleId;
        style.textContent = "\n.ml-ui-dialog-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 10050;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--ml-ui-overlay, rgba(0, 0, 0, 0.45));\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif;\n}\n\n.ml-ui-dialog {\n  width: min(360px, calc(100vw - 32px));\n  box-sizing: border-box;\n  padding: 16px 18px 14px;\n  border-radius: 10px;\n  border: 1px solid var(--ml-ui-border, #dcdfe6);\n  background: var(--ml-ui-bg, #ffffff);\n  color: var(--ml-ui-text, #303133);\n  box-shadow: var(--ml-ui-shadow, 0 8px 28px rgba(0, 0, 0, 0.28));\n}\n\n.ml-ui-dialog-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 14px;\n}\n\n.ml-ui-dialog-title {\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.ml-ui-dialog-close {\n  border: none;\n  background: transparent;\n  color: var(--ml-ui-text-muted, #606266);\n  cursor: pointer;\n  font-size: 18px;\n  line-height: 1;\n  padding: 2px 6px;\n}\n\n.ml-ui-dialog-body {\n  min-width: 0;\n}\n\n.ml-ui-dialog-footer:empty {\n  display: none;\n}\n\n.ml-ui-dialog-footer:not(:empty) {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 16px;\n  gap: 8px;\n}\n\n.ml-ui-dialog-btn {\n  min-width: 72px;\n  padding: 6px 14px;\n  border-radius: 4px;\n  border: 1px solid var(--ml-ui-accent, #0b84ff);\n  background: var(--ml-ui-accent, #0b84ff);\n  color: #fff;\n  cursor: pointer;\n  font-size: 12px;\n}\n\n.ml-ui-dialog-btn:hover {\n  filter: brightness(1.05);\n}\n".trim();
        document.head.appendChild(style);
        AcUiDialog.stylesInjected = true;
    };
    /** ID of the shared base style element. */
    AcUiDialog.styleId = 'ml-ui-dialog-styles';
    AcUiDialog.stylesInjected = false;
    AcUiDialog.nextTitleId = 0;
    return AcUiDialog;
}());
export { AcUiDialog };
//# sourceMappingURL=AcUiDialog.js.map