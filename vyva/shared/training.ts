import { EX_BY_ID, MUSCLES, EQUIP, JOINTS, LEVELS, PATTERNS, type Exercise } from './data/exercises';
import type { Session, SetLog, PlanItem, Plan, PlanDay, Checkin, Rec } from './schema';
import { weekStart, addDays, dow } from './dates';
export type Entry = Session['entries'][number];
export const working = (e: Pick<Entry, 'sets'>) => e.sets.filter((s) => s.done && !s.warm);
export const setVolume = (s: SetLog) => (s.load ?? 0) * (s.reps ?? 0);
export const volume = (e: Pick<Entry, 'sets' | 'unit'>) => (e.unit === 'reps' ? working(e).reduce((a, s) => a + setVolume(s), 0) : 0);
export const sessionVolume = (s: Session) => s.entries.reduce((a, e) => a + volume(e), 0);
/** 1RM estimado (Epley, 1985). Fora de 1–12 repetições a estimativa fica pouco confiável. */
export const e1rm = (load: number, reps: number) => (load > 0 && reps >= 1 && reps <= 12 ? (reps === 1 ? load : load * (1 + reps / 30)) : null);
export interface HistoryRow { date: string; sessionId: string; entry: Entry; top: number; reps: number; volume: number; e1rm: number | null; rpe: number | null }
export function history(sessions: Session[], exerciseId: string): HistoryRow[] {
  return sessions.filter((s) => s.end).flatMap((s) => s.entries.filter((e) => e.exerciseId === exerciseId && working(e).length).map((entry) => {
    const w = working(entry); const top = Math.max(0, ...w.map((x) => x.load ?? 0)); const rp = w.map((x) => x.rpe).filter((x): x is number => x != null); const es = entry.unit === 'reps' ? w.map((x) => e1rm(x.load ?? 0, x.reps ?? 0)).filter((x): x is number => x != null) : [];
    return { date: s.date, sessionId: s.id, entry, top, reps: w.reduce((a, x) => a + (x.reps ?? 0), 0), volume: volume(entry), e1rm: es.length ? Math.max(...es) : null, rpe: rp.length ? rp.reduce((a, b) => a + b, 0) / rp.length : null };
  })).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}
export interface Records { load: { v: number; reps: number; date: string } | null; e1rm: { v: number; date: string } | null; volume: { v: number; date: string } | null; reps: { v: number; load: number; date: string } | null }
export function records(h: HistoryRow[]): Records {
  const r: Records = { load: null, e1rm: null, volume: null, reps: null };
  for (const x of h) { for (const s of working(x.entry)) { const l = s.load ?? 0, n = s.reps ?? 0; if (n > 0 && l > 0 && (!r.load || l > r.load.v || (l === r.load.v && n > r.load.reps))) r.load = { v: l, reps: n, date: x.date }; if (n > 0 && (!r.reps || n > r.reps.v)) r.reps = { v: n, load: l, date: x.date }; } if (x.e1rm && (!r.e1rm || x.e1rm > r.e1rm.v)) r.e1rm = { v: x.e1rm, date: x.date }; if (x.volume > 0 && (!r.volume || x.volume > r.volume.v)) r.volume = { v: x.volume, date: x.date }; }
  return r;
}
/** Recordes batidos em uma sessão, comparando apenas com o que veio antes (a primeira vez não conta como recorde). */
export function newRecords(sessions: Session[], cur: Session): { exerciseId: string; kind: 'carga' | '1RM estimado'; v: number; prev: number }[] {
  const past = sessions.filter((s) => s.id !== cur.id && s.start < cur.start); const out: ReturnType<typeof newRecords> = [];
  for (const id of new Set(cur.entries.map((e) => e.exerciseId))) { const a = records(history(past, id)), b = records(history([{ ...cur, end: cur.end ?? 1 }], id)); if (a.load && b.load && b.load.v > a.load.v) out.push({ exerciseId: id, kind: 'carga', v: b.load.v, prev: a.load.v }); else if (a.e1rm && b.e1rm && b.e1rm.v > a.e1rm.v * 1.005) out.push({ exerciseId: id, kind: '1RM estimado', v: b.e1rm.v, prev: a.e1rm.v }); }
  return out;
}

export interface Advice { action: 'iniciar' | 'subir' | 'manter' | 'reduzir'; load: number | null; title: string; reasons: string[] }
const LOWER = ['Glúteos', 'Quadríceps', 'Posterior de coxa', 'Panturrilhas'];
export function increment(ex: Pick<Exercise, 'group' | 'kind' | 'equip'>, load: number) { const step = ex.equip[0] === 'DB' ? 1 : ex.equip.some((q) => ['BB', 'SM', 'MC', 'CB'].includes(q)) ? 2.5 : 1; const pct = LOWER.includes(ex.group) && ex.kind === 'c' ? 0.05 : 0.025; return Math.max(step, Math.round((load * pct) / step) * step); }
/**
 * Progressão dupla: primeiro repetições, depois carga. Só sugere subir após duas sessões seguidas no topo da faixa,
 * com esforço ≤ 8,5, boa execução, sem dor e com recuperação razoável. Nunca altera o plano sozinha.
 */
export function progression(ex: Pick<Exercise, 'group' | 'kind' | 'equip'>, item: Pick<PlanItem, 'min' | 'max' | 'unit' | 'load'>, h: HistoryRow[], check?: Checkin | null): Advice {
  const last = h[h.length - 1], prev = h[h.length - 2];
  if (!last) return { action: 'iniciar', load: item.load, title: 'Primeira vez', reasons: ['Escolha uma carga que deixe 2 a 3 repetições de sobra, com boa execução.', 'Registre as séries: a próxima sugestão usa o seu histórico.'] };
  const load = last.top || null; const w = working(last.entry);
  if (last.entry.pain) return { action: 'reduzir', load: load ? round(load * 0.9) : null, title: 'Cuide da dor primeiro', reasons: ['Você marcou dor na última sessão deste exercício.', 'Reduza a carga ou troque o exercício. Se a dor persistir, procure avaliação profissional.'] };
  if (last.entry.quality === 'ruim') return { action: 'manter', load, title: 'Mantenha e refine a execução', reasons: ['A última execução foi marcada como ruim.', 'Carga só faz sentido subir quando o movimento está estável.'] };
  const hit = (r: HistoryRow, by: 'max' | 'min') => { const x = working(r.entry); return x.length > 0 && x.every((s) => (s.reps ?? 0) >= item[by]); };
  const tired = check && ((check.sleepH != null && check.sleepH < 5.5) || (check.recovery != null && check.recovery <= 2) || (check.energy != null && check.energy <= 1));
  const below = (r: HistoryRow) => working(r.entry).filter((s) => (s.reps ?? 0) < item.min).length > working(r.entry).length / 2;
  if (below(last) && prev && below(prev) && prev.top >= last.top * 0.98 && load) return { action: 'reduzir', load: round(load * 0.93), title: 'Considere reduzir um pouco', reasons: ['Nas duas últimas sessões a maioria das séries ficou abaixo da faixa planejada.', 'Uma redução pequena ajuda a recuperar repetições e técnica.'] };
  if (hit(last, 'max')) {
    if (item.unit !== 'reps' || !load) return { action: 'manter', load, title: 'Pronto para um desafio maior', reasons: ['Você completou o topo da faixa.', item.unit === 'reps' ? 'Aumente as repetições, a amplitude ou use uma variação mais difícil.' : 'Aumente o tempo aos poucos ou use uma variação mais difícil.'] };
    if (last.rpe != null && last.rpe > 8.5) return { action: 'manter', load, title: 'Mantenha a carga', reasons: [`Você chegou ao topo da faixa, mas com esforço ${last.rpe.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}/10.`, 'Repita até ficar mais confortável.'] };
    if (!prev || !hit(prev, 'max') || prev.top < last.top * 0.98) return { action: 'manter', load, title: 'Repita mais uma vez', reasons: ['Você atingiu o topo da faixa uma vez.', 'Se repetir na próxima sessão, a carga pode subir com mais segurança.'] };
    if (tired) return { action: 'manter', load, title: 'Hoje, mantenha', reasons: ['Seu histórico permitiria subir, mas o registro de hoje mostra sono ou recuperação baixos.', 'Deixe o aumento para um dia melhor.'] };
    const up = increment(ex, load); return { action: 'subir', load: load + up, title: 'Você pode subir a carga', reasons: ['Topo da faixa em duas sessões seguidas' + (last.rpe != null ? `, com esforço ${last.rpe.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}/10.` : '.'), 'Se a execução piorar, volte à carga anterior.'] };
  }
  const best = h.slice(-4).map((x) => x.e1rm).filter((x): x is number => x != null);
  if (best.length === 4 && Math.max(...best.slice(1)) <= best[0]! * 1.005) return { action: 'manter', load, title: 'Sem avanço há 3 sessões', reasons: ['Antes de insistir na carga, revise descanso entre séries, sono, alimentação e número de séries.', 'Uma variação do exercício também pode ajudar.'] };
  return { action: 'manter', load, title: 'Busque mais repetições', reasons: [`Última sessão: ${w.map((s) => s.reps ?? 0).join(', ')} ${item.unit === 'reps' ? 'repetições' : item.unit}.`, `Tente chegar a ${item.max} em todas as séries antes de aumentar a carga.`] };
}
const round = (x: number) => Math.round(x * 2) / 2;

/* ---------- substituição ---------- */
export interface Sub { ex: Exercise; score: number; label: 'Equivalente próxima' | 'Equivalente parcial' | 'Não equivalente'; same: string[]; diff: string[]; blocked: string[]; owned: boolean }
export interface SubCtx { equip: string[]; limitations: string[]; level: number }
const eq = (e: string[]) => e.map((x) => EQUIP[x] ?? x).join(' + ');
const names = (m: string[]) => m.map((x) => MUSCLES[x] ?? x).join(', ');
/** Equipamento disponível: vazio no perfil = academia completa. */
export const hasEquip = (e: string[], own: string[]) => !own.length || e.some((x) => own.includes(x) || x === 'BW');
export function compare(a: Exercise, b: Exercise, ctx: SubCtx): Sub {
  const inter = (x: string[], y: string[]) => x.filter((m) => y.includes(m)); const pri = inter(a.primary, b.primary); const all = new Set([...a.primary, ...b.primary]);
  const pr = all.size ? pri.length / all.size : 0; const sa = [...a.primary, ...a.secondary], sb = [...b.primary, ...b.secondary]; const tot = new Set([...sa, ...sb]); const ov = tot.size ? inter(sa, sb).length / tot.size : 0;
  const lead = a.primary[0] === b.primary[0]; const pat = a.pattern === b.pattern;
  let score = 42 * pr + (lead ? 12 : 0) + 16 * ov + (pat ? 20 : 0) + (a.kind === b.kind ? 5 : 0) + (inter(a.equip, b.equip).length ? 5 : 0);
  const blocked = b.joints.filter((j) => ctx.limitations.includes(j)); const owned = hasEquip(b.equip, ctx.equip); if (b.level > ctx.level) score -= 6 * (b.level - ctx.level);
  score = Math.max(0, Math.min(100, score)); const same: string[] = [], diff: string[] = [];
  if (pri.length) same.push(`Mesmo músculo principal: ${names(pri)}`); if (pat) same.push(`Mesmo padrão: ${PATTERNS[a.pattern]?.label ?? a.pattern}`); if (a.kind === b.kind) same.push(a.kind === 'c' ? 'Os dois são multiarticulares' : a.kind === 'i' ? 'Os dois são isolados' : 'Os dois são por tempo');
  const lost = a.primary.filter((m) => !sb.includes(m)), gain = b.primary.filter((m) => !a.primary.includes(m)), sl = a.secondary.filter((m) => !sb.includes(m));
  if (!pri.length) diff.push(`Músculo principal muda de ${names(a.primary)} para ${names(b.primary)}`); else { if (lost.length) diff.push(`Deixa de trabalhar diretamente: ${names(lost)}`); if (gain.length) diff.push(`Dá mais ênfase a: ${names(gain)}`); }
  if (sl.length) diff.push(`Menos participação de: ${names(sl)}`); if (!pat) diff.push(`Padrão muda de ${(PATTERNS[a.pattern]?.label ?? '').toLowerCase()} para ${(PATTERNS[b.pattern]?.label ?? '').toLowerCase()}`);
  if (a.kind !== b.kind) diff.push(b.kind === 'i' ? 'Passa a ser isolado: use carga menor' : b.kind === 'c' ? 'Passa a ser multiarticular: exige mais do corpo todo' : 'Passa a ser medido por tempo'); if (!inter(a.equip, b.equip).length) diff.push(`Equipamento: ${eq(a.equip)} → ${eq(b.equip)}`);
  if (b.level !== a.level) diff.push(`Nível: ${LEVELS[a.level]} → ${LEVELS[b.level]}`); if (blocked.length) diff.push(`Exige ${blocked.map((j) => JOINTS[j]?.toLowerCase()).join(' e ')}, que você marcou como limitação`); if (!owned) diff.push('Usa equipamento que você não marcou como disponível');
  if (a.fig !== b.fig) diff.push('Posição do corpo e trajetória: siga a ilustração do novo exercício');
  else if (!diff.length) diff.push('Só o modelo do aparelho ou da pegada. Ajuste a carga com calma');
  score = Math.min(97, score);
  return { ex: b, score, label: pri.length && lead && score >= 68 ? 'Equivalente próxima' : pri.length && score >= 38 ? 'Equivalente parcial' : 'Não equivalente', same, diff, blocked, owned };
}
export const substitutesFor = (a: Exercise, pool: Exercise[], ctx: SubCtx): Sub[] => pool.filter((x) => x.id !== a.id).map((x) => compare(a, x, ctx)).filter((s) => s.label !== 'Não equivalente' || s.ex.group === a.group).filter((s) => !s.blocked.length && s.owned).sort((x, y) => y.score - x.score);
/** Troca preservando séries, repetições, descanso, técnica, notas e posição. A carga não é transferida: cargas não são comparáveis entre exercícios. */
export function swapInPlan(plan: Plan, dayKey: string, itemKey: string, to: Exercise, unit: PlanItem['unit'], def: { min: number; max: number }): Plan {
  return { ...plan, days: plan.days.map((d) => (d.key !== dayKey ? d : { ...d, items: d.items.map((i) => (i.key !== itemKey ? i : { ...i, exerciseId: to.id, load: null, ...(unit !== i.unit ? { unit, min: def.min, max: def.max } : {}) })) })) };
}

/* ---------- plano e frequência ---------- */
export const SPLITS: Record<string, { label: string; days: [string, string[]][] }> = {
  FB: { label: 'Corpo inteiro', days: [['Corpo inteiro A', ['Quadríceps', 'Peito', 'Costas', 'Abdômen']], ['Corpo inteiro B', ['Posterior de coxa', 'Ombros', 'Costas', 'Glúteos']], ['Corpo inteiro C', ['Glúteos', 'Peito', 'Bíceps', 'Tríceps']]] },
  AB: { label: 'AB', days: [['Inferiores', ['Quadríceps', 'Posterior de coxa', 'Glúteos', 'Panturrilhas']], ['Superiores', ['Peito', 'Costas', 'Ombros', 'Bíceps', 'Tríceps']]] },
  ABC: { label: 'ABC', days: [['Peito, ombros e tríceps', ['Peito', 'Ombros', 'Tríceps']], ['Costas e bíceps', ['Costas', 'Bíceps']], ['Pernas e glúteos', ['Quadríceps', 'Posterior de coxa', 'Glúteos', 'Panturrilhas']]] },
  ABCD: { label: 'ABCD', days: [['Glúteos e posterior', ['Glúteos', 'Posterior de coxa']], ['Costas e bíceps', ['Costas', 'Bíceps']], ['Quadríceps e panturrilhas', ['Quadríceps', 'Panturrilhas']], ['Peito, ombros e tríceps', ['Peito', 'Ombros', 'Tríceps']]] },
  ABCDE: { label: 'ABCDE', days: [['Glúteos', ['Glúteos']], ['Costas e bíceps', ['Costas', 'Bíceps']], ['Quadríceps', ['Quadríceps', 'Panturrilhas']], ['Peito, ombros e tríceps', ['Peito', 'Ombros', 'Tríceps']], ['Posterior e abdômen', ['Posterior de coxa', 'Abdômen']]] },
  X: { label: 'Personalizada', days: [['Treino A', []]] },
};
export function newPlan(id: string, month: string, split: string, weekdays: number[], uid: () => string): Plan {
  const s = SPLITS[split]!; const order = [...weekdays].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
  const days: PlanDay[] = s.days.map(([name, groups], i) => ({ key: uid(), name, letter: String.fromCharCode(65 + i), weekdays: order.filter((_, k) => k % s.days.length === i), groups, items: [] }));
  return { id, month, name: s.label, split, days };
}
export const duplicatePlan = (p: Plan, id: string, month: string, uid: () => string): Plan => ({ ...structuredClone(p), id, month, days: p.days.map((d) => ({ ...structuredClone(d), key: uid(), items: d.items.map((i) => ({ ...i, key: uid() })) })) });
export const dayFor = (p: Plan | undefined, date: string) => p?.days.find((d) => d.weekdays.includes(dow(date)));
export function weeklySets(sessions: Session[], from: string, to: string, ex: (id: string) => Exercise | undefined): Record<string, number> { const o: Record<string, number> = {}; for (const s of sessions) if (s.end && s.date >= from && s.date <= to) for (const e of s.entries) { const x = ex(e.exerciseId); if (x && x.pattern !== 'cardio') for (const m of x.primary) o[m] = (o[m] ?? 0) + working(e).length; } return o; }
/** semanas seguidas com treino, sem exigir a semana atual */
export function weekStreak(sessions: Session[], today: string) { const w = new Set(sessions.filter((s) => s.end).map((s) => weekStart(s.date))); let k = weekStart(today), n = 0; if (!w.has(k)) k = addDays(k, -7); while (w.has(k)) { n++; k = addDays(k, -7); } return n; }
export const toExercise = (c: Rec<'customExercise'>): Exercise => ({ ...c, group: c.group as Exercise['group'], errors: [], joints: [], custom: true });
export const lookup = (custom: Rec<'customExercise'>[]) => { const m = new Map(custom.map((c) => [c.id, toExercise(c)])); return (id: string) => EX_BY_ID[id] ?? m.get(id); };
export const cardioMinutes = (s: Session, ex: (id: string) => Exercise | undefined) => s.entries.reduce((a, e) => { const x = ex(e.exerciseId); if (x?.pattern !== 'cardio') return a; return a + working(e).reduce((t, q) => t + (e.unit === 'min' ? q.reps ?? 0 : e.unit === 's' ? (q.reps ?? 0) / 60 : 0), 0); }, 0);
