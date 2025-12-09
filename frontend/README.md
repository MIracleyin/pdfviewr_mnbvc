# MuPDF Path Viewer (frontend)

该目录包含基于官方 [mupdf-webviewer-react-sample](https://github.com/ArtifexSoftware/mupdf-webviewer-react-sample) 改写的 Vite + React + TypeScript 前端。除了保留 sample 的 Viewer 初始化逻辑外，还新增一个路径输入框，可加载 HTTP(S) 链接或本地 POSIX 绝对路径（通过 Vite `/@fs` 暴露）。

## 开发命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 本地开发（自动复制 `mupdf-webviewer/lib` 到 `public/lib`） |
| `npm run build` | 生成静态产物（同样自动复制 `lib` 资源） |
| `npm run preview` | 预览打包结果 |
| `npm run lint` | 运行 ESLint |
| `npm run test` | 使用 Vitest 执行单元测试 |

## 关键依赖

- [`mupdf-webviewer`](https://webviewer-docs.mupdf.com)：负责 PDF 渲染与阅读交互。
- `react` / `react-dom`：UI 框架。
- `vitest` + `@testing-library/react`：组件与工具函数测试。

> 如需在非 `localhost` 域名运行，请在根目录创建 `.env` 并设置 `VITE_MUPDF_LICENSE_KEY=<your-key>`；license 申请见 [MuPDF WebViewer 控制台](https://webviewer.mupdf.com/account)。

详情请参考项目根目录的 `README.md` 与 `specs/pdf_web_preview/` 文档。 
