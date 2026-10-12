import type {
  AcDbAttributeDefinition,
  AcDbBlockTableRecord,
  AcDbDatabase
} from '@mlightcad/data-model'

const configured = new WeakSet<object>()

/**
 * Compatibility for data-model 1.12.5: its block cache also draws variable
 * ATTDEF defaults, on top of the INSERT's actual ATTRIB values. Definitions
 * are templates, not a second visible value. Constant definitions still draw.
 * Install a per-object drawing guard, never edit visibility/flags/text or DXF.
 */
export function acapConfigureBlockAttributeDisplay(
  database: AcDbDatabase,
  rootBlock?: AcDbBlockTableRecord
): number {
  let count = 0
  const pending = rootBlock
    ? [rootBlock]
    : [...database.tables.blockTable.newIterator()]
  const visited = new Set<AcDbBlockTableRecord>()
  while (pending.length) {
    const block = pending.pop()!
    if (visited.has(block)) continue
    visited.add(block)
    if (block.isModelSapce || block.isPaperSapce) continue
    for (const entity of block.newIterator()) {
      const nested = (
        entity as unknown as { blockTableRecord?: AcDbBlockTableRecord }
      ).blockTableRecord
      if (nested) pending.push(nested)
      if (entity.dxfTypeName !== 'ATTDEF' || configured.has(entity)) continue
      const definition = entity as AcDbAttributeDefinition
      const originalDraw = definition.subWorldDraw
      definition.subWorldDraw = function (renderer, delay) {
        const owner = this.database?.tables.blockTable.getIdAt(this.ownerId)
        const isLoose = owner?.isModelSapce || owner?.isPaperSapce
        if (!isLoose && !this.isConst) return undefined
        return originalDraw.call(this, renderer, delay)
      }
      configured.add(entity)
      count++
    }
  }
  return count
}
