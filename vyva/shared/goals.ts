import type { Goal, Session, Body, Habit, HabitLog, Water, MealLog, Profile } from './schema';
import { addDays, diffDays, monthOf } from './dates';
import { history, records, cardioMinutes } from './training';
import type { Exercise } from './data/exercises';
import { index, overall } from './habits';
import { totals } from './foods';
export type Metric = 'manual' | 'weight' | 'fat' | 'waist' | 'hip' | 'armR' | 'thighR' | 'load' | 'e1rm' | 'workouts' | 'habits' | 'waterDays' | 'proteinDays' | 'cardioMin';
export const METRICS: Record<Metric, { label: string; unit: string; area: Goal['area'][]; cumulative?: boolean }> = {
  weight: { label: 'Peso corporal', unit: 'kg', area: ['corpo'] }, fat: { label: 'Percentual de gordura', unit: '%', area: ['corpo'] }, waist: { label: 'Cintura', unit: 'cm', area: ['corpo'] }, hip: { label: 'Quadril', unit: 'cm', area: ['corpo'] }, armR: { label: 'Braço direito', unit: 'cm', area: ['corpo'] }, thighR: { label: 'Coxa direita', unit: 'cm', area: ['corpo'] },
  load: { label: 'Maior carga em um exercício', unit: 'kg', area: ['forca'] }, e1rm: { label: '1RM estimado em um exercício', unit: 'kg', area: ['forca'] }, workouts: { label: 'Treinos no ano', unit: 'treinos', area: ['treino'], cumulative: true }, habits: { label: 'Hábitos concluídos no ano', unit: '%', area: ['habitos'] }, waterDays: { label: 'Dias com meta de água', unit: 'dias', area: ['agua'], cumulative: true }, proteinDays: { label: 'Dias com meta de proteína', unit: 'dias', area: ['nutricao'], cumulative: true }, cardioMin: { label: 'Minutos de cardio no ano', unit: 'min', area: ['cardio'], cumulative: true },
  manual: { label: 'Atualizo à mão', unit: '', area: ['corpo', 'forca', 'treino', 'habitos', 'nutricao', 'agua', 'cardio', 'outro'] },
};
export const AREAS: Record<Goal['area'], string> = { corpo: 'Peso e composição', forca: 'Força', treino: 'Frequência de treino', habitos: 'Hábitos', nutricao: 'Alimentação', agua: 'Hidratação', cardio: 'Condicionamento', outro: 'Outra' };
export interface Store { sessions: Session[]; body: Body[]; habits: Habit[]; habitLogs: HabitLog[]; water: Water[]; meals: MealLog[]; profile: Profile; ex: (id: string) => Exercise | undefined; proteinTarget: number | null }
export function metricValue(g: Goal, d: Store, today: string): number | null {
  const y = String(g.year); const from = `${y}-01-01`, to = today < `${y}-12-31` ? today : `${y}-12-31`; const inY = (x: { date: string }) => x.date >= from && x.date <= to;
  switch (g.metric as Metric) {
    case 'weight': case 'fat': case 'waist': case 'hip': case 'armR': case 'thighR': { const k = g.metric as 'weight'; const l = d.body.filter((b) => b[k] != null && b.date <= to).sort((a, b) => (a.date < b.date ? 1 : -1))[0]; return l ? l[k] : g.current; }
    case 'load': return records(history(d.sessions.filter((s) => s.date <= to), g.ref ?? '')).load?.v ?? g.current; case 'e1rm': return records(history(d.sessions.filter((s) => s.date <= to), g.ref ?? '')).e1rm?.v ?? g.current;
    case 'workouts': return d.sessions.filter((s) => s.end && inY(s)).length;
    case 'habits': { if (today < from) return 0; const r = overall(d.habits, index(d.habitLogs), from, to); return r.due ? (r.done / r.due) * 100 : 0; }
    case 'waterDays': { const t = new Map<string, number>(); d.water.filter(inY).forEach((w) => t.set(w.date, (t.get(w.date) ?? 0) + w.ml)); return [...t.values()].filter((v) => v >= d.profile.water.goal).length; }
    case 'proteinDays': { if (!d.proteinTarget) return 0; const t = new Map<string, number>(); d.meals.filter(inY).forEach((m) => t.set(m.date, (t.get(m.date) ?? 0) + totals(m.items).v[1]!)); return [...t.values()].filter((v) => v >= d.proteinTarget! * 0.95).length; }
    case 'cardioMin': return Math.round(d.sessions.filter((s) => s.end && inY(s)).reduce((a, s) => a + cardioMinutes(s, d.ex), 0));
    default: return g.current;
  }
}
/** 0–1 no sentido da meta (serve para aumentar ou reduzir) */
export const progress = (g: Pick<Goal, 'start' | 'target'>, v: number | null) => { if (v == null) return 0; if (g.target === g.start) return v >= g.target ? 1 : 0; return Math.max(0, Math.min(1, (v - g.start) / (g.target - g.start))); };
/** Marcos mensais proporcionais; ponto de partida editável. */
export function milestones(start: number, target: number, year: number, fromMonth = 1, dec = 1): Goal['milestones'] { const n = 13 - fromMonth; return Array.from({ length: n }, (_, i) => ({ month: `${year}-${String(fromMonth + i).padStart(2, '0')}`, target: Number((start + ((target - start) * (i + 1)) / n).toFixed(dec)) })); }
export const monthTarget = (g: Goal, m: string) => g.milestones.find((x) => x.month === m)?.target ?? null;
/** Esperado até hoje, interpolado entre os marcos do mês anterior e do atual. */
export function expected(g: Goal, today: string): number | null { const m = monthOf(today); if (today < `${g.year}-01-01` || !g.milestones.length) return null; const i = g.milestones.findIndex((x) => x.month === m); if (i < 0) return m > g.milestones[g.milestones.length - 1]!.month ? g.target : null; const a = i ? g.milestones[i - 1]!.target : g.start, b = g.milestones[i]!.target; const f = `${m}-01`; const n = diffDays(f, addDays(`${m}-28`, 4).slice(0, 8) + '01'); return a + ((b - a) * (diffDays(f, today) + 1)) / n; }
export function weekTarget(g: Goal, m: string): number | null { const i = g.milestones.findIndex((x) => x.month === m); if (i < 0) return null; const a = i ? g.milestones[i - 1]!.target : g.start; return (g.milestones[i]!.target - a) / 4.345; }
/** Aviso de ritmo para metas de peso: referência de 0,5–1% do peso por semana (Helms et al., 2014). */
export function paceWarning(g: Pick<Goal, 'metric' | 'start' | 'target' | 'milestones'>): string | null { if (g.metric !== 'weight' || !g.milestones.length) return null; const w = g.milestones.length * 4.345; const pct = ((g.target - g.start) / g.start) * 100 / w; if (pct < -1) return 'Esse ritmo passa de 1% do peso por semana. Prefira uma meta mais gradual e com acompanhamento.'; if (pct > 0.5) return 'Esse ritmo de ganho passa de 0,5% do peso por semana, o que tende a trazer mais gordura do que músculo.'; return null; }
