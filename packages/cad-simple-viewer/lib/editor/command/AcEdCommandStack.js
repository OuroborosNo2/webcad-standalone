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
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import { AcEdCommandIterator } from './AcEdCommandIterator';
/**
 * The class to create, define, and register command objects.
 *
 * It is used to manages all command registration and lookup functionality.
 * Commands are organized into groups, with system commands (ACAD) and user commands (USER)
 * being the default groups.
 *
 * @example
 * ```typescript
 * const commandStack = AcApDocManager.instance.commandManager;
 * commandStack.addCommand('USER', 'MYCOMMAND', 'MYCOMMAND', myCommandInstance);
 * const command = commandStack.lookupGlobalCmd('MYCOMMAND');
 * ```
 */
var AcEdCommandStack = /** @class */ (function () {
    /**
     * Private constructor to enforce singleton pattern.
     * Initializes the command stack with system and default command groups.
     */
    function AcEdCommandStack() {
        /**
         * The command currently executing (between `commandWillStart` and the
         * fulfilment of its `trigger()` promise). `null` when no command is active.
         *
         * Tracked so that {@link cancelActive} can abort an in-flight command before
         * a new one starts, enforcing AutoCAD-style command exclusivity.
         */
        this._activeCommand = null;
        /**
         * View bound to the active command's execution context. Required so that
         * {@link cancelActive} can reach the right editor's input manager to
         * programmatically abort any pending prompt.
         */
        this._activeView = null;
        /**
         * Promise returned by the active command's `trigger()` call. Awaited inside
         * {@link cancelActive} so the previous command finishes its cleanup phase
         * (event dispatch, jig teardown, etc.) before a new command begins.
         */
        this._activePromise = null;
        this._commandsByGroup = [];
        this._systemCommandGroup = {
            groupName: AcEdCommandStack.SYSTEMT_COMMAND_GROUP_NAME,
            commandsByGlobalName: new Map(),
            commandsByLocalName: new Map(),
            commandsByAlias: new Map(),
            aliasesByCommand: new Map()
        };
        this._defaultCommandGroup = {
            groupName: AcEdCommandStack.DEFAUT_COMMAND_GROUP_NAME,
            commandsByGlobalName: new Map(),
            commandsByLocalName: new Map(),
            commandsByAlias: new Map(),
            aliasesByCommand: new Map()
        };
        this._commandsByGroup.push(this._systemCommandGroup);
        this._commandsByGroup.push(this._defaultCommandGroup);
    }
    /**
     * Adds a command to the specified command group.
     *
     * @param cmdGroupName - The name of the command group. If empty, uses the default group.
     * @param cmdGlobalName - The global (untranslated) name of the command. Must be unique within the group.
     * @param cmdLocalName - The local (translated) name of the command. Defaults to global name if empty.
     * @param cmd - The command object to add to the stack.
     * @param cmdAlias - Optional command alias or alias list. Aliases are case-insensitive and
     * normalized to uppercase during registration.
     *
     * @throws {Error} When the global name is empty or when a command with the same name already exists
     *
     * @example
     * ```typescript
     * commandStack.addCommand('USER', 'LINE', 'ligne', new LineCommand());
     * ```
     */
    AcEdCommandStack.prototype.addCommand = function (cmdGroupName, cmdGlobalName, cmdLocalName, cmd, cmdAlias) {
        var e_1, _a;
        cmdGroupName = cmdGroupName.toUpperCase();
        cmdGlobalName = cmdGlobalName.toUpperCase();
        cmdLocalName = cmdLocalName.toUpperCase();
        if (!cmdGlobalName) {
            throw new Error('[AcEdCommandStack] The global name of the command is required!');
        }
        if (!cmdLocalName) {
            cmdLocalName = cmdGlobalName;
        }
        var commandGroup = this._defaultCommandGroup;
        if (cmdGroupName) {
            var tmp = this._commandsByGroup.find(function (value) { return value.groupName == cmdGroupName; });
            if (!tmp) {
                commandGroup = {
                    groupName: cmdGroupName,
                    commandsByGlobalName: new Map(),
                    commandsByLocalName: new Map(),
                    commandsByAlias: new Map(),
                    aliasesByCommand: new Map()
                };
                this._commandsByGroup.push(commandGroup);
            }
            else {
                commandGroup = tmp;
            }
        }
        if (commandGroup.commandsByGlobalName.has(cmdGlobalName)) {
            throw new Error("[AcEdCommandStack] The command with global name '".concat(cmdGlobalName, "' already exists!"));
        }
        if (commandGroup.commandsByLocalName.has(cmdLocalName)) {
            throw new Error("[AcEdCommandStack] The command with local name '".concat(cmdLocalName, "' already exists!"));
        }
        var aliases = this.normalizeAliases(cmdAlias, cmdGlobalName, cmdLocalName);
        try {
            for (var aliases_1 = __values(aliases), aliases_1_1 = aliases_1.next(); !aliases_1_1.done; aliases_1_1 = aliases_1.next()) {
                var alias = aliases_1_1.value;
                if (commandGroup.commandsByAlias.has(alias)) {
                    throw new Error("[AcEdCommandStack] The command alias '".concat(alias, "' already exists!"));
                }
                if (commandGroup.commandsByGlobalName.has(alias) ||
                    commandGroup.commandsByLocalName.has(alias)) {
                    throw new Error("[AcEdCommandStack] The command alias '".concat(alias, "' conflicts with existing command name!"));
                }
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (aliases_1_1 && !aliases_1_1.done && (_a = aliases_1.return)) _a.call(aliases_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
        commandGroup.commandsByGlobalName.set(cmdGlobalName, cmd);
        commandGroup.commandsByLocalName.set(cmdLocalName, cmd);
        aliases.forEach(function (alias) {
            commandGroup.commandsByAlias.set(alias, cmd);
        });
        commandGroup.aliasesByCommand.set(cmd, new Set(aliases));
        cmd.globalName = cmdGlobalName;
        cmd.localName = cmdLocalName;
    };
    /**
     * Return an iterator that can be used to traverse all of command objects in this command stack
     * (that is, the iterator iterates through all commands in all groups).
     *
     * @returns Return an iterator that can be used to traverse all of command objects in this command
     * stack.
     */
    AcEdCommandStack.prototype.iterator = function () {
        return new AcEdCommandIterator(this._commandsByGroup);
    };
    /**
     * Fuzzy search for commands by prefix using the command iterator.
     *
     * This method iterates through all commands in all command groups and returns those
     * whose global or local names start with the provided prefix. The search is case-insensitive.
     * If a mode is specified, only commands compatible with that mode are returned.
     * Higher value modes are compatible with lower value modes.
     *
     * @param prefix - The prefix string to search for. Case-insensitive.
     * @param mode - Optional access mode to filter commands. Only commands compatible with this mode are returned.
     * @returns An array of objects containing matched commands and their corresponding group names.
     *
     * @example
     * ```typescript
     * const matches = commandStack.searchCommandsByPrefix('LI', AcEdOpenMode.Write);
     * matches.forEach(item => {
     *   console.log(item.groupName, item.command.globalName);
     * });
     * ```
     */
    AcEdCommandStack.prototype.searchCommandsByPrefix = function (prefix, mode) {
        prefix = prefix.toUpperCase();
        var results = [];
        var iter = this.iterator();
        var item = iter.next();
        while (!item.done) {
            var command = item.value.command;
            if (command.globalName.startsWith(prefix) ||
                command.localName.startsWith(prefix) ||
                this.commandAliasStartsWith(item.value.commandGroup, command, prefix)) {
                // Check mode compatibility if mode is specified
                if (mode === undefined || this.isModeCompatible(mode, command.mode)) {
                    results.push(item.value);
                }
            }
            item = iter.next();
        }
        return results;
    };
    /**
     * Search through all of the global and untranslated names in all of the command groups in the command
     * stack starting at the top of the stack trying to find a match with cmdName. If a match is found, the
     * matched AcEdCommand object is returned. Otherwise undefined is returned to indicate that the command
     * could not be found. If more than one command of the same name is present in the command stack (that
     * is, in separate command groups), then the first one found is used.
     *
     * If a mode is specified, the command is only returned if it is compatible with that mode.
     * Higher value modes are compatible with lower value modes.
     *
     * @param cmdName - Input the command name to search for
     * @param mode - Optional access mode to check compatibility. Only returns the command if it's compatible with this mode.
     * @returns Return the matched AcEdCommand object if a match is found and compatible with the mode. Otherwise, return undefined.
     */
    AcEdCommandStack.prototype.lookupGlobalCmd = function (cmdName, mode) {
        var e_2, _a;
        cmdName = cmdName.toUpperCase();
        var result = undefined;
        try {
            for (var _b = __values(this._commandsByGroup), _c = _b.next(); !_c.done; _c = _b.next()) {
                var group = _c.value;
                result = group.commandsByGlobalName.get(cmdName);
                if (!result) {
                    result = group.commandsByAlias.get(cmdName);
                }
                if (result) {
                    // Check mode compatibility if mode is specified
                    if (mode === undefined || this.isModeCompatible(mode, result.mode)) {
                        break;
                    }
                    else {
                        result = undefined;
                    }
                }
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_2) throw e_2.error; }
        }
        return result;
    };
    /**
     * Search through all of the local and translated names in all of the command groups in the command stack
     * starting at the top of the stack trying to find a match with cmdName. If a match is found, the matched
     * AcEdCommand object is returned. Otherwise undefined is returned to indicate that the command could not
     * be found. If more than one command of the same name is present in the command stack (that is, in
     * separate command groups), then the first one found is used.
     *
     * If a mode is specified, the command is only returned if it is compatible with that mode.
     * Higher value modes are compatible with lower value modes.
     *
     * @param cmdName - Input the command name to search for
     * @param mode - Optional access mode to check compatibility. Only returns the command if it's compatible with this mode.
     * @returns Return the matched AcEdCommand object if a match is found and compatible with the mode. Otherwise, return undefined.
     */
    AcEdCommandStack.prototype.lookupLocalCmd = function (cmdName, mode) {
        var e_3, _a;
        cmdName = cmdName.toUpperCase();
        var result = undefined;
        try {
            for (var _b = __values(this._commandsByGroup), _c = _b.next(); !_c.done; _c = _b.next()) {
                var group = _c.value;
                result = group.commandsByLocalName.get(cmdName);
                if (!result) {
                    result = group.commandsByAlias.get(cmdName);
                }
                if (result) {
                    // Check mode compatibility if mode is specified
                    if (mode === undefined || this.isModeCompatible(mode, result.mode)) {
                        break;
                    }
                    else {
                        result = undefined;
                    }
                }
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_3) throw e_3.error; }
        }
        return result;
    };
    /**
     * Remove the command with the global and untranslated name `cmdGlobalName` from the `cmdGroupName`
     * command group. Return true if successful. Return false if no command with the global and untranslated
     * name `cmdGlobalName` is found in the `cmdGroupName` command group.
     *
     * @param cmdGroupName - Input the name of the command group containing the command to be removed
     * @param cmdGlobalName - Input the command name which is to be removed from cmdGroupName
     * @returns Return true if successful. Return false if no command with the global and untranslated
     * name `cmdGlobalName` is found in the `cmdGroupName` command group.
     */
    AcEdCommandStack.prototype.removeCmd = function (cmdGroupName, cmdGlobalName) {
        var e_4, _a;
        cmdGroupName = cmdGroupName.toUpperCase();
        cmdGlobalName = cmdGlobalName.toUpperCase();
        var _loop_1 = function (group) {
            if (group.groupName == cmdGroupName) {
                var command = group.commandsByGlobalName.get(cmdGlobalName);
                if (!command) {
                    return { value: false };
                }
                group.commandsByGlobalName.delete(cmdGlobalName);
                group.commandsByLocalName.delete(command.localName);
                var aliases = group.aliasesByCommand.get(command);
                aliases === null || aliases === void 0 ? void 0 : aliases.forEach(function (alias) {
                    group.commandsByAlias.delete(alias);
                });
                group.aliasesByCommand.delete(command);
                return { value: true };
            }
        };
        try {
            for (var _b = __values(this._commandsByGroup), _c = _b.next(); !_c.done; _c = _b.next()) {
                var group = _c.value;
                var state_1 = _loop_1(group);
                if (typeof state_1 === "object")
                    return state_1.value;
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_4) throw e_4.error; }
        }
        return false;
    };
    /**
     * Remove the command group with the name `GroupName` from the command stack and delete the command group
     * dictionary object and all the AcEdCommand objects stored within it.
     *
     * @param groupName - Input the name of the command group to be removed from the command stack.
     * @returns Return true if successful. Return false if no command group is found with the name `GroupName`.
     */
    AcEdCommandStack.prototype.removeGroup = function (groupName) {
        groupName = groupName.toUpperCase();
        var index = this._commandsByGroup.findIndex(function (group) { return group.groupName === groupName; });
        if (index >= 0) {
            this._commandsByGroup.splice(index, 1);
            return true;
        }
        return false;
    };
    Object.defineProperty(AcEdCommandStack.prototype, "activeCommand", {
        /**
         * The command currently executing, or `null` when no command is active.
         *
         * A command is considered active from the moment {@link markActive} is
         * called by the dispatcher up until its `trigger()` promise settles and
         * {@link clearActive} releases the slot.
         */
        get: function () {
            return this._activeCommand;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Records the command that is about to begin executing.
     *
     * Called by the dispatcher immediately after invoking `cmd.trigger(context)`.
     * The supplied view is used to reach the editor's input manager when an
     * outside caller requests cancellation via {@link cancelActive}.
     *
     * @param command - Command that just started executing
     * @param view - View bound to the command's execution context
     * @param promise - Promise returned by the command's `trigger()` call
     */
    AcEdCommandStack.prototype.markActive = function (command, view, promise) {
        this._activeCommand = command;
        this._activeView = view;
        this._activePromise = promise;
    };
    /**
     * Releases the active slot if it currently belongs to the supplied command.
     *
     * Guarded by an identity check so that out-of-order callbacks (for example,
     * a late cleanup after the slot has already been taken by a successor
     * command) cannot clear unrelated state.
     *
     * @param command - Command whose active slot should be released
     */
    AcEdCommandStack.prototype.clearActive = function (command) {
        if (this._activeCommand === command) {
            this._activeCommand = null;
            this._activeView = null;
            this._activePromise = null;
        }
    };
    /**
     * Cancels the currently active command, if any, and waits for it to settle.
     *
     * Mirrors AutoCAD's behavior of cancelling the running command when a new
     * one starts: the active prompt is rejected via
     * {@link AcEditor.cancelActiveInput} (which maps to `AcEdPromptStatus.Cancel`
     * inside the prompt result), and the command's `trigger()` promise is awaited
     * so its `commandEnded` lifecycle hook completes before the caller proceeds.
     *
     * Calling this method when no command is active is a no-op.
     */
    AcEdCommandStack.prototype.cancelActive = function () {
        return __awaiter(this, void 0, void 0, function () {
            var view, promise, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        view = this._activeView;
                        promise = this._activePromise;
                        if (!this._activeCommand)
                            return [2 /*return*/];
                        view === null || view === void 0 ? void 0 : view.editor.cancelActiveInput();
                        if (!promise) return [3 /*break*/, 4];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, promise];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = _b.sent();
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Removes all of registered commands
     */
    AcEdCommandStack.prototype.removeAll = function () {
        this._defaultCommandGroup.commandsByGlobalName.clear();
        this._defaultCommandGroup.commandsByLocalName.clear();
        this._defaultCommandGroup.commandsByAlias.clear();
        this._defaultCommandGroup.aliasesByCommand.clear();
        this._systemCommandGroup.commandsByGlobalName.clear();
        this._systemCommandGroup.commandsByLocalName.clear();
        this._systemCommandGroup.commandsByAlias.clear();
        this._systemCommandGroup.aliasesByCommand.clear();
        this._commandsByGroup = [
            this._systemCommandGroup,
            this._defaultCommandGroup
        ];
    };
    /**
     * Gets all aliases of the specified command in a command group.
     *
     * @param command - Target command object
     * @param commandGroupName - Optional command group name. If omitted, the first matching group is used.
     * @returns Alias list in registration order
     */
    AcEdCommandStack.prototype.getCommandAliases = function (command, commandGroupName) {
        var e_5, _a;
        var normalizedGroupName = commandGroupName === null || commandGroupName === void 0 ? void 0 : commandGroupName.trim().toUpperCase();
        var groups = normalizedGroupName
            ? this._commandsByGroup.filter(function (group) { return group.groupName === normalizedGroupName; })
            : this._commandsByGroup;
        try {
            for (var groups_1 = __values(groups), groups_1_1 = groups_1.next(); !groups_1_1.done; groups_1_1 = groups_1.next()) {
                var group = groups_1_1.value;
                var aliases = group.aliasesByCommand.get(command);
                if (aliases) {
                    return __spreadArray([], __read(aliases), false);
                }
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (groups_1_1 && !groups_1_1.done && (_a = groups_1.return)) _a.call(groups_1);
            }
            finally { if (e_5) throw e_5.error; }
        }
        return [];
    };
    /**
     * Checks whether any alias of the given command starts with the input prefix.
     *
     * This helper is used by prefix search so alias names can participate in
     * command auto-complete matching together with global/local command names.
     *
     * @param commandGroupName - Name of the command group containing the command
     * @param command - Command instance whose aliases are inspected
     * @param prefix - Uppercase prefix to match
     * @returns True if any alias starts with the prefix
     */
    AcEdCommandStack.prototype.commandAliasStartsWith = function (commandGroupName, command, prefix) {
        var e_6, _a;
        var group = this._commandsByGroup.find(function (value) { return value.groupName === commandGroupName; });
        if (!group) {
            return false;
        }
        var aliases = group.aliasesByCommand.get(command);
        if (!aliases) {
            return false;
        }
        try {
            for (var aliases_2 = __values(aliases), aliases_2_1 = aliases_2.next(); !aliases_2_1.done; aliases_2_1 = aliases_2.next()) {
                var alias = aliases_2_1.value;
                if (alias.startsWith(prefix)) {
                    return true;
                }
            }
        }
        catch (e_6_1) { e_6 = { error: e_6_1 }; }
        finally {
            try {
                if (aliases_2_1 && !aliases_2_1.done && (_a = aliases_2.return)) _a.call(aliases_2);
            }
            finally { if (e_6) throw e_6.error; }
        }
        return false;
    };
    /**
     * Normalizes raw alias input into a validated alias list for registration.
     *
     * Processing rules:
     * - Accepts one alias string or a list of alias strings.
     * - Trims whitespace and converts aliases to uppercase.
     * - Removes empty aliases.
     * - Removes aliases that are identical to command global/local names.
     * - Removes duplicates while preserving insertion order.
     *
     * @param aliases - Raw alias input from caller
     * @param cmdGlobalName - Command global name in uppercase
     * @param cmdLocalName - Command local name in uppercase
     * @returns Normalized alias list
     */
    AcEdCommandStack.prototype.normalizeAliases = function (aliases, cmdGlobalName, cmdLocalName) {
        var values = Array.isArray(aliases) ? aliases : aliases ? [aliases] : [];
        var result = new Set();
        values.forEach(function (alias) {
            var normalized = alias.trim().toUpperCase();
            if (normalized &&
                normalized !== cmdGlobalName &&
                normalized !== cmdLocalName) {
                result.add(normalized);
            }
        });
        return __spreadArray([], __read(result), false);
    };
    /**
     * Checks if a document mode is compatible with a command's required mode.
     *
     * Higher value modes are compatible with lower value modes.
     * - Write mode (8) is compatible with Review (4) and Read (0) commands
     * - Review mode (4) is compatible with Read (0) commands
     * - Read mode (0) is only compatible with Read (0) commands
     *
     * @param documentMode - The mode of the document
     * @param commandMode - The mode required by the command
     * @returns True if the document mode is compatible with the command mode
     */
    AcEdCommandStack.prototype.isModeCompatible = function (documentMode, commandMode) {
        // Higher value modes are compatible with lower value modes
        return documentMode >= commandMode;
    };
    /** The name of the system command group */
    AcEdCommandStack.SYSTEMT_COMMAND_GROUP_NAME = 'ACAD';
    /** The name of the default user command group */
    AcEdCommandStack.DEFAUT_COMMAND_GROUP_NAME = 'USER';
    return AcEdCommandStack;
}());
export { AcEdCommandStack };
//# sourceMappingURL=AcEdCommandStack.js.map