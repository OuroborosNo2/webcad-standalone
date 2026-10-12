import { AcApContext, AcApDocManager } from '../app'
import { AcGePoint3d } from '@mlightcad/data-model'
import { AcEdCommand, AcEdOpenMode, AcEdPromptPointOptions, AcEdPromptStatus } from '../editor'

export class AcApObjectGroupCmd extends AcEdCommand {
  constructor(private action: 'create' | 'ungroup' | 'single' | 'whole' | 'copy' | 'move') {
    super()
    this.mode = AcEdOpenMode.Write
    this.recordsUndoStack = action !== 'single' && action !== 'whole'
  }
  async execute(context: AcApContext) {
    const groups = context.doc.objectGroups
    const selection = context.view.selectionSet
    if (this.action === 'single' || this.action === 'whole') {
      groups.singleSelection = this.action === 'single'
      selection.clear()
      this.notify(groups.singleSelection ? '单对象模式：可编辑组内文字，分组关系保留。' : '整组模式：点击组内任意对象选择整组。')
      return
    }
    const ids = selection.ids
    if (!ids.length) { this.notify('请先点选或框选对象。', 'warning'); return }
    // Validate before asking for points or modifying anything.
    try { groups.validate(ids) } catch (error) { this.notify(String((error as Error).message), 'warning'); return }
    if (this.action === 'create') {
      // Membership conflicts are user input errors, not partial edits.
      try { const name = groups.create(ids); this.notify(`已建立分组 ${name}`) }
      catch (error) { this.notify((error as Error).message, 'warning') }
    } else if (this.action === 'ungroup') {
      this.notify(`已解除 ${groups.ungroup(ids)} 个分组，图形保留。`)
    } else {
      // Keep the selected IDs, but hide grips before point picking. Otherwise
      // an endpoint click can start a grip drag instead of accepting the base.
      selection.clear()
      const editor = AcApDocManager.instance.editor
      const first = await editor.getPoint(new AcEdPromptPointOptions('指定基点（Esc取消）：'))
      if (first.status !== AcEdPromptStatus.OK || !first.value) return
      const prompt = new AcEdPromptPointOptions('指定目标点（Esc取消）：')
      prompt.basePoint = new AcGePoint3d(first.value)
      prompt.useBasePoint = true
      prompt.useDashedLine = true
      const next = await editor.getPoint(prompt)
      if (next.status !== AcEdPromptStatus.OK || !next.value) return
      const resultIds = groups.translate(ids, {
        x: next.value.x - first.value.x, y: next.value.y - first.value.y,
        z: (next.value.z ?? 0) - (first.value.z ?? 0)
      }, this.action === 'copy')
      selection.clear()
      selection.add(resultIds)
      this.notify(this.action === 'copy' ? '已复制，副本与原组独立。请保存当前DWG。' : '已移动，请保存当前DWG。')
    }
  }
}
