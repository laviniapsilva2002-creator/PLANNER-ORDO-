/** Cópia local por conta. Se o navegador bloquear o IndexedDB, o app segue em memória e a sincronização cuida do resto. */
export interface Row { k: string; c: string; id: string; d: unknown; u: number; p: 0 | 1 }
let dbp: Promise<IDBDatabase | null> | null = null;
const open = () => (dbp ??= new Promise((ok) => { try { const r = indexedDB.open('vyva', 1); r.onupgradeneeded = () => { r.result.createObjectStore('rows', { keyPath: 'k' }); r.result.createObjectStore('meta'); }; r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); r.onblocked = () => ok(null); } catch { ok(null); } }));
const range = (a: string) => IDBKeyRange.bound(a + '|', a + '|\uffff');
const run = async <T>(store: string, mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> => { const db = await open(); if (!db) return; return new Promise((ok) => { try { const t = db.transaction(store, mode); const r = f(t.objectStore(store)); t.oncomplete = () => ok(r ? r.result : undefined); t.onerror = t.onabort = () => ok(undefined); } catch { ok(undefined); } }); };
export const readAll = async (acc: string): Promise<Row[]> => (await run('rows', 'readonly', (s) => s.getAll(range(acc)))) as Row[] ?? [];
/* O navegador pode cancelar uma gravação em curso quando a página fecha. Por isso, o que a pessoa acabou de registrar vai antes, de forma imediata, para um rascunho no localStorage, que só sai depois que o IndexedDB confirma. */
const J = 'vyva-j|';
const note = (r: Row) => { try { localStorage.setItem(J + r.k, JSON.stringify(r)); } catch { /* sem espaço ou bloqueado: resta o IndexedDB */ } };
export const done = (r: Row) => { try { const s = localStorage.getItem(J + r.k); if (s && (JSON.parse(s) as Row).u <= r.u) localStorage.removeItem(J + r.k); } catch { /* fica para a próxima abertura */ } };
const drafts = (acc: string): Row[] => { const o: Row[] = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i)!; if (k.startsWith(`${J}${acc}|`)) o.push(JSON.parse(localStorage.getItem(k)!) as Row); } } catch { /* sem rascunhos */ } return o; };
/** Responde se a gravação foi confirmada. */
export async function write(acc: string, list: Omit<Row, 'k'>[]): Promise<boolean> {
  const rows = list.map((r): Row => ({ c: r.c, id: r.id, d: r.d, u: r.u, p: r.p, k: `${acc}|${r.c}/${r.id}` })); rows.forEach((r) => { if (r.p) note(r); });
  let ok = false; await run('rows', 'readwrite', (s) => { rows.forEach((r) => s.put(r)); s.transaction.addEventListener('complete', () => { ok = true; }); s.transaction.commit?.(); }); if (ok) rows.forEach(done); return ok;
}
/** Traz de volta o que ficou no rascunho porque a página fechou antes da confirmação. */
export const recover = drafts;
export const wipe = async (acc: string) => { drafts(acc).forEach((r) => localStorage.removeItem(J + r.k)); await run('rows', 'readwrite', (s) => { s.delete(range(acc)); }); await run('meta', 'readwrite', (s) => { s.delete(range(acc)); }); };
export const getMeta = <T>(acc: string, k: string) => run('meta', 'readonly', (s) => s.get(`${acc}|${k}`)) as Promise<T | undefined>;
export const setMeta = (acc: string, k: string, v: unknown) => run('meta', 'readwrite', (s) => { s.put(v, `${acc}|${k}`); });
