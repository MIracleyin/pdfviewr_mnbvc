import type { ChangeEvent, FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { initMuPDFWebViewer, type MuPDFWebViewer } from 'mupdf-webviewer';
import './App.css';
import { buildDocumentUrl } from './utils/documentUrl';

const VIEWER_ID = 'viewer';
const DEFAULT_DOCUMENT = '/sample.pdf';

const App = () => {
  const [inputValue, setInputValue] = useState(DEFAULT_DOCUMENT);
  const [documentPath, setDocumentPath] = useState(DEFAULT_DOCUMENT);
  const [error, setError] = useState<string | null>(null);
  const viewerRef = useRef<MuPDFWebViewer | null>(null);

  useEffect(() => {
    let cancelled = false;

    const disposeViewer = async () => {
      if (!viewerRef.current) {
        return;
      }
      try {
        await viewerRef.current.document.close();
      } catch (closeError) {
        console.warn('关闭 MuPDF viewer 失败', closeError);
      } finally {
        viewerRef.current = null;
      }
    };

    const loadViewer = async () => {
      const container = document.getElementById(VIEWER_ID);
      if (!container) {
        return;
      }

      await disposeViewer();
      container.innerHTML = '';

      try {
        const viewer = await initMuPDFWebViewer(`#${VIEWER_ID}`, buildDocumentUrl(documentPath), {
          libraryPath: 'lib',
          licenseKey: import.meta.env.VITE_MUPDF_LICENSE_KEY,
        });

        if (cancelled) {
          await viewer.document.close();
          return;
        }

        viewer.toast.show({ type: 'success', content: 'Document opened' });
        viewer.viewer.defineAnnotSelectMenu({
          html: "<div id='custom-highlight-menu'>自定义高亮菜单</div>",
          style: '#custom-highlight-menu { padding: 16px; min-width: 180px; background-color: #1d4ed8; color: #fff; }',
          tool: viewer.refs.annotation.tool.HIGHLIGHT,
        });
        viewerRef.current = viewer;
      } catch (cause) {
        const containerEl = document.getElementById(VIEWER_ID);
        viewerRef.current = null;
        if (!cancelled && containerEl) {
          printError(cause, containerEl);
        }
      }
    };

    void loadViewer();

    return () => {
      cancelled = true;
      void disposeViewer();
    };
  }, [documentPath]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError('请输入可访问的 PDF 路径。');
      return;
    }
    setError(null);
    setDocumentPath(trimmed);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setInputValue(event.target.value);
  };

  return (
    <div className="app-shell">
      <div className="path-bar">
        <form onSubmit={handleSubmit} className="path-form" noValidate>
          <label htmlFor="pdf-path-input">PDF 路径</label>
          <div className="path-form__controls">
            <input
              id="pdf-path-input"
              value={inputValue}
              onChange={handleChange}
              placeholder="/sample.pdf 或 POSIX 绝对路径"
            />
            <button type="submit">加载</button>
          </div>
          {error ? (
            <p className="path-form__error" role="alert">
              {error}
            </p>
          ) : (
            <p className="path-form__hint">支持 HTTP(S) 链接或 POSIX 绝对路径（将通过 Vite /@fs 暴露）。</p>
          )}
        </form>
      </div>
      <div className="viewer-wrapper">
        <div id={VIEWER_ID}></div>
      </div>
    </div>
  );
};

const printError = (error: unknown, container: HTMLElement): void => {
  const message =
    '本地开发默认无需许可证。如需自定义域名测试，请在 https://webviewer.mupdf.com/account 申请 Trial License。';
  const root = createRoot(container);
  root.render(
    <div className="viewer-error">
      <h1>
        <code>initMuPDFWebViewer()</code> Error
      </h1>
      <h2>{String(error)}</h2>
      <p>{message}</p>
    </div>,
  );
};

export default App;
