import { AcDbDatabase, AcDbTable } from '@mlightcad/data-model'
import { AcApEntityService } from '../src/service/AcApEntityService'
import { AcApWebCadOperationRunner } from '../src/service/AcApWebCadOperationRunner'
import type { AcApDxfTextPatch } from '../src/util/AcApDxfIncrementalPatcher'
const isAppend = (p: AcApDxfTextPatch): p is Extract<AcApDxfTextPatch,{mode:'append-text'}> => p.mode==='append-text'

function fixture(width = 63.18) {
  const database = new AcDbDatabase()
  const table = new AcDbTable('INSPECTION', 22, 4)
  table.setUniformRowHeight(6); table.setUniformColumnWidth(width)
  database.tables.blockTable.modelSpace.appendEntity(table)
  for (let r=0;r<22;r++) for(let c=0;c<4;c++) {
    table.setTextString(r,c,''); table.cell(r*4+c)!.textHeight=2
  }
  table.setTextString(0,1,'检验内容')
  table.setTextString(1,1,'外观检查'); table.setTextString(9,1,'技术条件')
  const runner = new AcApWebCadOperationRunner({database,entityService:new AcApEntityService(database)} as never)
  return {table,runner}
}
const appearance = '1.零件表面粗糙度\n2.检查零件所有尖边倒棱不大于0.5\n3.检查零件表面不允许划痕，压痕，缺口等其他损伤\n4.检查图示位置的标印\n5.零件重量:不大于0.039Kg'

test('inspection writes legacy 3.0 Standard with centred baseline and retains 2.0 template groups',()=>{
  const f=fixture()
  const result=f.runner.run({chart_type:'inspection',operations:[{field:'special_process_requirement',mode:'content_table',value:appearance}]})
  expect(result.missed).toBe(0)
  const text=result.textPatches.filter(isAppend).filter(p=>p.styleName==='Standard')
  expect(text.length).toBeGreaterThan(5)
  expect(text.length).toBeLessThanOrEqual(7)
  expect(text.every(p=>p.height===3&&p.entityType==='MTEXT'&&p.attachmentPoint===4)).toBe(true)
  expect(text[0].position.y).toBe(-15)
  expect(text.map(p=>p.value).join('')).toBe(appearance.replace(/^\d+\./gm,'').replace(/\n/g,''))
  for(const label of ['外观检查','技术条件']) expect(result.textPatches.filter(isAppend).find(p=>p.value===label)?.height).toBe(2)
  expect(f.table.cell(1)?.textHeight).toBe(2)
  expect(result.textPatches.find(p=>p.mode==='append-text'&&p.value==='1')).toMatchObject({height:3,attachmentPoint:5})
  expect(result.textPatches.some(p=>p.mode==='replace-table-cell'&&p.row===2&&p.col===1&&p.value==='')).toBe(true)
})
test('rejoins prewrapped note continuations without renumbering or losing punctuation',()=>{
  const f=fixture()
  const input=[{number:'1',text:'零件表面不得有碰划伤等缺陷'},
    {number:'2',text:'将零件放在周转箱内运送和保存,零件之间不允许'},
    {number:'',text:'有接触、碰撞以及堆叠，周转箱内无铁屑等多余物'}]
  const result=f.runner.run({chart_type:'inspection',operations:[{field:'process_note',mode:'content_table',value:'unused',process_note_rows:input}]})
  expect(result.missed).toBe(0)
  const appended=result.textPatches.filter(isAppend)
  expect(appended.filter(p=>p.styleName==='Standard').map(p=>p.value).join('')).toBe(input.map(x=>x.text).join(''))
  expect(appended.filter(p=>/^[12]$/.test(p.value)).map(p=>p.value)).toEqual(['1','2'])
})
test('overflow refuses body writes rather than shrinking, clipping or truncating content',()=>{
  const f=fixture(20)
  const result=f.runner.run({chart_type:'inspection',operations:[{field:'special_process_requirement',mode:'content_table',value:appearance}]})
  expect(result.missed).toBe(1)
  expect(result.reports.some(r=>r.includes('PAGING_REQUIRED'))).toBe(true)
  expect(result.textPatches.filter(p=>p.mode==='append-text'&&p.styleName==='Standard')).toHaveLength(0)
})
