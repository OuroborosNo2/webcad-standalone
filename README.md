# WebCAD 独立交付版

面向需要独立看图、编辑文字、操作对象分组与共享块、导出图纸的项目组。本包包含源码、已构建网页、通用示例、版本化接口和验证记录。无需原项目的 Python 服务、任务数据库或业务模板。

## 先运行

1. 安装 Node.js 24 或更高版本。解压到普通本地目录，例如 `D:\WebCAD`。
2. 将 `.env.example` 复制为 `.env`。需要打开或保存 DWG 时，安装 ODA File Converter，并填写 `WEBCAD_ODA_PATH` 的实际绝对路径。只使用 DXF 时可以留空。
3. 双击 `START.cmd`，或在包目录执行 `node --env-file-if-exists=.env tools/serve.mjs`。
4. 浏览器打开 `http://127.0.0.1:5174/`，点击“打开图纸”，选择 `examples/sample.dxf`。

已构建版本启动只需要 Node，无需安装前端开发依赖。默认字体目录使用在线资源；离线字体配置见 [部署说明](docs/DEPLOYMENT.md)。ODA 和系统字体不在包内。

## 阅读顺序

当前功能已整理到 [功能清单](docs/FEATURES.md) 和 [使用说明](docs/USER_GUIDE.md)。主要包括文字增删改、撤销重做、DXF 增量保存、对象分组与独立复制、共享块与实例同步、文字显示修正、矢量 PDF 导出，以及 DWG/DXF 转换。共享块定义的高级修改通过浏览器接口提供。

**本包不包含 ODA 安装程序。** 仅包含 ODA 调用接口和配置支持；DWG 打开、保存和格式转换需要接收方单独安装 ODA File Converter。DXF 打开、编辑、保存和 PDF 导出无需 ODA。

- [使用说明](docs/USER_GUIDE.md)：文字编辑、分组、共享块、保存、PDF。
- [新增功能清单](docs/FEATURES.md)：继承的基础能力、保留的通用增强与独立版新增内容。
- [HTTP 接口](docs/HTTP_API.md) 与 [OpenAPI](docs/openapi.json)：服务端文件转换、状态、字体。
- [浏览器接口](docs/BROWSER_API.md)：实体读取、文字修改、分组、共享块与 iframe 集成。
- [部署与开发](docs/DEPLOYMENT.md)：环境变量、重新构建、测试、迁移。
- [验证记录](docs/VERIFICATION.md)：本交付版的验证范围与限制。

## 修改源码

使用 pnpm 10.33.4，在包目录执行：

```powershell
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

也可运行 `SETUP.cmd` 完成依赖安装和构建。修改前端后必须重新构建，`START.cmd` 提供的是构建后的版本。

## 接口约定

HTTP 根路径为 `/api/v1`。浏览器接口为 `window.WebCAD.request(method, params)`，版本 `1.0`。图纸的编辑状态在当前浏览器内，HTTP 转换服务不保存图纸、任务或历史版本。接入方负责业务存储和用户权限。

本版本的新增功能验收重点是文字增删改、对象分组、共享块以及对应的 DXF/DWG 保存回读。复杂代理对象、任意几何编辑和任意第三方图纸的完整兼容性不在该验收范围内。

原项目许可证见 [LICENSE](LICENSE)，依赖许可证见 `THIRD_PARTY_LICENSES/`。通用示例为程序生成，不含项目业务图纸。
