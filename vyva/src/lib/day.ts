import { useMemo } from 'react';
import { dailyMessage, dayTotals, dayWater, type DayState } from '../../shared/insights';
import { addDays, diffDays, fmtDay, weekStart } from '../../shared/dates';
import { due, index, isDone, overall, streak } from '../../shared/habits';
import { dayFor, newRecords, weekStreak } from '../../shared/training';
import type { Full } from '../../shared/store';
import { useFull, useToday } from './store';
export const planOf = (s: Full, month: string) => s.data.plan.find((p) => p.month === month);
export function dayView(s: Full, t: string) {
  const ws = weekStart(t), plan = planOf(s, t.slice(0, 7)), day = dayFor(plan, t), done = s.sessions.filter((x) => x.end), ix = index(s.habitLogs), W = dayWater(s.water), water = W.get(t) ?? 0, goal = s.profile.water.goal;
  const nut = dayTotals(s.meals.filter((m) => m.date === t)).get(t) ?? null, active = s.sessions.find((x) => !x.end) ?? null, todayS = done.filter((x) => x.date === t), hs = s.habits.filter((h) => due(h, t)).sort((a, b) => a.order - b.order), hd = hs.filter((h) => isDone(h, t, ix)).length;
  const week = done.filter((x) => x.date >= ws && x.date <= addDays(ws, 6)), planned = plan?.days.reduce((n, d) => n + d.weekdays.length, 0) ?? 0, wk = overall(s.habits, ix, ws, t), last = done.map((x) => x.date).sort().at(-1);
  const next = s.data.appointment.filter((a) => !a.done && a.date >= t).sort((a, b) => ((a.date + (a.time ?? '99')) < (b.date + (b.time ?? '99')) ? -1 : 1));
  const T = s.targets; const parts: [string, number][] = [['Água', Math.min(1, water / goal)]]; if (hs.length) parts.push(['Hábitos', hd / hs.length]); if (day) parts.push(['Treino', todayS.length ? 1 : 0]); if (T) parts.push(['Proteína', Math.min(1, (nut?.v[1] ?? 0) / Math.max(1, T.p))]);
  return { ws, plan, day, active, todayS, water, goal, nut, hs, hd, ix, week, planned, wk, last, next, W, parts, progress: parts.reduce((a, p) => a + p[1], 0) / parts.length, trainStreak: weekStreak(s.sessions, t) };
}
export type DayView = ReturnType<typeof dayView>;
export const useDay = () => { const s = useFull(), t = useToday(); return useMemo(() => ({ s, t, d: dayView(s, t) }), [s, t]); };
export function message(s: Full, t: string, d: DayView, hour: number) {
  const best = s.habits.filter((h) => !h.paused).map((h) => ({ h, k: streak(h, d.ix, t) })).sort((a, b) => b.k.n - a.k.n)[0]; const rec = d.todayS.flatMap((x) => newRecords(s.sessions, x))[0]; const nx = d.next[0]; const y = addDays(t, -1);
  const st: DayState = { date: t, hour, name: s.profile.name, workout: d.day ? { name: d.day.name, done: d.todayS.length > 0, active: !!d.active } : d.active ? { name: d.active.name, done: false, active: true } : null, trainedToday: d.todayS.length > 0, weekDone: d.week.length, weekPlan: d.planned, lastWorkoutDays: d.last ? diffDays(d.last, t) : null, water: d.water, waterGoal: d.goal, kcal: d.nut?.v[0] ?? 0, kcalT: s.targets?.kcal ?? 0, p: d.nut?.v[1] ?? 0, pT: s.targets?.p ?? 0, meals: s.meals.filter((m) => m.date === t && m.items.length).length, habitsDone: d.hd, habitsDue: d.hs.length, pendingHabit: d.hs.find((h) => (d.ix.get(`${h.id}_${t}`) ?? 0) < h.target)?.name ?? null, bestStreak: best && best.k.n ? { name: best.h.name, n: best.k.n, unit: best.k.unit } : null, record: rec ? { name: s.ex(rec.exerciseId)?.name ?? '', kind: rec.kind } : null, check: s.checkins.find((c) => c.date === t) ?? null, next: nx ? { title: nx.title, when: `${nx.date === t ? 'hoje' : nx.date === addDays(t, 1) ? 'amanhã' : fmtDay(nx.date)}${nx.time ? ` às ${nx.time}` : ''}` } : null, yesterdayWaterPct: d.W.has(y) ? d.W.get(y)! / d.goal : null, empty: !s.water.length && !s.sessions.length && !s.meals.length && !s.habitLogs.length && !s.body.length };
  let mem: [string, string][] = []; try { mem = JSON.parse(localStorage.getItem('vyva:msg') ?? '[]'); } catch { /* sem memória local */ }
  const m = dailyMessage(st, mem.filter((x) => x[0] !== t).map((x) => x[1])); try { localStorage.setItem('vyva:msg', JSON.stringify([[t, m.id], ...mem.filter((x) => x[0] !== t)].slice(0, 6))); } catch { /* idem */ } return m;
}
