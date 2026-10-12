import {AcDbBlockTableRecord,AcDbDatabase,AcDbMText,AcDbTable} from '@mlightcad/data-model'
import {AcApEntityService} from '../src/service/AcApEntityService'
import {AcApWebCadAdapter} from '../src/service/AcApWebCadAdapter'
import {AcApWebCadOperationRunner} from '../src/service/AcApWebCadOperationRunner'

describe('table label preview matches persisted source cleanup',()=>{
  test.each(['plain','formatted'])('clears %s legacy label before displaying the replacement',mode=>{
    const database=new AcDbDatabase()
    const doc={database,entityService:new AcApEntityService(database)}
    const adapter=new AcApWebCadAdapter(doc as never)
    const runner=new AcApWebCadOperationRunner(doc as never)
    const table=new AcDbTable('QUOTA',17,3)
    table.setUniformRowHeight(8);table.setUniformColumnWidth(40)
    database.tables.blockTable.modelSpace.appendEntity(table)
    table.setTextString(1,1,'原材料尺寸')
    table.setTextString(2,1,'原材料尺寸')
    const original=adapter.addMText(mode==='plain'?'原材料尺寸':'{\\fFangSong;原材料尺寸}',[42,-10,0],38,{height:2})
    const block=new AcDbBlockTableRecord({name:'*T_LABELS'})
    database.tables.blockTable.add(block)
    const blockLabel=new AcDbMText();blockLabel.contents='原材料尺寸';block.appendEntity(blockLabel)
    const unrelated=adapter.addText('另一个字段',[0,100,0],3)
    const openForWrite=jest.spyOn(database,'openEntityForWrite')
    const result=runner.run({chart_type:'raw_material',operations:[]})
    expect(openForWrite).toHaveBeenCalledWith(table)
    expect(original.contents).toBe('')
    expect(blockLabel.contents).toBe('')
    expect(unrelated.textString).toBe('另一个字段')
    const overlays=[...database.tables.blockTable.modelSpace.newIterator()].filter(e=>
      e instanceof AcDbMText && e.contents==='原材料尺寸')
    expect(overlays).toHaveLength(2)
    // Do not add handle patches or change what is persisted: the existing
    // source cleanup still precedes the appended replacement text.
    expect(result.textPatches.filter(p=>p.mode==='replace-by-text'&&p.oldText==='原材料尺寸')).toHaveLength(2)
    expect(result.textPatches.some(p=>p.mode==='replace-by-handle'&&p.handle===String(original.objectId))).toBe(false)
    openForWrite.mockRestore()
  })
})
