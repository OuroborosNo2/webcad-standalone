/** Lossless source-record patching for the bounded WEBCAD grouping editor. */
export interface AcApSavedGroup { name: string; ids: string[] }
type Pair = [string, string]
type Record = Pair[]
const prefix = 'WEBCAD_GROUP_'
const value = (r: Record, code: string) => r.find(p => p[0].trim() === code)?.[1].trim()
const handle = (r: Record) => value(r, '5')?.toUpperCase()
function records(text: string): Record[] {
  const lines = text.split(/\r?\n/)
  const result: Record[] = []
  for (let i = 0; i + 1 < lines.length; i += 2) {
    if (lines[i].trim() === '0' || !result.length) result.push([])
    result[result.length - 1].push([lines[i], lines[i + 1]])
  }
  return result
}
const unicode = (s: string) => s.replace(/[^\x00-\x7f]/g, c => '\\U+' + c.charCodeAt(0).toString(16).padStart(4, '0').toUpperCase())
function dictEntries(r: Record) {
  const entries: Array<[string, string]> = []
  r.forEach((p, i) => {
    if (p[0].trim() === '3' && ['350', '360'].includes(r[i + 1]?.[0].trim())) entries.push([p[1].trim(), r[i + 1][1].trim().toUpperCase()])
  })
  return entries
}

export function acapPatchObjectGroups(base: string | Uint8Array, currentDxf: string,
  groups: AcApSavedGroup[], edited: Set<string>): string | Uint8Array {
  const binary = base instanceof Uint8Array
  let text = ''
  if (binary) {
    for (let i = 0; i < base.length; i += 8192) text += String.fromCharCode(...base.subarray(i, i + 8192))
  } else text = base
  const eol = text.includes('\r\n') ? '\r\n' : '\n'
  const source = records(text)
  const current = records(currentDxf)
  const currentById = new Map(current.filter(handle).map(r => [handle(r)!, r]))
  const sourceById = new Map(source.filter(handle).map(r => [handle(r)!, r]))
  let section = ''
  const entities: Record[] = []
  let entityEnd = -1
  let objectEnd = -1
  source.forEach((r, i) => {
    if (value(r, '0') === 'SECTION') section = value(r, '2') ?? ''
    else if (value(r, '0') === 'ENDSEC') {
      if (section === 'ENTITIES') entityEnd = i
      if (section === 'OBJECTS') objectEnd = i
      section = ''
    } else if (section === 'ENTITIES') entities.push(r)
  })
  if (entityEnd < 0 || objectEnd < 0) throw new Error('图纸缺少ENTITIES/OBJECTS段，分组无法安全保存。')
  const root = source.find(r => value(r, '0') === 'DICTIONARY' && value(r, '330') === '0')
  if (!root || !handle(root)) throw new Error('缺少命名对象字典，分组无法安全保存。')
  let max = 255
  for (const r of [...source, ...current]) {
    const id = parseInt(handle(r) ?? '0', 16)
    if (Number.isFinite(id)) max = Math.max(max, id)
  }
  let next = max + 1
  const allocate = () => (next++).toString(16).toUpperCase()
  const dictId = dictEntries(root).find(([name]) => name === 'ACAD_GROUP')?.[1]
  let dictionary = dictId ? sourceById.get(dictId) : undefined
  if (dictId && !dictionary) throw new Error('ACAD_GROUP字典引用缺失，未保存。')
  if (!dictionary) {
    const id = allocate()
    dictionary = [['0', 'DICTIONARY'], ['5', id], ['330', handle(root)!], ['100', 'AcDbDictionary'], ['281', '1']]
    root.push(['3', 'ACAD_GROUP'], ['350', id])
  }
  const oldGroups = new Map(dictEntries(dictionary).filter(([name]) => name.startsWith(prefix)))
  const oldIds = new Set(oldGroups.values())
  const active = groups.map(g => ({ ...g, ids: g.ids.filter(id => currentById.has(id.toUpperCase())) }))
    .filter(g => g.ids.length >= 2)
  const usedIds = new Set(sourceById.keys())
  const newEntities: Record[] = []
  const remove = new Set<Record>()
  let entityChanged = false
  for (const idValue of edited) {
    const id = idValue.toUpperCase()
    const old = sourceById.get(id)
    const now = currentById.get(id)
    if (old && !entities.includes(old)) throw new Error('不能通过分组编辑嵌套定义或字典对象。')
    if (old && !now) { remove.add(old); entityChanged = true; continue }
    if (!now) continue // A copied object that was undone.
    if (!old) {
      if (usedIds.has(id)) throw new Error('新增对象句柄冲突，未保存。')
      newEntities.push(now.map(([code, data]) => [code, binary ? unicode(data) : data]))
      entityChanged = true
      usedIds.add(id)
      continue
    }
    // Preserve original style, proxy data, xdata and all non-position fields.
    const type = value(old, '0')
    const codes = new Set(type === 'LINE' || type === 'TEXT'
      ? ['10', '20', '30', '11', '21', '31']
      : type === 'LWPOLYLINE' ? ['10', '20', '38'] : ['10', '20', '30'])
    for (const code of codes) {
      const a = old.filter(p => p[0].trim() === code)
      const b = now.filter(p => p[0].trim() === code)
      if (a.length !== b.length && a.length > 0) throw new Error(`对象${id}坐标结构不匹配，未保存。`)
      a.forEach((p, i) => {
        if (Number(p[1]) !== Number(b[i][1])) { p[1] = b[i][1]; entityChanged = true }
      })
    }
  }
  const normalized = (items: Array<{name: string; ids: string[]}>) => JSON.stringify(
    items.map(g => ({name:g.name,ids:[...g.ids].map(id=>id.toUpperCase()).sort()})).sort((a,b)=>a.name.localeCompare(b.name)))
  const before = [...oldGroups].map(([name, id]) => ({name,
    ids:(sourceById.get(id) ?? []).filter(p=>p[0].trim()==='340').map(p=>p[1].trim())}))
  // Full undo must return the exact original bytes, not create an empty group
  // dictionary or a different HANDSEED and leave the document falsely dirty.
  if (!entityChanged && normalized(before) === normalized(active)) return base
  // Remove only editor-owned entries and group objects; unrelated native groups survive.
  for (let i = dictionary.length - 2; i >= 0; i--) {
    if (dictionary[i][0].trim() === '3' && dictionary[i][1].trim().startsWith(prefix)) dictionary.splice(i, 2)
  }
  source.forEach(r => { if (value(r, '0') === 'GROUP' && oldIds.has(handle(r)!)) remove.add(r) })
  const additions: Record[] = []
  if (!dictId) additions.push(dictionary)
  const members = new Map<string, string[]>()
  for (const group of active) {
    const id = oldGroups.get(group.name) ?? allocate()
    dictionary.push(['3', group.name], ['350', id])
    additions.push([['0', 'GROUP'], ['5', id], ['330', handle(dictionary)!],
      ['100', 'AcDbGroup'], ['300', group.name], ['70', '0'], ['71', '1'],
      ...group.ids.map(member => ['340', member] as Pair)])
    group.ids.forEach(member => members.set(member.toUpperCase(), [...(members.get(member.toUpperCase()) ?? []), id]))
  }
  for (const r of [...entities, ...newEntities]) {
    // Keep other persistent reactors intact.
    let inReactors = false
    for (let i = 0; i < r.length; i++) {
      const [code, data] = r[i].map(s => s.trim())
      if (code === '102') inReactors = data === '{ACAD_REACTORS'
      if (inReactors && code === '330' && oldIds.has(data.toUpperCase())) { r.splice(i--, 1) }
    }
    const ids = members.get(handle(r)!)
    if (ids?.length) {
      const start = r.findIndex(p => p[0].trim() === '102' && p[1].trim() === '{ACAD_REACTORS')
      if (start >= 0) r.splice(start + 1, 0, ...ids.map(id => ['330', id] as Pair))
      else r.splice(2, 0, ['102', '{ACAD_REACTORS'], ...ids.map(id => ['330', id] as Pair), ['102', '}'])
    }
  }
  const out: Record[] = []
  source.forEach((r, i) => {
    if (i === entityEnd) out.push(...newEntities)
    if (i === objectEnd) out.push(...additions)
    if (!remove.has(r)) out.push(r)
  })
  for (const r of out) r.forEach((p, i) => {
    if (p[0].trim() === '9' && p[1].trim() === '$HANDSEED' && r[i + 1]) r[i + 1][1] = next.toString(16).toUpperCase()
  })
  const result = out.flatMap(r => r.flat()).join(eol) + eol
  return binary ? Uint8Array.from(result, c => c.charCodeAt(0)) : result
}
