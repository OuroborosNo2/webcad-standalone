<template>
  <main>
    <header class="workspace-bar">
      <strong>WebCAD</strong><label class="button">打开图纸<input aria-label="打开图纸" type="file" accept=".dwg,.dxf" @change="openFile" hidden /></label>
      <label><input type="checkbox" v-model="openReadOnly" />只读打开</label>
      <button @click="save('dxf')" :disabled="busy">保存 DXF</button><button @click="save('dwg')" :disabled="busy">保存 DWG</button><button @click="save('pdf')" :disabled="busy">导出 PDF</button>
      <button @click="group('groups.create')" :disabled="readOnly || busy">建立分组</button><button @click="group('groups.ungroup')" :disabled="readOnly || busy">解除分组</button>
      <button @click="toggleSelection">{{ single ? '切换整组选择' : '切换单对象选择' }}</button>
      <button @click="createBlock" :disabled="readOnly || busy">创建共享块</button><button @click="copyBlock" :disabled="readOnly || busy">复制共享块</button>
      <span class="filename">{{ name }}{{ readOnly ? '（只读）' : '' }}</span>
    </header>
    <p class="status" :class="{error}" role="status">{{ status }}</p>
    <div class="viewer"><MlCadViewer locale="zh" theme="light" :text-workspace="true" :mode="mode" :background="0xffffff" base-url="https://cdn.jsdelivr.net/gh/mlightcad/cad-data@main/" :fonts-base-url="fontsUrl" @create="initialize" /></div>
  </main>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { MlCadViewer } from '@mlightcad/cad-viewer'
import { AcApDocManager, AcEdOpenMode } from '@mlightcad/cad-simple-viewer'
import { installWebCadApi, type ApiReply } from './webcadApi'
const fontsUrl = location.origin + '/api/v1/fonts/'
const name = ref('drawing.dxf'), readOnly = ref(false), openReadOnly = ref(false), single = ref(false), busy = ref(false), error = ref(false)
const status = ref('正在初始化…'), mode = ref(AcEdOpenMode.Write)
let api: ReturnType<typeof installWebCadApi> | undefined
async function initialize() {
  await AcApDocManager.instance.newDocument({ mode: AcEdOpenMode.Write })
  AcApDocManager.instance.curView.backgroundColor = 0xffffff
  api = installWebCadApi((value, locked) => { name.value = value; readOnly.value = locked; mode.value = locked ? AcEdOpenMode.Read : AcEdOpenMode.Write; single.value = false })
  status.value = '打开 DWG 或 DXF。双击文字修改；保存按钮下载新文件。'
}
async function run(method: string, params: Record<string, unknown> = {}): Promise<ApiReply | undefined> {
  if (!api || busy.value) return
  busy.value = true; error.value = false; status.value = '正在处理…'
  try { const result = await api.request(method, params); error.value = !result.ok; status.value = result.ok ? '操作完成。修改后请保存图纸。' : result.error.message; return result }
  finally { busy.value = false }
}
async function openFile(event: Event) {
  const input = event.target as HTMLInputElement, file = input.files?.[0]
  if (!file) return
  if (name.value !== 'drawing.dxf' && !window.confirm('打开其他图纸会替换当前工作区。请确认修改已保存。')) { input.value = ''; return }
  await run('document.open', { name: file.name, bytes: await file.arrayBuffer(), mode: openReadOnly.value ? 'read' : 'write' }); input.value = ''
}
const save = (format: string) => run('document.download', { format })
const selected = () => [...AcApDocManager.instance.curView.selectionSet.ids]
const group = (method: string) => run(method, { ids: selected() })
async function toggleSelection() { const result = await run('groups.selectionMode', { mode: single.value ? 'whole' : 'single' }); if (result?.ok) single.value = !single.value }
async function createBlock() { const label = window.prompt('共享块名称（选中顶层线、圆、圆弧、多段线或文字后创建）'); if (label) await run('blocks.create', { label, ids: selected(), x: 0, y: 0 }) }
async function copyBlock() {
  const selection = selected()
  if (selection.length !== 1) { error.value = true; status.value = '请只选择一个由本功能创建的共享块。'; return }
  const dx = window.prompt('复制位移 X', '20'); if (dx === null) return
  const dy = window.prompt('复制位移 Y', '0'); if (dy === null) return
  await run('blocks.translate', { id: selection[0], dx: dx.trim() ? Number(dx) : NaN, dy: dy.trim() ? Number(dy) : NaN, copy: true })
}
</script>
<style>
html,body,#app,main{margin:0;width:100%;height:100%;overflow:hidden;font-family:system-ui,"Microsoft YaHei",sans-serif}main{display:flex;flex-direction:column}.workspace-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 14px;background:#f3f7fa;border-bottom:1px solid #d5e0e8;color:#18364c;font-size:13px}.workspace-bar strong{font-size:19px;margin-right:8px}.workspace-bar button,.button{border:1px solid #b3c5d5;border-radius:5px;padding:6px 10px;background:white;color:#163b55;cursor:pointer}.workspace-bar button:disabled{opacity:.45;cursor:default}.filename{margin-left:auto;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.status{margin:0;padding:6px 14px;background:#edf5f5;color:#27544e;font-size:13px;min-height:20px}.status.error{background:#fff2ee;color:#a2341d}.viewer{flex:1;min-height:0;position:relative}.viewer>div{height:100%}
</style>
<style>
.viewer .ml-cad-viewer-container{position:absolute;inset:0}.viewer .ml-file-name{display:none}main.ml-cad-main{width:auto;height:auto;display:block}.workspace-bar{z-index:10;position:relative}.viewer{isolation:isolate}
</style>
