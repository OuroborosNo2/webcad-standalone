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
import { AcDbCircle, AcDbEntity, AcDbLine, AcDbMText, AcDbText, AcGeMatrix3d, AcGePoint3d } from '@mlightcad/data-model';
import { acapPatchObjectGroups } from '../util/AcApDxfObjectGroups';
import { patchSharedBlocks } from '../util/AcApDxfSharedBlocks';
import { ACAP_AUTOCAD_2010_DXF_VERSION, acapNormalizeDxfForAutoCad2010 } from '../util/AcApDxfExportCompat';
import { acapPatchDxfEntityBytes, acapPatchDxfEntityRecords, acapPatchDxfText, acapPatchDxfBytes } from '../util/AcApDxfIncrementalPatcher';
/**
 * AutoCAD COM-like adapter for browser CAD database mutations.
 *
 * This service gives migration code a stable API shaped after the old COM calls
 * (`AddLine`, `AddCircle`, `AddText`, `Move`, `ScaleEntity`, `CopyObjects`) while
 * the implementation writes to cad-viewer's in-memory `AcDbDatabase`.
 */
var AcApWebCadAdapter = /** @class */ (function () {
    function AcApWebCadAdapter(doc, _options) {
        if (_options === void 0) { _options = {}; }
        void _options;
        this.doc = doc;
        this.entityService = doc.entityService;
    }
    Object.defineProperty(AcApWebCadAdapter.prototype, "database", {
        get: function () {
            return this.doc.database;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AcApWebCadAdapter.prototype, "modelSpace", {
        get: function () {
            return this.database.tables.blockTable.modelSpace;
        },
        enumerable: false,
        configurable: true
    });
    AcApWebCadAdapter.prototype.addLine = function (start, end, options) {
        if (options === void 0) { options = {}; }
        var entity = new AcDbLine(this.toPoint3d(start), this.toPoint3d(end));
        this.applyDisplayOptions(entity, options);
        this.append(entity);
        return entity;
    };
    AcApWebCadAdapter.prototype.addCircle = function (center, radius, options) {
        if (options === void 0) { options = {}; }
        var entity = new AcDbCircle(this.toPoint3d(center), radius);
        this.applyDisplayOptions(entity, options);
        this.append(entity);
        return entity;
    };
    AcApWebCadAdapter.prototype.addText = function (text, position, height, options) {
        if (options === void 0) { options = {}; }
        var entity = new AcDbText();
        this.setAny(entity, ['position', 'position3d', 'location', 'insertionPoint'], this.toPoint3d(position));
        this.setAny(entity, ['textString', 'text', 'contents'], String(text !== null && text !== void 0 ? text : ''));
        this.setAny(entity, ['height', 'textHeight'], height);
        if (options.rotation !== undefined) {
            this.setAny(entity, ['rotation', 'rotationAngle'], options.rotation);
        }
        if (options.styleName) {
            this.setAny(entity, ['styleName', 'textStyleName'], options.styleName);
        }
        this.applyTextAlignment(entity, options.align);
        this.applyDisplayOptions(entity, options);
        this.append(entity);
        return entity;
    };
    AcApWebCadAdapter.prototype.addMText = function (text, position, width, options) {
        if (options === void 0) { options = {}; }
        var entity = new AcDbMText();
        entity.location = this.toPoint3d(position);
        entity.contents = String(text !== null && text !== void 0 ? text : '');
        entity.width = width;
        if (options.styleName)
            entity.styleName = options.styleName;
        if (options.height !== undefined) {
            this.setAny(entity, ['height', 'textHeight'], options.height);
        }
        if (options.attachmentPoint !== undefined) {
            entity.attachmentPoint = options.attachmentPoint;
        }
        if (options.lineSpacingFactor !== undefined) {
            entity.lineSpacingFactor = options.lineSpacingFactor;
        }
        this.applyDisplayOptions(entity, options);
        this.append(entity);
        return entity;
    };
    AcApWebCadAdapter.prototype.move = function (entitiesOrIds, from, to) {
        var fromPoint = this.toPoint3d(from);
        var toPoint = this.toPoint3d(to);
        return this.translate(entitiesOrIds, {
            x: toPoint.x - fromPoint.x,
            y: toPoint.y - fromPoint.y,
            z: toPoint.z - fromPoint.z
        });
    };
    AcApWebCadAdapter.prototype.translate = function (entitiesOrIds, displacement) {
        return this.entityService.translateEntities(this.resolveEntities(entitiesOrIds), this.toPoint3d(displacement));
    };
    AcApWebCadAdapter.prototype.scale = function (entitiesOrIds, base, scale) {
        if (!Number.isFinite(scale) || scale <= 0)
            return 0;
        var basePoint = this.toPoint3d(base);
        var matrix = this.createScaleMatrix(basePoint, scale);
        return this.entityService.transformEntities(this.resolveEntities(entitiesOrIds), matrix);
    };
    AcApWebCadAdapter.prototype.copy = function (entitiesOrIds, from, to, options) {
        var _a;
        if (options === void 0) { options = {}; }
        var fromPoint = this.toPoint3d(from);
        var toPoint = this.toPoint3d(to);
        var matrix = new AcGeMatrix3d().makeTranslation(toPoint.x - fromPoint.x, toPoint.y - fromPoint.y, toPoint.z - fromPoint.z);
        return this.entityService.cloneAndTransform(this.resolveEntities(entitiesOrIds), matrix, { append: (_a = options.append) !== null && _a !== void 0 ? _a : true });
    };
    AcApWebCadAdapter.prototype.erase = function (entitiesOrIds) {
        var _this = this;
        var ids = entitiesOrIds
            .map(function (item) { return _this.getEntityId(item); })
            .filter(function (id) { return id !== undefined; });
        return this.entityService.eraseEntities(ids);
    };
    AcApWebCadAdapter.prototype.setLayer = function (entitiesOrIds, layer) {
        var e_1, _a;
        var count = 0;
        try {
            for (var _b = __values(this.resolveEntities(entitiesOrIds)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var entity = _c.value;
                var opened = this.database.openEntityForWrite(entity);
                if (!opened)
                    continue;
                opened.layer = layer;
                count++;
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
        return count;
    };
    AcApWebCadAdapter.prototype.exportDxf = function (version) {
        if (version === void 0) { version = ACAP_AUTOCAD_2010_DXF_VERSION; }
        return acapNormalizeDxfForAutoCad2010(this.database.dxfOut(undefined, 6, version), { preserveAcadTables: false });
    };
    AcApWebCadAdapter.prototype.exportPatchedDxf = function (baseDxf, patches) {
        if (patches === void 0) { patches = []; }
        // COM SaveAs DXF is already AutoCAD-compatible. Keep its original
        // code-page, proxy data, and table metadata intact; only apply the
        // targeted incremental patches.
        return baseDxf instanceof Uint8Array
            ? acapPatchDxfBytes(baseDxf, patches)
            : acapPatchDxfText(baseDxf, patches);
    };
    AcApWebCadAdapter.prototype.exportIncrementalFromSource = function (baseDxf) {
        var textPatches = this.collectTextPatchesFromMemory(baseDxf);
        var entityPatches = this.collectEntityRecordPatchesFromMemory();
        if (baseDxf instanceof Uint8Array) {
            var textPatched_1 = acapPatchDxfBytes(baseDxf, textPatches);
            return this.patchObjectGroups(acapPatchDxfEntityBytes(textPatched_1, entityPatches));
        }
        var textPatched = acapPatchDxfText(baseDxf, textPatches);
        return this.patchObjectGroups(acapPatchDxfEntityRecords(textPatched, entityPatches));
    };
    AcApWebCadAdapter.prototype.patchObjectGroups = function (base) {
        return patchSharedBlocks(this.patchLegacyObjectGroups(base), this.database);
    };
    AcApWebCadAdapter.prototype.patchLegacyObjectGroups = function (base) {
        var editor = this.doc.objectGroups;
        if (!editor || !editor.editedHandles.size)
            return base;
        return acapPatchObjectGroups(base, String(this.database.dxfOut(undefined, 6, ACAP_AUTOCAD_2010_DXF_VERSION)), editor.entries().map(function (_a) {
            var _b = __read(_a, 2), name = _b[0], group = _b[1];
            return ({ name: name, ids: __spreadArray([], __read(group.entityIds), false) });
        }), editor.editedHandles);
    };
    AcApWebCadAdapter.prototype.collectEntityRecordPatchesFromMemory = function () {
        var _a, _b, _c, _d, _e, _f, _g;
        var handles = new Set(__spreadArray([], __read(((_a = this.doc.dirtyEntityHandles) !== null && _a !== void 0 ? _a : [])), false).map(function (value) { return String(value).trim().toUpperCase(); }).filter(Boolean));
        if (!handles.size)
            return [];
        var fullDxf = String(this.database.dxfOut(undefined, 6, ACAP_AUTOCAD_2010_DXF_VERSION));
        var lines = fullDxf.split(/\r?\n/);
        var patches = [];
        var structuralTypes = new Set(['SECTION', 'ENDSEC', 'TABLE', 'ENDTAB', 'BLOCK', 'ENDBLK', 'EOF']);
        var seen = new Set();
        for (var i = lines.length - 2; i >= 0; i--) {
            if (((_b = lines[i]) === null || _b === void 0 ? void 0 : _b.trim()) !== '0')
                continue;
            var recordType = (_d = (_c = lines[i + 1]) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase()) !== null && _d !== void 0 ? _d : '';
            if (structuralTypes.has(recordType))
                continue;
            var recordEnd = this.findDxfNextRecordStart(lines, i + 2, lines.length);
            var handle = (_e = this.findDxfPairValue(lines, i + 2, recordEnd, '5')) === null || _e === void 0 ? void 0 : _e.trim().toUpperCase();
            if (!handle || !handles.has(handle) || seen.has(handle))
                continue;
            seen.add(handle);
            var coordinateCodes = new Set(['10', '20', '30', '11', '21', '31']);
            var coordinates = [];
            for (var j = i + 2; j < recordEnd - 1; j += 2) {
                if (coordinateCodes.has((_f = lines[j]) === null || _f === void 0 ? void 0 : _f.trim())) {
                    coordinates.push((_g = lines[j + 1]) !== null && _g !== void 0 ? _g : '');
                }
            }
            patches.push({ mode: 'update-coordinates-by-handle', handle: handle, coordinates: coordinates });
            if (seen.size >= handles.size)
                break;
        }
        return patches;
    };
    AcApWebCadAdapter.prototype.findDxfNextRecordStart = function (lines, start, end) {
        var _a;
        for (var i = start; i < end - 1; i += 2) {
            if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === '0')
                return i;
        }
        return end;
    };
    AcApWebCadAdapter.prototype.findDxfPairValue = function (lines, start, end, code) {
        var _a;
        for (var i = start; i < end - 1; i += 2) {
            if (((_a = lines[i]) === null || _a === void 0 ? void 0 : _a.trim()) === code)
                return lines[i + 1];
        }
        return undefined;
    };
    AcApWebCadAdapter.prototype.collectTextPatchesFromMemory = function (baseDxf) {
        var e_2, _a, e_3, _b, e_4, _c;
        var _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var patches = [];
        var sourceTypes = this.collectSourceTextTypes(baseDxf);
        var currentHandles = new Set();
        try {
            for (var _q = __values(this.database.tables.blockTable.newIterator()), _r = _q.next(); !_r.done; _r = _q.next()) {
                var blockRecord = _r.value;
                try {
                    for (var _s = (e_3 = void 0, __values(blockRecord.newIterator())), _t = _s.next(); !_t.done; _t = _s.next()) {
                        var entity = _t.value;
                        var entityType = String((_d = this.getAny(entity, ['dxfTypeName'])) !== null && _d !== void 0 ? _d : '').trim().toUpperCase();
                        if (entityType !== 'TEXT' && entityType !== 'MTEXT')
                            continue;
                        var handle = String((_e = this.getAny(entity, ['objectId', 'id', 'handle', 'Handle'])) !== null && _e !== void 0 ? _e : '').trim().toUpperCase();
                        var textValue = entityType === 'MTEXT'
                            ? this.getAny(entity, ['contents'])
                            : this.getAny(entity, ['textString', 'TextString']);
                        if (typeof textValue !== 'string')
                            continue;
                        if (!handle || currentHandles.has(handle))
                            continue;
                        currentHandles.add(handle);
                        // A shared definition is exported atomically by patchSharedBlocks.
                        if (blockRecord.name.startsWith('WEBCAD_BLOCK_'))
                            continue;
                        var sourceType = sourceTypes.get(handle);
                        if (sourceType === entityType) {
                            var original = (_f = this.doc.sourceTextSnapshot) === null || _f === void 0 ? void 0 : _f.get(handle);
                            if (original && original.type === entityType && original.text === textValue &&
                                (entityType !== 'MTEXT' || (original.width === (Number(this.getAny(entity, ['width'])) || 0) &&
                                    ((_g = original.lineSpacingFactor) !== null && _g !== void 0 ? _g : 1) === Number(this.getAny(entity, ['lineSpacingFactor']))))) {
                                continue;
                            }
                            patches.push(__assign(__assign({ mode: 'replace-by-handle', handle: handle, value: textValue }, (entityType === 'MTEXT' && (original === null || original === void 0 ? void 0 : original.lineSpacingFactor) !== undefined &&
                                original.lineSpacingFactor !== Number(this.getAny(entity, ['lineSpacingFactor']))
                                ? { lineSpacingFactor: Number(this.getAny(entity, ['lineSpacingFactor'])) }
                                : {})), (entityType === 'MTEXT' && Number(this.getAny(entity, ['width'])) > 0
                                ? { width: Number(this.getAny(entity, ['width'])) }
                                : {})));
                            continue;
                        }
                        if (sourceType) {
                            patches.push({ mode: 'delete-entity-by-handle', handle: handle, expectedType: sourceType });
                        }
                        // An empty newly-created text object has no visible or useful payload.
                        // Existing text objects with empty contents are handled above so clearing
                        // a cell/label is still persisted rather than silently ignored.
                        if (!textValue)
                            continue;
                        var position = entityType === 'MTEXT'
                            ? this.getAny(entity, ['location', 'position', 'insertionPoint'])
                            : this.getAny(entity, ['position', 'location', 'insertionPoint']);
                        var point = position;
                        var blockName = String((_h = this.getAny(blockRecord, ['name'])) !== null && _h !== void 0 ? _h : '').trim();
                        var normalizedBlockName = blockName.toUpperCase();
                        var isModelSpace = blockRecord === this.modelSpace || normalizedBlockName === '*MODEL_SPACE';
                        patches.push(__assign(__assign({ mode: 'append-text', handle: handle, value: textValue, entityType: entityType, position: {
                                x: Number((_j = point === null || point === void 0 ? void 0 : point.x) !== null && _j !== void 0 ? _j : 0),
                                y: Number((_k = point === null || point === void 0 ? void 0 : point.y) !== null && _k !== void 0 ? _k : 0),
                                z: Number((_l = point === null || point === void 0 ? void 0 : point.z) !== null && _l !== void 0 ? _l : 0)
                            }, height: Number(this.getAny(entity, ['height', 'textHeight'])) || undefined, layer: String((_m = this.getAny(entity, ['layer'])) !== null && _m !== void 0 ? _m : '0') }, (entityType === 'MTEXT'
                            ? {
                                width: Number(this.getAny(entity, ['width'])) || undefined,
                                lineSpacingFactor: Number(this.getAny(entity, ['lineSpacingFactor'])) || undefined,
                                attachmentPoint: Number(this.getAny(entity, ['attachmentPoint'])) || undefined
                            }
                            : {
                                widthFactor: Number(this.getAny(entity, ['widthFactor'])) || undefined
                            })), (!isModelSpace && blockName
                            ? {
                                blockName: blockName,
                                blockHandle: String((_o = this.getAny(blockRecord, ['objectId', 'id', 'handle', 'Handle'])) !== null && _o !== void 0 ? _o : '').trim().toUpperCase() || undefined
                            }
                            : {})));
                    }
                }
                catch (e_3_1) { e_3 = { error: e_3_1 }; }
                finally {
                    try {
                        if (_t && !_t.done && (_b = _s.return)) _b.call(_s);
                    }
                    finally { if (e_3) throw e_3.error; }
                }
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_r && !_r.done && (_a = _q.return)) _a.call(_q);
            }
            finally { if (e_2) throw e_2.error; }
        }
        try {
            for (var sourceTypes_1 = __values(sourceTypes), sourceTypes_1_1 = sourceTypes_1.next(); !sourceTypes_1_1.done; sourceTypes_1_1 = sourceTypes_1.next()) {
                var _u = __read(sourceTypes_1_1.value, 2), handle = _u[0], sourceType = _u[1];
                if (!currentHandles.has(handle) && ((_p = this.doc.sourceTextSnapshot) === null || _p === void 0 ? void 0 : _p.has(handle))) {
                    patches.push({ mode: 'delete-entity-by-handle', handle: handle, expectedType: sourceType });
                }
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (sourceTypes_1_1 && !sourceTypes_1_1.done && (_c = sourceTypes_1.return)) _c.call(sourceTypes_1);
            }
            finally { if (e_4) throw e_4.error; }
        }
        return patches;
    };
    AcApWebCadAdapter.prototype.collectSourceTextTypes = function (baseDxf) {
        var _a, _b, _c;
        var source;
        if (typeof baseDxf === 'string') {
            source = baseDxf;
        }
        else {
            var chunks = [];
            var chunkSize = 0x8000;
            for (var index = 0; index < baseDxf.length; index += chunkSize) {
                chunks.push(String.fromCharCode.apply(String, __spreadArray([], __read(baseDxf.subarray(index, index + chunkSize)), false)));
            }
            source = chunks.join('');
        }
        var lines = source.replace(/^\uFEFF/, '').split(/\r?\n/);
        var result = new Map();
        for (var index = 0; index < lines.length - 1; index += 2) {
            if (((_a = lines[index]) === null || _a === void 0 ? void 0 : _a.trim()) !== '0')
                continue;
            var type = (_b = lines[index + 1]) === null || _b === void 0 ? void 0 : _b.trim().toUpperCase();
            if (type !== 'TEXT' && type !== 'MTEXT')
                continue;
            var recordEnd = this.findDxfNextRecordStart(lines, index + 2, lines.length);
            var handle = (_c = this.findDxfPairValue(lines, index + 2, recordEnd, '5')) === null || _c === void 0 ? void 0 : _c.trim().toUpperCase();
            if (handle)
                result.set(handle, type);
            index = recordEnd - 2;
        }
        return result;
    };
    AcApWebCadAdapter.prototype.append = function (entity) {
        this.modelSpace.appendEntity(entity);
    };
    AcApWebCadAdapter.prototype.resolveEntities = function (entitiesOrIds) {
        var _this = this;
        return entitiesOrIds
            .map(function (item) {
            if (item instanceof AcDbEntity)
                return item;
            return _this.database.tables.blockTable.getEntityById(item);
        })
            .filter(function (entity) { return !!entity; });
    };
    AcApWebCadAdapter.prototype.getEntityId = function (entityOrId) {
        if (entityOrId instanceof AcDbEntity) {
            return entityOrId.objectId;
        }
        return entityOrId;
    };
    AcApWebCadAdapter.prototype.toPoint3d = function (point) {
        var _a, _b, _c;
        if (Array.isArray(point)) {
            return new AcGePoint3d(Number((_a = point[0]) !== null && _a !== void 0 ? _a : 0), Number((_b = point[1]) !== null && _b !== void 0 ? _b : 0), Number((_c = point[2]) !== null && _c !== void 0 ? _c : 0));
        }
        return new AcGePoint3d(point);
    };
    AcApWebCadAdapter.prototype.createScaleMatrix = function (base, scale) {
        var toOrigin = new AcGeMatrix3d().makeTranslation(-base.x, -base.y, -base.z);
        var fromOrigin = new AcGeMatrix3d().makeTranslation(base.x, base.y, base.z);
        var scaling = new AcGeMatrix3d();
        var values = [
            scale, 0, 0, 0,
            0, scale, 0, 0,
            0, 0, scale, 0,
            0, 0, 0, 1
        ];
        this.setAny(scaling, ['entry', 'entries', 'elements', 'values'], values);
        var maybeSetEntry = scaling;
        if (typeof maybeSetEntry.setEntry === 'function') {
            for (var row = 0; row < 4; row++) {
                for (var col = 0; col < 4; col++) {
                    maybeSetEntry.setEntry(row, col, values[row * 4 + col]);
                }
            }
        }
        var maybeMultiply = scaling;
        if (typeof maybeMultiply.premultiply === 'function' && typeof maybeMultiply.multiply === 'function') {
            scaling.premultiply(toOrigin);
            scaling.multiply(fromOrigin);
        }
        return scaling;
    };
    AcApWebCadAdapter.prototype.applyDisplayOptions = function (entity, options) {
        if (options.layer)
            entity.layer = options.layer;
        if (options.color !== undefined)
            this.setAny(entity, ['color'], options.color);
        if (options.lineType !== undefined)
            entity.lineType = options.lineType;
        if (options.lineWeight !== undefined)
            entity.lineWeight = options.lineWeight;
        if (options.linetypeScale !== undefined)
            entity.linetypeScale = options.linetypeScale;
        if (options.transparency !== undefined)
            this.setAny(entity, ['transparency'], options.transparency);
    };
    AcApWebCadAdapter.prototype.applyTextAlignment = function (entity, align) {
        if (!align)
            return;
        // AcDbText's imported/default mode is not guaranteed to be left aligned.
        // Set the DXF horizontal mode explicitly so a left-cell insertion point is
        // not later interpreted as the centre point by the DWG/PDF export path.
        var horizontalMode = align === 'left' ? 0 : align === 'center' ? 1 : 2;
        this.setAny(entity, ['horizontalMode', 'alignment'], horizontalMode);
    };
    AcApWebCadAdapter.prototype.getAny = function (target, keys) {
        var e_5, _a;
        var record = target;
        try {
            for (var keys_1 = __values(keys), keys_1_1 = keys_1.next(); !keys_1_1.done; keys_1_1 = keys_1.next()) {
                var key = keys_1_1.value;
                if (key in record)
                    return record[key];
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (keys_1_1 && !keys_1_1.done && (_a = keys_1.return)) _a.call(keys_1);
            }
            finally { if (e_5) throw e_5.error; }
        }
        return undefined;
    };
    AcApWebCadAdapter.prototype.setAny = function (target, keys, value) {
        var e_6, _a;
        var record = target;
        try {
            for (var keys_2 = __values(keys), keys_2_1 = keys_2.next(); !keys_2_1.done; keys_2_1 = keys_2.next()) {
                var key = keys_2_1.value;
                if (key in record) {
                    record[key] = value;
                    return true;
                }
            }
        }
        catch (e_6_1) { e_6 = { error: e_6_1 }; }
        finally {
            try {
                if (keys_2_1 && !keys_2_1.done && (_a = keys_2.return)) _a.call(keys_2);
            }
            finally { if (e_6) throw e_6.error; }
        }
        record[keys[0]] = value;
        return true;
    };
    return AcApWebCadAdapter;
}());
export { AcApWebCadAdapter };
//# sourceMappingURL=AcApWebCadAdapter.js.map