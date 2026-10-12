import { AcDbBlockTableRecord, AcDbDatabase, AcDbMText, AcDbTable } from '@mlightcad/data-model'
import { AcApEntityService } from '../src/service/AcApEntityService'
import { AcApWebCadOperationRunner } from '../src/service/AcApWebCadOperationRunner'

function fixture() {
  const database = new AcDbDatabase()
  const block = new AcDbBlockTableRecord({ name: '*TEST_CLEAN_HEADER' })
  database.tables.blockTable.add(block)
  const labels = ['冷却液', '装备规格或编号', '装备名称'].map((contents, i) => {
    const text = new AcDbMText(); text.contents = contents
    text.height = [3, 2, 3][i]; text.width = [9.27, 15.03, 12.34][i]; text.attachmentPoint = 5
    block.appendEntity(text); return text
  })
  const table = new AcDbTable(block.name, 4, 22)
  table.setUniformRowHeight(6); table.setUniformColumnWidth(15)
  database.tables.blockTable.modelSpace.appendEntity(table)
  const runner = new AcApWebCadOperationRunner({ database, entityService: new AcApEntityService(database) } as never)
  const plan = { template_dwg: 'example/清洗_子模版.dwg', slot_mode: 'slot_first',
    slot_template_kind: 'process_cleaning', chart_type: 'process',
    operations: [{ field: 'coolant', value: 'LQY12C001-1#' }] }
  return { database, table, labels, runner, plan }
}

test.each([1, 2])('cleaning page %i fits coolant while preserving original labels', page => {
  const f = fixture()
  const original = f.labels.map(t => [t.contents, t.width, t.styleName, t.color.colorIndex])
  const result = f.runner.run({ ...f.plan, page_index: page } as never)
  expect(result.missed).toBe(0)
  expect(f.labels.map(t => t.height)).toEqual([3, 2, 3])
  expect(f.labels.map(t => [t.contents, t.width, t.styleName, t.color.colorIndex])).toEqual(original)
  expect(result.textPatches.filter(p => p.mode === 'audited-text-layout')).toHaveLength(0)
  expect(result.textPatches.find(p => p.mode === 'append-text' && p.value === 'LQY12C001-1#')).toMatchObject({height: 2})
})

test.each(['other_template', 'other_kind', 'wrong_geometry', 'missing_label'])('does not generalize to %s', mode => {
  const f = fixture()
  if (mode === 'other_template') f.plan.template_dwg = '工序图表v2.dwg'
  if (mode === 'other_kind') f.plan.slot_template_kind = 'process'
  if (mode === 'wrong_geometry') f.labels[0].width = 30
  if (mode === 'missing_label') f.labels[2].contents = '另一标题'
  const result = f.runner.run(f.plan)
  expect(f.labels.map(t => t.height)).toEqual([3, 2, 3])
  expect(result.textPatches.filter(p => p.mode === 'audited-text-layout')).toHaveLength(0)
})

test('runner reuse resets cleaning scope', () => {
  const f = fixture(); f.runner.run(f.plan)
  const result = f.runner.run({ chart_type: 'process', operations: [{field:'coolant',value:'OTHER'}] })
  expect(result.reports.some(r => r.includes('[WEB_CLEANING_HEADER_LAYOUT]'))).toBe(false)
})
