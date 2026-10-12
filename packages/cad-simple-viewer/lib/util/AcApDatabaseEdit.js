import { eventBus } from '../editor/global/eventBus';
/**
 * Notifies UI listeners that undo/redo availability may have changed.
 */
export function acapNotifyUndoStackChanged() {
    eventBus.emit('undo-stack-changed', {});
}
/**
 * Application-layer shortcut for {@link AcDbDatabase.runDatabaseEdit} that also
 * notifies UI listeners when a new undo mark is created.
 */
export function acapRunDatabaseEdit(db, label, fn) {
    var _a, _b;
    var wasRecording = (_b = (_a = db.isUndoRecording) === null || _a === void 0 ? void 0 : _a.call(db)) !== null && _b !== void 0 ? _b : false;
    db.runDatabaseEdit(label, fn);
    if (!wasRecording) {
        acapNotifyUndoStackChanged();
    }
}
//# sourceMappingURL=AcApDatabaseEdit.js.map