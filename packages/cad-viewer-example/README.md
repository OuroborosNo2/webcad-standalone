# WebCAD 独立应用入口

本包为独立中文工作区，支持本地文件、文字、分组、共享块、下载保存及版本化接口。

请从仓库根目录运行，使用当前交付文档：

- [快速开始](../../README.md)
- [使用说明](../../docs/USER_GUIDE.md)
- [HTTP 接口](../../docs/HTTP_API.md)
- [浏览器接口](../../docs/BROWSER_API.md)

`src/App.vue` 是页面，`src/webcadApi.ts` 是公共浏览器接口。
Vite 和 `tools/serve.mjs` 共用 `tools/api.mjs`，开发与构建后服务使用相同路由。
