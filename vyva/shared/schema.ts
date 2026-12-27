import { z } from 'zod';
/** Modelo de dados do VYVA. Cada coleção guarda registros independentes, sincronizáveis um a um. */
const id = z.string().min(1).max(80);
export const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const hm = z.string().regex(/^\d{2}:\d{2}$/);
const txt = (n = 200) => z.string().max(n);
const num = (min: number, max: number) => z.number().finite().min(min).max(max);
const nut = z.array(z.number().finite().nonnegative().nullable()).length(11);

export const SLOTS = ['cafe', 'lanche_manha', 'almoco', 'lanche_tarde', 'pre', 'pos', 'jantar', 'ceia'] as const;
export type Slot = (typeof SLOTS)[number];
export const SLOT_LABEL: Record<Slot, string> = { cafe: 'Café da manhã', lanche_manha: 'Lanche da manhã', almoco: 'Almoço', lanche_tarde: 'Lanche da tarde', pre: 'Pré-treino', pos: 'Pós-treino', jantar: 'Jantar', ceia: 'Ceia' };
const slot = z.enum(SLOTS);

export const foodItem = z.object({
  src: z.enum(['food', 'custom', 'recipe']), id, name: txt(160), g: num(0, 5000),
  /** medida caseira usada ao registrar */ m: txt(80).optional(), q: num(0, 1000).optional(),
  /** composição por 100 g congelada no registro (alimentos próprios e receitas) */ per: nut.optional(),
});
export type FoodItem = z.infer<typeof foodItem>;

export const NOTIFY = ['treino', 'agua', 'refeicoes', 'habitos', 'avaliacoes', 'metas', 'descanso'] as const;
const setLog = z.object({ load: num(0, 1000).nullable(), reps: num(0, 1000).nullable(), rpe: num(1, 10).nullable().optional(), done: z.boolean(), rest: num(0, 3600).nullable().optional(), warm: z.boolean().optional() });
export type SetLog = z.infer<typeof setLog>;
const planItem = z.object({ key: id, exerciseId: id, sets: num(1, 20), min: num(1, 600), max: num(1, 600), unit: z.enum(['reps', 's', 'min']), rest: num(0, 1200), load: num(0, 1000).nullable(), technique: txt(60).optional(), notes: txt(500).optional() });
export type PlanItem = z.infer<typeof planItem>;
const planDay = z.object({ key: id, name: txt(60), letter: txt(3), weekdays: z.array(num(0, 6)).max(7), groups: z.array(txt(40)).max(12), items: z.array(planItem).max(40) });
export type PlanDay = z.infer<typeof planDay>;

export const schemas = {
  profile: z.object({
    id, name: txt(80), birth: day.nullable(), sex: z.enum(['f', 'm']).nullable(), height: num(90, 250).nullable(), pal: num(1.2, 2.4),
    goal: z.enum(['emagrecer', 'hipertrofia', 'recomposicao', 'manter', 'saude']), trainGoal: z.enum(['hipertrofia', 'forca', 'resistencia', 'saude']), level: num(1, 3),
    diets: z.array(txt(40)).max(12), allergies: z.array(txt(40)).max(30), likes: z.array(txt(80)).max(60), dislikes: z.array(txt(80)).max(60), budget: z.enum(['economico', 'moderado', 'livre']),
    meals: z.array(z.object({ slot, time: hm, on: z.boolean() })).max(8),
    targets: z.object({ auto: z.boolean(), kcal: num(0, 8000), p: num(0, 500), c: num(0, 1200), f: num(0, 400), fiber: num(0, 120) }).nullable(),
    water: z.object({ auto: z.boolean(), goal: num(500, 8000), cups: z.array(num(30, 2000)).min(1).max(6) }),
    limitations: z.array(txt(20)).max(10), equip: z.array(txt(3)).max(30), notes: txt(1000),
    units: z.object({ weight: z.enum(['kg', 'lb']), length: z.enum(['cm', 'in']) }), theme: z.enum(['auto', 'light', 'dark']),
    sleep: z.object({ from: hm, to: hm }), tz: txt(60), photoId: id.nullable(),
    ai: z.object({ corpo: z.boolean(), nutricao: z.boolean(), treino: z.boolean(), habitos: z.boolean() }), onboarded: z.boolean(),
  }),
  plan: z.object({ id, month: z.string().regex(/^\d{4}-\d{2}$/), name: txt(80), split: txt(20), days: z.array(planDay).max(10), notes: txt(1000).optional() }),
  session: z.object({
    id, date: day, start: z.number(), end: z.number().nullable(), planId: id.nullable(), dayKey: id.nullable(), name: txt(80),
    entries: z.array(z.object({ key: id, exerciseId: id, replaced: id.optional(), min: num(0, 600), max: num(0, 600), unit: z.enum(['reps', 's', 'min']), rest: num(0, 1200), planLoad: num(0, 1000).nullable(), sets: z.array(setLog).max(30), quality: z.enum(['boa', 'regular', 'ruim']).optional(), pain: z.boolean().optional(), notes: txt(500).optional() })).max(40),
    energy: num(1, 5).nullable().optional(), feel: num(1, 5).nullable().optional(), notes: txt(1000).optional(),
  }),
  customExercise: z.object({ id, name: txt(80).min(2), group: txt(30), fig: txt(40), primary: z.array(txt(10)).max(8), secondary: z.array(txt(10)).max(8), equip: z.array(txt(3)).max(6), level: num(1, 3), pattern: txt(20), kind: z.enum(['c', 'i', 't']), steps: z.array(txt(300)).max(8), notes: txt(500).optional() }),
  mealPlan: z.object({ id, slot, name: txt(80), weekdays: z.array(num(0, 6)).max(7), items: z.array(foodItem).max(40) }),
  mealLog: z.object({ id, date: day, slot, items: z.array(foodItem).max(60), planId: id.optional() }),
  customFood: z.object({ id, name: txt(120).min(2), brand: txt(80).optional(), source: txt(160), prep: txt(30).nullable(), per: nut, m: z.array(z.tuple([txt(60), num(0.1, 3000)])).max(10) }),
  foodMeasure: z.object({ id, foodId: id, label: txt(60).min(1), g: num(0.1, 3000) }),
  recipe: z.object({ id, name: txt(120).min(2), portions: num(1, 100), yieldG: num(1, 50000).nullable(), items: z.array(foodItem).max(60), steps: txt(4000), fav: z.boolean(), tags: z.array(txt(30)).max(10), minutes: num(0, 1440).nullable() }),
  water: z.object({ id, date: day, ts: z.number(), ml: num(1, 5000) }),
  habit: z.object({ id, name: txt(80).min(1), icon: txt(30), color: txt(20), freq: z.object({ type: z.enum(['daily', 'weekdays', 'weekly']), days: z.array(num(0, 6)).max(7), times: num(1, 7) }), target: num(1, 50), unit: txt(20), time: hm.nullable(), remind: z.boolean(), start: day, paused: z.boolean(), order: z.number() }),
  habitLog: z.object({ id, habitId: id, date: day, n: num(0, 500) }),
  body: z.object({ id, date: day, weight: num(20, 400).nullable(), fat: num(2, 75).nullable(), muscle: num(5, 150).nullable(), neck: num(15, 90).nullable(), waist: num(30, 250).nullable(), abdomen: num(30, 250).nullable(), hip: num(40, 250).nullable(), thighR: num(20, 150).nullable(), thighL: num(20, 150).nullable(), armR: num(10, 90).nullable(), armL: num(10, 90).nullable(), calfR: num(10, 90).nullable(), calfL: num(10, 90).nullable(), method: txt(60).optional(), photos: z.array(z.object({ id, pose: z.enum(['frente', 'costas', 'lado']) })).max(9), notes: txt(1000).optional() }),
  checkin: z.object({ id, date: day, energy: num(1, 5).nullable(), sleepH: num(0, 24).nullable(), sleepQ: num(1, 5).nullable(), recovery: num(1, 5).nullable(), performance: num(1, 5).nullable(), mood: num(1, 5).nullable(), notes: txt(1000).optional() }),
  goal: z.object({ id, year: num(2020, 2100), area: z.enum(['corpo', 'forca', 'treino', 'habitos', 'nutricao', 'agua', 'cardio', 'outro']), title: txt(120).min(1), why: txt(500).optional(), metric: txt(30), ref: id.optional(), unit: txt(20), start: num(-100000, 1000000), target: num(-100000, 1000000), current: num(-100000, 1000000).nullable(), milestones: z.array(z.object({ month: z.string().regex(/^\d{4}-\d{2}$/), target: num(-100000, 1000000), done: z.boolean().optional() })).max(12), weekly: z.array(z.object({ id, text: txt(160), done: z.array(day).max(60) })).max(12), status: z.enum(['ativa', 'pausada', 'concluida']) }),
  review: z.object({ id, month: z.string().regex(/^\d{4}-\d{2}$/), wins: txt(2000), hard: txt(2000), learn: txt(2000), next: txt(2000), rating: num(1, 5).nullable(), ts: z.number() }),
  appointment: z.object({ id, title: txt(120).min(1), date: day, time: hm.nullable(), place: txt(160).optional(), kind: txt(30), notes: txt(500).optional(), remind: num(0, 10080).nullable(), done: z.boolean() }),
  reminder: z.object({ id, kind: z.enum(NOTIFY), on: z.boolean(), times: z.array(hm).max(24), days: z.array(num(0, 6)).max(7), every: num(15, 720).nullable(), from: hm.nullable(), to: hm.nullable(), text: txt(160).optional() }),
  chat: z.object({ id, ts: z.number(), role: z.enum(['user', 'assistant']), text: txt(40000), sources: z.array(z.object({ title: txt(300), url: txt(1000) })).max(40).optional(), thread: id, proposal: z.any().optional() }),
  report: z.object({ id, from: day, to: day, ts: z.number(), text: txt(40000), kind: txt(20) }),
} as const;
export type Collection = keyof typeof schemas;
export const COLLECTIONS = Object.keys(schemas) as Collection[];
export type Rec<C extends Collection> = z.infer<(typeof schemas)[C]>;
export type Profile = Rec<'profile'>; export type Plan = Rec<'plan'>; export type Session = Rec<'session'>; export type Body = Rec<'body'>; export type Habit = Rec<'habit'>; export type HabitLog = Rec<'habitLog'>;
export type Goal = Rec<'goal'>; export type Recipe = Rec<'recipe'>; export type MealLog = Rec<'mealLog'>; export type MealPlan = Rec<'mealPlan'>; export type CustomFood = Rec<'customFood'>; export type Checkin = Rec<'checkin'>; export type Reminder = Rec<'reminder'>; export type Appointment = Rec<'appointment'>; export type Water = Rec<'water'>;

export const defaultProfile = (tz: string): Profile => ({
  id: 'me', name: '', birth: null, sex: null, height: null, pal: 1.55, goal: 'saude', trainGoal: 'hipertrofia', level: 1, diets: [], allergies: [], likes: [], dislikes: [], budget: 'moderado',
  meals: [['cafe', '07:30', true], ['lanche_manha', '10:00', true], ['almoco', '12:30', true], ['lanche_tarde', '16:00', true], ['pre', '17:30', false], ['pos', '19:00', false], ['jantar', '20:00', true], ['ceia', '22:00', false]].map(([s, time, on]) => ({ slot: s as Slot, time: time as string, on: on as boolean })),
  targets: null, water: { auto: true, goal: 2000, cups: [200, 300, 500] }, limitations: [], equip: [], notes: '', units: { weight: 'kg', length: 'cm' }, theme: 'auto', sleep: { from: '22:30', to: '07:00' }, tz, photoId: null,
  ai: { corpo: true, nutricao: true, treino: true, habitos: true }, onboarded: false,
});
export const defaultReminders = (): Reminder[] => [
  { id: 'treino', kind: 'treino', on: false, times: ['17:30'], days: [1, 2, 3, 4, 5], every: null, from: null, to: null },
  { id: 'agua', kind: 'agua', on: false, times: [], days: [0, 1, 2, 3, 4, 5, 6], every: 120, from: '08:00', to: '21:00' },
  { id: 'refeicoes', kind: 'refeicoes', on: false, times: [], days: [0, 1, 2, 3, 4, 5, 6], every: null, from: null, to: null },
  { id: 'habitos', kind: 'habitos', on: false, times: [], days: [0, 1, 2, 3, 4, 5, 6], every: null, from: null, to: null },
  { id: 'avaliacoes', kind: 'avaliacoes', on: false, times: ['08:00'], days: [1], every: null, from: null, to: null },
  { id: 'metas', kind: 'metas', on: false, times: ['19:00'], days: [0], every: null, from: null, to: null },
  { id: 'descanso', kind: 'descanso', on: true, times: [], days: [], every: null, from: null, to: null },
];
