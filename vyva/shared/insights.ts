import type { Checkin } from './schema';
import type { Store } from './goals';
import { addDays, diffDays, n1, range, WDL, dow } from './dates';
import { index, overall } from './habits';
import { totals, addTotals, type Total } from './foods';
import { sessionVolume, newRecords, cardioMinutes, weeklySets } from './training';
import { MUSCLES } from './data/exercises';
import { trend, type Trend } from './calc';

const g = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
export interface DayState {
  date: string; hour: number; name: string;
  workout: { name: string; done: boolean; active: boolean } | null; trainedToday: boolean; weekDone: number; weekPlan: number; lastWorkoutDays: number | null;
  water: number; waterGoal: number; kcal: number; kcalT: number; p: number; pT: number; meals: number;
  habitsDone: number; habitsDue: number; pendingHabit: string | null; bestStreak: { name: string; n: number; unit: string } | null;
  record: { name: string; kind: string } | null; check: Checkin | null; next: { title: string; when: string } | null; yesterdayWaterPct: number | null; empty: boolean;
}
export interface Msg { id: string; text: string; go?: string }
/** Mensagem do dia: nasce de fatos registrados. `recent` evita repetir as mensagens dos últimos dias. */
export function dailyMessage(s: DayState, recent: string[] = []): Msg {
  const o: (Msg & { w: number })[] = []; const add = (w: number, id: string, text: string, go?: string) => o.push({ w, id, text, go });
  const am = s.hour < 12, pm = s.hour >= 18; const wl = Math.max(0, s.waterGoal - s.water), pl = Math.max(0, s.pT - s.p);
  if (s.empty) return { id: 'inicio', text: 'Sua central começa a ganhar vida com o primeiro registro. Que tal um copo de água agora?', go: 'agua' };
  if (s.record) add(100, 'recorde', `Recorde hoje em ${s.record.name} (${s.record.kind}). Registre como se sentiu: isso ajuda na próxima decisão de carga.`, 'evolucao');
  if (s.workout?.active) add(99, 'andamento', `Seu treino ${s.workout.name} está em andamento. Continue de onde parou.`, 'treino');
  if (s.check?.sleepH != null && s.check.sleepH < 6 && !s.trainedToday) add(90, 'sono', `Você dormiu ${n1(s.check.sleepH)} h. ${s.workout ? 'Se for treinar, mantenha as cargas e observe como o corpo responde.' : 'Um dia mais leve pode fazer bem.'}`, 'treino');
  if (s.trainedToday && pl > 15) add(85, 'pos-proteina', `Treino feito. Faltam ${n1(pl, 0)} g de proteína para a sua meta de hoje.`, 'nutricao');
  if (s.trainedToday && pl <= 15) add(70, 'pos', `Treino feito${s.weekPlan ? `: ${s.weekDone} de ${s.weekPlan} nesta semana` : ''}. Agora a recuperação também conta.`, 'treino');
  if (s.workout && !s.workout.done && !s.trainedToday) { add(am ? 78 : 82, 'hoje-treino', `Hoje é dia de ${s.workout.name}${s.weekPlan ? `. Você já fez ${s.weekDone} de ${s.weekPlan} nesta semana` : ''}.`, 'treino'); if ((s.lastWorkoutDays ?? 0) >= 6) add(88, 'retomada', `Faz ${s.lastWorkoutDays} dias desde o último treino. Volte com cargas um pouco menores; ${s.workout.name} está pronto.`, 'treino'); }
  if (!s.workout && s.weekPlan && s.weekDone >= s.weekPlan) add(74, 'semana-cheia', `Semana de treino completa: ${s.weekDone} de ${s.weekPlan}. Descanso faz parte do plano.`, 'evolucao');
  if (!s.workout && s.weekPlan && s.weekDone < s.weekPlan) add(50, 'descanso', `Dia sem treino no plano. Se quiser se mexer, uma mobilidade curta ou caminhada cabe bem.`, 'treino');
  if (s.waterGoal && s.water === 0 && !am) add(80, 'agua-zero', 'Nenhuma água registrada hoje ainda. Comece com um copo.', 'agua');
  else if (wl > 0 && s.water / s.waterGoal >= 0.6) add(66, 'agua-quase', `Faltam ${n1(wl, 0)} ml para fechar a água de hoje.`, 'agua');
  else if (wl > 0 && s.hour >= 15 && s.water / s.waterGoal < 0.5) add(68, 'agua-metade', `Você está em ${n1((s.water / s.waterGoal) * 100, 0)}% da água. Distribua o restante até a noite, sem beber tudo de uma vez.`, 'agua');
  else if (wl === 0 && s.water > 0) add(52, 'agua-ok', 'Meta de água alcançada. O corpo agradece.', 'agua');
  if (am && s.yesterdayWaterPct != null && s.yesterdayWaterPct < 0.6) add(60, 'agua-ontem', `Ontem você ficou em ${n1(s.yesterdayWaterPct * 100, 0)}% da água. Deixar a garrafa à vista costuma ajudar.`, 'agua');
  if (s.meals && s.pT && pl > 25 && pm) add(72, 'proteina', `Faltam ${n1(pl, 0)} g de proteína hoje. Veja sugestões que cabem no jantar.`, 'nutricao');
  if (s.meals && s.kcalT && s.kcal > s.kcalT * 1.15) add(48, 'energia', 'Você passou da energia planejada hoje. Um dia não define a semana; olhe a média.', 'nutricao');
  if (s.meals && s.pT && pl <= 5) add(64, 'proteina-ok', 'Proteína do dia completa.', 'nutricao');
  if (!s.meals && s.kcalT && !am) add(56, 'sem-refeicao', 'Nenhuma refeição registrada hoje. Dá para lançar direto do seu plano alimentar.', 'nutricao');
  if (s.habitsDue && s.habitsDone === s.habitsDue) add(76, 'habitos-ok', `Todos os hábitos de hoje concluídos (${s.habitsDone}).`, 'habitos');
  else if (s.habitsDue && pm && s.pendingHabit) add(62, 'habito-pendente', `${g(s.habitsDue - s.habitsDone, 'hábito em aberto', 'hábitos em aberto')} hoje. ${s.pendingHabit} pode ser o próximo.`, 'habitos');
  if (s.bestStreak && s.bestStreak.n >= 3) add(58, 'sequencia', `${s.bestStreak.name}: ${s.bestStreak.n} ${s.bestStreak.unit} seguidos.`.replace('semanas seguidos', 'semanas seguidas'), 'habitos');
  if (s.next) add(54, 'compromisso', `Próximo compromisso: ${s.next.title}, ${s.next.when}.`, 'agenda');
  if (s.check?.energy != null && s.check.energy >= 4 && s.workout && !s.trainedToday) add(75, 'energia-alta', `Energia ${s.check.energy}/5 hoje: bom dia para caprichar em ${s.workout.name}.`, 'treino');
  add(20, 'checkin', 'Registre energia e sono em dez segundos. Com alguns dias, o VYVA mostra o que anda junto com seus melhores treinos.', 'evolucao');
  const pen = (id: string) => { const i = recent.indexOf(id); return i < 0 ? 0 : id === 'andamento' || id === 'recorde' ? 0 : Math.max(0, 14 - i * 5); };
  const { w: _w, ...m } = o.sort((a, b) => b.w - pen(b.id) - (a.w - pen(a.id)))[0]!; return m;
}

/* ---------- séries diárias, correlação e relatórios ---------- */
export function dayTotals(meals: Store['meals']): Map<string, Total> { const m = new Map<string, Total[]>(); for (const x of meals) if (x.items.length) m.set(x.date, [...(m.get(x.date) ?? []), totals(x.items)]); return new Map([...m].map(([d, t]) => [d, addTotals(t)])); }
export const dayWater = (w: Store['water']) => w.reduce((m, x) => m.set(x.date, (m.get(x.date) ?? 0) + x.ml), new Map<string, number>());
export function pearson(a: number[], b: number[]): number | null { const n = a.length; if (n < 3 || n !== b.length) return null; const ma = a.reduce((x, y) => x + y, 0) / n, mb = b.reduce((x, y) => x + y, 0) / n; let s = 0, sa = 0, sb = 0; for (let i = 0; i < n; i++) { s += (a[i]! - ma) * (b[i]! - mb); sa += (a[i]! - ma) ** 2; sb += (b[i]! - mb) ** 2; } return sa && sb ? s / Math.sqrt(sa * sb) : null; }
export interface Link { a: string; b: string; r: number; n: number; text: string }
const LABEL = { sleep: 'horas de sono', energy: 'energia', recovery: 'recuperação', perf: 'desempenho percebido', water: 'água', protein: 'proteína', kcal: 'calorias', volume: 'volume de treino' } as const;
/** Procura pares que variaram juntos. Mínimo de 14 dias pareados e |r| ≥ 0,4; a redação nunca afirma causa. */
export function links(d: Store & { checkins: Checkin[] }, from: string, to: string): Link[] {
  const nut = dayTotals(d.meals), wat = dayWater(d.water); const vol = new Map<string, number>(); d.sessions.filter((s) => s.end).forEach((s) => vol.set(s.date, (vol.get(s.date) ?? 0) + sessionVolume(s))); const chk = new Map(d.checkins.map((c) => [c.date, c]));
  const get: Record<keyof typeof LABEL, (x: string) => number | null | undefined> = { sleep: (x) => chk.get(x)?.sleepH, energy: (x) => chk.get(x)?.energy, recovery: (x) => chk.get(x)?.recovery, perf: (x) => chk.get(x)?.performance, water: (x) => wat.get(x), protein: (x) => nut.get(x)?.v[1], kcal: (x) => nut.get(x)?.v[0], volume: (x) => vol.get(x) || null };
  const pairs: [keyof typeof LABEL, keyof typeof LABEL][] = [['sleep', 'energy'], ['sleep', 'perf'], ['sleep', 'volume'], ['recovery', 'volume'], ['water', 'energy'], ['protein', 'recovery'], ['kcal', 'perf'], ['kcal', 'volume'], ['water', 'perf']]; const days = range(from, to); const out: Link[] = [];
  for (const [a, b] of pairs) { const xs: number[] = [], ys: number[] = []; for (const x of days) { const p = get[a](x), q = get[b](x); if (p != null && q != null) { xs.push(p); ys.push(q); } } if (xs.length < 14) continue; const r = pearson(xs, ys); if (r == null || Math.abs(r) < 0.4) continue; out.push({ a: LABEL[a], b: LABEL[b], r, n: xs.length, text: `Nos dias com mais ${LABEL[a]}, ${LABEL[b]} também ${LABEL[b] === 'água' ? '' : ''}tendeu a ser ${r > 0 ? 'maior' : 'menor'} (${xs.length} dias comparados). Isso mostra que variaram juntos, não que um causou o outro.`.replace('  ', ' ') }); }
  return out.sort((x, y) => Math.abs(y.r) - Math.abs(x.r)).slice(0, 4);
}
export interface Report { from: string; to: string; days: number; workouts: number; planned: number | null; volume: number; prevVolume: number; cardio: number; sets: [string, number][]; records: { exerciseId: string; kind: string; v: number; prev: number }[]; mealDays: number; avg: { kcal: number; p: number; c: number; f: number; fiber: number } | null; proteinHit: number; waterDays: number; waterAvg: number | null; waterHit: number; habits: { done: number; due: number }; weight: Trend | null; waist: Trend | null; sleepAvg: number | null; energyAvg: number | null; links: Link[]; notes: string[] }
export function report(d: Store & { checkins: Checkin[]; kcalTarget: number | null }, from: string, to: string, planned: number | null = null): Report {
  const len = diffDays(from, to) + 1, pf = addDays(from, -len), pt = addDays(from, -1); const inR = (x: { date: string }) => x.date >= from && x.date <= to; const S = d.sessions.filter((s) => s.end && inR(s)); const nut = [...dayTotals(d.meals.filter(inR)).values()], wat = [...dayWater(d.water.filter(inR)).values()]; const mean = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null); const av = (i: number) => mean(nut.map((t) => t.v[i]!)) ?? 0;
  const C = d.checkins.filter(inR); const tr = (k: 'weight' | 'waist') => { const b = d.body.filter((x) => inR(x) && x[k] != null).sort((a, z) => (a.date < z.date ? -1 : 1)); return b.length ? trend(b.map((x) => ({ x: diffDays(from, x.date), y: x[k]! }))) : null; };
  const nn = <T,>(a: (T | null | undefined)[]) => a.filter((x): x is T => x != null);
  const sets = Object.entries(weeklySets(d.sessions, from, to, d.ex)).map(([m, n]) => [MUSCLES[m] ?? m, n] as [string, number]).sort((a, b) => b[1] - a[1]);
  const r: Report = { from, to, days: len, workouts: S.length, planned, volume: S.reduce((a, s) => a + sessionVolume(s), 0), prevVolume: d.sessions.filter((s) => s.end && s.date >= pf && s.date <= pt).reduce((a, s) => a + sessionVolume(s), 0), cardio: Math.round(S.reduce((a, s) => a + cardioMinutes(s, d.ex), 0)), sets, records: S.flatMap((s) => newRecords(d.sessions, s)), mealDays: nut.length, avg: nut.length ? { kcal: av(0), p: av(1), c: av(2), f: av(3), fiber: av(4) } : null, proteinHit: d.proteinTarget ? nut.filter((t) => t.v[1]! >= d.proteinTarget! * 0.95).length : 0, waterDays: wat.length, waterAvg: mean(wat), waterHit: wat.filter((v) => v >= d.profile.water.goal).length, habits: overall(d.habits, index(d.habitLogs), from, to), weight: tr('weight'), waist: tr('waist'), sleepAvg: mean(nn(C.map((c) => c.sleepH))), energyAvg: mean(nn(C.map((c) => c.energy))), links: links(d, addDays(to, -89) < from ? addDays(to, -89) : from, to), notes: [] };
  const N = r.notes;
  if (r.mealDays && r.mealDays < len * 0.6) N.push(`Alimentação registrada em ${r.mealDays} de ${len} dias: as médias podem não representar o período.`);
  if (r.volume && r.prevVolume) { const c = r.volume / r.prevVolume - 1; if (Math.abs(c) >= 0.05) N.push(`Volume de treino ${c > 0 ? 'subiu' : 'caiu'} ${n1(Math.abs(c) * 100, 0)}% em relação ao período anterior.${c > 0.3 ? ' É um salto grande: observe recuperação e dores.' : ''}`); }
  if (r.weight && Math.abs(r.weight.perWeek) >= 0.05) { const base = r.weight.from; const pct = (r.weight.perWeek / base) * 100; N.push(`Tendência de peso: ${pct > 0 ? '+' : '−'}${n1(Math.abs(r.weight.perWeek), 2)} kg por semana (${n1(Math.abs(pct), 2)}%).${pct < -1 ? ' Está acima do ritmo de 0,5–1% por semana usado como referência; considere apoio profissional.' : ''}`); }
  if (r.avg && r.avg.fiber < 25 && r.mealDays >= 4) N.push(`Média de fibras: ${n1(r.avg.fiber, 0)} g por dia. A OMS recomenda pelo menos 25 g.`);
  if (r.records.length) N.push(`${g(r.records.length, 'recorde pessoal', 'recordes pessoais')} no período.`);
  const low = sets.filter(([, n]) => n / (len / 7) < 5).map(([m]) => m); if (len >= 14 && low.length && S.length >= 4) N.push(`Poucas séries semanais diretas para: ${low.slice(0, 4).join(', ')}. Veja se é o que você planejou.`);
  if (!S.length && !nut.length && !wat.length) N.push('Ainda não há registros suficientes neste período.');
  return r;
}
export const bestWeekday = (sessions: Store['sessions']): string | null => { const c = Array(7).fill(0) as number[]; sessions.filter((s) => s.end).forEach((s) => c[dow(s.date)]!++); const m = Math.max(...c); return m >= 4 ? WDL[c.indexOf(m)]! : null; };
