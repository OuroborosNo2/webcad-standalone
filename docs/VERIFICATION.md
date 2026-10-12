# 验证记录

交付版本：WebCAD Standalone 1.0.0。验证日期：2026 年 10 月 12 日。

## 环境

Windows、Node.js 24.14.1、pnpm 10.33.4、Edge 无头浏览器。ODA 往返测试使用本机已安装的 ODA File Converter 26.4.0；ODA 不随包分发。

## 已完成的验证

| 项目 | 结果 | 证据 |
| --- | --- | --- |
| 开发服务 health/OpenAPI | 通过 | 独立启动 Vite 后实际请求 |
| 锁文件依赖安装 | 通过 | `pnpm install --frozen-lockfile` |
| 工作区顺序构建与类型检查 | 通过 | `pnpm build`；浏览器接口类型声明检查 |
| 核心增量保存、分组、共享块、字体默认和块属性显示 | 72 项通过 | `pnpm test:core` |
| HTTP 状态、错误契约、大小限制、繁忙、隔离与临时清理 | 7 项通过 | `pnpm test` |
| 打开合成 DXF、文字增删改 | 通过 | `verification/ui-result.json` |
| 整组/单对象选择、分组独立复制 | 通过 | 同上 |
| 共享块创建、插入、定义修改 | 通过 | 同上 |
| 增量 DXF 导出并重新打开 | 通过 | 同上 |
| 场景矢量 PDF 导出 | 通过，渲染后目视核对 | `verification/sample.pdf`、`verification/pdf-preview.png` |
| 只读修改拦截、未知方法错误 | 通过 | `verification/ui-result.json` |
| 真实 ODA 的 DXF→DWG→DXF，并在浏览器回读 | 通过 | `verification/sample.dwg`、`verification/ui-result.json` |
| 同源 iframe 初始化、请求/响应、文件字节传递 | 通过 | `verification/ui-result.json` |

核心测试使用内存/合成夹具。HTTP 测试中的转换超时和容量限制通过可控转换桩验证；真实 ODA 成功往返单独由浏览器集成测试覆盖。不能把转换桩通过理解为已验证所有 ODA 故障场景。

界面截图见 `verification/workspace.png`。页面工具栏可见，合成图的中文、修改后的英文、几何和块实例显示正常。PDF 目视核对了相同内容，避免仅以生成了文件或 `%PDF` 文件头判断成功。

## 未覆盖范围

没有用业务图纸运行原项目流程。未验证任意图纸、全部 CAD 对象、任意几何编辑的完整保存、全部字体组合、其他操作系统或多人共享部署。复杂图纸应在接入方选定的代表样本上补充验收。

场景 PDF 的文字以轮廓输出，通常不可搜索；渐变填充会拒绝导出。图纸状态保存在浏览器内，刷新和换图前需要保存。接收方需自行提供 ODA 与字体。

## 复现

依次运行 `pnpm test`、`pnpm test:core`、`pnpm test:ui`。前端源码发生变化后先执行 `pnpm build`。UI 测试会重新生成合成图的验证产物，不使用业务模板。
