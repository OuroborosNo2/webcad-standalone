/** WebCAD public browser contract v1.0. Byte payloads use structured clone, not JSON. */
export type Result<T> = { ok: true; data: T; requestId: string } | { ok: false; error: { code: string; message: string; requestId: string } }
export type Entity = { id: string; type: string; layer: string; text?: string }
export type MemberEdit = { id: string; text?: string; height?: number; radius?: number; dx?: number; dy?: number; remove?: boolean }
export interface Methods {
  'document.info': [{}, { name: string; readOnly: boolean; apiVersion: '1.0' }]
  'document.open': [{ name: string; bytes: ArrayBuffer | Uint8Array; mode?: 'read' | 'write' }, { name: string; readOnly: boolean }]
  'document.export': [{}, { name: string; bytes: Uint8Array; mime: 'application/dxf' }]
  'document.download': [{ format: 'dxf' | 'dwg' | 'pdf'; monochrome?: boolean; showLineWeight?: boolean }, { downloaded: true; name: string }]
  'entities.list': [{ offset?: number; limit?: number }, { total: number; offset: number; items: Entity[] }]
  'selection.get': [{}, { ids: string[] }]
  'selection.set': [{ ids: string[] }, { ids: string[] }]
  'text.create': [{ text: string; x: number; y: number; height?: number }, { id: string }]
  'text.update': [{ id: string; text: string }, { id: string }]
  'text.delete': [{ id: string }, { id: string }]
  'groups.list': [{}, { groups: { name: string; ids: string[] }[]; singleSelection: boolean }]
  'groups.create': [{ ids: string[] }, { name: string }]
  'groups.ungroup': [{ ids: string[] }, { removed: number }]
  'groups.selectionMode': [{ mode: 'single' | 'whole' }, { mode: 'single' | 'whole' }]
  'groups.translate': [{ ids: string[]; dx: number; dy: number; copy: boolean }, { ids: string[] }]
  'blocks.list': [{}, { blocks: { name: string; label: string; instances: { id: string; x: number; y: number }[] }[] }]
  'blocks.describe': [{ name: string }, { name: string; members: { id: string; type: string; text?: string; height?: number }[] }]
  'blocks.create': [{ label: string; ids: string[]; x?: number; y?: number }, { id: string }]
  'blocks.insert': [{ name: string; x: number; y: number; rotation?: number; scale?: number }, { id: string }]
  'blocks.translate': [{ id: string; dx: number; dy: number; copy: boolean }, { id: string }]
  'blocks.update': [{ name: string; edits: MemberEdit[] }, { name: string }]
}
export interface WebCadApi {
  readonly version: '1.0'
  request<K extends keyof Methods>(method: K, ...args: {} extends Methods[K][0] ? [params?: Methods[K][0]] : [params: Methods[K][0]]): Promise<Result<Methods[K][1]>>
}
export type FrameRequest<K extends keyof Methods = keyof Methods> = { type: 'webcad.request'; version: '1.0'; id: string; method: K; params: Methods[K][0] }
export type FrameResponse<T = unknown> = { type: 'webcad.response'; version: '1.0'; id: string } & Result<T>
export type FrameReady = { type: 'webcad.ready'; version: '1.0' }
declare global { interface Window { WebCAD?: WebCadApi } }
