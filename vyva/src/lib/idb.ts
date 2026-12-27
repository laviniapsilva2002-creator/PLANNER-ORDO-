/** Cópia local por conta. Se o navegador bloquear o IndexedDB, o app segue em memória e a sincronização cuida do resto. */
export interface Row { k: string; c: string; id: string; d: unknown; u: number; p: 0 | 1 }
let dbp: Promise<IDBDatabase | null> | null = null;
const open = () => (dbp ??= new Promise((ok) => { try { const r = indexedDB.open('vyva', 1); r.onupgradeneeded = () => { r.result.createObjectStore('rows', { keyPath: 'k' }); r.result.createObjectStore('meta'); }; r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); r.onblocked = () => ok(null); } catch { ok(null); } }));
const range = (a: string) => IDBKeyRange.bound(a + '|', a + '|\uffff');
const run = async <T>(store: string, mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> => { const db = await open(); if (!db) return; return new Promise((ok) => { try { const t = db.transaction(store, mode); const r = f(t.objectStore(store)); t.oncomplete = () => ok(r ? r.result : undefined); t.onerror = t.onabort = () => ok(undefined); } catch { ok(undefined); } }); };
export const readAll = async (acc: string): Promise<Row[]> => (await run('rows', 'readonly', (s) => s.getAll(range(acc)))) as Row[] ?? [];
export const write = (acc: string, rows: Omit<Row, 'k'>[]) => run('rows', 'readwrite', (s) => { rows.forEach((r) => s.put({ ...r, k: `${acc}|${r.c}/${r.id}` })); });
export const wipe = async (acc: string) => { await run('rows', 'readwrite', (s) => { s.delete(range(acc)); }); await run('meta', 'readwrite', (s) => { s.delete(range(acc)); }); };
export const getMeta = <T>(acc: string, k: string) => run('meta', 'readonly', (s) => s.get(`${acc}|${k}`)) as Promise<T | undefined>;
export const setMeta = (acc: string, k: string, v: unknown) => run('meta', 'readwrite', (s) => { s.put(v, `${acc}|${k}`); });
