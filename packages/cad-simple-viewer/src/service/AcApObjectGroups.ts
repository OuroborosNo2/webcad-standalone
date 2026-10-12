import { AcDbBlockReference, AcDbDatabase, AcDbEntity, AcDbGroup, AcGeMatrix3d, AcGePoint3dLike } from '@mlightcad/data-model'

export const WEBCAD_GROUP_PREFIX = 'WEBCAD_GROUP_'
const supported = new Set(['LINE', 'CIRCLE', 'ARC', 'LWPOLYLINE', 'TEXT', 'MTEXT', 'INSERT'])

/** Native, independent object groups, not shared block definitions. */
export class AcApObjectGroups {
  singleSelection = false
  /** Retained through undo: export resolves current database state, never replays operations. */
  readonly editedHandles = new Set<string>()
  constructor(readonly db: AcDbDatabase, source?: string) {
    // Some proxy/dictionary records are not imported. Reserve their handles too.
    if (source) {
      const lines = source.split(/\r?\n/)
      for (let i = 0; i + 1 < lines.length; i += 2) {
        if (['5', '105'].includes(lines[i].trim()) && /^[0-9a-f]+$/i.test(lines[i + 1].trim())) db.updateMaxHandle(lines[i + 1].trim())
      }
    }
    this.entries().forEach(([, group]) => group.entityIds.forEach(id => this.editedHandles.add(id)))
  }

  entries() {
    return [...this.db.objects.group.entries()].filter(([name]) => name.startsWith(WEBCAD_GROUP_PREFIX))
  }

  expand(ids: string[]): string[] {
    if (this.singleSelection) return ids
    const result = new Set(ids)
    for (const [, group] of this.entries()) {
      if (group.selectable && group.entityIds.some(id => result.has(id))) {
        for (const id of group.entityIds) if (this.db.tables.blockTable.getEntityById(id)) result.add(id)
      }
    }
    return [...result]
  }

  validate(ids: string[]): AcDbEntity[] {
    const entities = [...new Set(ids)].map(id => this.db.tables.blockTable.getEntityById(id))
    const model = this.db.tables.blockTable.modelSpace
    for (const entity of entities) {
      if (!entity || entity.ownerId !== model.objectId) throw new Error('仅支持当前模型空间的顶层对象。')
      if (!supported.has(entity.dxfTypeName)) throw new Error(`暂不支持 ${entity.dxfTypeName} 分组写回；未修改任何对象。`)
      if (this.db.tables.layerTable.getAt(entity.layer)?.isLocked) throw new Error('选中对象包含锁定图层，请先解锁。')
      if (entity instanceof AcDbBlockReference && [...entity.attributeIterator()].length) {
        throw new Error('带属性的块引用暂不支持整体复制，请先取消选择该对象。')
      }
    }
    return entities as AcDbEntity[]
  }

  create(ids: string[]): string {
    const entities = this.validate(ids)
    if (entities.length < 2) throw new Error('请先选择至少两个对象，再建立分组。')
    if (this.entries().some(([, group]) => group.entityIds.some(id => ids.includes(id)))) {
      throw new Error('对象已属于一个分组，请先解除原分组。')
    }
    let index = 1
    while (this.db.objects.group.has(WEBCAD_GROUP_PREFIX + index)) index++
    const name = WEBCAD_GROUP_PREFIX + index
    const group = new AcDbGroup()
    group.name = name
    group.selectable = true
    group.unnamed = false
    group.entityIds = entities.map(entity => entity.objectId)
    this.db.objects.group.setAt(name, group)
    entities.forEach(entity => this.editedHandles.add(entity.objectId))
    return name
  }

  ungroup(ids: string[]): number {
    const entries = this.entries().filter(([, group]) => group.entityIds.some(id => ids.includes(id)))
    entries.forEach(([name]) => this.db.objects.group.remove(name))
    return entries.length
  }

  translate(ids: string[], delta: AcGePoint3dLike, copy: boolean): string[] {
    const entities = this.validate(ids)
    const matrix = new AcGeMatrix3d().makeTranslation(delta.x, delta.y, delta.z ?? 0)
    if (![delta.x, delta.y, delta.z ?? 0].every(Number.isFinite)) throw new Error('位移必须是有效数字。')
    if (!copy) {
      entities.forEach(entity => {
        this.db.openEntityForWrite(entity)!.transformBy(matrix)
        this.editedHandles.add(entity.objectId)
      })
      return ids
    }
    const copies = entities.map(entity => entity.clone())
    if (copies.some(entity => !entity)) throw new Error('对象无法完整复制，已取消。')
    copies.forEach(entity => entity.transformBy(matrix))
    this.db.tables.blockTable.modelSpace.appendEntity(copies)
    const mapping = new Map(entities.map((entity, index) => [entity.objectId, copies[index].objectId]))
    for (const [, group] of this.entries()) {
      if (group.entityIds.every(id => mapping.has(id))) this.create(group.entityIds.map(id => mapping.get(id)!))
    }
    copies.forEach(entity => this.editedHandles.add(entity.objectId))
    return copies.map(entity => entity.objectId)
  }
}
