var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
import { AcApDocManager } from '../app';
import { AcGePoint3d } from '@mlightcad/data-model';
import { AcEdCommand, AcEdOpenMode, AcEdPromptPointOptions, AcEdPromptStatus } from '../editor';
var AcApObjectGroupCmd = /** @class */ (function (_super) {
    __extends(AcApObjectGroupCmd, _super);
    function AcApObjectGroupCmd(action) {
        var _this = _super.call(this) || this;
        _this.action = action;
        _this.mode = AcEdOpenMode.Write;
        _this.recordsUndoStack = action !== 'single' && action !== 'whole';
        return _this;
    }
    AcApObjectGroupCmd.prototype.execute = function (context) {
        return __awaiter(this, void 0, void 0, function () {
            var groups, selection, ids, name_1, editor, first, prompt_1, next, resultIds;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        groups = context.doc.objectGroups;
                        selection = context.view.selectionSet;
                        if (this.action === 'single' || this.action === 'whole') {
                            groups.singleSelection = this.action === 'single';
                            selection.clear();
                            this.notify(groups.singleSelection ? '单对象模式：可编辑组内文字，分组关系保留。' : '整组模式：点击组内任意对象选择整组。');
                            return [2 /*return*/];
                        }
                        ids = selection.ids;
                        if (!ids.length) {
                            this.notify('请先点选或框选对象。', 'warning');
                            return [2 /*return*/];
                        }
                        // Validate before asking for points or modifying anything.
                        try {
                            groups.validate(ids);
                        }
                        catch (error) {
                            this.notify(String(error.message), 'warning');
                            return [2 /*return*/];
                        }
                        if (!(this.action === 'create')) return [3 /*break*/, 1];
                        // Membership conflicts are user input errors, not partial edits.
                        try {
                            name_1 = groups.create(ids);
                            this.notify("\u5DF2\u5EFA\u7ACB\u5206\u7EC4 ".concat(name_1));
                        }
                        catch (error) {
                            this.notify(error.message, 'warning');
                        }
                        return [3 /*break*/, 5];
                    case 1:
                        if (!(this.action === 'ungroup')) return [3 /*break*/, 2];
                        this.notify("\u5DF2\u89E3\u9664 ".concat(groups.ungroup(ids), " \u4E2A\u5206\u7EC4\uFF0C\u56FE\u5F62\u4FDD\u7559\u3002"));
                        return [3 /*break*/, 5];
                    case 2:
                        // Keep the selected IDs, but hide grips before point picking. Otherwise
                        // an endpoint click can start a grip drag instead of accepting the base.
                        selection.clear();
                        editor = AcApDocManager.instance.editor;
                        return [4 /*yield*/, editor.getPoint(new AcEdPromptPointOptions('指定基点（Esc取消）：'))];
                    case 3:
                        first = _c.sent();
                        if (first.status !== AcEdPromptStatus.OK || !first.value)
                            return [2 /*return*/];
                        prompt_1 = new AcEdPromptPointOptions('指定目标点（Esc取消）：');
                        prompt_1.basePoint = new AcGePoint3d(first.value);
                        prompt_1.useBasePoint = true;
                        prompt_1.useDashedLine = true;
                        return [4 /*yield*/, editor.getPoint(prompt_1)];
                    case 4:
                        next = _c.sent();
                        if (next.status !== AcEdPromptStatus.OK || !next.value)
                            return [2 /*return*/];
                        resultIds = groups.translate(ids, {
                            x: next.value.x - first.value.x, y: next.value.y - first.value.y,
                            z: ((_a = next.value.z) !== null && _a !== void 0 ? _a : 0) - ((_b = first.value.z) !== null && _b !== void 0 ? _b : 0)
                        }, this.action === 'copy');
                        selection.clear();
                        selection.add(resultIds);
                        this.notify(this.action === 'copy' ? '已复制，副本与原组独立。请保存当前DWG。' : '已移动，请保存当前DWG。');
                        _c.label = 5;
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    return AcApObjectGroupCmd;
}(AcEdCommand));
export { AcApObjectGroupCmd };
//# sourceMappingURL=AcApObjectGroupCmd.js.map