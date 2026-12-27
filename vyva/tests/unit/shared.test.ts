import { describe, expect, it } from 'vitest';
import * as F from '../../shared/foods';
import * as C from '../../shared/calc';
import * as T from '../../shared/training';
import * as H from '../../shared/habits';
import * as G from '../../shared/goals';
import * as I from '../../shared/insights';
import { defaultProfile, schemas, type Session, type Habit, type Goal } from '../../shared/schema';
import { EXERCISES, EX_BY_ID, EQUIP, JOINTS, MUSCLES, PATTERNS, prescription } from '../../shared/data/exercises';
import { SOURCES } from '../../shared/sources';
import { FIGS } from '../../src/figure/poses';
import * as D from '../../shared/dates';

const f = (id: string) => F.FOOD.get(id)!; const P = defaultProfile('America/Sao_Paulo');
const item = (id: string, g: number) => ({ src: 'food' as const, id, name: f(id).name, g });

describe('nutrição', () => {
  it('soma nutrientes proporcionais às gramas', () => { const t = F.totals([item('t3', 150)]); expect(t.v[0]).toBeCloseTo(f('t3').per[0]! * 1.5); expect(f('t3').per[0]).toBeCloseTo(128, 0); });
  it('dado ausente não vira zero silencioso', () => { const semSat = F.FOODS.find((x) => x.per[5] == null)!; const t = F.sum([{ per: semSat.per, g: 100 }]); expect(t.miss[5]).toBe(1); });
  it('20 g de arroz → batata por carboidrato, calorias e proteína', () => {
    for (const by of ['c', 'kcal', 'p'] as const) { const e = F.equivalence(f('t3'), 20, f('t91'), by); expect(e.ok).toBe(true); const i = F.nk(by); expect(e.to.v[i]).toBeCloseTo((f('t3').per[i]! * 20) / 100, 6); expect(e.g).toBeCloseTo((20 * f('t3').per[i]!) / f('t91').per[i]!, 6); }
  });
  it('recusa equivalência sem sentido', () => { expect(F.equivalence(f('t410'), 100, f('t260'), 'p').ok).toBe(false); expect(F.equivalence(f('t3'), 0, f('t91'), 'c').ok).toBe(false); });
  it('avisa cru × cozido', () => expect(F.equivalence(f('t4'), 50, f('t91'), 'c').warnings.join()).toMatch(/cru/));
  it('medida caseira arredonda a ¼ e flexiona', () => { const h = F.household(62.5, f('t3').m); const c = h.find((x) => /colher/.test(x.label)); expect(c).toBeTruthy(); expect(c!.q * 4 % 1).toBe(0); expect(F.plural('colher de sopa', 2)).toBe('colheres de sopa'); expect(F.plural('pão francês', 2)).toMatch(/^pães/); });
  it('receita: total, porção e por 100 g usam o peso pronto', () => { const r = F.recipeTotals({ items: [item('t4', 100), item('t272', 10)], portions: 4, yieldG: 280 }); expect(r.portion.v[0]! * 4).toBeCloseTo(r.whole.v[0]!); expect((r.per[0]! * 280) / 100).toBeCloseTo(r.whole.v[0]!); });
  it('filtros de restrição', () => {
    expect(F.conflicts(f('t461'), { ...P, allergies: ['leite'] })).not.toHaveLength(0); expect(F.conflicts(f('t410'), { ...P, diets: ['vegetariana'] })).not.toHaveLength(0);
    expect(F.conflicts(f('t3'), { ...P, diets: ['vegana', 'sem glúten'], allergies: ['leite', 'ovo'] })).toHaveLength(0); expect(F.conflicts(f('t53'), { ...P, diets: ['sem glúten'] })).not.toHaveLength(0); expect(F.conflicts(f('t285'), { ...P, allergies: ['crustáceos'] })).not.toHaveLength(0);
    expect(F.conflicts(f('t140'), { ...P, diets: ['sem glúten'] })).toHaveLength(0);
  });
  it('sugestões respeitam alergias e chegam perto da energia', () => {
    const p = { ...P, allergies: ['leite', 'ovo', 'peixe'], diets: ['sem glúten'] }; const s = F.suggestMeals('almoco', { kcal: 600, p: 40, c: 70, f: 15 }, p); expect(s.length).toBeGreaterThan(2);
    for (const x of s) for (const i of x.items) expect(F.conflicts(f(i.id), p)).toHaveLength(0); expect(Math.abs(s[0]!.total.v[0]! - 600)).toBeLessThan(120);
  });
  it('busca encontra sem acento', () => expect(F.searchFoods('feijao carioca cozido', F.FOODS)[0]!.id).toBe('t561'));
  it('todo alimento tem composição e fonte', () => { for (const x of F.FOODS) { expect(x.per).toHaveLength(11); expect(['TACO', 'USDA']).toContain(x.source); } expect(new Set(F.FOODS.map((x) => x.id)).size).toBe(F.FOODS.length); });
  it('substitutos de arroz cozido são fontes de carboidrato prontas', () => { for (const x of F.substitutes(f('t3'), F.FOODS).slice(0, 5)) expect(F.mainMacro(x.per)).toBe('c'); });
});

describe('calculadoras', () => {
  it('IMC e faixa', () => { expect(C.bmi(70, 175)).toBeCloseTo(22.86, 2); expect(C.bmiClass(25)).toMatch(/sobrepeso/); });
  it('Mifflin–St Jeor', () => { expect(C.mifflin('f', 60, 165, 30)).toBeCloseTo(1320.25); expect(C.mifflin('m', 80, 180, 30)).toBeCloseTo(1780); });
  it('macros fecham a energia', () => { const e = C.energy({ sex: 'f', kg: 62, cm: 165, age: 28, pal: 1.55, goal: 'hipertrofia' }); const t = e.targets; expect(Math.abs(F.atwater(t.p, t.c, t.f) - t.kcal)).toBeLessThan(40); expect(t.kcal).toBeGreaterThan(e.tdee); });
  it('não gera déficit com IMC baixo nem abaixo do repouso', () => { const a = C.energy({ sex: 'f', kg: 45, cm: 165, age: 25, pal: 1.4, goal: 'emagrecer' }); expect(a.targets.kcal).toBeGreaterThanOrEqual(Math.floor(a.tdee / 10) * 10); const b = C.energy({ sex: 'f', kg: 70, cm: 165, age: 25, pal: 1.15, goal: 'emagrecer' }); expect(b.targets.kcal).toBeGreaterThanOrEqual(Math.floor(b.bmr / 10) * 10); });
  it('bloqueia menores e dados incompletos', () => { expect(C.profileEnergy(P, 60, '2027-01-01')).toHaveProperty('blocked'); expect(C.profileEnergy({ ...P, sex: 'f', height: 160, birth: '2012-01-01' }, 50, '2027-01-01')).toHaveProperty('blocked'); });
  it('gordura por circunferências em faixa plausível', () => { const v = C.navyFat('f', 165, 32, 72, 98)!; expect(v).toBeGreaterThan(18); expect(v).toBeLessThan(32); expect(C.navyFat('m', 180, 40, 38)).toBeNull(); });
  it('tendência exige período mínimo', () => { expect(C.trend([{ x: 0, y: 70 }, { x: 3, y: 69 }, { x: 6, y: 68 }])).toBeNull(); expect(C.trend([{ x: 0, y: 70 }, { x: 7, y: 69.5 }, { x: 14, y: 69 }])!.perWeek).toBeCloseTo(-0.5); });
  it('idade respeita aniversário', () => { expect(C.age('2000-06-15', '2027-06-14')).toBe(26); expect(C.age('2000-06-15', '2027-06-15')).toBe(27); });
  it('unidades voltam ao mesmo valor', () => expect(C.fromUnitW(C.toUnitW(61.3, 'lb'), 'lb')).toBeCloseTo(61.3));
});

const ses = (id: string, date: string, load: number, reps: number[], x: Record<string, unknown> = {}): Session => ({ id, date, start: D.parse(date).getTime(), end: 1, planId: null, dayKey: null, name: 'A', entries: [{ key: 'k', exerciseId: 'agachamento-livre', min: 6, max: 10, unit: 'reps', rest: 120, planLoad: null, sets: reps.map((r) => ({ load, reps: r, rpe: 8, done: true })), ...x }] });
const sq = EX_BY_ID['agachamento-livre']!; const it0 = { min: 6, max: 10, unit: 'reps' as const, load: 40 };
describe('treino', () => {
  it('volume ignora aquecimento e séries não feitas', () => { const s = ses('a', '2027-01-04', 50, [10, 8]); s.entries[0]!.sets.push({ load: 20, reps: 10, done: true, warm: true }, { load: 50, reps: 8, done: false }); expect(T.sessionVolume(s)).toBe(900); });
  it('1RM estimado', () => { expect(T.e1rm(100, 10)).toBeCloseTo(133.33, 1); expect(T.e1rm(100, 20)).toBeNull(); });
  it('recordes e primeira sessão sem recorde', () => { const a = ses('a', '2027-01-04', 50, [8]), b = ses('b', '2027-01-08', 55, [8]); expect(T.newRecords([a], a)).toHaveLength(0); expect(T.newRecords([a, b], b)[0]).toMatchObject({ kind: 'carga', v: 55, prev: 50 }); });
  it('só sugere subir após duas sessões no topo', () => { const a = ses('a', '2027-01-04', 50, [10, 10]), b = ses('b', '2027-01-08', 50, [10, 10]); expect(T.progression(sq, it0, T.history([a], sq.id)).action).toBe('manter'); const r = T.progression(sq, it0, T.history([a, b], sq.id)); expect(r.action).toBe('subir'); expect(r.load).toBe(52.5); });
  it('não sobe com esforço alto, dor, execução ruim ou sono curto', () => {
    const a = ses('a', '2027-01-04', 50, [10, 10]); const h = (x: Session) => T.history([a, x], sq.id); const hi = ses('b', '2027-01-08', 50, [10, 10]); hi.entries[0]!.sets.forEach((s) => (s.rpe = 9.5)); expect(T.progression(sq, it0, h(hi)).action).toBe('manter');
    expect(T.progression(sq, it0, h(ses('b', '2027-01-08', 50, [10, 10], { pain: true }))).action).toBe('reduzir'); expect(T.progression(sq, it0, h(ses('b', '2027-01-08', 50, [10, 10], { quality: 'ruim' }))).action).toBe('manter');
    expect(T.progression(sq, it0, h(ses('b', '2027-01-08', 50, [10, 10])), { id: 'x', date: '2027-01-10', energy: 3, sleepH: 4, sleepQ: 2, recovery: 3, performance: null, mood: null }).action).toBe('manter');
  });
  it('toda a biblioteca é íntegra e tem substituto ou alternativa', () => {
    expect(EXERCISES.length).toBeGreaterThan(160); expect(new Set(EXERCISES.map((e) => e.id)).size).toBe(EXERCISES.length);
    for (const e of EXERCISES) { expect(FIGS[e.fig], e.id).toBeTruthy(); expect(PATTERNS[e.pattern], e.id).toBeTruthy(); for (const m of [...e.primary, ...e.secondary]) expect(MUSCLES[m], e.id + m).toBeTruthy(); for (const q of e.equip) expect(EQUIP[q]).toBeTruthy(); for (const j of e.joints) expect(JOINTS[j]).toBeTruthy(); expect(prescription(e, 'hipertrofia').def.max).toBeGreaterThan(0); expect(T.substitutesFor(e, EXERCISES, { equip: [], limitations: [], level: 3 }).length, e.id).toBeGreaterThan(0); }
  });
  it('substituição prioriza equivalentes e respeita limitações', () => {
    const hip = EX_BY_ID['elevacao-pelvica-barra']!; const s = T.substitutesFor(hip, EXERCISES, { equip: [], limitations: [], level: 2 }); expect(s[0]!.label).toBe('Equivalente próxima'); expect(s[0]!.ex.pattern).toBe('thrust');
    const k = T.substitutesFor(sq, EXERCISES, { equip: ['DB'], limitations: ['lombar'], level: 2 }); for (const x of k) { expect(x.ex.joints).not.toContain('lombar'); expect(T.hasEquip(x.ex.equip, ['DB'])).toBe(true); }
    const n = T.compare(sq, EX_BY_ID['rosca-barra']!, { equip: [], limitations: [], level: 2 }); expect(n.label).toBe('Não equivalente'); expect(n.diff.length).toBeGreaterThan(0);
  });
  it('troca preserva séries, repetições, descanso, ordem e notas, e zera a carga', () => {
    const p = T.newPlan('p', '2027-01', 'ABC', [1, 3, 5], () => Math.random().toString(36).slice(2)); p.days[0]!.items = [{ key: 'x', exerciseId: 'supino-reto', sets: 4, min: 6, max: 8, unit: 'reps', rest: 150, load: 40, technique: 'Drop-set', notes: 'pegada média' }, { key: 'y', exerciseId: 'flexao', sets: 3, min: 8, max: 12, unit: 'reps', rest: 60, load: null }];
    const q = T.swapInPlan(p, p.days[0]!.key, 'x', EX_BY_ID['supino-halteres']!, 'reps', { min: 6, max: 12 }); expect(q.days[0]!.items[0]).toEqual({ ...p.days[0]!.items[0], exerciseId: 'supino-halteres', load: null }); expect(q.days[0]!.items[1]).toEqual(p.days[0]!.items[1]); expect(p.days[0]!.items[0]!.exerciseId).toBe('supino-reto');
  });
  it('plano distribui os dias e duplica com chaves novas', () => { let n = 0; const p = T.newPlan('p', '2027-01', 'ABC', [1, 2, 4, 5], () => 'k' + n++); expect(T.dayFor(p, '2027-01-04')!.letter).toBe('A'); expect(p.days[0]!.weekdays).toEqual([1, 5]); const d = T.duplicatePlan(p, 'q', '2027-02', () => 'k' + n++); expect(d.month).toBe('2027-02'); expect(d.days[0]!.key).not.toBe(p.days[0]!.key); expect(schemas.plan.safeParse(d).success).toBe(true); });
});

const hab = (x: Partial<Habit> = {}): Habit => ({ id: 'h', name: 'Ler', icon: 'book', color: 'pink', freq: { type: 'daily', days: [], times: 1 }, target: 1, unit: 'vez', time: null, remind: false, start: '2027-01-01', paused: false, order: 0, ...x });
const lg = (d: string, n = 1) => ({ id: 'h_' + d, habitId: 'h', date: d, n });
describe('hábitos e metas', () => {
  it('dia atual em aberto não quebra a sequência', () => { const ix = H.index(['2027-01-01', '2027-01-02', '2027-01-03'].map((d) => lg(d))); expect(H.streak(hab(), ix, '2027-01-04').n).toBe(3); expect(H.streak(hab(), ix, '2027-01-05').n).toBe(0); expect(H.streak(hab(), ix, '2027-01-05').best).toBe(3); });
  it('dias não previstos são ignorados', () => { const h = hab({ freq: { type: 'weekdays', days: [1, 3, 5], times: 1 } }); const ix = H.index([lg('2027-01-01'), lg('2027-01-04'), lg('2027-01-06')]); expect(H.streak(h, ix, '2027-01-07').n).toBe(3); });
  it('meta semanal', () => { const h = hab({ freq: { type: 'weekly', days: [], times: 2 }, start: '2027-01-04' }); expect(H.streak(h, H.index([lg('2027-01-05'), lg('2027-01-07'), lg('2027-01-12')]), '2027-01-13').n).toBe(1); });
  it('quantidade alvo', () => { const h = hab({ target: 8 }); expect(H.isDone(h, '2027-01-02', H.index([lg('2027-01-02', 7)]))).toBe(false); expect(H.isDone(h, '2027-01-02', H.index([lg('2027-01-02', 8)]))).toBe(true); });
  it('marcos mensais chegam à meta, inclusive decrescente', () => { const m = G.milestones(70, 64, 2027); expect(m).toHaveLength(12); expect(m[11]!.target).toBe(64); expect(G.progress({ start: 70, target: 64 }, 67)).toBeCloseTo(0.5); expect(G.progress({ start: 70, target: 64 }, 72)).toBe(0); });
  it('avisa ritmo de perda excessivo', () => expect(G.paceWarning({ metric: 'weight', start: 80, target: 60, milestones: G.milestones(80, 60, 2027, 10) })).toMatch(/1%/));
  it('métrica automática conta treinos do ano', () => { const g = { year: 2027, metric: 'workouts', current: null } as Goal; const d = { sessions: [ses('a', '2027-01-04', 50, [8]), ses('b', '2026-12-30', 50, [8])] } as unknown as G.Store; expect(G.metricValue(g, d, '2027-02-01')).toBe(1); });
});

const base: I.DayState = { date: '2027-01-04', hour: 9, name: '', workout: { name: 'Glúteos', done: false, active: false }, trainedToday: false, weekDone: 0, weekPlan: 4, lastWorkoutDays: 2, water: 300, waterGoal: 2000, kcal: 0, kcalT: 2000, p: 0, pT: 110, meals: 0, habitsDone: 0, habitsDue: 3, pendingHabit: 'Ler', bestStreak: null, record: null, check: null, next: null, yesterdayWaterPct: null, empty: false };
describe('análises', () => {
  it('mensagem muda com o estado e não repete a de ontem', () => { const a = I.dailyMessage(base); expect(a.text).toContain('Glúteos'); expect(I.dailyMessage({ ...base, trainedToday: true }).id).toBe('pos-proteina'); expect(I.dailyMessage({ ...base, yesterdayWaterPct: 0.4, check: null, bestStreak: { name: 'Ler', n: 5, unit: 'dias' }, workout: null, weekDone: 1 }, ['agua-ontem']).id).not.toBe('agua-ontem'); });
  it('correlação exige 14 pares e nunca afirma causa', () => {
    const mk = (n: number) => D.range('2027-01-01', D.addDays('2027-01-01', n - 1)).map((d, i) => ({ id: d, date: d, sleepH: 5 + (i % 4), energy: 1 + (i % 4), sleepQ: null, recovery: null, performance: null, mood: null })); const s = (n: number) => ({ sessions: [], meals: [], water: [], body: [], habits: [], habitLogs: [], profile: P, ex: () => undefined, proteinTarget: null, checkins: mk(n) });
    expect(I.links(s(10), '2027-01-01', '2027-01-31')).toHaveLength(0); const l = I.links(s(20), '2027-01-01', '2027-01-31'); expect(l[0]!.r).toBeCloseTo(1); expect(l[0]!.text).toMatch(/não que um causou/);
  });
  it('relatório sem dados diz que não há dados', () => { const r = I.report({ sessions: [], meals: [], water: [], body: [], habits: [], habitLogs: [], profile: P, ex: () => undefined, proteinTarget: null, checkins: [], kcalTarget: null }, '2027-01-01', '2027-01-31'); expect(r.notes.join()).toMatch(/não há registros/); expect(r.avg).toBeNull(); });
  it('janela de sono atravessa a meia-noite', () => { expect(D.inWindow(D.toMin('23:30'), '22:30', '07:00')).toBe(true); expect(D.inWindow(D.toMin('12:00'), '22:30', '07:00')).toBe(false); });
  it('fontes têm link, exceto prática comum', () => { for (const s of SOURCES) if (s.kind !== 'Prática comum') expect(s.url).toMatch(/^https:/); });
  it('perfil padrão é válido', () => expect(schemas.profile.safeParse(P).success).toBe(true));
});
import { EXERCISES as ALL_EX } from '../../shared/data/exercises'; import { compare as cmp } from '../../shared/training';
import * as wp from 'web-push';
describe('regressões', () => {
  it('toda troca informa ao menos uma diferença e nunca promete 100%', () => { for (const a of ALL_EX.slice(0, 60)) for (const b of ALL_EX) if (a.id !== b.id) { const r = cmp(a, b, { equip: [], limitations: [], level: 3 }); expect(r.diff.length).toBeGreaterThan(0); expect(r.score).toBeLessThan(100); } });
  it('web-push expõe as funções usadas pelo servidor compilado', () => { expect(typeof wp.generateVAPIDKeys).toBe('function'); expect(typeof wp.sendNotification).toBe('function'); });
});
