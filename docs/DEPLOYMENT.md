# 部署与开发

## 运行环境

已构建包需要 Node.js 24+ 和支持 WebGL 的 Chrome/Edge。当前实测环境为 Windows、Node 24、Edge。开发构建使用 pnpm 10.33.4，版本由根目录 `packageManager` 固定；安装依赖时保留 `pnpm-lock.yaml` 和 `patches/`。

DWG↔DXF HTTP 转换默认使用接收方安装的 ODA File Converter。**DWG→DXF** 也可改用 LibreDWG `dwg2dxf`（见下表）。本包不附带 ODA、LibreDWG、Windows 字体或字体授权。跨平台 ODA 和其他浏览器未在本次验证。

## 配置

把 `.env.example` 复制为 `.env`。环境变量优先于 `.env`。

| 变量 | 默认 | 含义 |
| --- | --- | --- |
| `WEBCAD_HOST` | `127.0.0.1` | 构建后服务监听地址 |
| `WEBCAD_PORT` | `5174` | 构建后服务端口 |
| `WEBCAD_ODA_PATH` | 空 | ODA 可执行文件，建议绝对路径 |
| `WEBCAD_DWG_CONVERTER` | `auto` | DWG→DXF 工具：`auto`（有 ODA 用 ODA，否则 LibreDWG）\|`oda`\|`libredwg`；别名 `CAD_DWG_CONVERTER` |
| `WEBCAD_LIBREDWG_PATH` | 空 | LibreDWG `dwg2dxf` 可执行文件或所在目录；也可用 `LIBREDWG_PATH` / `LIBREDWG_DWG2DXF` |
| `WEBCAD_MAX_UPLOAD_BYTES` | `67108864` | HTTP 转换上限，最大可配置 512 MiB；浏览器打开上限固定 64 MiB |
| `WEBCAD_CONVERT_TIMEOUT_MS` | `120000` | 转换进程超时，最大 600000 |
| `WEBCAD_CONVERT_CONCURRENCY` | `1` | 同时转换数，范围 1–8；满载返回 429 |
| `WEBCAD_FONT_DIR` | 空 | 本地字体目录，需包含 `fonts.json` |
| `WEBCAD_REMOTE_FONTS` | `1` | `0` 禁用字体目录中的在线后备资源 |

相对字体/ODA/LibreDWG 路径相对于包根目录解析。无开发机路径回退。健康检查只表示已配置的转换程序文件是否存在，不代表任意 DWG 均可转换成功。**DXF→DWG 写回仅支持 ODA**；LibreDWG 仅用于 DWG→DXF。

## 字体配置

默认向 MLightCAD 的字体 CDN 请求字体目录和所需字体，不上传图纸到该 CDN。需要离线字体时，准备有使用权限的字体目录，并配置 `WEBCAD_FONT_DIR`；该目录中的 `fonts.json` 示例：

```json
[
  { "name": ["FangSong", "FangSong_GB2312", "仿宋", "simfang", "Standard"], "file": "simfang.ttf", "type": "mesh" }
]
```

`file` 使用不含路径的文件名。字体别名应匹配图纸中的文字样式。目录配置错误返回 `FONT_CONFIG_INVALID`。设置 `WEBCAD_REMOTE_FONTS=0` 只关闭字体后备资源；工作区继承的其他在线插件资源仍需按实际使用情况部署，不能据此宣称整套应用已完全离线。

## 启动与开发

```powershell
# 已构建版本，无需 node_modules
node --env-file-if-exists=.env tools/serve.mjs

# 开发环境
pnpm install --frozen-lockfile
pnpm build
pnpm dev

# 验证
pnpm test
pnpm test:core
pnpm test:ui
```

`pnpm dev` 固定使用本机 5174，API 配置读取根目录 `.env`；开发端口可修改命令参数。`pnpm start` 和 `START.cmd` 使用 `WEBCAD_HOST/PORT`。构建脚本按依赖顺序编译各包；`pnpm check` 检查应用类型。

UI 测试自动启动独立的 5197 端口服务并在结束时关闭，需要本机安装 Edge，或用 `WEBCAD_TEST_BROWSER` 指定 Playwright 浏览器通道。可用 `WEBCAD_TEST_PORT` 改端口。设置 `WEBCAD_ODA_PATH` 后会增加真实 ODA 往返测试，所有产物为合成示例图，写入 `verification/`。

## 接入其他项目

推荐将静态页面和 `/api/v1` 转发到同一来源，方便浏览器调用和 iframe 集成。本服务不包含用户认证，默认仅监听本机；用于团队服务器时，将其放在项目现有的认证反向代理后面。浏览器跨源 API 请求默认拒绝，服务端 HTTP 客户端可以直接调用。

纯静态托管可以显示网页和使用浏览器内编辑，但字体服务及 ODA 转换接口需要另行部署。为保持本交付行为，优先运行提供的 Node 服务。

## 目录

`packages/` 保存工作区源码及编译输出；`tools/api.mjs` 是 HTTP 实现；`tools/serve.mjs` 是静态服务；`packages/cad-viewer-example/src/webcadApi.ts` 是浏览器集成实现。接口文档与示例分别位于 `docs/` 和 `examples/`。
