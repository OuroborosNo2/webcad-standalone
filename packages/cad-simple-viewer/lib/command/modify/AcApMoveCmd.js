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
import { AcGePoint3d } from '@mlightcad/data-model';
import { AcApDocManager } from '../../app';
import { AcEdCommand, AcEdOpenMode, AcEdPromptPointOptions, AcEdPromptStateMachine, AcEdPromptStatus } from '../../editor';
import { AcApI18n } from '../../i18n';
import { resolveSelectedEntities } from '../../service';
import { AcApMovePreviewJig } from './AcApMovePreviewJig';
/**
 * Command to move selected entities by a displacement vector.
 */
var AcApMoveCmd = /** @class */ (function (_super) {
    __extends(AcApMoveCmd, _super);
    function AcApMoveCmd() {
        var _this = _super.call(this) || this;
        _this.mode = AcEdOpenMode.Review;
        return _this;
    }
    AcApMoveCmd.prototype.execute = function (context) {
        return __awaiter(this, void 0, void 0, function () {
            var selectionSet, resolved, sourceEntities, basePoint, displacement, createDisplacementKeyword, BasePointState, SecondPointState, DisplacementState, machine;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        selectionSet = context.view.selectionSet;
                        return [4 /*yield*/, resolveSelectedEntities(context, {
                                promptKey: 'move'
                            })];
                    case 1:
                        resolved = _a.sent();
                        if (!resolved)
                            return [2 /*return*/];
                        sourceEntities = resolved.entities;
                        createDisplacementKeyword = function (prompt) {
                            prompt.keywords.add(AcApI18n.t('jig.move.keywords.displacement.display'), AcApI18n.t('jig.move.keywords.displacement.global'), AcApI18n.t('jig.move.keywords.displacement.local'));
                        };
                        BasePointState = /** @class */ (function () {
                            function BasePointState(machine) {
                                this.machine = machine;
                            }
                            BasePointState.prototype.buildPrompt = function () {
                                var prompt = new AcEdPromptPointOptions(AcApI18n.t('jig.move.basePointOrDisplacement'));
                                createDisplacementKeyword(prompt);
                                prompt.allowNone = true;
                                return prompt;
                            };
                            BasePointState.prototype.handleResult = function (result) {
                                return __awaiter(this, void 0, void 0, function () {
                                    return __generator(this, function (_a) {
                                        if (result.status === AcEdPromptStatus.OK) {
                                            basePoint = new AcGePoint3d(result.value);
                                            this.machine.setState(new SecondPointState(this.machine));
                                            return [2 /*return*/, 'continue'];
                                        }
                                        if (result.status === AcEdPromptStatus.None) {
                                            this.machine.setState(new DisplacementState());
                                            return [2 /*return*/, 'continue'];
                                        }
                                        if (result.status === AcEdPromptStatus.Keyword &&
                                            result.stringResult === 'Displacement') {
                                            this.machine.setState(new DisplacementState());
                                            return [2 /*return*/, 'continue'];
                                        }
                                        return [2 /*return*/, 'finish'];
                                    });
                                });
                            };
                            return BasePointState;
                        }());
                        SecondPointState = /** @class */ (function () {
                            function SecondPointState(machine) {
                                this.machine = machine;
                            }
                            SecondPointState.prototype.buildPrompt = function () {
                                var prompt = new AcEdPromptPointOptions(AcApI18n.t('jig.move.secondPointOrDisplacement'));
                                createDisplacementKeyword(prompt);
                                if (basePoint) {
                                    prompt.useBasePoint = true;
                                    prompt.useDashedLine = true;
                                    prompt.basePoint = basePoint;
                                    prompt.jig = new AcApMovePreviewJig(context.view, sourceEntities, basePoint);
                                }
                                prompt.allowNone = true;
                                return prompt;
                            };
                            SecondPointState.prototype.handleResult = function (result) {
                                return __awaiter(this, void 0, void 0, function () {
                                    var secondPoint;
                                    return __generator(this, function (_a) {
                                        if (result.status === AcEdPromptStatus.OK && basePoint) {
                                            secondPoint = new AcGePoint3d(result.value);
                                            displacement = new AcGePoint3d(secondPoint).sub(basePoint);
                                            return [2 /*return*/, 'finish'];
                                        }
                                        if (result.status === AcEdPromptStatus.Keyword &&
                                            result.stringResult === 'Displacement') {
                                            this.machine.setState(new DisplacementState());
                                            return [2 /*return*/, 'continue'];
                                        }
                                        return [2 /*return*/, 'finish'];
                                    });
                                });
                            };
                            return SecondPointState;
                        }());
                        DisplacementState = /** @class */ (function () {
                            function DisplacementState() {
                            }
                            DisplacementState.prototype.buildPrompt = function () {
                                var prompt = new AcEdPromptPointOptions(AcApI18n.t('jig.move.displacement'));
                                prompt.useBasePoint = true;
                                prompt.useDashedLine = true;
                                prompt.basePoint = new AcGePoint3d(0, 0, 0);
                                prompt.jig = new AcApMovePreviewJig(context.view, sourceEntities, prompt.basePoint);
                                prompt.allowNone = true;
                                return prompt;
                            };
                            DisplacementState.prototype.handleResult = function (result) {
                                return __awaiter(this, void 0, void 0, function () {
                                    return __generator(this, function (_a) {
                                        if (result.status === AcEdPromptStatus.OK) {
                                            displacement = new AcGePoint3d(result.value);
                                        }
                                        return [2 /*return*/, 'finish'];
                                    });
                                });
                            };
                            return DisplacementState;
                        }());
                        machine = new AcEdPromptStateMachine();
                        machine.setState(new BasePointState(machine));
                        return [4 /*yield*/, machine.run(function (prompt) { return AcApDocManager.instance.editor.getPoint(prompt); })];
                    case 2:
                        _a.sent();
                        if (!displacement) {
                            selectionSet.clear();
                            return [2 /*return*/];
                        }
                        context.doc.entityService.translateEntities(sourceEntities, displacement);
                        selectionSet.clear();
                        return [2 /*return*/];
                }
            });
        });
    };
    return AcApMoveCmd;
}(AcEdCommand));
export { AcApMoveCmd };
//# sourceMappingURL=AcApMoveCmd.js.map