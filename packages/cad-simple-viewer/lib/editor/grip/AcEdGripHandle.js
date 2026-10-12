/**
 * Interactive DOM grip square rendered in container-local screen coordinates.
 */
var AcEdGripHandle = /** @class */ (function () {
    function AcEdGripHandle(_host, appearance) {
        this._host = _host;
        this._state = 'normal';
        AcEdGripHandle.injectCSS();
        var hostPosition = getComputedStyle(this._host).position;
        if (hostPosition === 'static') {
            this._host.style.position = 'relative';
        }
        this._el = document.createElement('div');
        this._el.className = 'ml-grip-handle ml-grip-handle-normal';
        this.applyAppearance(appearance);
        this._host.appendChild(this._el);
    }
    Object.defineProperty(AcEdGripHandle.prototype, "element", {
        get: function () {
            return this._el;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcEdGripHandle.prototype, "state", {
        get: function () {
            return this._state;
        },
        enumerable: false,
        configurable: true
    });
    AcEdGripHandle.prototype.setState = function (state) {
        if (this._state === state)
            return;
        this._state = state;
        this._el.className = "ml-grip-handle ml-grip-handle-".concat(state);
    };
    AcEdGripHandle.prototype.setPosition = function (pos) {
        this._el.style.left = "".concat(pos.x, "px");
        this._el.style.top = "".concat(pos.y, "px");
    };
    AcEdGripHandle.prototype.applyAppearance = function (appearance) {
        this._el.style.width = "".concat(appearance.size, "px");
        this._el.style.height = "".concat(appearance.size, "px");
        this._el.style.setProperty('--ml-ui-grip-normal', appearance.colorCss);
        this._el.style.setProperty('--ml-ui-grip-hot', appearance.hotColorCss);
    };
    AcEdGripHandle.prototype.destroy = function () {
        this._el.remove();
    };
    AcEdGripHandle.injectCSS = function () {
        if (document.getElementById('ml-grip-handle-style'))
            return;
        var style = document.createElement('style');
        style.id = 'ml-grip-handle-style';
        style.textContent = "\n      .ml-grip-handle {\n        position: absolute;\n        pointer-events: auto;\n        transform: translate(-50%, -50%);\n        z-index: 5;\n        box-sizing: border-box;\n        cursor: pointer;\n      }\n\n      .ml-grip-handle-normal {\n        background: var(--ml-ui-grip-normal, #0080ff);\n      }\n\n      .ml-grip-handle-hover,\n      .ml-grip-handle-hot {\n        background: var(--ml-ui-grip-hot, #ff0000);\n      }\n    ";
        document.head.appendChild(style);
    };
    return AcEdGripHandle;
}());
export { AcEdGripHandle };
//# sourceMappingURL=AcEdGripHandle.js.map