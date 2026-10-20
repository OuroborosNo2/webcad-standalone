# HTTP 接口

版本：1.0。根路径：`/api/v1`。机器可读契约：[openapi.json](openapi.json)，服务运行时也可访问 `/api/v1/openapi.json`。

## 路由

| 方法 | 路径 | 请求 | 成功响应 |
| --- | --- | --- | --- |
| GET | `/health` | 无 | 200，服务状态、转换工具可用性（ODA/LibreDWG 偏好）、当前并发 |
| GET | `/capabilities` | 无 | 200，版本、格式、上传上限、转换超时与工具偏好 |
| GET | `/openapi.json` | 无 | 200，OpenAPI 3.1 文档 |
| POST | `/conversions/dwg-to-dxf?filename=drawing.dwg` | 原始 DWG 字节 | 200，AutoCAD 2010 ASCII DXF 字节 |
| POST | `/conversions/dxf-to-dwg?filename=drawing.dxf` | 原始 ASCII DXF 字节 | 200，AutoCAD 2010 DWG 字节 |
| GET | `/fonts/fonts.json` | 无 | 200，CAD 字体目录数组 |
| GET | `/fonts/{filename}` | 字体文件名 | 200，本地字体；或 302，在线字体地址 |

表中路径均相对于 `/api/v1`。错误均返回 JSON，不会用 HTTP 200 包装失败。

## 转换请求

请求头必须是 `Content-Type: application/octet-stream`，请求体直接放文件字节，**不是 multipart/form-data，也不是 JSON/base64**。查询参数只允许一个 `filename`，不得包含文件夹、控制字符或其他路径信息，长度不超过 180 字符；扩展名须与输入格式一致。

输入先进行大小、扩展名与基本格式检查，再交由配置的转换器处理。**DWG→DXF** 由 `WEBCAD_DWG_CONVERTER` 决定（`auto` / `oda` / `libredwg`）；**DXF→DWG** 仅 ODA。该检查不能代替转换器对完整 CAD 文件的校验。接口不接受服务器文件路径或远程 URL。

转换为同步请求，每次使用独立临时目录，成功、失败后均清理。客户端断开后会取消当前转换。默认 64 MiB 输入限制、120 秒转换超时、单进程内一个并发；忙时返回 429 和 `Retry-After: 2`。建议客户端超时大于上传时间加转换超时，不要无条件自动重试。

成功响应包含 `Content-Type: application/octet-stream`、`Content-Disposition` 和 `X-Request-Id`。`Content-Disposition` 的 `filename*` 保留 UTF-8 中文文件名。响应为下载字节，服务端不保留可再次下载的任务。

```powershell
curl.exe --fail-with-body -X POST "http://127.0.0.1:5174/api/v1/conversions/dxf-to-dwg?filename=sample.dxf" -H "Content-Type: application/octet-stream" --data-binary "@examples/sample.dxf" --output sample.dwg
```

`curl --output` 在失败时也可能写入 JSON 错误；务必检查退出码，不要把错误文件作为 CAD 图纸使用。更完整的 Node 调用示例见 `examples/convert.mjs`，它先检查状态码再保存。

## 状态响应示例

```json
{
  "apiVersion": "1.0",
  "service": "webcad",
  "status": "ok",
  "converter": {
    "available": true,
    "preference": "auto",
    "oda": true,
    "libredwg": false,
    "dwgToDxf": true,
    "dxfToDwg": true,
    "active": 0,
    "maxConcurrent": 1
  },
  "requestId": "server-generated-uuid"
}
```

`status: ok` 表示 HTTP 服务可用。`converter.available` 表示当前配置下至少有一条转换方向可用（不泄露本机路径）。`preference` 为 `WEBCAD_DWG_CONVERTER`。未配置任何转换器时，服务仍正常提供 DXF 编辑所需页面和接口说明。

## 错误响应

```json
{
  "error": {
    "code": "INVALID_FILENAME",
    "message": "filename must be a plain .dxf file name, without a path.",
    "requestId": "server-generated-uuid"
  }
}
```

| HTTP | code | 调用方处理 |
| --- | --- | --- |
| 400 | `INVALID_QUERY`, `INVALID_FILENAME`, `EMPTY_FILE`, `REQUEST_ABORTED` | 修正参数或重新上传完整文件 |
| 403 | `ORIGIN_NOT_ALLOWED` | 使用同源页面或由业务后端请求 |
| 404 | `NOT_FOUND` | 检查路由或字体文件 |
| 405 | `METHOD_NOT_ALLOWED` | 按 `Allow` 响应头使用方法 |
| 413 | `PAYLOAD_TOO_LARGE` | 减小输入；必要时由部署方调整上限 |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | 改用原始二进制请求体 |
| 422 | `INVALID_CAD_FILE`, `CONVERSION_FAILED` | 核对文件格式和完整性 |
| 429 | `CONVERTER_BUSY` | 等待后再试 |
| 500 | `INTERNAL_ERROR` | 保留请求编号，检查服务端运行环境 |
| 503 | `CONVERTER_UNAVAILABLE`, `FONT_CONFIG_INVALID` | 修正部署配置 |
| 504 | `CONVERSION_TIMEOUT` | 检查文件复杂度或调整超时 |

连接已经断开时通常无法接收错误体；内部取消状态为 `REQUEST_ABORTED`。错误体不返回本机路径或转换器原始日志。调用方应记录 `X-Request-Id`，展示 `message`，按 `code` 分支处理。

## 版本和调用边界

在 v1 内只增加兼容字段，不更改现有字段含义。破坏性修改应发布 `/api/v2`。浏览器请求需同源，不提供通配跨源授权。字体目录成功响应直接使用 CAD 渲染器需要的数组结构，不额外包裹 `data`。所有 API 响应均提供请求编号响应头。
