import { createRoot } from 'react-dom/client';
import './styles.css';
import { App } from './app';
/* A página do claude.ai pode trocar de versão ao vivo: guarda o ponto em que a pessoa estava. */
if (__ARTIFACT__) { const h = (window as any).claude?.hot; try { h?.snapshot?.(() => ({ hash: location.hash })); const d = h?.data as { hash?: string } | undefined; if (d?.hash) location.hash = d.hash; } catch { /* sem recarga ao vivo */ } }
createRoot(document.getElementById('root')!).render(<App />);
if (__ARTIFACT__) (window as any).claude?.hot?.ready?.();
else if ('serviceWorker' in navigator && import.meta.env.PROD) addEventListener('load', () => void navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready).then((r) => r.active?.postMessage({ keep: performance.getEntriesByType('resource').map((e) => new URL(e.name)).filter((u) => u.origin === location.origin && u.pathname.startsWith('/assets/')).map((u) => u.pathname) })).catch(() => {}));
