import type { RibbonTabModel } from '@mlightcad/ribbon'
import { textWorkspaceTabs } from '../src/component/ribbon/textWorkspaceTabs'

describe('hosted text workspace ribbon', () => {
  const base: RibbonTabModel[] = [{ id: 'home', title: 'Home', groups: [{
    id: 'draw', title: 'Draw', collections: [{ id: 'actions', items: [
      { id: 'cmd-line', type: 'button', label: 'Line' },
      { id: 'cmd-erase', type: 'button', label: 'Erase' },
      { id: 'cmd-undo', type: 'button', label: 'Undo', disabled: true },
      { id: 'cmd-redo', type: 'button', label: 'Redo', disabled: false }
    ] }]
  }] }, { id: 'insert', title: 'Insert', groups: [{ id: 'text', title: 'Text',
    collections: [{ id: 'text-actions', items: [{ id: 'cmd-mtext', type: 'button', label: 'MText' }] }]
  }] }, { id: 'mtext-editor-context', title: 'Text Editor', groups: [] },
  { id: 'hatch-context', title: 'Hatch', groups: [] }]

  it('keeps only text commands and the live text contextual tab by default', () => {
    const result = textWorkspaceTabs(base)
    expect(result.map(tab => tab.id)).toEqual(['home', 'mtext-editor-context'])
    const items = result[0].groups![0].collections![0].items
    expect(items.map(item => item.id)).toEqual(['cmd-mtext', 'cmd-erase', 'cmd-undo', 'cmd-redo'])
    expect(items.map(item => item.label)).toEqual(['新增文字', '删除选中', '撤销', '重做'])
    expect(items[2].disabled).toBe(true)
    expect(items[3].disabled).toBe(false)
    expect(result[1]).toBe(base[2])
  })
  it('does not mutate the full ribbon, command IDs, or source labels', () => {
    const snapshot = JSON.stringify(base)
    textWorkspaceTabs(base)
    expect(JSON.stringify(base)).toBe(snapshot)
  })
  it('accepts empty or lazy tabs and never fabricates unavailable commands', () => {
    const result = textWorkspaceTabs([{ id: 'empty', title: 'Empty' }])
    expect(result[0].groups![0].collections![0].items).toEqual([])
  })
})
