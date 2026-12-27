/* Versão publicada como página do Claude: simula window.claude conforme o contrato (docs congelados, merge, 256 KiB). */
import { expect, test } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';
import { open } from './util';
const D = new URL('../../dist-artifact/', import.meta.url).pathname; const TYPE: Record<string, string> = { html: 'text/html', js: 'text/javascript', css: 'text/css', woff2: 'font/woff2' };
test.skip(!existsSync(D + 'index.html'), 'rode npm run build:artifact antes');
test('salva no banco da página, reabre em outro aparelho e conversa com a IA', async ({ browser }) => {
  const store: Record<string, unknown> = {}; const errs: string[] = [];
  const make = async () => {
    const c = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'pt-BR' }); const p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    await c.route('https://pagina.test/**', (r) => { const f = new URL(r.request().url()).pathname.slice(1) || 'index.html'; return existsSync(D + f) ? r.fulfill({ body: readFileSync(D + f), contentType: TYPE[f.split('.').pop()!] }) : r.fulfill({ status: 404 }); });
    await c.exposeFunction('__put', (k: string, v: unknown) => { if (JSON.stringify(v).length > 262144) throw new Error('grande demais'); store[k] = v; }); await c.exposeFunction('__all', () => store);
    await p.addInitScript(() => {
      const w = window as any; const snap = (path: string, v: any) => ({ id: path.split('/').pop(), exists: v !== undefined, data: () => v && Object.freeze(v), metadata: { fromCache: false, hasPendingWrites: false } }); const merge = (a: any, b: any): any => { const o = { ...a }; for (const k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge(o[k] ?? {}, b[k]) : b[k]; return o; };
      const bad = (path: string, even: boolean) => { if ((path.split('/').length % 2 === 0) !== even || !/^[\w\-.~:@+/]+$/.test(path)) throw new TypeError('caminho inválido ' + path); };
      const db = { doc: (path: string) => { bad(path, true); return { get: async () => snap(path, (await w.__all())[path]), set: (v: any) => w.__put(path, v), update: async (v: any) => { const cur = (await w.__all())[path]; if (!cur) throw { code: 'invalid_argument' }; await w.__put(path, merge(cur, v)); } }; }, collection: (path: string) => { bad(path, false); return { onSnapshot: (next: any) => { void w.__all().then((a: any) => { const docs = Object.keys(a).filter((k) => k.startsWith(path + '/')).map((k) => snap(k, a[k])); next({ docs, size: docs.length, empty: !docs.length, docChanges: () => docs.map((doc, i) => ({ type: 'added', doc, oldIndex: -1, newIndex: i })), metadata: { fromCache: false } }); }); return () => {}; } }; } };
      const sample = Object.assign(async (input: any, o: any) => { if (input.at(-1).role !== 'user') throw { code: 'invalid_argument' }; const t = o.tools?.[0]; const r = t ? String(await t.execute({})) : ''; const text = o.webSearch ? 'Resposta geral.' : r ? 'Li seus dados.' : 'Oi.'; o.onText?.({ text, delta: text }); return { text, truncated: false, ...(o.webSearch ? { sources: [{ url: 'https://www.who.int/', title: 'OMS' }] } : {}) }; }, { limits: async () => ({ webSearch: true, tools: { maxCount: 20 } }) });
      const N: any = { db, user: { id: async () => 'u_1' }, sample, assets: null, downloads: { save: async ({ filename }: any) => { w.__saved = filename; } } }; w.claude = { use: async (n: string) => N[n] ?? null };
    }); await p.goto('https://pagina.test/'); return p;
  };
  const p = await make(); await p.getByRole('heading', { name: 'Vamos nos conhecer' }).waitFor(); await p.getByLabel('Como quer que eu chame você?').fill('Alex'); for (let i = 0; i < 3; i++) await p.getByRole('button', { name: 'Continuar' }).click(); await p.getByRole('button', { name: 'Abrir o VYVA' }).click();
  await open(p, 'agua'); await p.getByRole('button', { name: 'Adicionar 500 ml' }).click(); await p.getByRole('button', { name: 'Adicionar 300 ml' }).click(); await expect.poll(() => (JSON.stringify(store).match(/\\"ml\\":/g) ?? []).length).toBe(2); expect(Object.keys(store).every((k) => k.startsWith('data/users/u_1/'))).toBe(true);
  await open(p, 'ia'); await p.getByRole('textbox').last().fill('Como estou?'); await p.getByRole('button', { name: 'Enviar' }).click(); await expect(p.getByText('Li seus dados.')).toBeVisible();
  const q = await make(); await expect(q.getByRole('heading', { level: 1 })).toContainText('Alex'); await open(q, 'agua'); await expect(q.getByText('800', { exact: false }).first()).toBeVisible();
  await open(q, 'perfil'); await q.getByRole('button', { name: 'Conta' }).click(); await q.getByRole('button', { name: 'Exportar' }).click(); await expect.poll(() => q.evaluate(() => (window as any).__saved)).toContain('.json'); expect(errs).toEqual([]);
});
