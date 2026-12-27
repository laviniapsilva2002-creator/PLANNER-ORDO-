import { Hono, type Context } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { getCookie, setCookie, deleteCookie } from 'hono/cookie';
import { streamSSE } from 'hono/streaming';
import { secureHeaders } from 'hono/secure-headers';
import { z } from 'zod';
import type { Db } from './db';
import type { Config } from './config';
import { Box, checkPass, hashPass, same, sha, token, uid } from './crypto';
import { schemas, COLLECTIONS, day, type Collection } from '../shared/schema';
import { emptyData, full, type Data } from '../shared/store';
import { addTotals, totals } from '../shared/foods';
import { due, index, isDone, logId, overall } from '../shared/habits';
import { dayFor } from '../shared/training';
import { dayWater } from '../shared/insights';
import { addDays, weekStart } from '../shared/dates';
import { aiError, makeAi, type Ev } from './ai';
import { local, makePush } from './reminders';
import { EXERCISES } from '../shared/data/exercises';

type Env = { Variables: { user: string; email: string } };
const cred = z.object({ email: z.email().max(200).transform((s) => s.trim().toLowerCase()), password: z.string().min(10, 'Use pelo menos 10 caracteres.').max(200) });
const COOKIE = 'vyva'; const DAYS = 60;

export function makeApp(db: Db, cfg: Config) {
  const box = new Box(cfg.dataKey), ai = makeAi(cfg), push = makePush(cfg, db); const app = new Hono<Env>();
  const hits = new Map<string, { n: number; t: number }>();
  const limit = (key: string, max: number, ms: number) => { const now = Date.now(); if (hits.size > 5000) for (const [k, v] of hits) if (v.t < now) hits.delete(k); const h = hits.get(key); if (!h || h.t < now) { hits.set(key, { n: 1, t: now + ms }); return true; } return ++h.n <= max; };
  const ip = (c: Context) => (cfg.prod ? c.req.header('x-forwarded-for')?.split(',').pop()?.trim() : '') || 'local';
  const err = (c: Context, s: 400 | 401 | 403 | 404 | 409 | 413 | 429 | 503, m: string) => c.json({ error: m }, s);
  const body = async <S extends z.ZodType>(c: Context, s: S): Promise<z.infer<S>> => { const r = s.safeParse(await c.req.json().catch(() => null)); if (!r.success) throw new Bad(r.error.issues[0]?.message ?? 'Dados inválidos'); return r.data; };
  class Bad extends Error {}

  app.use('*', secureHeaders({ crossOriginResourcePolicy: 'same-origin', referrerPolicy: 'no-referrer', strictTransportSecurity: cfg.prod ? 'max-age=31536000; includeSubDomains' : false, contentSecurityPolicy: { defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'"], imgSrc: ["'self'", 'blob:', 'data:'], fontSrc: ["'self'", 'data:'], connectSrc: ["'self'"], workerSrc: ["'self'"], objectSrc: ["'none'"], baseUri: ["'none'"], formAction: ["'self'"], frameAncestors: ["'none'"] }, permissionsPolicy: { camera: ['self'], microphone: [], geolocation: [] } }));
  app.onError((e, c) => { if (e instanceof Bad) return err(c, 400, e.message); console.error(c.req.method, c.req.path, e instanceof Error ? e.message : e); return c.json({ error: 'Erro no servidor. Tente de novo.' }, 500); });
  app.get('/api/health', async (c) => { await db.q('select 1'); return c.json({ ok: true }); });
  app.use('/api/*', async (c, next) => { c.header('Cache-Control', 'no-store'); if (!['GET', 'HEAD'].includes(c.req.method) && !c.req.path.startsWith('/api/widget/') && c.req.path !== '/api/cron/tick') { const o = c.req.header('origin'); if (o !== cfg.origin && !(!cfg.prod && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o ?? ''))) return err(c, 403, 'Origem não permitida.'); } await next(); });
  app.use('/api/sync', bodyLimit({ maxSize: 4e6 })); app.use('/api/photos', bodyLimit({ maxSize: 4e6 })); app.use('/api/auth/*', bodyLimit({ maxSize: 1e4 })); app.use('/api/ai/*', bodyLimit({ maxSize: 3e5 })); app.use('/api/widget/*', bodyLimit({ maxSize: 1e4 })); app.use('/api/push/*', bodyLimit({ maxSize: 1e4 })); app.use('/api/timer', bodyLimit({ maxSize: 1e4 }));

  /* ---------- conta ---------- */
  const open = async (c: Context, user: string) => { const t = token(); await db.q(`insert into auth(hash,user_id,expires,agent) values($1,$2,now() + interval '${DAYS} days',$3)`, [sha(t), user, (c.req.header('user-agent') ?? '').slice(0, 200)]); setCookie(c, COOKIE, t, { httpOnly: true, secure: cfg.origin.startsWith('https'), sameSite: 'Lax', path: '/', maxAge: DAYS * 86400 }); };
  app.get('/api/config', (c) => c.json({ ai: ai.ready, push: cfg.vapid?.pub ?? null, invite: !!cfg.invite }));
  app.post('/api/auth/register', async (c) => {
    if (!limit('reg:' + ip(c), cfg.prod ? 8 : 200, 36e5)) return err(c, 429, 'Muitas tentativas. Aguarde e tente de novo.'); const b = await body(c, cred.extend({ invite: z.string().max(100).optional() })); if (cfg.invite && !same(b.invite ?? '', cfg.invite)) return err(c, 403, 'Código de convite inválido.');
    const id = uid(); const r = await db.q('insert into users(id,email,pass) values($1,$2,$3) on conflict(email) do nothing returning id', [id, b.email, await hashPass(b.password)]); if (!r.length) return err(c, 409, 'Já existe uma conta com esse e-mail.'); await open(c, id); return c.json({ email: b.email });
  });
  const dummy = hashPass('senha-inexistente');
  app.post('/api/auth/login', async (c) => {
    const b = await body(c, z.object({ email: z.string().max(200).transform((s) => s.trim().toLowerCase()), password: z.string().max(200) })); if (!limit('in:' + ip(c), 30, 9e5) || !limit('in:' + b.email, 8, 9e5)) return err(c, 429, 'Muitas tentativas. Aguarde 15 minutos.');
    const [u] = await db.q<{ id: string; pass: string }>('select id, pass from users where email=$1', [b.email]); if (!(await checkPass(b.password, u?.pass ?? (await dummy))) || !u) return err(c, 401, 'E-mail ou senha incorretos.'); await db.q('delete from auth where expires < now()'); await open(c, u.id); return c.json({ email: b.email });
  });
  const who = async (c: Context) => { const t = getCookie(c, COOKIE); if (!t) return null; const [u] = await db.q<{ id: string; email: string }>('select u.id, u.email from auth a join users u on u.id=a.user_id where a.hash=$1 and a.expires > now()', [sha(t)]); return u ?? null; };
  app.get('/api/auth/me', async (c) => { const u = await who(c); return u ? c.json({ email: u.email }) : err(c, 401, 'Entre na sua conta.'); });
  app.post('/api/auth/logout', async (c) => { const t = getCookie(c, COOKIE); if (t) await db.q('delete from auth where hash=$1', [sha(t)]); deleteCookie(c, COOKIE, { path: '/' }); return c.json({ ok: true }); });

  /* ---------- dados ---------- */
  const load = async (user: string): Promise<Data> => { const d = emptyData() as any; for (const r of await db.q<{ c: string; id: string; data: Uint8Array | null }>('select c,id,data from records where user_id=$1 and data is not null', [user])) if (d[r.c]) d[r.c].push(JSON.parse(box.open(r.data!, `${user}/${r.c}/${r.id}`).toString())); return d; };
  const put = async (user: string, rows: { c: string; id: string; d: unknown; u: number }[]) => db.tx(async (q) => {
    await q('select 1 from users where id=$1 for update', [user]); /* serializa gravações do usuário: seq cresce na ordem de commit */
    for (const r of rows) await q(`insert into records(user_id,c,id,data,updated,seq) values($1,$2,$3,$4,$5,nextval('rec_seq')) on conflict(user_id,c,id) do update set data=excluded.data, updated=excluded.updated, seq=excluded.seq where records.updated < excluded.updated`, [user, r.c, r.id, r.d == null ? null : box.seal(JSON.stringify(r.d), `${user}/${r.c}/${r.id}`), r.u]);
  });

  /* ---------- widgets (token próprio, escopo mínimo) ---------- */
  const wauth = async (c: Context) => { const t = c.req.header('authorization')?.replace(/^Bearer /, ''); if (!t || !limit('w:' + sha(t), 120, 6e4)) return null; const [r] = await db.q<{ user_id: string }>('update tokens set used=now() where hash=$1 returning user_id', [sha(t)]); return r?.user_id ?? null; };
  /* próximo exercício: o primeiro com série em aberto no treino em andamento ou, antes de começar, o primeiro do plano */
  const nextEx = (d: Awaited<ReturnType<typeof load>>, pd: { items: { exerciseId: string }[] }, date: string) => { if (d.session.some((x) => x.date === date && x.end)) return null; const on = d.session.find((x) => x.date === date && !x.end); const id = on ? on.entries.find((e) => e.sets.some((q) => !q.done))?.exerciseId : pd.items[0]?.exerciseId; return id ? (EXERCISES.find((e) => e.id === id)?.name ?? d.customExercise.find((e) => e.id === id)?.name ?? null) : null; };
  const summary = async (user: string) => { const d = await load(user); const p = d.profile[0]; const { date, min } = local(Date.now(), p?.tz ?? 'America/Sao_Paulo'); const s = full(d, date); const ix = index(d.habitLog); const eaten = addTotals(d.mealLog.filter((m) => m.date === date).map((m) => totals(m.items))); const plan = d.plan.find((x) => x.month === date.slice(0, 7)), pd = dayFor(plan, date); const next = p?.meals.filter((m) => m.on && Number(m.time.slice(0, 2)) * 60 + Number(m.time.slice(3)) >= min).sort((a, b) => (a.time < b.time ? -1 : 1))[0]; const wk = overall(d.habit, ix, weekStart(date), date); const planned = plan?.days.reduce((n, x) => n + x.weekdays.length, 0) ?? 0; const mp = next && d.mealPlan.find((m) => m.slot === next.slot && (!m.weekdays.length || m.weekdays.includes(new Date(date + 'T12:00').getDay())));
    return { date, name: p?.name ?? '', water: { ml: dayWater(d.water).get(date) ?? 0, goal: p?.water.goal ?? 2000, cup: p?.water.cups[0] ?? 200 }, habits: d.habit.filter((h) => due(h, date)).sort((a, b) => a.order - b.order).slice(0, 8).map((h) => ({ id: h.id, name: h.name, done: isDone(h, date, ix) })), workout: pd ? { name: pd.name, exercises: pd.items.length, done: d.session.some((x) => x.date === date && x.end), next: nextEx(d, pd, date) } : null, progress: { week: d.session.filter((x) => x.end && x.date >= weekStart(date) && x.date <= date).length, planned, habitsPct: wk.due ? Math.round((wk.done / wk.due) * 100) : 0 }, nutrition: { kcal: Math.round(eaten.v[0]!), kcalGoal: s.targets?.kcal ?? null, protein: Math.round(eaten.v[1]!), proteinGoal: s.targets?.p ?? null, carbs: Math.round(eaten.v[2]!), carbsGoal: s.targets?.c ?? null, fat: Math.round(eaten.v[3]!), fatGoal: s.targets?.f ?? null, next: next ? { slot: next.slot, time: next.time, name: mp?.name ?? null } : null } }; };
  app.get('/api/widget/summary', async (c) => { const u = await wauth(c); return u ? c.json(await summary(u)) : err(c, 401, 'Token inválido.'); });
  app.post('/api/widget/water', async (c) => { const u = await wauth(c); if (!u) return err(c, 401, 'Token inválido.'); const b = await body(c, z.object({ ml: z.number().min(1).max(3000), id: z.string().min(8).max(60).optional() })); const d = await load(u); const id = b.id ?? uid(), t = Date.now(); await put(u, [{ c: 'water', id, d: { id, date: local(t, d.profile[0]?.tz ?? 'America/Sao_Paulo').date, ts: t, ml: b.ml }, u: t }]); return c.json(await summary(u)); });
  app.post('/api/widget/habit', async (c) => { const u = await wauth(c); if (!u) return err(c, 401, 'Token inválido.'); const b = await body(c, z.object({ id: z.string().max(80), done: z.boolean() })); const d = await load(u); const h = d.habit.find((x) => x.id === b.id); if (!h) return err(c, 404, 'Hábito não encontrado.'); const t = Date.now(), date = local(t, d.profile[0]?.tz ?? 'America/Sao_Paulo').date, id = logId(h.id, date); await put(u, [{ c: 'habitLog', id, d: { id, habitId: h.id, date, n: b.done ? h.target : 0 }, u: t }]); return c.json(await summary(u)); });
  app.post('/api/cron/tick', async (c) => { if (!cfg.cron || !same(c.req.header('authorization') ?? '', `Bearer ${cfg.cron}`)) return err(c, 401, 'Não autorizado.'); await push.timers(); return c.json({ sent: await push.tick(load) }); });

  /* ---------- daqui para baixo, só com sessão ---------- */
  app.use('/api/*', async (c, next) => { const u = await who(c); if (!u) return err(c, 401, 'Entre na sua conta.'); c.set('user', u.id); c.set('email', u.email); await next(); });
  app.post('/api/sync', async (c) => {
    const user = c.get('user'); const b = await body(c, z.object({ cursor: z.number().min(0), changes: z.array(z.object({ c: z.enum(COLLECTIONS as [Collection, ...Collection[]]), id: z.string().min(1).max(80), d: z.unknown().nullable(), u: z.number().positive() })).max(500) })); const rejected: { c: string; id: string; why: string }[] = []; const max = Date.now() + 3e5;
    const rows = b.changes.flatMap((x): { c: string; id: string; d: unknown; u: number }[] => { if (x.d == null) return [{ ...x, d: null, u: Math.min(x.u, max) }]; const r = schemas[x.c].safeParse(x.d); if (!r.success || r.data.id !== x.id) { rejected.push({ c: x.c, id: x.id, why: r.success ? 'id' : r.error.issues[0]?.path.join('.') ?? '' }); return []; } return [{ ...x, d: r.data, u: Math.min(x.u, max) }]; });
    const [n] = await db.q<{ n: number }>('select count(*)::int as n from records where user_id=$1', [user]); if (n!.n + rows.length > 200000) return err(c, 413, 'Limite de registros atingido.'); if (rows.length) await put(user, rows);
    const out = await db.q<{ c: string; id: string; data: Uint8Array | null; updated: number; seq: number }>('select c,id,data,updated,seq from records where user_id=$1 and seq>$2 order by seq limit 1000', [user, b.cursor]);
    return c.json({ cursor: out.length ? Number(out[out.length - 1]!.seq) : b.cursor, more: out.length === 1000, rejected, changes: out.map((r) => ({ c: r.c, id: r.id, u: Number(r.updated), d: r.data ? JSON.parse(box.open(r.data, `${user}/${r.c}/${r.id}`).toString()) : null })) });
  });
  const mime = (b: Uint8Array) => (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? 'image/jpeg' : b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e ? 'image/png' : b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50 ? 'image/webp' : null);
  app.post('/api/photos', async (c) => { const user = c.get('user'); const b = Buffer.from(await c.req.arrayBuffer()); const m = mime(b); if (!m) return err(c, 400, 'Envie uma imagem JPEG, PNG ou WebP.'); const [n] = await db.q<{ n: number }>('select count(*)::int as n from photos where user_id=$1', [user]); if (n!.n >= 1000) return err(c, 413, 'Limite de 1000 fotos atingido.'); const id = uid(); await db.q('insert into photos(user_id,id,mime,data) values($1,$2,$3,$4)', [user, id, m, box.seal(b, `${user}/foto/${id}`)]); return c.json({ id }); });
  app.get('/api/photos/:id', async (c) => { const user = c.get('user'), id = c.req.param('id'); const [p] = await db.q<{ mime: string; data: Uint8Array }>('select mime,data from photos where user_id=$1 and id=$2', [user, id]); if (!p) return err(c, 404, 'Foto não encontrada.'); return c.body(new Uint8Array(box.open(p.data, `${user}/foto/${id}`)), 200, { 'Content-Type': p.mime, 'Cache-Control': 'private, max-age=86400', 'X-Content-Type-Options': 'nosniff' }); });
  app.delete('/api/photos/:id', async (c) => { await db.q('delete from photos where user_id=$1 and id=$2', [c.get('user'), c.req.param('id')]); return c.json({ ok: true }); });
  app.get('/api/export', async (c) => { const user = c.get('user'); const photos = await db.q<{ id: string; mime: string; data: Uint8Array }>('select id,mime,data from photos where user_id=$1', [user]); return c.body(JSON.stringify({ app: 'VYVA', version: 1, exported: new Date().toISOString(), email: c.get('email'), data: await load(user), photos: photos.map((p) => ({ id: p.id, mime: p.mime, base64: box.open(p.data, `${user}/foto/${p.id}`).toString('base64') })) }), 200, { 'Content-Type': 'application/json', 'Content-Disposition': 'attachment; filename="vyva-meus-dados.json"' }); });
  const confirm = async (c: Context<Env>, pass: string) => { if (!limit('pw:' + c.get('user'), 8, 9e5)) throw new Bad('Muitas tentativas. Aguarde 15 minutos.'); const [u] = await db.q<{ pass: string }>('select pass from users where id=$1', [c.get('user')]); if (!u || !(await checkPass(pass, u.pass))) throw new Bad('Senha incorreta.'); };
  app.post('/api/auth/password', async (c) => { const b = await body(c, z.object({ current: z.string().max(200), next: cred.shape.password })); await confirm(c, b.current); await db.q('update users set pass=$2 where id=$1', [c.get('user'), await hashPass(b.next)]); await db.q('delete from auth where user_id=$1', [c.get('user')]); await open(c, c.get('user')); return c.json({ ok: true }); });
  app.post('/api/auth/delete', async (c) => { const b = await body(c, z.object({ password: z.string().max(200) })); await confirm(c, b.password); await db.q('delete from users where id=$1', [c.get('user')]); deleteCookie(c, COOKIE, { path: '/' }); return c.json({ ok: true }); });

  app.get('/api/tokens', async (c) => c.json(await db.q('select id,name,created,used from tokens where user_id=$1 order by created', [c.get('user')])));
  app.post('/api/tokens', async (c) => { const b = await body(c, z.object({ name: z.string().min(1).max(60) })); const [n] = await db.q<{ n: number }>('select count(*)::int as n from tokens where user_id=$1', [c.get('user')]); if (n!.n >= 10) return err(c, 400, 'Revogue um token antes de criar outro.'); const t = 'vyw_' + token(), id = uid(); await db.q('insert into tokens(id,user_id,name,hash) values($1,$2,$3,$4)', [id, c.get('user'), b.name, sha(t)]); return c.json({ id, token: t }); });
  app.delete('/api/tokens/:id', async (c) => { await db.q('delete from tokens where user_id=$1 and id=$2', [c.get('user'), c.req.param('id')]); return c.json({ ok: true }); });

  /* só serviços de push conhecidos: evita que o servidor seja usado para chamar endereços arbitrários */
  const pushHost = (u: string) => { try { const x = new URL(u); return x.protocol === 'https:' && /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)$/.test(x.hostname); } catch { return false; } };
  app.post('/api/push/subscribe', async (c) => { const b = await body(c, z.object({ endpoint: z.string().max(1000).refine(pushHost, 'Serviço de notificação não reconhecido.'), keys: z.object({ p256dh: z.string().max(200), auth: z.string().max(100) }) })); await db.q('insert into push(endpoint,user_id,sub) values($1,$2,$3) on conflict(endpoint) do update set user_id=excluded.user_id, sub=excluded.sub', [b.endpoint, c.get('user'), JSON.stringify(b)]); return c.json({ ok: true }); });
  app.post('/api/push/unsubscribe', async (c) => { const b = await body(c, z.object({ endpoint: z.string().max(1000) })); await db.q('delete from push where endpoint=$1 and user_id=$2', [b.endpoint, c.get('user')]); return c.json({ ok: true }); });
  app.post('/api/push/test', async (c) => c.json({ sent: await push.send(c.get('user'), { title: 'VYVA', body: 'Notificações funcionando neste aparelho.', url: '#lembretes', tag: 'teste' }) }));
  app.post('/api/timer', async (c) => { const b = await body(c, z.object({ at: z.number().nullable(), body: z.string().max(120) })); if (b.at == null) await db.q('delete from timers where user_id=$1', [c.get('user')]); else if (b.at < Date.now() + 36e5) await db.q('insert into timers(user_id,at,body) values($1,$2,$3) on conflict(user_id) do update set at=excluded.at, body=excluded.body', [c.get('user'), Math.round(b.at), b.body]); return c.json({ ok: true }); });

  const sse = (c: Context<Env>, fn: (emit: (e: Ev) => void, s: AbortSignal) => Promise<void>) => { c.header('X-Accel-Buffering', 'no'); return streamSSE(c, async (s) => { const ctl = new AbortController(); s.onAbort(() => ctl.abort()); let chain = Promise.resolve(); const emit = (e: Ev) => { chain = chain.then(() => s.writeSSE({ data: JSON.stringify(e) })).catch(() => {}); }; const beat = setInterval(() => { chain = chain.then(() => void s.write(': \n\n')).catch(() => {}); }, 15000); try { await fn(emit, ctl.signal); } catch (e) { if (!ctl.signal.aborted) { console.error('ia', e instanceof Error ? `${e.name}: ${e.message.slice(0, 300)}` : e); emit({ t: 'error', v: aiError(e) }); } } finally { clearInterval(beat); await chain; } }); };
  const quota = async (user: string) => { const [r] = await db.q<{ n: number }>(`insert into usage(user_id,day,n) values($1,$2,1) on conflict(user_id,day) do update set n=usage.n+1 returning n`, [user, new Date().toISOString().slice(0, 10)]); return r!.n <= cfg.aiDaily; };
  const gate = async (c: Context<Env>) => { if (!ai.ready) return err(c, 503, 'A VYVA AI precisa da chave da Anthropic no servidor (ANTHROPIC_API_KEY).'); if (!limit('ai:' + c.get('user'), 12, 6e4)) return err(c, 429, 'Muitas perguntas seguidas. Aguarde um minuto.'); if (!(await quota(c.get('user')))) return err(c, 429, `Limite diário de ${cfg.aiDaily} perguntas atingido. Ele pode ser ajustado em AI_DAILY_LIMIT.`); return null; };
  const when = { today: day, hour: z.number().int().min(0).max(23) };
  app.post('/api/ai/chat', async (c) => { const b = await body(c, z.object({ ...when, web: z.boolean(), turns: z.array(z.object({ role: z.enum(['user', 'assistant']), text: z.string().min(1).max(40000) })).min(1).max(60) })); if (b.turns[b.turns.length - 1]!.role !== 'user') return err(c, 400, 'Escreva uma pergunta.'); const g = await gate(c); if (g) return g; const store = full(await load(c.get('user')), b.today); return sse(c, (emit, signal) => ai.chat({ store, ...b, tools: true, signal, emit })); });
  app.post('/api/ai/report', async (c) => { const b = await body(c, z.object({ ...when, from: day, to: day })); if (b.from > b.to || addDays(b.from, 400) < b.to) return err(c, 400, 'Período inválido.'); const g = await gate(c); if (g) return g; const store = full(await load(c.get('user')), b.today); return sse(c, (emit, signal) => ai.report(store, b.from, b.to, { today: b.today, hour: b.hour, signal, emit })); });
  app.all('/api/*', (c) => err(c, 404, 'Rota não encontrada.'));
  return { app, push, load };
}
