import * as webpush from 'web-push';
import type { Db } from './db';
import type { Config } from './config';
import type { Data } from '../shared/store';
import { SLOT_LABEL } from '../shared/schema';
import { addDays, dow, inWindow, toMin } from '../shared/dates';
import { dayFor } from '../shared/training';
import { due, index, isDone } from '../shared/habits';
import { dayWater } from '../shared/insights';
export interface Note { key: string; title: string; body: string; url: string; tag: string }
/** data e minuto locais em um fuso */
export function local(at: number, tz: string) { let p; try { p = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(at); } catch { return local(at, 'America/Sao_Paulo'); } const g = (t: string) => p.find((x) => x.type === t)!.value; return { date: `${g('year')}-${g('month')}-${g('day')}`, min: Number(g('hour')) * 60 + Number(g('minute')) }; }
/** O que vence neste minuto (com tolerância de 9 min para o agendador). Função pura, testável. */
export function dueNotes(d: Data, at: number, grace = 9): Note[] {
  const p = d.profile[0]; if (!p) return []; const { date, min } = local(at, p.tz); const wd = dow(date); const out: Note[] = []; const quiet = inWindow(min, p.sleep.from, p.sleep.to);
  const hit = (hm: string) => { const x = toMin(hm); return min >= x && min - x <= grace; };
  for (const r of d.reminder) {
    if (!r.on || r.kind === 'descanso' || (r.days.length && !r.days.includes(wd))) continue; const add = (k: string, title: string, body: string, url: string) => out.push({ key: `${r.kind}:${date}:${k}`, title, body: r.text || body, url, tag: r.kind });
    if (r.kind === 'agua') {
      if (quiet || !r.every || !r.from || !r.to || !inWindow(min, r.from, r.to)) continue; const since = (min - toMin(r.from) + 1440) % 1440; if (since % r.every > grace) continue; const ml = dayWater(d.water).get(date) ?? 0; if (ml >= p.water.goal) continue;
      const last = Math.max(0, ...d.water.filter((w) => w.date === date).map((w) => w.ts)); if (at - last < 30 * 6e4) continue; add(String(Math.floor(since / r.every)), 'Hora da água', `Você está em ${ml.toLocaleString('pt-BR')} de ${p.water.goal.toLocaleString('pt-BR')} ml.`, '#agua');
    } else if (r.kind === 'treino') {
      const plan = d.plan.find((x) => x.month === date.slice(0, 7)); const day = dayFor(plan, date); if (!day || d.session.some((s) => s.date === date && s.end)) continue; for (const t of r.times) if (hit(t)) add(t, `Treino de hoje: ${day.name}`, `${day.items.length} exercícios no seu plano.`, '#treino');
    } else if (r.kind === 'refeicoes') { for (const m of p.meals) if (m.on && hit(m.time) && !d.mealLog.some((x) => x.date === date && x.slot === m.slot && x.items.length)) add(m.slot, SLOT_LABEL[m.slot], 'Registre a refeição ou use o seu plano.', '#nutricao'); }
    else if (r.kind === 'habitos') { const ix = index(d.habitLog); for (const h of d.habit) if (h.remind && h.time && hit(h.time) && due(h, date) && !isDone(h, date, ix)) add(h.id, h.name, 'Quando fizer, é só marcar no VYVA.', '#habitos'); }
    else for (const t of r.times) if (hit(t)) add(t, r.kind === 'metas' ? 'Revisão das metas' : 'Avaliação corporal', r.kind === 'metas' ? 'Cinco minutos para olhar a semana e ajustar a próxima.' : 'Se fizer sentido para você hoje, registre medidas ou como se sente.', r.kind === 'metas' ? '#metas' : '#evolucao');
  }
  for (const a of d.appointment) { if (a.done || a.remind == null || !a.time) continue; const x = toMin(a.time) - a.remind; const day = addDays(a.date, Math.floor(x / 1440)); const m = ((x % 1440) + 1440) % 1440; if (day === date && min >= m && min - m <= grace) out.push({ key: `ag:${a.id}:${a.date}:${a.time}`, title: a.title, body: `Às ${a.time}${a.place ? `, ${a.place}` : ''}.`, url: '#agenda', tag: 'agenda' }); }
  return out;
}
export function makePush(cfg: Config, db: Db) {
  const send = async (user: string, n: Omit<Note, 'key'>, ttl = 3600) => {
    if (!cfg.vapid) return 0; let ok = 0;
    for (const s of await db.q<{ endpoint: string; sub: string }>('select endpoint, sub from push where user_id=$1', [user])) {
      try { await webpush.sendNotification(JSON.parse(s.sub), JSON.stringify(n), { TTL: ttl, urgency: ttl < 600 ? 'high' : 'normal', vapidDetails: { subject: cfg.vapid.subject, publicKey: cfg.vapid.pub, privateKey: cfg.vapid.priv } }); ok++; }
      catch (e: any) { if (e?.statusCode === 404 || e?.statusCode === 410) await db.q('delete from push where endpoint=$1', [s.endpoint]); else console.error('push', e?.statusCode ?? e?.message); }
    } return ok;
  };
  let busy = false;
  return { send, async tick(load: (u: string) => Promise<Data>, at = Date.now()) {
    if (busy) return 0; busy = true; let n = 0;
    try { for (const { user_id } of await db.q<{ user_id: string }>('select distinct user_id from push')) { for (const x of dueNotes(await load(user_id), at)) { const fresh = await db.q('insert into sent(user_id,key) values($1,$2) on conflict do nothing returning key', [user_id, x.key]); if (fresh.length) { await send(user_id, x); n++; } } } await db.q(`delete from sent where at < now() - interval '3 days'`); } finally { busy = false; } return n;
  }, async timers(at = Date.now()) { for (const t of await db.q<{ user_id: string; body: string; at: number }>('delete from timers where at <= $1 returning user_id, body, at', [at])) if (at - Number(t.at) < 60000) await send(t.user_id, { title: 'Descanso concluído', body: t.body, url: '#treino', tag: 'descanso' }, 60); } };
}
