import { AcDbDatabase, AcDbFileType, AcDbGroup, AcDbLine, AcDbCircle, AcDbText, AcGePoint3d, AcGePoint2d,
  AcDbArc, AcDbPolyline, AcDbMText, AcDbBlockReference, AcDbBlockTableRecord, AcDbTable } from '@mlightcad/data-model'
import { AcApObjectGroups, WEBCAD_GROUP_PREFIX } from '../src/service/AcApObjectGroups'
import { AcApWebCadAdapter } from '../src/service/AcApWebCadAdapter'
import { acapPatchObjectGroups } from '../src/util/AcApDxfObjectGroups'
import { mkdirSync, writeFileSync } from 'fs'
import { join } from 'path'

function setup() {
  const db = new AcDbDatabase()
  const a = new AcDbLine(new AcGePoint3d(0, 0, 0), new AcGePoint3d(20, 0, 0))
  const b = new AcDbCircle(new AcGePoint3d(10, 10, 0), 3)
  const text = new AcDbText(); text.textString = '分组测试'; text.height = 2
  db.tables.blockTable.modelSpace.appendEntity([a, b, text])
  let groups = new AcApObjectGroups(db)
  const doc = { database: db, objectGroups: groups, sourceTextSnapshot: new Map([[text.objectId, { type: 'TEXT', text: text.textString, width: 0 }]]) }
  const adapter = new AcApWebCadAdapter(doc as never)
  const source = String(adapter.exportDxf())
  groups = new AcApObjectGroups(db, source)
  doc.objectGroups = groups
  const edit = (fn: () => void) => {
    const tx = db.transactionManager
    tx.startUndoMark('group test'); tx.startTransaction()
    try { fn(); tx.commitTransaction(); tx.endUndoMark() }
    catch (error) { tx.abortTransaction(); tx.cancelUndoMark(); throw error }
  }
  const save = () => String(adapter.exportIncrementalFromSource(source))
  return { db, groups, a, b, text, source, adapter, edit, save }
}

async function reopen(text: string) {
  const db = new AcDbDatabase()
  await db.read(new TextEncoder().encode(text).buffer, { readOnly: false }, AcDbFileType.DXF)
  return db
}

test('grouping, selection, single edit mode and ungrouping preserve entities', () => {
  const s = setup(); const ids = [s.a.objectId, s.b.objectId]
  s.edit(() => s.groups.create(ids))
  expect(s.groups.expand([ids[0]])).toEqual(ids)
  s.groups.singleSelection = true
  expect(s.groups.expand([ids[0]])).toEqual([ids[0]])
  s.edit(() => { expect(s.groups.ungroup([ids[0]])).toBe(1) })
  expect(s.groups.entries()).toHaveLength(0)
  expect([...s.db.tables.blockTable.modelSpace.newIterator()]).toHaveLength(3)
})

test('undoing first group is byte-identical to source and does not falsely dirty the document', () => {
  const s = setup()
  s.edit(() => s.groups.create([s.a.objectId,s.b.objectId]))
  s.db.transactionManager.undo()
  expect(s.save()).toBe(s.source)
})

test('group create, ungroup and copy participate in native undo/redo', () => {
  const s = setup(); const ids = [s.a.objectId, s.b.objectId]
  s.edit(() => s.groups.create(ids))
  expect(s.db.transactionManager.undo()).toBe(true)
  expect(s.groups.entries()).toHaveLength(0)
  expect(s.db.transactionManager.redo()).toBe(true)
  expect(s.groups.entries()).toHaveLength(1)
  s.edit(() => s.groups.translate(ids, { x: 30, y: 0, z: 0 }, true))
  expect(s.groups.entries()).toHaveLength(2)
  expect([...s.db.tables.blockTable.modelSpace.newIterator()]).toHaveLength(5)
  s.db.transactionManager.undo()
  expect(s.groups.entries()).toHaveLength(1)
  expect([...s.db.tables.blockTable.modelSpace.newIterator()]).toHaveLength(3)
  s.db.transactionManager.redo()
  expect(s.groups.entries()).toHaveLength(2)
})

test('native GROUP and copied geometry survive incremental save and DXF reopen', async () => {
  const s = setup(); const ids = [s.a.objectId, s.b.objectId]
  let copied: string[] = []
  s.edit(() => s.groups.create(ids))
  s.edit(() => { copied = s.groups.translate(ids, { x: 30, y: 5, z: 0 }, true) })
  const result = s.save()
  expect(result).toContain('GROUP')
  const db = await reopen(result)
  expect(new AcApObjectGroups(db).entries()).toHaveLength(2)
  const line = db.tables.blockTable.getEntityById(copied[0]) as AcDbLine
  expect(line.startPoint.x).toBeCloseTo(30)
  expect(line.startPoint.y).toBeCloseTo(5)
  expect((db.tables.blockTable.getEntityById(ids[0]) as AcDbLine).startPoint.x).toBe(0)
})

test('move, member text edit, delete and undo do not resurrect or drop group members on save', async () => {
  const s = setup(); const ids = [s.a.objectId, s.b.objectId, s.text.objectId]
  s.edit(() => s.groups.create(ids))
  s.edit(() => s.groups.translate(ids, { x: 4, y: 2, z: 0 }, false))
  s.edit(() => { (s.db.openEntityForWrite(s.text) as AcDbText).textString = '修改后的文字' })
  let db = await reopen(s.save())
  expect((db.tables.blockTable.getEntityById(ids[0]) as AcDbLine).startPoint.x).toBe(4)
  expect((db.tables.blockTable.getEntityById(ids[2]) as AcDbText).textString).toBe('修改后的文字')
  s.edit(() => { s.db.openEntityForWrite(s.b)!.erase() })
  db = await reopen(s.save())
  expect(db.tables.blockTable.getEntityById(ids[1])).toBeUndefined()
  expect(new AcApObjectGroups(db).entries()[0][1].entityIds).toHaveLength(2)
  s.db.transactionManager.undo()
  db = await reopen(s.save())
  expect(db.tables.blockTable.getEntityById(ids[1])).toBeDefined()
})

test('ungrouping persists across reopen without deleting geometry', async () => {
  const s = setup(); const ids = [s.a.objectId, s.b.objectId]
  s.edit(() => s.groups.create(ids))
  const source = s.save()
  const db = await reopen(source)
  const groups = new AcApObjectGroups(db)
  groups.ungroup(ids)
  const result = acapPatchObjectGroups(source, String(db.dxfOut()), [], groups.editedHandles)
  const again = await reopen(String(result))
  expect(new AcApObjectGroups(again).entries()).toHaveLength(0)
  expect([...again.tables.blockTable.modelSpace.newIterator()]).toHaveLength(3)
})

test('rejects fewer than two, overlapping groups and missing entities without partial writes', () => {
  const s = setup(); const ids = [s.a.objectId, s.b.objectId]
  expect(() => s.groups.create([ids[0]])).toThrow('至少两个')
  s.edit(() => s.groups.create(ids))
  expect(() => s.groups.create(ids)).toThrow('已属于')
  expect(() => s.groups.translate([ids[0], 'BAD'], {x:1,y:0,z:0}, true)).toThrow()
  expect([...s.db.tables.blockTable.modelSpace.newIterator()]).toHaveLength(3)
})

test('unrelated native groups and original byte payload remain preserved', () => {
  const s = setup()
  const external = new AcDbGroup(); external.name = 'EXTERNAL'; external.entityIds = [s.text.objectId]
  s.db.objects.group.setAt('EXTERNAL', external)
  const source = String(s.adapter.exportDxf()).replace('0\nEOF', '999\nKEEP_ME\n0\nEOF')
  s.edit(() => s.groups.create([s.a.objectId, s.b.objectId]))
  const bytes = new TextEncoder().encode(source)
  const out = s.adapter.exportIncrementalFromSource(bytes) as Uint8Array
  const result = new TextDecoder().decode(out)
  expect(result).toContain('EXTERNAL')
  expect(result).toContain(WEBCAD_GROUP_PREFIX)
  expect(result).toContain('KEEP_ME')
})

test('copy followed by undo exports no ghost geometry or group', async () => {
  const s = setup(); const ids = [s.a.objectId, s.b.objectId]
  s.edit(() => s.groups.create(ids))
  s.edit(() => s.groups.translate(ids, {x:30,y:0,z:0}, true))
  s.db.transactionManager.undo()
  const db = await reopen(s.save())
  expect([...db.tables.blockTable.modelSpace.newIterator()]).toHaveLength(3)
  expect(new AcApObjectGroups(db).entries()).toHaveLength(1)
})

test('copying all members including text creates independent editable groups', async () => {
  const s = setup(); const ids = [s.a.objectId, s.b.objectId, s.text.objectId]
  let copied: string[] = []
  s.edit(() => s.groups.create(ids))
  s.edit(() => { copied = s.groups.translate(ids, {x:40,y:0,z:0}, true) })
  s.edit(() => { (s.db.openEntityForWrite(copied[2]) as AcDbText).textString = '副本独立修改' })
  const db = await reopen(s.save())
  expect((db.tables.blockTable.getEntityById(copied[2]) as AcDbText).textString).toBe('副本独立修改')
  expect((db.tables.blockTable.getEntityById(ids[2]) as AcDbText).textString).toBe('分组测试')
  if (process.env.WEBCAD_GROUP_ARTIFACT_DIR) {
    const folder = process.env.WEBCAD_GROUP_ARTIFACT_DIR
    mkdirSync(folder, {recursive:true})
    writeFileSync(join(folder, 'fixture-before.dxf'), s.source)
    writeFileSync(join(folder, 'fixture-after.dxf'), s.save())
  }
})

test('arc, polyline, multiline text and plain block references copy without changing block definitions', async () => {
  const s = setup()
  const block = new AcDbBlockTableRecord({name:'SAMPLE_BLOCK'})
  s.db.tables.blockTable.add(block)
  block.appendEntity(new AcDbCircle(new AcGePoint3d(0,0,0),2))
  const insert = new AcDbBlockReference(block.name)
  const arc = new AcDbArc({x:2,y:3,z:0},4,0,Math.PI)
  const poly = new AcDbPolyline()
  poly.addVertexAt(0,new AcGePoint2d(0,0));poly.addVertexAt(1,new AcGePoint2d(4,5),0.3)
  const text = new AcDbMText();text.contents='组内多行\\P测试';text.height=2;text.width=15
  s.db.tables.blockTable.modelSpace.appendEntity([insert,arc,poly,text])
  const source = String(s.adapter.exportDxf())
  const ids = [insert,arc,poly,text].map(e=>e.objectId)
  const groups = new AcApObjectGroups(s.db,source)
  let copies: string[] = []
  s.edit(()=>groups.create(ids))
  s.edit(()=>{ copies=groups.translate(ids,{x:20,y:10,z:0},true) })
  const result = acapPatchObjectGroups(source,String(s.db.dxfOut()),groups.entries().map(([name,g])=>({name,ids:[...g.entityIds]})),groups.editedHandles)
  const db = await reopen(String(result))
  expect(new AcApObjectGroups(db).entries()).toHaveLength(2)
  copies.forEach((id,i)=>expect(db.tables.blockTable.getEntityById(id)?.dxfTypeName).toBe([insert,arc,poly,text][i].dxfTypeName))
  expect([...db.tables.blockTable.getAt('SAMPLE_BLOCK')!.newIterator()]).toHaveLength(1)
  expect((db.tables.blockTable.getEntityById(copies[3]) as AcDbMText).contents).toBe(text.contents)
})

test('complex tables and attributed blocks fail before any copy is appended', () => {
  const s=setup()
  const block=new AcDbBlockTableRecord({name:'COMPLEX'})
  s.db.tables.blockTable.add(block)
  const table=new AcDbTable(block.name,2,2)
  s.db.tables.blockTable.modelSpace.appendEntity(table)
  expect(()=>s.groups.create([s.a.objectId,table.objectId])).toThrow('暂不支持')
  const insert=new AcDbBlockReference(block.name)
  s.db.tables.blockTable.modelSpace.appendEntity(insert)
  jest.spyOn(insert,'attributeIterator').mockReturnValue([{textString:'attribute'}] as never)
  expect(()=>s.groups.translate([s.a.objectId,insert.objectId],{x:10,y:0,z:0},true)).toThrow('带属性')
  expect([...s.db.tables.blockTable.modelSpace.newIterator()]).toHaveLength(5)
})
