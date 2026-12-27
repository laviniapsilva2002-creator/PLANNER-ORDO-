import { EXERCISES } from '../../shared/data/exercises';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createServer, type Server } from 'node:http';
import { randomBytes } from 'node:crypto';
import { openDb, migrate, type Db } from '../../server/db';
import { makeApp } from '../../server/app';
import type { Config } from '../../server/config';
import { dueNotes, local } from '../../server/reminders';
import { defaultProfile, defaultReminders } from '../../shared/schema';
import { emptyData } from '../../shared/store';
import { FOODS } from '../../shared/foods';

let db: Db, S: ReturnType<typeof makeApp>, api: Server; const calls: any[] = []; let mode = 'tools';
const O = 'http://localhost:9999';
/* imita o formato SSE da Messages API: prova o fluxo do nosso lado, não a API real */
const sse = (blocks: any[], stop: string) => { const ev = (t: string, d: any) => `event: ${t}\ndata: ${JSON.stringify({ type: t, ...d })}\n\n`; let o = ev('message_start', { message: { id: 'msg_1', type: 'message', role: 'assistant', model: 'x', content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } } }); blocks.forEach((b, i) => { if (b.type === 'text') { o += ev('content_block_start', { index: i, content_block: { type: 'text', text: '' } }) + ev('content_block_delta', { index: i, delta: { type: 'text_delta', text: b.text } }); } else o += ev('content_block_start', { index: i, content_block: { ...b, input: {} } }) + ev('content_block_delta', { index: i, delta: { type: 'input_json_delta', partial_json: JSON.stringify(b.input) } }); o += ev('content_block_stop', { index: i }); }); return o + ev('message_delta', { delta: { stop_reason: stop, stop_sequence: null }, usage: { output_tokens: 5 } }) + ev('message_stop', {}); };
const cfg = (x: Partial<Config> = {}): Config => ({ prod: false, port: 0, origin: O, dataKey: randomBytes(32), model: 'modelo-teste', effort: 'medium', aiDaily: 50, vapid: null, cron: 'segredo', anthropicKey: 'chave-teste', ...x });
beforeAll(async () => {
  api = createServer((q, r) => { let b = ''; q.on('data', (c) => (b += c)); q.on('end', () => { const j = JSON.parse(b); calls.push({ body: j, headers: q.headers }); r.writeHead(mode === '401' ? 401 : 200, { 'content-type': mode === '401' ? 'application/json' : 'text/event-stream' }); if (mode === '401') return r.end(JSON.stringify({ type: 'error', error: { type: 'authentication_error', message: 'segredo interno' } })); if (mode === 'refusal') return r.end(sse([], 'refusal')); const last = j.messages[j.messages.length - 1]; const second = Array.isArray(last.content) && last.content.some((c: any) => c.type === 'tool_result'); r.end(second ? sse([{ type: 'text', text: 'Você registrou água.' }], 'end_turn') : sse([{ type: 'tool_use', id: 'toolu_1', name: 'ver_perfil_e_metas', input: {} }], 'tool_use')); }); });
  await new Promise<void>((k) => api.listen(0, '127.0.0.1', k)); const port = (api.address() as any).port;
  db = await openDb(); await migrate(db); S = makeApp(db, cfg({ anthropicBase: `http://127.0.0.1:${port}` }));
}, 60000);
afterAll(async () => { api.close(); await db.close(); });
const req = (path: string, o: { m?: string; b?: unknown; ck?: string; h?: Record<string, string>; raw?: BodyInit } = {}) => S.app.request(path, { method: o.m ?? (o.b !== undefined || o.raw ? 'POST' : 'GET'), headers: { origin: O, ...(o.b !== undefined ? { 'content-type': 'application/json' } : {}), ...(o.ck ? { cookie: o.ck } : {}), ...o.h }, body: o.raw ?? (o.b !== undefined ? JSON.stringify(o.b) : undefined) });
const reg = async (email: string) => { const r = await req('/api/auth/register', { b: { email, password: 'senha-bem-longa' } }); expect(r.status).toBe(200); return r.headers.get('set-cookie')!.split(';')[0]!; };
const T = Date.now(); const water = (id: string, ml: number) => ({ id, date: '2027-01-05', ts: T, ml });

describe('conta', () => {
  it('cadastra, exige sessão, recusa senha errada e origem estranha', async () => {
    const ck = await reg('A@Teste.com'); expect((await (await req('/api/auth/me', { ck })).json()).email).toBe('a@teste.com');
    expect((await req('/api/sync', { b: { cursor: 0, changes: [] } })).status).toBe(401);
    expect((await req('/api/auth/login', { b: { email: 'a@teste.com', password: 'errada-errada' } })).status).toBe(401);
    expect((await req('/api/auth/register', { b: { email: 'a@teste.com', password: 'senha-bem-longa' } })).status).toBe(409);
    expect((await req('/api/auth/register', { b: { email: 'c@teste.com', password: 'curta' } })).status).toBe(400);
    expect((await req('/api/auth/logout', { b: {}, ck, h: { origin: 'https://mal.example' } })).status).toBe(403);
    const [u] = await db.q('select pass from users where email=$1', ['a@teste.com']); expect(u!.pass).not.toContain('senha');
  });
  it('limita tentativas de login', async () => { let last = 0; for (let i = 0; i < 10; i++) last = (await req('/api/auth/login', { b: { email: 'x@y.com', password: 'nao-existe-1' } })).status; expect(last).toBe(429); });
});
describe('sincronização', () => {
  it('guarda criptografado, isola usuários, resolve conflito pelo mais novo e valida', async () => {
    const a = await reg('s1@t.com'), b = await reg('s2@t.com'); const sync = async (ck: string, cursor: number, changes: any[]) => (await req('/api/sync', { ck, b: { cursor, changes } })).json();
    const r1 = await sync(a, 0, [{ c: 'water', id: 'w1', d: water('w1', 300), u: T }]); expect(r1.changes).toHaveLength(1);
    const old = await sync(a, r1.cursor, [{ c: 'water', id: 'w1', d: water('w1', 999), u: T - 1000 }]); expect(old.changes).toHaveLength(0);
    const neu = await sync(a, r1.cursor, [{ c: 'water', id: 'w1', d: water('w1', 500), u: T + 1000 }]); expect(neu.changes[0].d.ml).toBe(500);
    expect((await sync(b, 0, [])).changes).toHaveLength(0);
    const bad = await sync(a, neu.cursor, [{ c: 'water', id: 'w2', d: { id: 'w2', ml: 'muito' }, u: T }]); expect(bad.rejected).toHaveLength(1);
    const del = await sync(a, neu.cursor, [{ c: 'water', id: 'w1', d: null, u: T + 2000 }]); expect(del.changes[0].d).toBeNull();
    await sync(a, 0, [{ c: 'habit', id: 'h', d: null, u: T }, { c: 'water', id: 'w9', d: water('w9', 321), u: T }]);
    const rows = await db.q('select data from records where data is not null'); expect(rows.length).toBeGreaterThan(0); for (const r of rows) expect(Buffer.from(r.data).toString()).not.toContain('"ml"');
  });
});
describe('fotos, exportação e exclusão', () => {
  it('ciclo completo', async () => {
    const a = await reg('f@t.com'), b = await reg('f2@t.com'); const jpg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), randomBytes(500)]);
    const { id } = await (await req('/api/photos', { ck: a, raw: jpg })).json(); const g = await req('/api/photos/' + id, { ck: a }); expect(Buffer.from(await g.arrayBuffer()).equals(jpg)).toBe(true);
    expect((await req('/api/photos/' + id, { ck: b })).status).toBe(404); expect((await req('/api/photos', { ck: a, raw: '<svg onload=x>' })).status).toBe(400);
    await req('/api/sync', { ck: a, b: { cursor: 0, changes: [{ c: 'water', id: 'w', d: water('w', 250), u: T }] } }); const ex = await (await req('/api/export', { ck: a })).json(); expect(ex.data.water[0].ml).toBe(250); expect(ex.photos).toHaveLength(1);
    expect((await req('/api/auth/delete', { ck: a, b: { password: 'errada-errada' } })).status).toBe(400); expect((await req('/api/auth/delete', { ck: a, b: { password: 'senha-bem-longa' } })).status).toBe(200);
    expect((await req('/api/auth/me', { ck: a })).status).toBe(401); for (const t of ['records', 'photos', 'auth']) { const [n] = await db.q(`select count(*)::int as n from ${t} x left join users u on u.id=x.user_id where u.id is null`); expect(n!.n).toBe(0); }
  });
});
describe('widgets', () => {
  it('token lê o resumo, soma água, marca hábito e pode ser revogado', async () => {
    const a = await reg('w@t.com'); const h = { id: 'h1', name: 'Ler', icon: 'book', color: 'pink', target: 1, unit: '', freq: { type: 'daily', days: [], times: 1 }, time: null, remind: false, start: '2026-01-01', paused: false, order: 0 };
    const s = await (await req('/api/sync', { ck: a, b: { cursor: 0, changes: [{ c: 'habit', id: 'h1', d: h, u: T }] } })).json(); expect(s.rejected).toEqual([]);
    const { token, id } = await (await req('/api/tokens', { ck: a, b: { name: 'Celular' } })).json(); const H = { authorization: 'Bearer ' + token, origin: '' };
    const w = await (await req('/api/widget/water', { b: { ml: 200, id: 'fixo-1234' }, h: H })).json(); expect(w.water.ml).toBe(200); expect((await (await req('/api/widget/water', { b: { ml: 200, id: 'fixo-1234' }, h: H })).json()).water.ml).toBe(200);
    expect((await (await req('/api/widget/habit', { b: { id: 'h1', done: true }, h: H })).json()).habits[0].done).toBe(true); expect((await req('/api/sync', { b: { cursor: 0, changes: [] }, h: { authorization: H.authorization } })).status).toBe(401);
    /* treino: próximo exercício antes, durante e depois da sessão */
    const day = w.date as string, it = (k: string, e: string) => ({ key: k, exerciseId: e, sets: 3, min: 8, max: 12, unit: 'reps', load: null, rest: 90 }); const [e1, e2] = [EXERCISES[0]!, EXERCISES[1]!];
    const plan = { id: 'p1', month: day.slice(0, 7), name: 'Janeiro', split: 'AB', days: [{ key: 'A', letter: 'A', name: 'Treino A', weekdays: [new Date(day + 'T12:00').getDay()], groups: [], items: [it('i1', e1.id), it('i2', e2.id)] }] };
    const send = async (c: string, i: string, d: unknown) => (await req('/api/sync', { ck: a, b: { cursor: 0, changes: [{ c, id: i, d, u: Date.now() }] } })).json(); const sum = async () => (await req('/api/widget/summary', { h: H })).json();
    expect((await send('plan', 'p1', plan)).rejected).toEqual([]); expect((await sum()).workout.next).toBe(e1.name); expect((await sum()).nutrition).toMatchObject({ protein: 0, carbs: 0, fat: 0 });
    const st = (done: boolean) => ({ load: 40, reps: 10, rpe: null, done }), en = (k: string, e: string, done: boolean) => ({ key: k, exerciseId: e, min: 8, max: 12, unit: 'reps', rest: 90, planLoad: null, sets: [st(done)] }); const ses = { id: 's1', date: day, start: Date.now(), end: null, planId: 'p1', dayKey: 'A', name: 'Treino A', entries: [en('i1', e1.id, true), en('i2', e2.id, false)] };
    expect((await send('session', 's1', ses)).rejected).toEqual([]); expect((await sum()).workout.next).toBe(e2.name);
    await new Promise((r) => setTimeout(r, 5)); await send('session', 's1', { ...ses, end: Date.now() }); expect((await sum()).workout).toMatchObject({ done: true, next: null });
    await req('/api/tokens/' + id, { m: 'DELETE', ck: a }); expect((await req('/api/widget/summary', { h: H })).status).toBe(401);
  });
});
describe('VYVA AI', () => {
  const ask = async (ck: string, web = false) => { const r = await req('/api/ai/chat', { ck, b: { today: '2027-01-05', hour: 9, web, turns: [{ role: 'user', text: 'Como estou?' }] } }); return { st: r.status, ev: (await r.text()).split('\n').filter((l) => l.startsWith('data:')).map((l) => JSON.parse(l.slice(5))) }; };
  it('usa ferramentas com dados reais, respeita consentimento e não vaza chave nem e-mail', async () => {
    const a = await reg('ia@t.com'); const p = { ...defaultProfile('America/Sao_Paulo'), name: 'Pessoa Teste' }; p.ai = { ...p.ai, corpo: false }; await req('/api/sync', { ck: a, b: { cursor: 0, changes: [{ c: 'profile', id: p.id, d: p, u: T }] } });
    calls.length = 0; mode = 'tools'; const r = await ask(a, true); expect(r.ev.map((e) => e.t)).toEqual(['status', 'text', 'done']); expect(calls).toHaveLength(2);
    const b = calls[0].body; const names = b.tools.map((t: any) => t.name); expect(names).not.toContain('ver_corpo'); expect(names).toContain('ver_treinos'); expect(names).toContain('web_search'); expect(b.thinking).toBeUndefined(); expect(b.thread).toBeFalsy(); expect(b.fallbacks).toBe('default');
    const tr = calls[1].body.messages.at(-1).content.find((c: any) => c.type === 'tool_result'); expect(JSON.stringify(tr)).toContain('não autorizado'); const all = JSON.stringify(calls.map((c) => c.body)); expect(all).not.toContain('ia@t.com'); expect(all).not.toContain('Pessoa Teste'); expect(JSON.stringify(r.ev)).not.toContain('chave-teste');
  });
  it('trata recusa e chave inválida sem expor o erro interno', async () => { const a = await reg('ia2@t.com'); mode = 'refusal'; expect((await ask(a)).ev.at(-1).t).toBe('error'); mode = '401'; const e = (await ask(a)).ev.at(-1); expect(e.v).toContain('ANTHROPIC_API_KEY'); expect(e.v).not.toContain('segredo'); mode = 'tools'; });
  it('sem chave, avisa em vez de simular', async () => { const X = makeApp(db, cfg({ anthropicKey: undefined })); expect((await (await X.app.request('/api/config')).json()).ai).toBe(false); });
});
describe('lembretes', () => {
  const at = (hm: string) => Date.parse(`2027-01-05T${hm}:00-03:00`); const base = () => { const d = emptyData(); const p = defaultProfile('America/Sao_Paulo'); p.sleep = { from: '23:00', to: '07:00' }; d.profile = [p]; d.reminder = defaultReminders().map((r) => ({ ...r, on: true })); return d; };
  it('respeita sono, meta batida e horário local', () => {
    const d = base(); const w = d.reminder.find((r) => r.kind === 'agua')!; Object.assign(w, { every: 120, from: '08:00', to: '22:00' }); expect(local(at('00:10'), 'America/Sao_Paulo')).toEqual({ date: '2027-01-05', min: 10 });
    const f = (t: number) => dueNotes(d, t).filter((n) => n.tag === 'agua').length; expect(f(at('10:02'))).toBe(1); expect(f(at('10:30'))).toBe(0); expect(f(at('03:00'))).toBe(0); d.water = [{ id: 'w', date: '2027-01-05', ts: at('08:00'), ml: 9000 }]; expect(f(at('10:02'))).toBe(0);
  });
  it('não lembra refeição já registrada e avisa compromisso no dia certo', () => {
    const d = base(); const m = d.profile[0]!.meals.find((x) => x.on)!; const n = () => dueNotes(d, at(m.time)).filter((x) => x.tag === 'refeicoes').length; expect(n()).toBe(1); const f = FOODS[0]!; d.mealLog = [{ id: 'm', date: '2027-01-05', slot: m.slot, items: [{ src: 'food', id: f.id, name: f.name, g: 100 }] } as any]; expect(n()).toBe(0);
    d.appointment = [{ id: 'a', title: 'Consulta', date: '2027-01-06', time: '00:30', remind: 60, kind: 'consulta', place: '', notes: '', done: false } as any]; expect(dueNotes(d, at('23:31')).filter((x) => x.tag === 'agenda')).toHaveLength(1);
  });
  it('cron exige segredo', async () => { expect((await req('/api/cron/tick', { b: {} })).status).toBe(401); expect((await req('/api/cron/tick', { b: {}, h: { authorization: 'Bearer segredo' } })).status).toBe(200); });
});
