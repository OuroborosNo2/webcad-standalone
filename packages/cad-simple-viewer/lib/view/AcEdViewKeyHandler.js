import { AcApDocManager } from '../app';
import { AcEdMTextEditor } from '../editor/input/ui/AcEdMTextEditor';
/**
 * Handles global keyboard shortcuts for a CAD view.
 *
 * Shortcuts are suppressed while the user is typing in editable fields, during
 * IME composition, while a command is acquiring input, or while MText is being
 * edited inline.
 */
var AcEdViewKeyHandler = /** @class */ (function () {
    function AcEdViewKeyHandler(view) {
        this.view = view;
    }
    /**
     * Handles a document `keydown` event for global view shortcuts.
     *
     * @returns `true` when the event was consumed and default action prevented.
     */
    AcEdViewKeyHandler.prototype.handleKeyDown = function (e) {
        var undoRedoShortcut = this.resolveUndoRedoShortcut(e);
        var ignoreEditableTarget = this.shouldIgnoreEditableTargetShortcut(e);
        if (ignoreEditableTarget && !undoRedoShortcut) {
            return false;
        }
        if (undoRedoShortcut) {
            if (!this.shouldHandleUndoRedoShortcut(e) ||
                AcEdMTextEditor.getActiveInputBox() ||
                this.view.editor.isActive) {
                return false;
            }
            AcApDocManager.instance.sendStringToExecute(undoRedoShortcut);
            e.preventDefault();
            return true;
        }
        switch (e.code) {
            case 'Escape':
                this.view.selectionSet.clear();
                return false;
            case 'Delete':
            case 'Backspace':
                // Only dispatch erase when no command is currently active.
                // Dispatching erase mid-command (e.g. while LINE awaits the next
                // point) corrupts the active command's input pipeline because
                // sendStringToExecute clears scripted inputs unconditionally.
                if (!this.view.editor.isActive) {
                    AcApDocManager.instance.sendStringToExecute('erase');
                }
                return false;
        }
        return false;
    };
    AcEdViewKeyHandler.prototype.resolveUndoRedoShortcut = function (e) {
        if (!e.ctrlKey && !e.metaKey) {
            return null;
        }
        if (e.code === 'KeyY') {
            return 'redo';
        }
        if (e.code === 'KeyZ') {
            return e.shiftKey ? 'redo' : 'undo';
        }
        return null;
    };
    AcEdViewKeyHandler.prototype.shouldIgnoreEditableTargetShortcut = function (e) {
        if (e.isComposing || e.keyCode === 229) {
            return true;
        }
        var target = e.target;
        if ((target === null || target === void 0 ? void 0 : target.tagName) === 'TEXTAREA') {
            return true;
        }
        if (target === null || target === void 0 ? void 0 : target.isContentEditable) {
            return true;
        }
        return (target === null || target === void 0 ? void 0 : target.tagName) === 'INPUT';
    };
    AcEdViewKeyHandler.prototype.shouldHandleUndoRedoShortcut = function (e) {
        if (e.isComposing || e.keyCode === 229) {
            return false;
        }
        var target = e.target;
        if ((target === null || target === void 0 ? void 0 : target.tagName) === 'TEXTAREA') {
            return false;
        }
        if (target === null || target === void 0 ? void 0 : target.isContentEditable) {
            return false;
        }
        if ((target === null || target === void 0 ? void 0 : target.tagName) === 'INPUT') {
            var input = target;
            if (input.classList.contains(AcEdViewKeyHandler.COMMAND_LINE_INPUT_CLASS)) {
                return input.value.trim() === '' && !input.readOnly;
            }
            return false;
        }
        return true;
    };
    AcEdViewKeyHandler.COMMAND_LINE_INPUT_CLASS = 'ml-cli-text';
    return AcEdViewKeyHandler;
}());
export { AcEdViewKeyHandler };
//# sourceMappingURL=AcEdViewKeyHandler.js.map