import { AcDbDatabase, AcDbEntity, AcDbBlockReference, AcDbBlockTableRecord,
  AcDbText, AcGeMatrix3d, AcGePoint3d } from '@mlightcad/data-model'
import { acapRunServiceEdit } from './AcApServiceEdit'

/** Opt-in isolated feature. Native BLOCK definitions + INSERT references, not GROUP. */
export const SHARED_BLOCK_PREFIX = 'WEBCAD_BLOCK_'
export const decodeBlockText = (text: string) => text.replace(/\\U\+([0-9a-f]{4})/gi,(_,h)=>String.fromCharCode(parseInt(h,16)))
export type BlockMemberEdit = { id: string; text?: string; dx?: number; dy?: number; radius?: number; height?: number; remove?: boolean }
const supported = new Set(['LINE','CIRCLE','ARC','LWPOLYLINE','TEXT','MTEXT'])
const services = new WeakMap<AcDbDatabase, AcApSharedBlocks>()
export function sharedBlocksFor(db: AcDbDatabase, source?: string): AcApSharedBlocks {
  let service = services.get(db)
  if (!service) { service = new AcApSharedBlocks(db, source); services.set(db, service) }
  return service
}
export class AcApSharedBlocks {
  readonly touchedNames = new Set<string>()
  readonly touchedTopLevel = new Set<string>()
  readonly wrapperHandles = new Map<string, [string,string]>()
  constructor(readonly db: AcDbDatabase, source?: string) {
    const lines = (source ?? '').split(/\r?\n/)
    for(let i=0;i+1<lines.length;i+=2) if(['5','105'].includes(lines[i].trim())&&/^[a-f0-9]+$/i.test(lines[i+1].trim())) db.updateMaxHandle(lines[i+1].trim())
    this.definitions().forEach(b=>this.instances(b.name).forEach(e=>this.touchedTopLevel.add(e.objectId)))
  }
  definitions() {
    return [...this.db.tables.blockTable.newIterator()].filter(b=>b.name.startsWith(SHARED_BLOCK_PREFIX))
  }
  definition(name: string) {
    const b=this.db.tables.blockTable.getAt(name)??this.definitions().find(b=>decodeBlockText(b.name)===decodeBlockText(name))
    if(!b||!name.startsWith(SHARED_BLOCK_PREFIX)||b.isUnresolvedXref) throw new Error('请选择本功能创建的普通共享块。')
    return b
  }
  instances(name: string) {
    return [...this.db.tables.blockTable.modelSpace.newIterator()].filter(e=>e instanceof AcDbBlockReference&&decodeBlockText(e.blockTableRecord?.name??'')===decodeBlockText(name)) as AcDbBlockReference[]
  }
  private unlocked(e: AcDbEntity) {
    if(this.db.tables.layerTable.getAt(e.layer)?.isLocked) throw new Error('对象或实例位于锁定图层，请先解锁。')
  }
  private ready() {
    if(this.db.transactionManager.hasTransaction()) throw new Error('请先结束当前绘图或文字编辑命令。')
  }
  private point(x: number,y: number) {
    if(![x,y].every(Number.isFinite)) throw new Error('坐标必须是有效数字。')
    return new AcGePoint3d(x,y,0)
  }
  create(label: string, ids: string[], x=0,y=0): string {
    this.ready();const point=this.point(x,y)
    label=label.trim()
    if(!label||label.length>80||/[<>/\\":;?*|=,\x00-\x1f]/.test(label)) throw new Error('块名称为空、过长或含非法字符。')
    const name=SHARED_BLOCK_PREFIX+label
    if([...this.db.tables.blockTable.newIterator()].some(b=>decodeBlockText(b.name).toLowerCase()===name.toLowerCase())) throw new Error('块名已存在；可插入已有块，不可静默覆盖。')
    const model=this.db.tables.blockTable.modelSpace
    const entities=[...new Set(ids)].map(id=>this.db.tables.blockTable.getEntityById(id))
    if(!entities.length) throw new Error('请先选择要封装的对象。')
    for(const e of entities) {
      if(!e||e.ownerId!==model.objectId||!supported.has(e.dxfTypeName)) throw new Error('第一版仅支持模型空间顶层线、圆、圆弧、多段线和文字；嵌套块、属性和尺寸暂不支持。')
      this.unlocked(e)
    }
    // Do not silently break partial membership in existing native groups.
    const groups=[...this.db.objects.group.entries()].filter(([,g])=>g.entityIds.some(id=>ids.includes(id)))
    if(groups.length) throw new Error('选中对象属于分组，请先解除分组，再创建共享块。')
    const clones=entities.map(e=>e!.clone())
    if(clones.some(e=>!e)) throw new Error('对象不能完整复制，未创建块。')
    const shift=new AcGeMatrix3d().makeTranslation(-x,-y,0)
    clones.forEach(e=>e.transformBy(shift))
    return acapRunServiceEdit(this.db,'创建共享块',()=>{
      const block=new AcDbBlockTableRecord({name})
      this.db.tables.blockTable.add(block);block.appendEntity(clones)
      const insert=new AcDbBlockReference(name);insert.position=point
      model.appendEntity(insert)
      entities.forEach(e=>{this.touchedTopLevel.add(e!.objectId);this.db.openEntityForWrite(e!)!.erase()})
      this.touchedNames.add(name);this.touchedTopLevel.add(insert.objectId)
      this.wrapperHandles.set(name,[this.db.generateHandle(),this.db.generateHandle()])
      return insert.objectId
    })
  }
  insert(name: string,x: number,y: number,rotation=0,scale=1): string {
    this.ready();name=this.definition(name).name;const p=this.point(x,y)
    if(!Number.isFinite(rotation)||!Number.isFinite(scale)||scale<=0) throw new Error('旋转角和正缩放比例必须有效。')
    if(this.db.tables.layerTable.getAt(this.db.clayer)?.isLocked) throw new Error('当前图层已锁定。')
    return acapRunServiceEdit(this.db,'插入共享块',()=>{
      const e=new AcDbBlockReference(name);e.position=p;e.rotation=rotation*Math.PI/180;e.scaleFactors={x:scale,y:scale,z:scale};e.layer=this.db.clayer
      this.db.tables.blockTable.modelSpace.appendEntity(e);this.touchedTopLevel.add(e.objectId);return e.objectId
    })
  }
  transform(id: string,dx: number,dy: number,copy: boolean): string {
    this.ready();this.point(dx,dy)
    const e=this.db.tables.blockTable.getEntityById(id)
    if(!(e instanceof AcDbBlockReference)||e.ownerId!==this.db.tables.blockTable.modelSpace.objectId) throw new Error('请只选择一个共享块实例。')
    this.definition(e.blockTableRecord?.name??'');this.unlocked(e)
    return acapRunServiceEdit(this.db,copy?'复制共享块实例':'移动共享块实例',()=>{
      const target=copy?e.clone():this.db.openEntityForWrite(e)!
      target.transformBy(new AcGeMatrix3d().makeTranslation(dx,dy,0))
      if(copy)this.db.tables.blockTable.modelSpace.appendEntity(target)
      this.touchedTopLevel.add(target.objectId);return target.objectId
    })
  }
  /** Atomic typed API for later feature integration. Coordinates are block-local. */
  update(name: string,edits: BlockMemberEdit[]) {
    this.ready();const block=this.definition(name)
    this.instances(name).forEach(e=>this.unlocked(e))
    const members=[...block.newIterator()]
    if(new Set(edits.map(e=>e.id)).size!==edits.length)throw new Error('同一成员不能重复提交。')
    if(members.every(e=>edits.some(edit=>edit.id===e.objectId&&edit.remove)))throw new Error('至少保留一个块成员。')
    const prepared=edits.map(edit=>{
      const e=members.find(e=>e.objectId===edit.id)
      if(!e||!supported.has(e.dxfTypeName))throw new Error('块成员不存在或类型暂不支持。')
      this.unlocked(e);this.point(edit.dx??0,edit.dy??0)
      if(edit.text!==undefined&&!['TEXT','MTEXT'].includes(e.dxfTypeName))throw new Error('只有文字对象可以修改内容。')
      if(edit.text!==undefined&&(typeof edit.text!=='string'||edit.text.length>10000))throw new Error('文字内容无效或过长。')
      if(edit.radius!==undefined&&(!['CIRCLE','ARC'].includes(e.dxfTypeName)||!Number.isFinite(edit.radius)||edit.radius<=0))throw new Error('半径必须大于零。')
      if(edit.height!==undefined&&(!['TEXT','MTEXT'].includes(e.dxfTypeName)||!Number.isFinite(edit.height)||edit.height<=0))throw new Error('字高必须大于零。')
      return {e,edit}
    })
    return acapRunServiceEdit(this.db,'编辑共享块定义',()=>{
      prepared.forEach(({e,edit})=>{
        const w=this.db.openEntityForWrite(e)! as any
        if(edit.remove){w.erase();return}
        if(edit.text!==undefined) {if(e.dxfTypeName==='TEXT')w.textString=edit.text;else w.contents=edit.text}
        if(edit.height!==undefined)w.height=edit.height
        if(edit.radius!==undefined)w.radius=edit.radius
        if(edit.dx||edit.dy)w.transformBy(new AcGeMatrix3d().makeTranslation(edit.dx??0,edit.dy??0,0))
      })
      this.touchedNames.add(name)
    })
  }
  addText(name:string,text:string,x:number,y:number,height=2.5) {
    this.ready();const block=this.definition(name);const p=this.point(x,y)
    this.instances(name).forEach(e=>this.unlocked(e))
    if(!text||text.length>10000||!Number.isFinite(height)||height<=0)throw new Error('文字和字高必须有效。')
    return acapRunServiceEdit(this.db,'块内新增文字',()=>{
      const t=new AcDbText();t.textString=text;t.position=p;t.height=height
      block.appendEntity(t);this.touchedNames.add(name);return t.objectId
    })
  }
}
