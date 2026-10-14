import { AcApDocManager, AcApWebCadAdapter, AcEdOpenMode, AcEdMTextEditor, sharedBlocksFor, decodeBlockText, SHARED_BLOCK_PREFIX, acapRunServiceEdit } from '@mlightcad/cad-simple-viewer'
import { AcDbText, AcDbMText } from '@mlightcad/data-model'

export type ApiReply = { ok: true; data: unknown; requestId: string } | { ok: false; error: { code: string; message: string; requestId: string } }
class ClientError extends Error { constructor(readonly code: string, message: string) { super(message) } }
const fail = (code: string, message: string): never => { throw new ClientError(code, message) }
const str = (value: unknown, name: string, max = 10000): string => typeof value === 'string' && value.length > 0 && value.length <= max ? value : fail('INVALID_ARGUMENT', `${name} must be a nonempty string (max ${max}).`)
const number = (value: unknown, name: string, fallback?: number): number => value === undefined && fallback !== undefined ? fallback : typeof value === 'number' && Number.isFinite(value) ? value : fail('INVALID_ARGUMENT', `${name} must be finite.`)
const ids = (value: unknown): string[] => Array.isArray(value) && value.length > 0 && value.length <= 1000 && value.every(x => typeof x === 'string' && x.length > 0) ? [...new Set(value)] : fail('INVALID_ARGUMENT', 'ids must contain 1–1000 entity handles.')
export function download(bytes: BlobPart, name: string, mime: string) {
  const url = URL.createObjectURL(new Blob([bytes], { type: mime })), a = document.createElement('a')
  a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
}
async function convert(file: File, target: 'dwg' | 'dxf'): Promise<Uint8Array> {
  const route = target === 'dxf' ? 'dwg-to-dxf' : 'dxf-to-dwg'
  const response = await fetch(`/api/v1/conversions/${route}?filename=${encodeURIComponent(file.name)}`, { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: file })
  if (!response.ok) { const body = await response.json(); fail(body.error?.code || 'CONVERSION_FAILED', body.error?.message || `HTTP ${response.status}`) }
  return new Uint8Array(await response.arrayBuffer())
}
export function installWebCadApi(onState: (name: string, readOnly: boolean) => void) {
  const manager = AcApDocManager.instance
  let busy = false, readOnly = false, fileName = 'drawing.dxf'
  const doc = () => manager.curDocument
  const blocks = () => sharedBlocksFor(doc().database, doc().sourceDxf)
  const assertIdle = () => { if (manager.curView.editor.isActive || doc().database.transactionManager.hasTransaction()) fail('EDITOR_BUSY', 'Finish the current command with Enter or Esc first.') }
  const edit = <T>(fn: () => T): T => {
    if (readOnly) fail('READ_ONLY', 'Open the drawing in Write mode first.')
    assertIdle()
    const value = acapRunServiceEdit(doc().database, 'WebCAD API', fn)
    manager.curView.isDirty = true
    return value
  }
  const entity = (id: unknown) => {
    const e = doc().database.tables.blockTable.getEntityById(str(id, 'id', 128))
    if (!e) return fail('ENTITY_NOT_FOUND', 'Entity handle not found in the current document.')
    return e
  }
  const editableText = (id: unknown) => {
    const e = entity(id)
    if (!(e instanceof AcDbText || e instanceof AcDbMText) || e.ownerId !== doc().database.tables.blockTable.modelSpace.objectId) fail('UNSUPPORTED_ENTITY', 'Only top-level TEXT and MTEXT are supported.')
    if (doc().database.tables.layerTable.getAt(e.layer)?.isLocked) fail('LAYER_LOCKED', 'Unlock the entity layer first.')
    return e as AcDbText | AcDbMText
  }
  const exportBytes = async () => {
    AcEdMTextEditor.getActiveInputBox()?.closeEditor()
    for (let i = 0; i < 40; i++) {
      await new Promise(resolve => setTimeout(resolve, 25))
      if (!AcEdMTextEditor.getActiveInputBox() && !doc().database.transactionManager.hasTransaction()) break
    }
    assertIdle()
    const current = doc(), adapter = new AcApWebCadAdapter(current), base = current.sourceDxfBytes ?? current.sourceDxf
    const result = base ? adapter.exportIncrementalFromSource(base) : adapter.exportDxf()
    return typeof result === 'string' ? new TextEncoder().encode(result) : new Uint8Array(result)
  }
  const methods: Record<string, (p: Record<string, unknown>) => unknown | Promise<unknown>> = {
    'document.info': () => ({ name: fileName, readOnly, apiVersion: '1.0' }),
    'document.open': async p => {
      assertIdle()
      const name = str(p.name, 'name', 180)
      if (!/\.(dwg|dxf)$/i.test(name) || /[<>:"/\\|?*\x00-\x1f]/.test(name)) fail('INVALID_ARGUMENT', 'name must be a plain .dwg or .dxf filename.')
      if (p.mode !== undefined && !['read', 'write'].includes(p.mode as string)) fail('INVALID_ARGUMENT', 'mode must be read or write.')
      if (!(p.bytes instanceof ArrayBuffer) && !(p.bytes instanceof Uint8Array)) fail('INVALID_ARGUMENT', 'bytes must be ArrayBuffer or Uint8Array.')
      let bytes = new Uint8Array(p.bytes as ArrayBuffer)
      if (!bytes.length || bytes.length > 67108864) fail('INVALID_ARGUMENT', 'File size must be 1–67108864 bytes.')
      if (/\.dwg$/i.test(name)) bytes = new Uint8Array(await convert(new File([bytes], name), 'dxf'))
      const nextReadOnly = p.mode === 'read'
      fileName = name; readOnly = true; onState(fileName, true)
      const ok = await manager.openDocument(name.replace(/\.dwg$/i, '.dxf'), bytes.buffer as ArrayBuffer, { mode: nextReadOnly ? AcEdOpenMode.Read : AcEdOpenMode.Write })
      if (!ok) fail('OPEN_FAILED', 'The CAD parser could not open this file.')
      manager.curView.backgroundColor = 0xffffff
      const deadline = Date.now() + 90000
      while (manager.curView.isProcessingEntities) {
        if (Date.now() > deadline) fail('RENDER_TIMEOUT', 'Drawing parsed but font/geometry rendering timed out.')
        await new Promise(resolve => setTimeout(resolve, 50))
      }
      manager.curView.zoomToFitDrawing()
      fileName = name; readOnly = nextReadOnly
      manager.curView.selectionExpander = selected => doc().objectGroups.expand(selected)
      onState(fileName, readOnly)
      return { name: fileName, readOnly }
    },
    'document.export': async () => ({ name: fileName.replace(/\.(dwg|dxf)$/i, '.dxf'), bytes: await exportBytes(), mime: 'application/dxf' }),
    'document.download': async p => {
      if (!['dxf', 'dwg', 'pdf'].includes(p.format as string)) fail('INVALID_ARGUMENT', 'format must be dxf, dwg or pdf.')
      const name = fileName.replace(/\.(dwg|dxf)$/i, '.' + p.format)
      if (p.format === 'pdf') {
        await exportBytes()
        const { AcApPdfConvertor } = await import('@mlightcad/cad-pdf-plugin')
        const previousBackground = manager.curView.backgroundColor
        // monochrome 默认开：白底层色直出时黄尺寸不可读；显式 monochrome:false 保留彩色
        const monochrome = p.monochrome !== false
        // 线宽层级默认开：对齐 Plot CTB 粗细差；显式 showLineWeight:false 回退等宽
        const showLineWeight = p.showLineWeight !== false
        // W16：彩色场景 PDF 默认 ACI 色板+纸面 ACI7；colorProfile:'raw' 保留 batch RGB
        const colorProfile =
          p.colorProfile === 'raw' || p.colorProfile === 'autocad'
            ? p.colorProfile
            : 'autocad'
        // 纸向：显式 pageWidthMm+pageHeightMm 覆盖；未传则 cad-pdf-plugin 按 viewBox
        // 长短边选竖/横 A4（或 A3）。禁止再硬编码 297×210（曾把精车竖版压成横版）。
        const pageOverride =
          p.pageWidthMm !== undefined || p.pageHeightMm !== undefined
        const pageWidthMm = pageOverride
          ? number(p.pageWidthMm, 'pageWidthMm', 210)
          : undefined
        const pageHeightMm = pageOverride
          ? number(p.pageHeightMm, 'pageHeightMm', 297)
          : undefined
        if (
          pageOverride &&
          (!(pageWidthMm! > 0) || !(pageHeightMm! > 0))
        ) {
          fail('INVALID_ARGUMENT', 'pageWidthMm/pageHeightMm must be positive.')
        }
        try {
          manager.curView.backgroundColor = 0xffffff
          await new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
          await new AcApPdfConvertor().convert(manager.context, {
            renderedScene: true,
            ...(pageOverride ? { pageWidthMm, pageHeightMm } : {}),
            backgroundColor: 0xffffff,
            monochrome,
            colorProfile,
            showLineWeight,
          })
        } finally { manager.curView.backgroundColor = previousBackground }
      } else {
        let bytes = await exportBytes()
        if (p.format === 'dwg') bytes = new Uint8Array(await convert(new File([new Uint8Array(bytes)], name.replace(/\.dwg$/i, '.dxf')), 'dwg'))
        download(new Uint8Array(bytes), name, 'application/octet-stream')
      }
      return { downloaded: true, name }
    },
    'entities.list': p => {
      const offset = number(p.offset, 'offset', 0), limit = number(p.limit, 'limit', 200)
      if (!Number.isInteger(offset) || offset < 0 || !Number.isInteger(limit) || limit < 1 || limit > 1000) fail('INVALID_ARGUMENT', 'offset >= 0; limit must be 1–1000.')
      const all = [...doc().database.tables.blockTable.modelSpace.newIterator()]
      return { total: all.length, offset, items: all.slice(offset, offset + limit).map(e => ({ id: e.objectId, type: e.dxfTypeName, layer: e.layer, ...(e instanceof AcDbText ? { text: e.textString } : e instanceof AcDbMText ? { text: e.contents } : {}) })) }
    },
    'selection.get': () => ({ ids: [...manager.curView.selectionSet.ids] }),
    'selection.set': p => {
      assertIdle(); const selected = p.ids instanceof Array && p.ids.length === 0 ? [] : ids(p.ids)
      selected.forEach(entity); manager.curView.selectionSet.clear(); if (selected.length) manager.curView.selectionSet.add(doc().objectGroups.expand(selected)); return { ids: [...manager.curView.selectionSet.ids] }
    },
    'text.create': p => edit(() => {
      const text = str(p.text, 'text'), x = number(p.x, 'x'), y = number(p.y, 'y'), height = number(p.height, 'height', 2.5)
      if (height <= 0) fail('INVALID_ARGUMENT', 'height must be positive.')
      if (doc().database.tables.layerTable.getAt(doc().database.clayer)?.isLocked) fail('LAYER_LOCKED', 'Unlock the current layer first.')
      const value = new AcApWebCadAdapter(doc()).addText(text, [x, y, 0], height)
      return { id: value.objectId }
    }),
    'text.update': p => edit(() => {
      const e = editableText(p.id), value = str(p.text, 'text'), writable = doc().database.openEntityForWrite(e)!
      if (writable instanceof AcDbText) writable.textString = value; else (writable as AcDbMText).contents = value
      doc().markEntityDirty(writable); return { id: e.objectId }
    }),
    'text.delete': p => edit(() => { const e = editableText(p.id); doc().database.openEntityForWrite(e)!.erase(); return { id: e.objectId } }),
    'groups.list': () => ({ groups: doc().objectGroups.entries().map(([name, g]) => ({ name, ids: [...g.entityIds] })), singleSelection: doc().objectGroups.singleSelection }),
    'groups.create': p => edit(() => ({ name: doc().objectGroups.create(ids(p.ids)) })),
    'groups.ungroup': p => edit(() => ({ removed: doc().objectGroups.ungroup(ids(p.ids)) })),
    'groups.selectionMode': p => { if (!['single', 'whole'].includes(p.mode as string)) fail('INVALID_ARGUMENT', 'mode must be single or whole.'); doc().objectGroups.singleSelection = p.mode === 'single'; manager.curView.selectionSet.clear(); return { mode: p.mode } },
    'groups.translate': p => edit(() => { if (typeof p.copy !== 'boolean') fail('INVALID_ARGUMENT', 'copy must be boolean.'); return { ids: doc().objectGroups.translate(ids(p.ids), { x: number(p.dx, 'dx'), y: number(p.dy, 'dy'), z: 0 }, p.copy as boolean) } }),
    'blocks.list': () => ({ blocks: blocks().definitions().map(b => ({ name: b.name, label: decodeBlockText(b.name.slice(SHARED_BLOCK_PREFIX.length)), instances: blocks().instances(b.name).map(e => ({ id: e.objectId, x: e.position.x, y: e.position.y })) })) }),
    'blocks.describe': p => {
      const block = blocks().definition(str(p.name, 'name', 200))
      return { name: block.name, members: [...block.newIterator()].map(e => ({ id: e.objectId, type: e.dxfTypeName, ...(e instanceof AcDbText ? { text: e.textString, height: e.height } : e instanceof AcDbMText ? { text: e.contents, height: e.height } : {}) })) }
    },
    'blocks.update': p => {
      if (readOnly) fail('READ_ONLY', 'Read-only drawing.'); assertIdle()
      if (!Array.isArray(p.edits) || !p.edits.length || p.edits.length > 1000) fail('INVALID_ARGUMENT', 'edits must contain 1–1000 member edits.')
      const edits = (p.edits as Record<string, unknown>[]).map(item => {
        if (!item || typeof item !== 'object' || Array.isArray(item)) return fail('INVALID_ARGUMENT', 'Each edit must be an object.')
        if (Object.keys(item).some(k => !['id', 'text', 'height', 'radius', 'dx', 'dy', 'remove'].includes(k))) fail('INVALID_ARGUMENT', 'Unknown member edit field.')
        const result: { id: string; text?: string; height?: number; radius?: number; dx?: number; dy?: number; remove?: boolean } = { id: str(item.id, 'id', 128) }
        if (item.text !== undefined) result.text = str(item.text, 'text')
        for (const key of ['height', 'radius', 'dx', 'dy'] as const) if (item[key] !== undefined) result[key] = number(item[key], key)
        if (item.remove !== undefined) { if (typeof item.remove !== 'boolean') fail('INVALID_ARGUMENT', 'remove must be boolean.'); result.remove = item.remove as boolean }
        return result
      })
      const name = str(p.name, 'name', 200); blocks().update(name, edits); manager.curView.isDirty = true; return { name }
    },
    'blocks.create': p => { if (readOnly) fail('READ_ONLY', 'Read-only drawing.'); assertIdle(); return { id: blocks().create(str(p.label, 'label', 80), ids(p.ids), number(p.x, 'x', 0), number(p.y, 'y', 0)) } },
    'blocks.insert': p => { if (readOnly) fail('READ_ONLY', 'Read-only drawing.'); assertIdle(); return { id: blocks().insert(str(p.name, 'name', 200), number(p.x, 'x'), number(p.y, 'y'), number(p.rotation, 'rotation', 0), number(p.scale, 'scale', 1)) } },
    'blocks.translate': p => { if (readOnly) fail('READ_ONLY', 'Read-only drawing.'); assertIdle(); if (typeof p.copy !== 'boolean') fail('INVALID_ARGUMENT', 'copy must be boolean.'); return { id: blocks().transform(str(p.id, 'id', 128), number(p.dx, 'dx'), number(p.dy, 'dy'), p.copy as boolean) } }
  }
  const request = async (method: string, params: Record<string, unknown> = {}): Promise<ApiReply> => {
    const requestId = crypto.randomUUID()
    if (busy) return { ok: false, error: { code: 'BUSY', message: 'Wait for the current request to finish.', requestId } }
    busy = true
    try {
      if (!Object.prototype.hasOwnProperty.call(methods, method)) fail('METHOD_NOT_FOUND', 'Unknown WebCAD v1 method.')
      if (!params || typeof params !== 'object' || Array.isArray(params)) fail('INVALID_ARGUMENT', 'params must be an object.')
      return { ok: true, data: await methods[method](params), requestId }
    } catch (error) { return { ok: false, error: { code: error instanceof ClientError ? error.code : 'OPERATION_FAILED', message: error instanceof Error ? error.message : String(error), requestId } } }
    finally { busy = false }
  }
  const api = Object.freeze({ version: '1.0' as const, request })
  Object.assign(window, { WebCAD: api })
  window.addEventListener('message', async event => {
    if (event.source !== window.parent || event.source === window || event.origin !== location.origin) return
    const msg = event.data
    if (msg?.type !== 'webcad.request' || msg.version !== '1.0' || typeof msg.id !== 'string' || msg.id.length > 128 || typeof msg.method !== 'string') return
    const reply = await request(msg.method, msg.params)
    window.parent.postMessage({ type: 'webcad.response', version: '1.0', id: msg.id, ...reply }, location.origin)
  })
  window.dispatchEvent(new CustomEvent('webcad.ready', { detail: { version: '1.0' } }))
  if (window.parent !== window) window.parent.postMessage({ type: 'webcad.ready', version: '1.0' }, location.origin)
  return api
}
