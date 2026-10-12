import {AcDbDatabase,AcDbLine,AcDbText,AcDbCircle,AcGePoint3d,AcDbFileType,AcDbBlockReference,AcDbLayerTableRecord} from '@mlightcad/data-model'
import {sharedBlocksFor,SHARED_BLOCK_PREFIX,decodeBlockText} from '../src/service/AcApSharedBlocks'
import {patchSharedBlocks} from '../src/util/AcApDxfSharedBlocks'
function setup(){
  const db=new AcDbDatabase(),m=db.tables.blockTable.modelSpace
  const line=new AcDbLine(new AcGePoint3d(10,10,0),new AcGePoint3d(30,10,0))
  const text=new AcDbText();text.textString='original';text.height=2;text.position=new AcGePoint3d(12,12,0)
  const circle=new AcDbCircle(new AcGePoint3d(20,20,0),3)
  m.appendEntity([line,text,circle]);const source=String(db.dxfOut(undefined,6,'AC1024'))
  const s=sharedBlocksFor(db,source),ids=[line,text,circle].map(e=>e.objectId)
  return{db,s,ids,source,save:()=>String(patchSharedBlocks(source,db))}
}

test('editing a region definition preserves unsupported opaque source records',()=>{
  const t=setup(),name=SHARED_BLOCK_PREFIX+'REGION_G_fixture'
  t.s.create('REGION_G_fixture',t.ids)
  const before=t.save(),end=before.lastIndexOf('0\nENDBLK')
  expect(end).toBeGreaterThan(0)
  const opaque='0\nHATCH\n5\nABCDEF\n1000\nKEEP_OPAQUE_HATCH\n'
  const source=before.slice(0,end)+opaque+before.slice(end)
  const text=[...t.s.definition(name).newIterator()].find(e=>e.dxfTypeName==='TEXT')!
  t.s.update(name,[{id:text.objectId,text:'changed region text'}])
  const output=String(patchSharedBlocks(source,t.db))
  expect(output).toContain(opaque)
  expect(output).toContain('changed region text')
})
async function reopen(text:string){const db=new AcDbDatabase();await db.read(new TextEncoder().encode(text).buffer,{readOnly:false},AcDbFileType.DXF);return db}

test('native block references on a Chinese layer use UTF-8 symbols rather than text escapes',async()=>{
  const t=setup(),layer=new AcDbLayerTableRecord({name:'封面'})
  t.db.tables.layerTable.add(layer);t.db.clayer='封面'
  const source=String(t.db.dxfOut(undefined,6,'AC1024'))
  t.s.create('中文图层',t.ids)
  const output=patchSharedBlocks(new TextEncoder().encode(source),t.db) as Uint8Array
  const text=new TextDecoder().decode(output)
  expect(text).toMatch(/\n8\n封面\n/)
  expect(text).not.toMatch(/\n8\n\\U\+5C01\\U\+9762\n/i)
  const db=await reopen(text),refs=sharedBlocksFor(db).instances(SHARED_BLOCK_PREFIX+'中文图层')
  expect(refs).toHaveLength(1)
  expect(decodeBlockText(refs[0].layer)).toBe('封面')
})
test('native definition shared by original, copied and inserted instances; edits preserve transforms',async()=>{
  const t=setup(),name=SHARED_BLOCK_PREFIX+'bolt';const a=t.s.create('bolt',t.ids,10,10)
  const b=t.s.transform(a,40,0,true),c=t.s.insert(name,80,20,90,2)
  expect(t.s.instances(name)).toHaveLength(3)
  const block=t.s.definition(name),members=[...block.newIterator()]
  expect(members[0].ownerId).toBe(block.objectId)
  t.s.update(name,[{id:members[1].objectId,text:'shared update'},{id:members[2].objectId,radius:5}])
  expect(t.s.instances(name).every(e=>e.blockTableRecord===block)).toBe(true)
  const out=t.save();expect(t.save()).toBe(out)
  const again=await reopen(out),svc=sharedBlocksFor(again)
  expect(svc.definitions()).toHaveLength(1);expect(svc.instances(name)).toHaveLength(3)
  expect((svc.instances(name).find(e=>e.objectId===c)!).rotation).toBeCloseTo(Math.PI/2)
  expect((svc.instances(name).find(e=>e.objectId===b)!).position.x).toBe(50)
  expect([...svc.definition(name).newIterator()].some(e=>(e as AcDbText).textString==='shared update')).toBe(true)
  const member=[...svc.definition(name).newIterator()].find(e=>e.dxfTypeName==='TEXT')!
  svc.update(name,[{id:member.objectId,text:'second edit'}])
  const twice=await reopen(String(patchSharedBlocks(out,again)))
  expect(sharedBlocksFor(twice).instances(name)).toHaveLength(3)
  expect([...sharedBlocksFor(twice).definition(name).newIterator()].some(e=>(e as AcDbText).textString==='second edit')).toBe(true)
})
test('create, shared edit, insert and move have undo/redo, full undo restores exact bytes',()=>{
  const t=setup(),name=SHARED_BLOCK_PREFIX+'undo'
  const id=t.s.create('undo',t.ids,10,10)
  const text=[...t.s.definition(name).newIterator()].find(e=>e.dxfTypeName==='TEXT')!
  t.s.update(name,[{id:text.objectId,text:'changed'}]);expect((text as AcDbText).textString).toBe('changed')
  t.db.transactionManager.undo();expect(([...t.s.definition(name).newIterator()].find(e=>e.objectId===text.objectId) as AcDbText).textString).toBe('original')
  t.db.transactionManager.undo();expect(t.s.definitions()).toHaveLength(0);expect(t.save()).toBe(t.source)
  t.db.transactionManager.redo();expect(t.s.instances(name)).toHaveLength(1)
  t.s.transform(id,4,8,false);expect(t.s.instances(name)[0].position.x).toBe(14)
})
test('invalid names, coordinates and unsupported objects do not partially write',()=>{
  const t=setup();expect(()=>t.s.create('',t.ids)).toThrow();expect(()=>t.s.create('bad/name',t.ids)).toThrow()
  expect(()=>t.s.create('bad',t.ids,NaN,0)).toThrow();expect(t.s.definitions()).toHaveLength(0)
  const a=t.s.create('test',t.ids),name=SHARED_BLOCK_PREFIX+'test'
  expect(()=>t.s.create('TEST',[a])).toThrow('已存在')
  expect(()=>t.s.create('nested',[a])).toThrow('第一版')
  const members=[...t.s.definition(name).newIterator()]
  expect(()=>t.s.update(name,[{id:members[1].objectId,text:'should not change'},{id:members[2].objectId,radius:-1}])).toThrow()
  expect((members[1] as AcDbText).textString).toBe('original')
  expect(()=>t.s.insert(name,0,0,0,0)).toThrow();expect(t.s.instances(name)).toHaveLength(1)
})
test('byte-preserving export keeps unrelated records, wrappers stable, added text roundtrips',async()=>{
  const t=setup(),name=SHARED_BLOCK_PREFIX+'bytes';t.s.create('bytes',t.ids)
  t.s.addText(name,'new shared text',2,3)
  const base=new TextEncoder().encode(t.source.replace('0\nEOF','999\nKEEP_UNRELATED\n0\nEOF'))
  const out=patchSharedBlocks(base,t.db) as Uint8Array
  expect(new TextDecoder().decode(out)).toContain('KEEP_UNRELATED')
  expect(patchSharedBlocks(base,t.db)).toEqual(out)
  const db=await reopen(new TextDecoder().decode(out))
  expect([...sharedBlocksFor(db).definition(name).newIterator()]).toHaveLength(4)
})
test('Chinese named definition can be edited again after byte DXF reopen without duplicate definitions',async()=>{
  const t=setup(),name=SHARED_BLOCK_PREFIX+'中文块';t.s.create('中文块',t.ids)
  const bytes=patchSharedBlocks(new TextEncoder().encode(t.source),t.db) as Uint8Array
  const out=new TextDecoder().decode(bytes),db=await reopen(out),svc=sharedBlocksFor(db)
  expect(svc.definitions().map(b=>decodeBlockText(b.name))).toEqual([name])
  const e=[...svc.definition(name).newIterator()].find(e=>e.dxfTypeName==='TEXT')!
  svc.update(name,[{id:e.objectId,text:'after'}])
  const again=await reopen(new TextDecoder().decode(patchSharedBlocks(bytes,db) as Uint8Array))
  expect(sharedBlocksFor(again).definitions().map(b=>decodeBlockText(b.name))).toEqual([name])
})
test('reopened INSERT deletion and movement persist without altering other instances',async()=>{
  const t=setup(),name=SHARED_BLOCK_PREFIX+'retained';const a=t.s.create('retained',t.ids),b=t.s.transform(a,40,0,true)
  const source=t.save(),db=await reopen(source),svc=sharedBlocksFor(db,source)
  svc.transform(a,3,4,false)
  db.runDatabaseEdit('delete instance',()=>db.openEntityForWrite(db.tables.blockTable.getEntityById(b)!)!.erase())
  const out=await reopen(String(patchSharedBlocks(source,db)))
  expect(sharedBlocksFor(out).instances(name)).toHaveLength(1)
  expect(sharedBlocksFor(out).instances(name)[0].position.x).toBe(3)
  expect([...sharedBlocksFor(out).definition(name).newIterator()]).toHaveLength(3)
})
test('locked layers reject definition editing and transformation without partial mutation',()=>{
  const t=setup(),name=SHARED_BLOCK_PREFIX+'locked';const id=t.s.create('locked',t.ids)
  const layer=t.db.tables.layerTable.getAt('0')!;layer.isLocked=true
  expect(()=>t.s.transform(id,2,3,true)).toThrow('锁定')
  expect(()=>t.s.update(name,[{id:[...t.s.definition(name).newIterator()][1].objectId,text:'bad'}])).toThrow('锁定')
  expect(t.s.instances(name)).toHaveLength(1)
})
test('member deletion is shared, undoable and cannot empty a block',async()=>{
  const t=setup(),name=SHARED_BLOCK_PREFIX+'delete';const a=t.s.create('delete',t.ids);t.s.transform(a,30,0,true)
  const members=[...t.s.definition(name).newIterator()]
  expect(()=>t.s.update(name,members.map(e=>({id:e.objectId,remove:true})))).toThrow('至少保留')
  t.s.update(name,[{id:members[0].objectId,remove:true}])
  expect([...t.s.definition(name).newIterator()]).toHaveLength(2)
  const db=await reopen(t.save());expect([...sharedBlocksFor(db).definition(name).newIterator()]).toHaveLength(2)
  expect(sharedBlocksFor(db).instances(name)).toHaveLength(2)
  t.db.transactionManager.undo();expect([...t.s.definition(name).newIterator()]).toHaveLength(3)
})
