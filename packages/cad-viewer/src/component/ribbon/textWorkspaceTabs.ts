import type { RibbonItemModel, RibbonTabModel } from '@mlightcad/ribbon'

/** Presentation only: reuse command IDs and disabled states, never edit a drawing. */
export function textWorkspaceTabs(tabs: RibbonTabModel[]): RibbonTabModel[] {
  const items = new Map<string, RibbonItemModel>()
  for (const tab of tabs) {
    for (const group of tab.groups ?? []) {
      for (const collection of group.collections ?? []) {
        for (const item of collection.items) items.set(item.id, item)
      }
    }
  }
  const labels: Record<string, string> = {
    'cmd-mtext': '新增文字',
    'cmd-erase': '删除选中',
    'cmd-undo': '撤销',
    'cmd-redo': '重做'
  }
  const commands = Object.entries(labels).flatMap(([id, label]) => {
    const item = items.get(id)
    return item ? [{ ...item, label, size: 'large' as const }] : []
  })
  return [{
    id: 'home',
    title: '图纸编辑',
    groups: [{
      id: 'workspace-text',
      title: '双击原文字修改 · Esc 取消选择',
      orientation: 'row',
      collections: [{ id: 'workspace-text-actions', layout: 'row', items: commands }]
    }, {
      id: 'workspace-groups', title: '复制与移动', orientation: 'row',
      collections: [{ id: 'workspace-group-actions', layout: 'row', items: [
        ['webcadcopy', '复制选中'], ['webcadmove', '移动选中']
      ].flatMap(([command, label]) => {
        const item = items.get('cmd-' + command)
        return item ? [{ ...item, label, size: 'large' as const }] : []
      }) }]
    }]
  }, ...tabs.filter(tab => tab.id === 'mtext-editor-context')]
}
