import { useSyncExternalStore } from 'react';
import { COLLECTIONS, defaultProfile, defaultReminders, schemas, type Collection, type Rec } from '../../shared/schema';
import { emptyData, full, type Data, type Full } from '../../shared/store';
import { today } from '../../shared/dates';
import * as idb from './idb';
import type { Backend, Change } from './backend';

type Cell = { d: unknown; u: number; p: 0 | 1 };
const cells = new Map<Collection, Map<string, Cell>>(COLLECTIONS.map((c) => [c, new Map()]));
let account = '', backend: Backend | null = null, snap: Full, day = today(), timer = 0, running = false, again = false;
export type SyncState = { s: 'ok' | 'pendente' | 'offline' | 'local' | 'erro'; n: number; msg?: string };
let sync: SyncState = { s: 'ok', n: 0 }; const subs = new Set<() => void>();
const tz = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Sao_Paulo';
const cache = new Map<Collection, unknown[]>();
function rebuild(touched?: Iterable<Collection>) {
  for (const c of touched ?? COLLECTIONS) cache.set(c, [...cells.get(c)!.values()].filter((x) => x.d != null).map((x) => x.d));
  const d = emptyData() as unknown as Record<string, unknown[]>; for (const c of COLLECTIONS) d[c] = cache.get(c) ?? [];
  if (!d.profile!.length) d.profile = [defaultProfile(tz())];
  const got = new Map((d.reminder as Rec<'reminder'>[]).map((r) => [r.id, r])); d.reminder = defaultReminders().map((r) => got.get(r.id) ?? r);
  snap = full(d as unknown as Data, day); subs.forEach((f) => f());
}
rebuild();
const setSync = (x: SyncState) => { sync = x; subs.forEach((f) => f()); };
const pending = () => { const o: Change[] = []; for (const [c, m] of cells) for (const [id, x] of m) if (x.p) o.push({ c, id, d: x.d, u: x.u }); return o; };
/** Aplica o que veio do servidor: vale o registro mais novo; dado inválido é ignorado. */
export async function merge(list: Change[]): Promise<boolean> {
  const t = new Set<Collection>(), rows: Omit<idb.Row, 'k'>[] = [];
  for (const x of list) { const m = cells.get(x.c as Collection); if (!m) continue; const cur = m.get(x.id); if (cur && (cur.u > x.u || (cur.u === x.u && !cur.p))) continue; if (x.d != null && !schemas[x.c as Collection].safeParse(x.d).success) continue; m.set(x.id, { d: x.d, u: x.u, p: 0 }); t.add(x.c as Collection); rows.push({ c: x.c, id: x.id, d: x.d, u: x.u, p: 0 }); }
  if (!rows.length) return true; const w = idb.write(account, rows); rebuild(t); return w;
}
async function flush() {
  if (!backend) return; if (running) { again = true; return; } running = true;
  try { do { again = false; const out = pending(); const bad = await backend.push(out); for (const x of out) { const m = cells.get(x.c as Collection)!, cur = m.get(x.id); if (cur && cur.u === x.u && cur.p) { cur.p = 0; void idb.write(account, [{ c: x.c, id: x.id, d: cur.d, u: cur.u, p: 0 }]); } } if (bad.length) console.warn('registros recusados', bad); const n = pending().length; setSync({ s: backend.kind === 'local' ? 'local' : n ? 'pendente' : bad.length ? 'erro' : 'ok', n, ...(bad.length ? { msg: `${bad.length} registro(s) não foram aceitos` } : {}) }); } while (again); }
  catch (e) { const n = pending().length; setSync({ s: navigator.onLine === false || (e as { offline?: boolean }).offline ? 'offline' : 'erro', n, msg: (e as Error).message }); clearTimeout(timer); timer = window.setTimeout(flush, 30000); }
  finally { running = false; }
}
export const syncNow = () => flush();
const soon = () => { clearTimeout(timer); timer = window.setTimeout(flush, 600); };
export function putMany(list: { [C in Collection]: { c: C; d: Rec<C> } }[Collection][]) {
  const u = Date.now(), t = new Set<Collection>();
  for (const { c, d } of list) { const p = schemas[c].safeParse(d); if (!p.success) { const i = p.error.issues[0]; throw new Error(`Valor inválido em ${i?.path.join('.') || c}`); } const m = cells.get(c)!; m.set(d.id, { d: p.data, u: Math.max(u, (m.get(d.id)?.u ?? 0) + 1), p: 1 }); t.add(c); }
  void idb.write(account, list.map(({ c, d }) => ({ c, id: d.id, ...cells.get(c)!.get(d.id)! }))); rebuild(t); if (backend && backend.kind !== 'local') sync = { s: 'pendente', n: pending().length }; soon();
}
export const put = <C extends Collection>(c: C, d: Rec<C>) => putMany([{ c, d } as never]);
export function del(c: Collection, id: string) { const m = cells.get(c)!, x = m.get(id); if (!x) return; const u = Math.max(Date.now(), x.u + 1); m.set(id, { d: null, u, p: 1 }); void idb.write(account, [{ c, id, d: null, u, p: 1 }]); rebuild([c]); soon(); }
export async function openAccount(acc: string, b: Backend) {
  closeAccount(); account = acc; backend = b; for (const r of await idb.readAll(acc)) cells.get(r.c as Collection)?.set(r.id, { d: r.d, u: r.u, p: r.p });
  const back = idb.recover(acc).filter((r) => { const m = cells.get(r.c as Collection), cur = m?.get(r.id); if (!m || (cur && cur.u >= r.u)) { idb.done(r); return false; } m.set(r.id, { d: r.d, u: r.u, p: 1 }); return true; }); if (back.length) void idb.write(acc, back); rebuild(); await b.start({ account: acc, merge, get: (k) => idb.getMeta(acc, k), set: (k, v) => idb.setMeta(acc, k, v), changed: () => void flush() });
  if (cells.get('profile')!.size) void flush(); else await Promise.race([flush(), new Promise((r) => setTimeout(r, 8000))]);
}
export function closeAccount() { backend?.stop(); backend = null; account = ''; clearTimeout(timer); cells.forEach((m) => m.clear()); rebuild(); }
export const wipeLocal = async () => { const a = account; closeAccount(); await idb.wipe(a); };
export const getBackend = () => backend!;
export const getFull = () => snap;
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const useFull = () => useSyncExternalStore(sub, () => snap);
export const useSync = () => useSyncExternalStore(sub, () => sync);
export const useToday = () => useSyncExternalStore(sub, () => day);
export const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (x) => (x % 36).toString(36)).join('');
if (typeof window !== 'undefined') { const tick = () => { const n = today(); if (n !== day) { day = n; rebuild([]); } }; setInterval(tick, 20000); addEventListener('focus', () => { tick(); if (backend) void flush(); }); addEventListener('online', () => void flush()); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void flush(); else tick(); }); }
