import {
  AcDbCircle,
  AcDbEntity,
  AcDbLine,
  AcDbMText,
  AcDbText,
  AcGeMatrix3d,
  AcGePoint3d,
  AcGePoint3dLike
} from '@mlightcad/data-model'
import type { AcApDocument } from '../app/AcApDocument'
import { acapPatchObjectGroups } from '../util/AcApDxfObjectGroups'
import { patchSharedBlocks } from '../util/AcApDxfSharedBlocks'
import { AcApEntityService } from './AcApEntityService'
import {
  ACAP_AUTOCAD_2010_DXF_VERSION,
  acapNormalizeDxfForAutoCad2010
} from '../util/AcApDxfExportCompat'
import {
  acapPatchDxfEntityBytes,
  acapPatchDxfEntityRecords,
  acapPatchDxfText,
  acapPatchDxfBytes,
  type AcApDxfEntityPatch,
  type AcApDxfTextPatch
} from '../util/AcApDxfIncrementalPatcher'
export type AcApWebCadEntityId = unknown
export interface AcApWebCadDisplayOptions {
  layer?: string
  color?: unknown
  lineType?: string
  lineWeight?: number
  linetypeScale?: number
  transparency?: unknown
}
export interface AcApWebCadTextOptions extends AcApWebCadDisplayOptions {
  rotation?: number
  styleName?: string
  align?: 'left' | 'center' | 'right'
}
export interface AcApWebCadMTextOptions extends AcApWebCadDisplayOptions {
  height?: number
  styleName?: string
  attachmentPoint?: number
  lineSpacingFactor?: number
}
export interface AcApWebCadCopyOptions {
  append?: boolean
}
export interface AcApWebCadAdapterOptions {
  refreshView?: boolean
}
/**
 * AutoCAD COM-like adapter for browser CAD database mutations.
 *
 * This service gives migration code a stable API shaped after the old COM calls
 * (`AddLine`, `AddCircle`, `AddText`, `Move`, `ScaleEntity`, `CopyObjects`) while
 * the implementation writes to cad-viewer's in-memory `AcDbDatabase`.
 */
export class AcApWebCadAdapter {
  private readonly doc: AcApDocument
  private readonly entityService: AcApEntityService
  constructor(doc: AcApDocument, _options: AcApWebCadAdapterOptions = {}) {
    void _options
    this.doc = doc
    this.entityService = doc.entityService
  }
  get database() {
    return this.doc.database
  }
  get modelSpace() {
    return this.database.tables.blockTable.modelSpace
  }
  addLine(
    start: AcGePoint3dLike | number[],
    end: AcGePoint3dLike | number[],
    options: AcApWebCadDisplayOptions = {}
  ): AcDbLine {
    const entity = new AcDbLine(this.toPoint3d(start), this.toPoint3d(end))
    this.applyDisplayOptions(entity, options)
    this.append(entity)
    return entity
  }
  addCircle(
    center: AcGePoint3dLike | number[],
    radius: number,
    options: AcApWebCadDisplayOptions = {}
  ): AcDbCircle {
    const entity = new AcDbCircle(this.toPoint3d(center), radius)
    this.applyDisplayOptions(entity, options)
    this.append(entity)
    return entity
  }
  addText(
    text: string,
    position: AcGePoint3dLike | number[],
    height: number,
    options: AcApWebCadTextOptions = {}
  ): AcDbText {
    const entity = new AcDbText()
    this.setAny(entity, ['position', 'position3d', 'location', 'insertionPoint'], this.toPoint3d(position))
    this.setAny(entity, ['textString', 'text', 'contents'], String(text ?? ''))
    this.setAny(entity, ['height', 'textHeight'], height)
    if (options.rotation !== undefined) {
      this.setAny(entity, ['rotation', 'rotationAngle'], options.rotation)
    }
    if (options.styleName) {
      this.setAny(entity, ['styleName', 'textStyleName'], options.styleName)
    }
    this.applyTextAlignment(entity, options.align)
    this.applyDisplayOptions(entity, options)
    this.append(entity)
    return entity
  }
  addMText(
    text: string,
    position: AcGePoint3dLike | number[],
    width: number,
    options: AcApWebCadMTextOptions = {}
  ): AcDbMText {
    const entity = new AcDbMText()
    entity.location = this.toPoint3d(position)
    entity.contents = String(text ?? '')
    entity.width = width
    if (options.styleName) entity.styleName = options.styleName
    if (options.height !== undefined) {
      this.setAny(entity, ['height', 'textHeight'], options.height)
    }
    if (options.attachmentPoint !== undefined) {
      entity.attachmentPoint = options.attachmentPoint
    }
    if (options.lineSpacingFactor !== undefined) {
      entity.lineSpacingFactor = options.lineSpacingFactor
    }
    this.applyDisplayOptions(entity, options)
    this.append(entity)
    return entity
  }
  move(
    entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>,
    from: AcGePoint3dLike | number[],
    to: AcGePoint3dLike | number[]
  ): number {
    const fromPoint = this.toPoint3d(from)
    const toPoint = this.toPoint3d(to)
    return this.translate(entitiesOrIds, {
      x: toPoint.x - fromPoint.x,
      y: toPoint.y - fromPoint.y,
      z: toPoint.z - fromPoint.z
    })
  }
  translate(
    entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>,
    displacement: AcGePoint3dLike | number[]
  ): number {
    return this.entityService.translateEntities(
      this.resolveEntities(entitiesOrIds),
      this.toPoint3d(displacement)
    )
  }
  scale(
    entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>,
    base: AcGePoint3dLike | number[],
    scale: number
  ): number {
    if (!Number.isFinite(scale) || scale <= 0) return 0
    const basePoint = this.toPoint3d(base)
    const matrix = this.createScaleMatrix(basePoint, scale)
    return this.entityService.transformEntities(
      this.resolveEntities(entitiesOrIds),
      matrix
    )
  }
  copy(
    entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>,
    from: AcGePoint3dLike | number[],
    to: AcGePoint3dLike | number[],
    options: AcApWebCadCopyOptions = {}
  ): AcDbEntity[] {
    const fromPoint = this.toPoint3d(from)
    const toPoint = this.toPoint3d(to)
    const matrix = new AcGeMatrix3d().makeTranslation(
      toPoint.x - fromPoint.x,
      toPoint.y - fromPoint.y,
      toPoint.z - fromPoint.z
    )
    return this.entityService.cloneAndTransform(
      this.resolveEntities(entitiesOrIds),
      matrix,
      { append: options.append ?? true }
    )
  }
  erase(entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>): number {
    const ids = entitiesOrIds
      .map(item => this.getEntityId(item))
      .filter((id): id is AcApWebCadEntityId => id !== undefined)
    return this.entityService.eraseEntities(ids as never[])
  }
  setLayer(entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>, layer: string): number {
    let count = 0
    for (const entity of this.resolveEntities(entitiesOrIds)) {
      const opened = this.database.openEntityForWrite(entity)
      if (!opened) continue
      opened.layer = layer
      count++
    }
    return count
  }
  exportDxf(version: string | number = ACAP_AUTOCAD_2010_DXF_VERSION): string | Uint8Array {
    return acapNormalizeDxfForAutoCad2010(
      this.database.dxfOut(undefined, 6, version),
      { preserveAcadTables: false }
    )
  }
  exportPatchedDxf(baseDxf: string | Uint8Array, patches: AcApDxfTextPatch[] = []): string | Uint8Array {
    // COM SaveAs DXF is already AutoCAD-compatible. Keep its original
    // code-page, proxy data, and table metadata intact; only apply the
    // targeted incremental patches.
    return baseDxf instanceof Uint8Array
      ? acapPatchDxfBytes(baseDxf, patches)
      : acapPatchDxfText(baseDxf, patches)
  }
  exportIncrementalFromSource(baseDxf: string | Uint8Array): string | Uint8Array {
    const textPatches = this.collectTextPatchesFromMemory(baseDxf)
    const entityPatches = this.collectEntityRecordPatchesFromMemory()
    if (baseDxf instanceof Uint8Array) {
      const textPatched = acapPatchDxfBytes(baseDxf, textPatches)
      return this.patchObjectGroups(acapPatchDxfEntityBytes(textPatched, entityPatches))
    }
    const textPatched = acapPatchDxfText(baseDxf, textPatches)
    return this.patchObjectGroups(acapPatchDxfEntityRecords(textPatched, entityPatches))
  }
  private patchObjectGroups(base: string | Uint8Array): string | Uint8Array {
    return patchSharedBlocks(this.patchLegacyObjectGroups(base), this.database)
  }
  private patchLegacyObjectGroups(base: string | Uint8Array): string | Uint8Array {
    const editor = this.doc.objectGroups
    if (!editor || !editor.editedHandles.size) return base
    return acapPatchObjectGroups(base, String(this.database.dxfOut(undefined, 6, ACAP_AUTOCAD_2010_DXF_VERSION)),
      editor.entries().map(([name, group]) => ({ name, ids: [...group.entityIds] })), editor.editedHandles)
  }
  private collectEntityRecordPatchesFromMemory(): AcApDxfEntityPatch[] {
    const handles = new Set(
      [...(this.doc.dirtyEntityHandles ?? [])].map(value => String(value).trim().toUpperCase()).filter(Boolean)
    )
    if (!handles.size) return []

    const fullDxf = String(this.database.dxfOut(undefined, 6, ACAP_AUTOCAD_2010_DXF_VERSION))
    const lines = fullDxf.split(/\r?\n/)
    const patches: AcApDxfEntityPatch[] = []
    const structuralTypes = new Set(['SECTION', 'ENDSEC', 'TABLE', 'ENDTAB', 'BLOCK', 'ENDBLK', 'EOF'])
    const seen = new Set<string>()

    for (let i = lines.length - 2; i >= 0; i--) {
      if (lines[i]?.trim() !== '0') continue
      const recordType = lines[i + 1]?.trim().toUpperCase() ?? ''
      if (structuralTypes.has(recordType)) continue
      const recordEnd = this.findDxfNextRecordStart(lines, i + 2, lines.length)
      const handle = this.findDxfPairValue(lines, i + 2, recordEnd, '5')?.trim().toUpperCase()
      if (!handle || !handles.has(handle) || seen.has(handle)) continue
      seen.add(handle)
      const coordinateCodes = new Set(['10', '20', '30', '11', '21', '31'])
      const coordinates: string[] = []
      for (let j = i + 2; j < recordEnd - 1; j += 2) {
        if (coordinateCodes.has(lines[j]?.trim())) {
          coordinates.push(lines[j + 1] ?? '')
        }
      }
      patches.push({ mode: 'update-coordinates-by-handle', handle, coordinates })
      if (seen.size >= handles.size) break
    }

    return patches
  }

  private findDxfNextRecordStart(lines: string[], start: number, end: number): number {
    for (let i = start; i < end - 1; i += 2) {
      if (lines[i]?.trim() === '0') return i
    }
    return end
  }

  private findDxfPairValue(lines: string[], start: number, end: number, code: string): string | undefined {
    for (let i = start; i < end - 1; i += 2) {
      if (lines[i]?.trim() === code) return lines[i + 1]
    }
    return undefined
  }

  private collectTextPatchesFromMemory(baseDxf: string | Uint8Array): AcApDxfTextPatch[] {
    const patches: AcApDxfTextPatch[] = []
    const sourceTypes = this.collectSourceTextTypes(baseDxf)
    const currentHandles = new Set<string>()
    for (const blockRecord of this.database.tables.blockTable.newIterator()) {
      for (const entity of blockRecord.newIterator()) {
        const entityType = String(this.getAny(entity, ['dxfTypeName']) ?? '').trim().toUpperCase()
        if (entityType !== 'TEXT' && entityType !== 'MTEXT') continue
        const handle = String(
          this.getAny(entity, ['objectId', 'id', 'handle', 'Handle']) ?? ''
        ).trim().toUpperCase()
        const textValue = entityType === 'MTEXT'
          ? this.getAny(entity, ['contents'])
          : this.getAny(entity, ['textString', 'TextString'])
        if (typeof textValue !== 'string') continue
        if (!handle || currentHandles.has(handle)) continue
        currentHandles.add(handle)
        // A shared definition is exported atomically by patchSharedBlocks.
        if (blockRecord.name.startsWith('WEBCAD_BLOCK_')) continue

        const sourceType = sourceTypes.get(handle)
        if (sourceType === entityType) {
          const original = this.doc.sourceTextSnapshot?.get(handle)
          if (original && original.type === entityType && original.text === textValue &&
              (entityType !== 'MTEXT' || (original.width === (Number(this.getAny(entity, ['width'])) || 0) &&
                (original.lineSpacingFactor ?? 1) === Number(this.getAny(entity, ['lineSpacingFactor']))))) {
            continue
          }
          patches.push({
            mode: 'replace-by-handle',
            handle,
            value: textValue,
            ...(entityType === 'MTEXT' && original?.lineSpacingFactor !== undefined &&
                original.lineSpacingFactor !== Number(this.getAny(entity, ['lineSpacingFactor']))
              ? { lineSpacingFactor: Number(this.getAny(entity, ['lineSpacingFactor'])) }
              : {}),
            ...(entityType === 'MTEXT' && Number(this.getAny(entity, ['width'])) > 0
              ? { width: Number(this.getAny(entity, ['width'])) }
              : {})
          })
          continue
        }

        if (sourceType) {
          patches.push({ mode: 'delete-entity-by-handle', handle, expectedType: sourceType })
        }
        // An empty newly-created text object has no visible or useful payload.
        // Existing text objects with empty contents are handled above so clearing
        // a cell/label is still persisted rather than silently ignored.
        if (!textValue) continue
        const position = entityType === 'MTEXT'
          ? this.getAny(entity, ['location', 'position', 'insertionPoint'])
          : this.getAny(entity, ['position', 'location', 'insertionPoint'])
        const point = position as { x?: number; y?: number; z?: number } | undefined
        const blockName = String(this.getAny(blockRecord, ['name']) ?? '').trim()
        const normalizedBlockName = blockName.toUpperCase()
        const isModelSpace = blockRecord === this.modelSpace || normalizedBlockName === '*MODEL_SPACE'
        patches.push({
          mode: 'append-text',
          handle,
          value: textValue,
          entityType,
          position: {
            x: Number(point?.x ?? 0),
            y: Number(point?.y ?? 0),
            z: Number(point?.z ?? 0)
          },
          height: Number(this.getAny(entity, ['height', 'textHeight'])) || undefined,
          layer: String(this.getAny(entity, ['layer']) ?? '0'),
          ...(entityType === 'MTEXT'
            ? {
                width: Number(this.getAny(entity, ['width'])) || undefined,
                lineSpacingFactor: Number(this.getAny(entity, ['lineSpacingFactor'])) || undefined,
                attachmentPoint: Number(this.getAny(entity, ['attachmentPoint'])) || undefined
              }
            : {
                widthFactor: Number(this.getAny(entity, ['widthFactor'])) || undefined
              }),
          ...(!isModelSpace && blockName
            ? {
                blockName,
                blockHandle: String(
                  this.getAny(blockRecord, ['objectId', 'id', 'handle', 'Handle']) ?? ''
                ).trim().toUpperCase() || undefined
              }
            : {})
        })
      }
    }
    for (const [handle, sourceType] of sourceTypes) {
      if (!currentHandles.has(handle) && this.doc.sourceTextSnapshot?.has(handle)) {
        patches.push({ mode: 'delete-entity-by-handle', handle, expectedType: sourceType })
      }
    }
    return patches
  }

  private collectSourceTextTypes(baseDxf: string | Uint8Array): Map<string, 'TEXT' | 'MTEXT'> {
    let source: string
    if (typeof baseDxf === 'string') {
      source = baseDxf
    } else {
      const chunks: string[] = []
      const chunkSize = 0x8000
      for (let index = 0; index < baseDxf.length; index += chunkSize) {
        chunks.push(String.fromCharCode(...baseDxf.subarray(index, index + chunkSize)))
      }
      source = chunks.join('')
    }
    const lines = source.replace(/^\uFEFF/, '').split(/\r?\n/)
    const result = new Map<string, 'TEXT' | 'MTEXT'>()
    for (let index = 0; index < lines.length - 1; index += 2) {
      if (lines[index]?.trim() !== '0') continue
      const type = lines[index + 1]?.trim().toUpperCase()
      if (type !== 'TEXT' && type !== 'MTEXT') continue
      const recordEnd = this.findDxfNextRecordStart(lines, index + 2, lines.length)
      const handle = this.findDxfPairValue(lines, index + 2, recordEnd, '5')?.trim().toUpperCase()
      if (handle) result.set(handle, type)
      index = recordEnd - 2
    }
    return result
  }
  private append(entity: AcDbEntity): void {
    this.modelSpace.appendEntity(entity)
  }

  private resolveEntities(
    entitiesOrIds: Array<AcDbEntity | AcApWebCadEntityId>
  ): AcDbEntity[] {
    return entitiesOrIds
      .map(item => {
        if (item instanceof AcDbEntity) return item
        return this.database.tables.blockTable.getEntityById(item as never)
      })
      .filter((entity): entity is AcDbEntity => !!entity)
  }
  private getEntityId(entityOrId: AcDbEntity | AcApWebCadEntityId) {
    if (entityOrId instanceof AcDbEntity) {
      return (entityOrId as AcDbEntity & { objectId?: AcApWebCadEntityId }).objectId
    }
    return entityOrId
  }
  private toPoint3d(point: AcGePoint3dLike | number[]): AcGePoint3d {
    if (Array.isArray(point)) {
      return new AcGePoint3d(
        Number(point[0] ?? 0),
        Number(point[1] ?? 0),
        Number(point[2] ?? 0)
      )
    }
    return new AcGePoint3d(point)
  }
  private createScaleMatrix(base: AcGePoint3d, scale: number): AcGeMatrix3d {
    const toOrigin = new AcGeMatrix3d().makeTranslation(-base.x, -base.y, -base.z)
    const fromOrigin = new AcGeMatrix3d().makeTranslation(base.x, base.y, base.z)
    const scaling = new AcGeMatrix3d()
    const values = [
      scale, 0, 0, 0,
      0, scale, 0, 0,
      0, 0, scale, 0,
      0, 0, 0, 1
    ]
    this.setAny(scaling, ['entry', 'entries', 'elements', 'values'], values)
    const maybeSetEntry = scaling as unknown as { setEntry?: (row: number, col: number, value: number) => void }
    if (typeof maybeSetEntry.setEntry === 'function') {
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          maybeSetEntry.setEntry(row, col, values[row * 4 + col])
        }
      }
    }
    const maybeMultiply = scaling as unknown as {
      premultiply?: (matrix: AcGeMatrix3d) => AcGeMatrix3d
      multiply?: (matrix: AcGeMatrix3d) => AcGeMatrix3d
    }
    if (typeof maybeMultiply.premultiply === 'function' && typeof maybeMultiply.multiply === 'function') {
      scaling.premultiply(toOrigin)
      scaling.multiply(fromOrigin)
    }
    return scaling
  }
  private applyDisplayOptions(entity: AcDbEntity, options: AcApWebCadDisplayOptions): void {
    if (options.layer) entity.layer = options.layer
    if (options.color !== undefined) this.setAny(entity, ['color'], options.color)
    if (options.lineType !== undefined) entity.lineType = options.lineType
    if (options.lineWeight !== undefined) entity.lineWeight = options.lineWeight
    if (options.linetypeScale !== undefined) entity.linetypeScale = options.linetypeScale
    if (options.transparency !== undefined) this.setAny(entity, ['transparency'], options.transparency)
  }
  private applyTextAlignment(entity: AcDbText, align?: 'left' | 'center' | 'right'): void {
    if (!align) return
    // AcDbText's imported/default mode is not guaranteed to be left aligned.
    // Set the DXF horizontal mode explicitly so a left-cell insertion point is
    // not later interpreted as the centre point by the DWG/PDF export path.
    const horizontalMode = align === 'left' ? 0 : align === 'center' ? 1 : 2
    this.setAny(entity, ['horizontalMode', 'alignment'], horizontalMode)
  }
  private getAny(target: unknown, keys: string[]): unknown {
    const record = target as Record<string, unknown>
    for (const key of keys) {
      if (key in record) return record[key]
    }
    return undefined
  }
  private setAny(target: unknown, keys: string[], value: unknown): boolean {
    const record = target as Record<string, unknown>
    for (const key of keys) {
      if (key in record) {
        record[key] = value
        return true
      }
    }
    record[keys[0]] = value
    return true
  }
}
