import type { Habit, HabitLog } from './schema';
import { addDays, dow, range, weekStart } from './dates';
export const logId = (h: string, d: string) => `${h}_${d}`;
export const index = (logs: HabitLog[]) => new Map(logs.map((l) => [logId(l.habitId, l.date), l.n]));
type Ix = Map<string, number>;
export const isDone = (h: Habit, d: string, ix: Ix) => (ix.get(logId(h.id, d)) ?? 0) >= h.target;
export const due = (h: Habit, d: string) => d >= h.start && !h.paused && (h.freq.type === 'daily' || h.freq.type === 'weekly' || h.freq.days.includes(dow(d)));
/** Sequência: dias previstos concluídos (ou semanas, para meta semanal). O dia ou a semana em andamento não quebra a sequência. */
export function streak(h: Habit, ix: Ix, today: string): { n: number; best: number; unit: 'dias' | 'semanas' } {
  if (h.freq.type === 'weekly') {
    let n = 0, best = 0; const end = weekStart(today);
    for (let w = weekStart(h.start); w <= end; w = addDays(w, 7)) { const ok = range(w, addDays(w, 6)).filter((d) => isDone(h, d, ix)).length >= h.freq.times; if (ok) { n++; best = Math.max(best, n); } else if (w !== end) n = 0; }
    return { n, best, unit: 'semanas' };
  }
  let n = 0, best = 0; const plan = (d: string) => h.freq.type === 'daily' || h.freq.days.includes(dow(d));
  for (let d = h.start; d <= today; d = addDays(d, 1)) { if (!plan(d)) continue; if (isDone(h, d, ix)) { n++; best = Math.max(best, n); } else if (d !== today) n = 0; }
  return { n, best, unit: 'dias' };
}
export function rate(h: Habit, ix: Ix, from: string, to: string): { done: number; due: number } {
  const a = from < h.start ? h.start : from; if (a > to) return { done: 0, due: 0 }; const days = range(a, to); const done = days.filter((d) => isDone(h, d, ix));
  if (h.freq.type === 'weekly') { const t = Math.max(1, Math.round((days.length / 7) * h.freq.times)); return { done: Math.min(t, done.length), due: t }; }
  const p = days.filter((d) => h.freq.type === 'daily' || h.freq.days.includes(dow(d))); return { done: p.filter((d) => isDone(h, d, ix)).length, due: p.length };
}
export const overall = (hs: Habit[], ix: Ix, from: string, to: string) => hs.filter((h) => !h.paused).reduce((a, h) => { const r = rate(h, ix, from, to); return { done: a.done + r.done, due: a.due + r.due }; }, { done: 0, due: 0 });
/** Conquistas celebram quantidade e retomada; não há perda, punição nem comparação. */
export function achievements(h: Habit, logs: HabitLog[], today: string): { id: string; title: string; text: string }[] {
  const mine = logs.filter((l) => l.habitId === h.id && l.n >= h.target && l.date <= today).map((l) => l.date).sort(); const o: { id: string; title: string; text: string }[] = [];
  for (const [n, t] of [[1, 'Primeiro passo'], [10, '10 vezes'], [30, '30 vezes'], [66, '66 vezes'], [100, '100 vezes'], [200, '200 vezes'], [365, '365 vezes']] as const) if (mine.length >= n) o.push({ id: `${h.id}-${n}`, title: t, text: `${h.name}: feito em ${mine[n - 1]!.split('-').reverse().join('/')}` });
  for (let i = 1; i < mine.length; i++) if (range(mine[i - 1]!, mine[i]!).length > 8) { o.push({ id: `${h.id}-volta`, title: 'Voltou', text: `${h.name}: você retomou depois de uma pausa. Isso conta muito.` }); break; }
  return o;
}
export const HABIT_IDEAS: [string, string, string, Partial<Habit>][] = [['Beber água', 'droplet', 'copos', { target: 8 }], ['Leitura', 'book', 'vez', {}], ['Meditação', 'brain', 'vez', {}], ['Dormir no horário', 'moon', 'vez', {}], ['Dormir o suficiente', 'bed', 'vez', {}], ['Treinar', 'dumbbell', 'vez', { freq: { type: 'weekly', days: [], times: 3 } }], ['Fazer pausas', 'coffee', 'pausas', { target: 3 }], ['Momento de descanso', 'sofa', 'vez', {}], ['Manter os horários das refeições', 'utensils', 'vez', {}], ['Cuidar da pele', 'sparkles', 'vez', {}], ['Caminhada', 'footprints', 'vez', { freq: { type: 'weekly', days: [], times: 3 } }], ['Alongamento', 'stretch', 'vez', {}], ['Comer frutas e verduras', 'apple', 'porções', { target: 5 }], ['Estudos', 'graduation', 'vez', { freq: { type: 'weekdays', days: [1, 2, 3, 4, 5], times: 1 } }], ['Tempo longe da tela', 'phoneoff', 'vez', {}]];
