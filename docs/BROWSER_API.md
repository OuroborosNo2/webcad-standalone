# 浏览器集成接口

页面初始化后提供 `window.WebCAD`。版本为 `1.0`，公共调用统一为 `request(method, params)`，返回 Promise。不要依赖内部 `AcApDocManager`、私有数据库字段或测试全局变量。

```javascript
// 同一页面可先检查 window.WebCAD；尚未创建时等待 webcad.ready 事件。
const result = await window.WebCAD.request('entities.list', { offset: 0, limit: 200 });
if (!result.ok) throw new Error(result.error.message);
console.log(result.data.items);
```

## 响应协议

成功：`{ ok: true, data, requestId }`。

失败：`{ ok: false, error: { code, message, requestId } }`。

每个页面只允许一个 API 请求正在执行，调用方应逐个 `await`；并发请求返回 `BUSY`。所有编辑检查只读状态和当前命令是否结束。操作坐标为图纸世界坐标，位移和字高使用图纸单位，Z 为 0；插入块的旋转角以度为单位。

## 文档、实体和选择

| method | params | data |
| --- | --- | --- |
| `document.info` | `{}` | `{name, readOnly, apiVersion}` |
| `document.open` | `{name, bytes, mode?}` | `{name, readOnly}` |
| `document.export` | `{}` | `{name, bytes, mime}`，当前 DXF |
| `document.download` | `{format}`，`dxf` / `dwg` / `pdf` | `{downloaded:true, name}` |
| `entities.list` | `{offset?:0, limit?:200}` | `{total, offset, items:[{id,type,layer,text?}]}` |
| `selection.get` | `{}` | `{ids}` |
| `selection.set` | `{ids}`，空数组可清除 | `{ids}`，按当前分组选择模式展开 |

`document.open.bytes` 必须是 `ArrayBuffer` 或 `Uint8Array`，不接收 base64 或普通数字数组；大小为 1–64 MiB。`name` 为不含路径的 `.dwg` 或 `.dxf` 文件名。`mode` 为 `write`（默认）或 `read`。DWG 会调用同源转换接口。打开会替换当前文档，接入方须先处理未保存内容。解析和字形渲染完成后返回；渲染超过 90 秒返回 `RENDER_TIMEOUT`，文档可能已经载入，应检查当前界面后决定下一步。

`document.export.bytes` 为 `Uint8Array`，不下载文件，可直接交给项目自身的存储接口。导出会提交正在编辑的文字，其他绘图命令未结束则拒绝。增量保存主要保证文字、分组和共享块；其他编辑类型不在本版完整回写范围内。

`document.download` 触发浏览器下载，不覆盖本机源文件。PDF 为当前布局的 A4 横向矢量轮廓；下载成功只表示已触发下载，文件落点由浏览器决定。

`entities.list` 返回模型空间顶层实体，`offset` 为非负整数，`limit` 为 1–1000。块定义内部实体用 `blocks.describe` 读取。句柄属于当前文档，换图后必须重新取得。

## 文字

| method | params | data |
| --- | --- | --- |
| `text.create` | `{text, x, y, height?:2.5}` | `{id}` |
| `text.update` | `{id, text}` | `{id}` |
| `text.delete` | `{id}` | `{id}` |

文字内容长度为 1–10000。新建为顶层 TEXT，字高须大于 0。更新和删除支持模型空间顶层 TEXT/MTEXT，不支持属性文字或块内文字；共享块成员应使用 `blocks.update`。MTEXT 的 `text` 使用 CAD 原始内容格式，如 `\\P` 换行。锁定图层会拒绝修改。

## 对象分组

| method | params | data |
| --- | --- | --- |
| `groups.list` | `{}` | `{groups:[{name,ids}], singleSelection}` |
| `groups.create` | `{ids}`，至少两个实体 | `{name}` |
| `groups.ungroup` | `{ids}` | `{removed}` |
| `groups.selectionMode` | `{mode:'single'|'whole'}` | `{mode}` |
| `groups.translate` | `{ids, dx, dy, copy}` | `{ids}`，移动或复制后的实体 |

IDs 为 1–1000 个非空句柄，重复值会去重。分组支持顶层 LINE、CIRCLE、ARC、LWPOLYLINE、TEXT、MTEXT、无属性 INSERT。`copy` 必须是布尔值。需要整组移动时，使用 `selection.get` 返回的完整选区；直接传入组内部分成员会按实际传入对象执行，不隐式补齐。分组名称使用 `WEBCAD_GROUP_` 前缀；只管理本功能创建的分组。

## 共享块

| method | params | data |
| --- | --- | --- |
| `blocks.list` | `{}` | `{blocks:[{name,label,instances:[{id,x,y}]}]}` |
| `blocks.describe` | `{name}` | `{name,members:[{id,type,text?,height?}]}` |
| `blocks.create` | `{label,ids,x?:0,y?:0}` | `{id}`，首个 INSERT |
| `blocks.insert` | `{name,x,y,rotation?:0,scale?:1}` | `{id}` |
| `blocks.translate` | `{id,dx,dy,copy}` | `{id}` |
| `blocks.update` | `{name,edits}` | `{name}` |

`name` 使用 `blocks.list` 的完整名称，带 `WEBCAD_BLOCK_` 前缀。`label` 最大 80 字符，不接受 CAD 名称非法字符。创建只支持顶层 LINE、CIRCLE、ARC、LWPOLYLINE、TEXT、MTEXT，不能含现有分组成员、嵌套块、尺寸或属性。`x/y` 为创建时基点，默认为原点。`scale` 必须为正数。

`edits` 长度为 1–1000，每项为 `{id,text?,height?,radius?,dx?,dy?,remove?}`。同一成员不能重复提交；半径只适用于圆/圆弧，文字/字高只适用于 TEXT/MTEXT，半径和字高须大于 0，位移为块局部坐标。修改前检查全部成员；不能删除全部成员。定义修改同步影响所有实例，任一实例所在图层锁定时拒绝。

```javascript
const listed = await WebCAD.request('blocks.list');
if (!listed.ok) throw new Error(listed.error.message);
const name = listed.data.blocks[0]?.name;
if (name) {
  const detail = await WebCAD.request('blocks.describe', {name});
  if (!detail.ok) throw new Error(detail.error.message);
  const text = detail.data.members.find(x => x.type === 'TEXT');
  if (text) console.log(await WebCAD.request('blocks.update', {
    name, edits: [{id: text.id, text: '共享内容'}]
  }));
}
```

## iframe 协议

支持同源父页面嵌入。子页面准备好后发送 `{type:'webcad.ready',version:'1.0'}`。父页面向 iframe 的 `contentWindow` 发送：

```javascript
iframe.contentWindow.postMessage({
  type: 'webcad.request', version: '1.0', id: crypto.randomUUID(),
  method: 'document.info', params: {}
}, location.origin);
```

响应：`{type:'webcad.response',version:'1.0',id,...reply}`。`id` 为父页面关联编号，长度不超过 128；`requestId` 为子页面实际处理编号。两边均核对 `event.origin` 和 `event.source`，不使用 `'*'`。

文件字节通过结构化克隆传递 ArrayBuffer/Uint8Array。不要先 JSON 序列化。收到失败响应时按 `error.code` 处理；超时代表结果未知，先检查状态，不自动重放编辑操作。可运行示例位于 `/examples/embed.html`，源码为 `examples/embed.html`。

## 错误码

`BUSY`：上一请求未结束；`EDITOR_BUSY`：绘图或文字命令未结束；`READ_ONLY`：只读；`INVALID_ARGUMENT`：参数错误；`ENTITY_NOT_FOUND`：句柄无效；`UNSUPPORTED_ENTITY`：不支持此对象；`LAYER_LOCKED`：图层锁定；`METHOD_NOT_FOUND`：方法不存在；`OPEN_FAILED`：解析失败；`RENDER_TIMEOUT`：渲染超时；`OPERATION_FAILED`：底层 CAD 操作拒绝，详见 message。文件转换错误透传 HTTP API 的 code/message。

在 v1 内可增加字段或方法；接入方忽略未知响应字段。公共 TypeScript 类型见 [webcad-api.d.ts](webcad-api.d.ts)。
