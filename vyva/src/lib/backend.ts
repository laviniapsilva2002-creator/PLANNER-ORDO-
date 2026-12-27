import { z } from 'zod';
import type { Proposal } from '../../shared/ai';
import { allowed, contextLine, reportPrompt, systemPrompt, TOOL_STATUS } from '../../shared/ai';
import { getFull } from './store';
import { today } from '../../shared/dates';
export interface Change { c: string; id: string; d: unknown; u: number }
export interface Host { account: string; merge: (x: Change[]) => Promise<boolean>; get: <T>(k: string) => Promise<T | undefined>; set: (k: string, v: unknown) => Promise<unknown>; changed: () => void }
export type Turn = { role: 'user' | 'assistant'; text: string };
export interface AiOut { text: string; sources?: { title: string; url: string }[]; proposal?: Proposal; cut?: boolean }
export interface AiOpts { web: boolean; signal: AbortSignal; onText: (t: string) => void; onStatus: (t: string) => void }
export interface Backend {
  kind: 'server' | 'artifact' | 'local'; start(h: Host): Promise<void>; stop(): void; push(x: Change[]): Promise<Change[]>;
  photos: { max: string; upload(b: Blob): Promise<string>; url(id: string): string; remove(id: string): Promise<void> } | null;
  ai: { webNote: string; chat(t: Turn[], o: AiOpts): Promise<AiOut>; report(from: string, to: string, o: AiOpts): Promise<AiOut> } | null; aiWhy: string;
  save(name: string, data: string): Promise<void>; push_key: string | null;
}
export const api = async <T>(path: string, body?: unknown, method?: string): Promise<T> => {
  let r: Response; try { r = await fetch('/api' + path, { method: method ?? (body === undefined ? 'GET' : 'POST'), headers: body === undefined ? {} : { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) }); } catch { throw Object.assign(new Error('Sem conexão com o servidor.'), { offline: true }); }
  const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error ?? 'Falha no servidor.'), { status: r.status }); return j as T;
};
/* ---------- servidor VYVA ---------- */
export function serverBackend(cfg: { ai: boolean; push: string | null }): Backend {
  let h: Host, cursor = 0, iv = 0;
  const stream = async (path: string, body: unknown, o: AiOpts): Promise<AiOut> => {
    const r = await fetch('/api/ai/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: o.signal }).catch((e) => { if (o.signal.aborted) throw e; throw new Error('Sem conexão com o servidor.'); });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error ?? 'A IA não respondeu.'); const out: AiOut = { text: '' }; const rd = r.body!.pipeThrough(new TextDecoderStream()).getReader(); let buf = '', end = false;
    const eat = (l: string) => { if (!l.startsWith('data:')) return; const e = JSON.parse(l.slice(5)); if (e.t === 'text') { out.text += e.v; o.onText(out.text); } else if (e.t === 'status') o.onStatus(e.v); else if (e.t === 'proposal') out.proposal = e.v; else if (e.t === 'sources') out.sources = e.v; else if (e.t === 'done') end = true; else if (e.t === 'error') { if (out.text) { out.cut = true; end = true; } else throw new Error(e.v); } };
    try { for (;;) { const { value, done } = await rd.read(); if (done) break; buf += value; const L = buf.split('\n'); buf = L.pop()!; L.forEach(eat); } } catch (e) { if (o.signal.aborted && out.text) return { ...out, cut: true }; throw e; }
    if (!end) out.cut = true; if (!out.text) throw new Error('A conexão caiu antes da resposta.'); return out;
  };
  const when = () => ({ today: today(), hour: new Date().getHours() });
  return {
    kind: 'server', push_key: cfg.push, aiWhy: 'Falta configurar a chave da Anthropic no servidor (ANTHROPIC_API_KEY).',
    async start(x) { h = x; cursor = (await h.get<number>('cursor')) ?? 0; iv = window.setInterval(() => { if (document.visibilityState === 'visible') h.changed(); }, 45000); }, stop() { clearInterval(iv); },
    async push(list) { const bad: Change[] = []; let i = 0, more = true; while (i < list.length || more) { const part = list.slice(i, i + 300); i += 300; const r = await api<{ cursor: number; more: boolean; changes: Change[]; rejected: { c: string; id: string }[] }>('/sync', { cursor, changes: part }); /* o marcador só avança depois que os registros estão gravados no aparelho */ const kept = await h.merge(r.changes); cursor = r.cursor; if (kept) await h.set('cursor', cursor); more = r.more; bad.push(...part.filter((p) => r.rejected.some((q) => q.c === p.c && q.id === p.id))); } return bad; },
    photos: { max: 'Até 1000 fotos, criptografadas no seu servidor.', async upload(b) { const r = await fetch('/api/photos', { method: 'POST', body: b }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error ?? 'Não foi possível enviar a foto.'); return j.id; }, url: (id) => '/api/photos/' + id, async remove(id) { await api('/photos/' + id, undefined, 'DELETE'); } },
    ai: cfg.ai ? { webNote: 'Pesquisa em fontes de saúde reconhecidas e cita os links.', chat: (turns, o) => stream('chat', { ...when(), web: o.web, turns }, o), report: (from, to, o) => stream('report', { ...when(), from, to }, o) } : null,
    async save(name, data) { const u = URL.createObjectURL(new Blob([data], { type: 'application/json' })); const a = document.createElement('a'); a.href = u; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); },
  };
}
/* ---------- página privada no claude.ai ---------- */
type Any = any; // tipos da plataforma são resolvidos em tempo de execução
const use = (n: string, ms = 12000): Promise<Any> => { const c = (window as Any).claude; if (!c?.use) return Promise.resolve(null); return Promise.race([c.use(n).catch(() => null), new Promise((r) => setTimeout(() => r(null), ms))]); };
const LOGS = ['water', 'habitLog', 'checkin', 'mealLog'];
/** Um documento por registro; os diários são agrupados por período, com um campo por item, para não passar do limite de documentos. */
export const shard = (x: Change, date?: string) => (LOGS.includes(x.c) && date ? `${x.c}~${date.slice(0, 7)}${x.c === 'mealLog' ? '~' + Math.min(2, Math.floor((Number(date.slice(8)) - 1) / 10)) : ''}` : `${x.c}~${x.id}`);
const AI_ERR: Record<string, string> = { not_granted: 'Você não autorizou o uso do Claude nesta página.', sampling_disabled: 'O Claude não está disponível para esta conta.', rate_limited: 'Limite de uso atingido por agora. Tente mais tarde.', session_expired: 'Entre novamente no claude.ai.', refused: 'A IA não pôde responder a esse pedido. Tente reformular ou procure um profissional.', prompt_too_large: 'A conversa ficou longa demais. Comece uma nova.' };
export async function artifactBackend(): Promise<{ backend: Backend; account: string }> {
  const [db, user, sample, assets, downloads] = await Promise.all([use('db'), use('user'), use('sample'), use('assets'), use('downloads')]); const id: string | null = user ? await user.id().catch(() => null) : null; const on = !!(db && id); const lim = sample ? await sample.limits().catch(() => null) : null;
  let off: (() => void) | null = null; const where = new Map<string, string>(), known = new Map<string, Set<string>>();
  const ask = async (input: Any, o: AiOpts, extra: Any): Promise<AiOut> => { try { const r = await sample(input, { cache: false, signal: o.signal, onText: ({ text }: Any) => o.onText(text), ...extra }); return { text: r.text, cut: r.truncated, ...(r.sources?.length ? { sources: r.sources.filter((s: Any) => /^https?:/.test(s.url)).map((s: Any) => ({ title: s.title || s.url, url: s.url })) } : {}) }; } catch (e: Any) { if (e?.text && e.code !== 'refused') return { text: e.text, cut: true }; if (e?.code === 'cancelled') throw new DOMException('', 'AbortError'); throw new Error(AI_ERR[e?.code] ?? 'A IA não respondeu. Tente de novo.'); } };
  const canPhoto = !!(on && assets);
  const backend: Backend = {
    kind: on ? 'artifact' : 'local', push_key: null, aiWhy: 'A assistente usa o Claude da sua conta e só funciona com a página aberta no claude.ai.',
    start: (h) => new Promise((ok) => {
      if (!on) return ok(); const t = setTimeout(ok, 10000);
      off = db.collection('data/users/' + id).onSnapshot((q: Any) => { const list: Change[] = []; for (const ch of q.docChanges()) { if (ch.type === 'removed') continue; const r = (ch.doc.data()?.r ?? {}) as Record<string, { u: number; j: string }>; const c = ch.doc.id.split('~')[0]!; known.set(ch.doc.id, new Set(Object.keys(r))); for (const [k, v] of Object.entries(r)) { where.set(`${c}/${k}`, ch.doc.id); try { list.push({ c, id: k, u: Number(v.u), d: JSON.parse(v.j) }); } catch { /* item ilegível é ignorado */ } } } void h.merge(list); if (!q.metadata.fromCache) { clearTimeout(t); ok(); } }, () => { clearTimeout(t); ok(); });
    }), stop() { off?.(); },
    async push(list) {
      if (!on || !list.length) return []; const g = new Map<string, Record<string, { u: number; j: string }>>();
      for (const x of list) { const doc = where.get(`${x.c}/${x.id}`) ?? shard(x, (x.d as { date?: string } | null)?.date); where.set(`${x.c}/${x.id}`, doc); (g.get(doc) ?? g.set(doc, {}).get(doc)!)[x.id] = { u: x.u, j: JSON.stringify(x.d ?? null) }; }
      for (const [k, r] of g) { const ref = db.doc(`data/users/${id}/${k}`); try { if (known.has(k)) await ref.update({ r }); else { const s = await ref.get(); if (s.exists) await ref.update({ r }); else await ref.set({ r }); known.set(k, new Set()); } } catch (e: Any) { if (e?.code === 'quota_exceeded') throw new Error('O espaço de dados desta página acabou.'); throw Object.assign(new Error('Não foi possível salvar na nuvem agora.'), { offline: e?.code === 'unavailable' }); } } return [];
    },
    photos: canPhoto ? { max: 'As fotos ficam nos arquivos desta página, visíveis a quem puder editá-la.', async upload(b) { const r = await assets.upload(b).catch((e: Any) => { throw new Error(e?.code === 'quota_or_state' ? 'O espaço de fotos acabou.' : 'Não foi possível enviar a foto.'); }); return r.id; }, url: (x) => '/_blob/' + x, async remove(x) { await assets.delete(x); } } : null,
    ai: sample ? {
      webNote: lim?.webSearch ? 'Pesquisa geral na web, com links. Seus dados pessoais não entram nessa pergunta.' : '',
      async chat(turns, o) {
        const s = getFull(), rules = systemPrompt(o.web), last = turns[turns.length - 1]!.text;
        if (o.web) return ask([{ role: 'user', content: `${rules}\n\nNesta pergunta você não tem acesso aos dados da pessoa: dê informação geral, prefira fontes oficiais e revisões científicas, e avise se a resposta depender de dados individuais.` }, { role: 'user', content: last }], o, { webSearch: true });
        let proposal: Proposal | undefined; const tools = lim?.tools ? allowed(s).slice(0, lim.tools.maxCount).map((t) => ({ name: t.name, description: t.description.slice(0, 1000), inputSchema: z.toJSONSchema(t.schema), execute: (i: unknown) => { o.onStatus(TOOL_STATUS[t.name] ?? 'Consultando'); const p = t.schema.safeParse(i); if (!p.success) throw new Error('Parâmetros inválidos: ' + p.error.issues[0]?.message); return JSON.stringify(t.run(p.data as never, { store: getFull(), today: today(), onProposal: (x) => { proposal = x; } })).slice(0, 30000); } })) : [];
        const r = await ask([{ role: 'user', content: rules }, ...turns.slice(-20).map((t, i, a) => ({ role: t.role, content: i === a.length - 1 ? `${contextLine(today(), new Date().getHours())}\n\n${t.text}` : t.text }))], o, tools.length ? { tools } : {}); return proposal ? { ...r, proposal } : r;
      }, report: (from, to, o) => ask([{ role: 'user', content: systemPrompt(false) }, { role: 'user', content: reportPrompt(getFull(), from, to) }], o, {}),
    } : null,
    async save(name, data) { if (!downloads) throw new Error('O download não está disponível nesta visualização.'); await downloads.save({ filename: name, data }).catch((e: Any) => { throw new Error(e?.code === 'cancelled' || e?.code === 'declined' ? 'Download cancelado.' : 'Não foi possível baixar.'); }); },
  };
  return { backend, account: 'art-' + (id ?? 'local') };
}
