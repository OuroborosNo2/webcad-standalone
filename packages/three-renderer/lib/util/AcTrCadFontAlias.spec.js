var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
import { resolveCadFontAlias } from './AcTrCadFontAlias';
describe('CAD font filename alias', function () {
    var style = {
        font: 'simfang_0',
        extendedFont: 'FangSong_GB2312',
        widthFactor: 0.7
    };
    it('uses the embedded family without changing the saved style or metrics', function () {
        expect(resolveCadFontAlias(style)).toEqual(__assign(__assign({}, style), { font: 'FangSong_GB2312' }));
        expect(style.font).toBe('simfang_0');
    });
    it('accepts the explicit filename case-insensitively', function () {
        expect(resolveCadFontAlias(__assign(__assign({}, style), { font: 'SIMFANG_0.TTF' })).font).toBe('FangSong_GB2312');
    });
    it('does not reinterpret modern fonts, unknown files or conflicting families', function () {
        var e_1, _a;
        try {
            for (var _b = __values([
                __assign(__assign({}, style), { font: 'simfang.ttf' }),
                __assign(__assign({}, style), { font: 'simfang_1' }),
                __assign(__assign({}, style), { extendedFont: 'SimSun' }),
                __assign(__assign({}, style), { extendedFont: '' }),
                __assign(__assign({}, style), { bigFont: 'hztxt' })
            ]), _c = _b.next(); !_c.done; _c = _b.next()) {
                var other = _c.value;
                expect(resolveCadFontAlias(other)).toBe(other);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
    });
});
//# sourceMappingURL=AcTrCadFontAlias.spec.js.map