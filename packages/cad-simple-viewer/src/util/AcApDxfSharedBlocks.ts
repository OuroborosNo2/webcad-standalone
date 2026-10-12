import { AcDbDatabase } from '@mlightcad/data-model'
import { sharedBlocksFor,decodeBlockText } from '../service/AcApSharedBlocks'
type Pair=[string,string]
type Row=Pair[]
const get=(r:Row,c:string)=>r.find(p=>p[0].trim()===c)?.[1].trim()
const id=(r:Row)=>get(r,'0')==='SECTION'?undefined:get(r,'5')?.toUpperCase()
const set=(r:Row,c:string,v:string)=>{const p=r.find(p=>p[0].trim()===c);if(p)p[1]=v;else r.push([c,v])}
function parse(text:string):Row[]{
  const lines=text.split(/\r?\n/),rows:Row[]=[]
  for(let i=0;i+1<lines.length;i+=2){if(lines[i].trim()==='0'||!rows.length)rows.push([]);rows[rows.length-1].push([lines[i],lines[i+1]])}
  return rows
}
function blockChunks(rows:Row[],byteNames=false) {
  const map=new Map<string,Row[]>();let chunk:Row[]|null=null
  for(const r of rows){if(get(r,'0')==='BLOCK') {chunk=[];let name=get(r,'2')!;if(byteNames)name=new TextDecoder().decode(Uint8Array.from(name,c=>c.charCodeAt(0)));map.set(decodeBlockText(name),chunk)} if(chunk)chunk.push(r);if(get(r,'0')==='ENDBLK')chunk=null}
  return map
}
/** Surgical replacement of explicitly edited native definitions and INSERTs only. */
export function patchSharedBlocks(base:string|Uint8Array,db:AcDbDatabase):string|Uint8Array {
  const svc=sharedBlocksFor(db)
  if(!svc.touchedNames.size&&!svc.touchedTopLevel.size)return base
  const binary=base instanceof Uint8Array
  let text=''
  if(binary)for(let i=0;i<base.length;i+=8192)text+=String.fromCharCode(...base.subarray(i,i+8192));else text=base
  const source=parse(text),current=parse(String(db.dxfOut(undefined,6,'AC1024')))
  const byId=new Map(current.filter(id).map(r=>[id(r)!,r]))
  const oldChunks=blockChunks(source,binary),newChunks=blockChunks(current)
  const remove=new Set<Row>(),replacements=new Map<Row,Row[]>(),newBlocks:Row[]=[],newRecords:Row[]=[],newEntities:Row[]=[]
  let changed=false
  const encode=(r:Row):Row=>r.map(([c,v])=>{
    if(!binary)return[c,v]
    // AC1024 symbol names must be UTF-8, not text-style \\U+ escapes.
    // ODA audits escaped names into $TD_AUDIT_GENERATED_ blocks.
    const symbolReference=['6','7','8'].includes(c.trim())
      ||(['2','3'].includes(c.trim())&&decodeBlockText(v).startsWith('WEBCAD_BLOCK_'))
    // Layer/style/linetype names are symbols too: escaping a Chinese layer in
    // a new INSERT makes ODA auto-create a duplicate of the existing layer.
    if(symbolReference)return[c,Array.from(new TextEncoder().encode(decodeBlockText(v)),n=>String.fromCharCode(n)).join('')]
    return[c,v.replace(/[^\x00-\x7f]/g,ch=>'\\U+'+ch.charCodeAt(0).toString(16).padStart(4,'0').toUpperCase())]
  })
  for(const name of svc.touchedNames){
    const old=oldChunks.get(decodeBlockText(name)),now=newChunks.get(decodeBlockText(name))
    if(!old&&!now)continue // fully undone create
    if(old&&!now)throw new Error('共享块定义意外缺失，拒绝保存。')
    let chunk=now!.map(encode)
    if(old){
      // Do not rebuild dimensions, hatches or nested attributed INSERTs via
      // the browser's limited serializer when editing a region definition.
      const editable=new Set(['LINE','CIRCLE','ARC','LWPOLYLINE','TEXT','MTEXT'])
      const currentMembers=new Map(chunk.slice(1,-1).map(r=>[id(r),r]))
      const oldIds=new Set(old.slice(1,-1).map(id))
      const kept=old.slice(1,-1).flatMap(r=>editable.has(get(r,'0')??'')
        ? (currentMembers.has(id(r))?[currentMembers.get(id(r))!]:[])
        : [r.map(p=>[...p] as Pair)])
      const added=chunk.slice(1,-1).filter(r=>!oldIds.has(id(r))&&editable.has(get(r,'0')??''))
      chunk=[chunk[0],...kept,...added,chunk[chunk.length-1]]
    }
    let wrappers=svc.wrapperHandles.get(name)
    if(old)wrappers=[id(old[0])!,id(old[old.length-1])!]
    if(!wrappers) {wrappers=[db.generateHandle(),db.generateHandle()];svc.wrapperHandles.set(name,wrappers)}
    set(chunk[0],'5',wrappers[0]);set(chunk[chunk.length-1],'5',wrappers[1])
    if(old){replacements.set(old[0],chunk);old.slice(1).forEach(r=>remove.add(r))}
    else {
      newBlocks.push(...chunk)
      const record=current.find(r=>get(r,'0')==='BLOCK_RECORD'&&decodeBlockText(get(r,'2')??'')===decodeBlockText(name))
      if(!record)throw new Error('块记录缺失，拒绝保存。')
      newRecords.push(encode(record))
    }
    changed=true
  }
  // Selected originals erased during creation and inserted/copy instances.
  for(const handle of svc.touchedTopLevel){
    const key=handle.toUpperCase(),old=source.find(r=>id(r)===key),now=byId.get(key)
    if(old&&!now){remove.add(old);changed=true}
    else if(now&&!old){newEntities.push(encode(now));changed=true}
    else if(now&&old&&get(now,'0')==='INSERT'){
      const r=old.map(p=>[...p] as Pair)
      for(const c of ['10','20','30','41','42','43','50']){
        const v=get(now,c),previous=get(old,c),fallback=['41','42','43'].includes(c)?1:0
        if(Number(v??fallback)!==Number(previous??fallback)){set(r,c,v??String(fallback));changed=true}
      }
      replacements.set(old,[r])
    }
  }
  if(!changed)return base
  let section='',table='',blockEnd=-1,entityEnd=-1,recordEnd=-1,recordTable:Row|undefined
  source.forEach((r,i)=>{
    const type=get(r,'0')
    if(type==='SECTION')section=get(r,'2')??''
    if(type==='TABLE'){table=get(r,'2')??'';if(table==='BLOCK_RECORD')recordTable=r}
    if(type==='ENDTAB'){if(table==='BLOCK_RECORD')recordEnd=i;table=''}
    if(type==='ENDSEC'){if(section==='BLOCKS')blockEnd=i;if(section==='ENTITIES')entityEnd=i;section=''}
  })
  if(blockEnd<0||entityEnd<0||recordEnd<0||!recordTable)throw new Error('缺少原生块保存所需的 DXF 段。')
  for(const r of newRecords)set(r,'330',id(recordTable)!)
  if(newRecords.length)set(recordTable,'70',String(source.filter(r=>get(r,'0')==='BLOCK_RECORD').length+newRecords.length))
  const out:Row[]=[]
  source.forEach((r,i)=>{if(i===blockEnd)out.push(...newBlocks);if(i===entityEnd)out.push(...newEntities);if(i===recordEnd)out.push(...newRecords);if(!remove.has(r))out.push(...(replacements.get(r)??[r]))})
  // Serialized wrappers are stable; transient dxfOut handles never leak into HANDSEED.
  const seen=new Set<string>();let max=255
  for(const r of out){const h=id(r);if(h){if(seen.has(h))throw new Error('块保存句柄冲突：'+h);seen.add(h);max=Math.max(max,parseInt(h,16))}}
  for(const r of out)r.forEach((p,i)=>{if(p[0].trim()==='9'&&p[1].trim()==='$HANDSEED'&&r[i+1])r[i+1][1]=(max+1).toString(16).toUpperCase()})
  const eol=text.includes('\r\n')?'\r\n':'\n',result=out.flatMap(r=>r.flat()).join(eol)+eol
  return binary?Uint8Array.from(result,c=>c.charCodeAt(0)):result
}
