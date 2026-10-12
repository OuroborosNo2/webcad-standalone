import { AcDbDatabase } from '@mlightcad/data-model'
import { AcApEraseCmd } from '../src/command/modify/AcApEraseCmd'
import { AcEdOpenMode } from '../src/editor/view/AcEdOpenMode'
import { AcApWebCadAdapter } from '../src/service/AcApWebCadAdapter'
import { AcApEntityService } from '../src/service/AcApEntityService'

// The constructor contract does not need the DOM-heavy editor/service barrels.
jest.mock('../src/editor', () => ({
  AcEdCommand: jest.requireActual('../src/editor/command/AcEdCommand').AcEdCommand,
  AcEdOpenMode: jest.requireActual('../src/editor/view/AcEdOpenMode').AcEdOpenMode
}))
jest.mock('../src/service', () => ({ resolveSelectedIds: jest.fn() }))

test('erase requires write mode and enables command undo recording', () => {
  const command = new AcApEraseCmd()
  expect(command.mode).toBe(AcEdOpenMode.Write)
  expect(command.recordsUndoStack).toBe(true)
})

test('text deletion undo/redo changes incremental export without damaging neighbors', () => {
  const database = new AcDbDatabase()
  const doc = { database, entityService: new AcApEntityService(database), sourceTextSnapshot: new Map() }
  const adapter = new AcApWebCadAdapter(doc as never)
  const text = adapter.addText('label', [0, 0, 0], 2)
  const id = String(text.objectId)
  doc.sourceTextSnapshot.set(id.toUpperCase(), {type:'TEXT',text:'label',width:0})
  const source = ['0','SECTION','2','ENTITIES','0','TEXT','5',id,'1','label','0','TEXT','5','FFFF','1','unimported','0','ENDSEC','0','EOF'].join('\n')
  const tx = database.transactionManager
  tx.startUndoMark('erase'); tx.startTransaction()
  adapter.erase([text]); tx.commitTransaction(); tx.endUndoMark()
  expect(String(adapter.exportIncrementalFromSource(source))).not.toContain('label')
  expect(tx.undo()).toBe(true)
  expect(String(adapter.exportIncrementalFromSource(source))).toContain('label')
  expect(tx.redo()).toBe(true)
  const result = String(adapter.exportIncrementalFromSource(source))
  expect(result).not.toContain('label')
  expect(result).toContain('unimported')
})
