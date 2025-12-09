# pdfviewr_mnbvc

使用 React + MuPDF WebViewer 构建的极简 PDF 预览工具，整体实现参考 [官方 React Sample](https://github.com/ArtifexSoftware/mupdf-webviewer-react-sample)，并额外提供一个路径输入框，可加载 HTTP(S) 地址或本机 POSIX 绝对路径。

## 功能概览

- POSIX 绝对路径校验与友好错误提示。
- 内嵌 MuPDF WebViewer 提供分页、缩放、搜索等内建阅读能力。
- 自适应布局，头部简介 + 输入区 + 预览区的最小结构。
- 基于 Vitest + Testing Library 的单元测试覆盖关键逻辑。

## 目录结构

```
.
├─ frontend/                  # React + Vite 前端
│  ├─ src/components/         # PathInput、PdfViewer 组件
│  ├─ src/utils/              # POSIX 路径校验工具
│  ├─ src/tests               # Vitest & RTL 测试
│  └─ ...
└─ specs/pdf_web_preview/     # 需求、方案、任务文档
```

## 快速开始

```bash
cd frontend
npm install
npm run dev   # 会自动复制 node_modules/mupdf-webviewer/lib 到 public/lib
```

浏览器访问 `http://localhost:5173`，默认会加载 `public/sample.pdf`。如需加载本地文件，请输入 POSIX 绝对路径（例如 `/Users/you/docs/demo.pdf`），系统会自动通过 Vite `/@fs` 映射读取；也可以粘贴 HTTP(S) PDF 链接。

> ⚠️ 若需要在非 localhost 域名运行，请到 [MuPDF WebViewer 控制台](https://webviewer.mupdf.com/account) 申请 License，并在 `.env` 中配置 `VITE_MUPDF_LICENSE_KEY=<your-key>`。

## 测试

```bash
cd frontend
npm run test
```

当前测试覆盖：

- `isPosixAbsolutePath` 工具函数的正反用例
- `PathInput` 组件的输入、提交与错误提示行为

## 参考

- [MuPDF WebViewer Developer Documentation](https://webviewer-docs.mupdf.com)（官方 API/特性说明）


