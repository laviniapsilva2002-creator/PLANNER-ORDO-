import data from './data/foods.json' with { type: 'json' };
import type { FoodItem, Recipe, CustomFood, Profile, Slot } from './schema';

export type Nut = (number | null)[];
export const NUT = ['kcal', 'p', 'c', 'f', 'fiber', 'sat', 'na', 'ca', 'fe', 'k', 'vc'] as const;
export type NutKey = (typeof NUT)[number];
export const NUT_LABEL: Record<NutKey, [string, string]> = { kcal: ['Calorias', 'kcal'], p: ['Proteínas', 'g'], c: ['Carboidratos', 'g'], f: ['Gorduras', 'g'], fiber: ['Fibras', 'g'], sat: ['Gordura saturada', 'g'], na: ['Sódio', 'mg'], ca: ['Cálcio', 'mg'], fe: ['Ferro', 'mg'], k: ['Potássio', 'mg'], vc: ['Vitamina C', 'mg'] };
export const nk = (k: NutKey) => NUT.indexOf(k);
export interface Food { id: string; name: string; cat: string; prep: string | null; source: 'TACO' | 'USDA' | 'Próprio'; ref?: string; per: Nut; m: [string, number, string?][]; traces: number[]; custom?: boolean; brand?: string }
interface Raw { id: string; s: 'T' | 'U'; n: string; c: string; p: string | null; o?: string; v: (number | null | 'tr')[]; m?: [string, number, string?][] }

const tidy = (n: string) => { const p = n.replace('Lingüiça', 'Linguiça').replace('Geléia', 'Geleia').split(', '); return p.join(', '); };
export const FOODS: Food[] = (data as unknown as Raw[]).map((r) => ({
  id: r.id, name: tidy(r.n), cat: r.c, prep: r.p, source: r.s === 'T' ? 'TACO' : 'USDA', ref: r.o,
  per: r.v.map((x) => (x === 'tr' ? 0 : x)), traces: r.v.flatMap((x, i) => (x === 'tr' ? [i] : [])), m: r.m ?? [],
}));
export const FOOD: Map<string, Food> = new Map(FOODS.map((f) => [f.id, f]));
export const CATS = [...new Set(FOODS.map((f) => f.cat))];

export const fromCustom = (c: CustomFood): Food => ({ id: c.id, name: c.name, cat: 'Meus alimentos', prep: c.prep, source: 'Próprio', ref: c.source, per: c.per, m: c.m.map(([a, b]) => [a, b]), traces: [], custom: true, brand: c.brand });

export interface Total { v: number[]; miss: number[] }
/** Soma nutrientes. Dado não publicado (null) nunca vira zero silencioso: conta em `miss`, e o total passa a ser "pelo menos". */
export function sum(rows: { per: Nut; g: number }[]): Total {
  const v = NUT.map(() => 0), miss = NUT.map(() => 0);
  for (const r of rows) NUT.forEach((_, i) => { const x = r.per[i]; if (x == null) { if (r.g > 0) miss[i]!++; } else v[i]! += (x * r.g) / 100; });
  return { v, miss };
}
export const perOf = (i: FoodItem): Nut => i.per ?? FOOD.get(i.id)?.per ?? NUT.map(() => null);
export const totals = (items: FoodItem[]) => sum(items.map((i) => ({ per: perOf(i), g: i.g })));
export const addTotals = (list: Total[]): Total => ({ v: NUT.map((_, i) => list.reduce((s, t) => s + t.v[i]!, 0)), miss: NUT.map((_, i) => list.reduce((s, t) => s + t.miss[i]!, 0)) });

export function recipeTotals(r: Pick<Recipe, 'items' | 'portions' | 'yieldG'>) {
  const whole = totals(r.items); const raw = r.items.reduce((s, i) => s + i.g, 0); const weight = r.yieldG ?? raw;
  const div = (d: number): Total => ({ v: whole.v.map((x) => x / d), miss: whole.miss });
  /* nutriente com dado ausente permanece ausente no "por 100 g" */
  const per: Nut = weight > 0 ? whole.v.map((x, i) => (whole.miss[i] && x === 0 ? null : (x / weight) * 100)) : NUT.map(() => null);
  return { whole, portion: div(r.portions), weight, portionG: weight / r.portions, per };
}

/** Energia estimada pelos fatores de Atwater, usada só para conferir alimentos cadastrados à mão. */
export const atwater = (p: number, c: number, f: number) => 4 * p + 4 * c + 9 * f;

export type EqBy = 'kcal' | 'c' | 'p' | 'f';
export interface Equivalence { ok: boolean; reason?: string; g: number; from: Total; to: Total; warnings: string[] }
export function equivalence(from: { per: Nut; prep?: string | null; cat?: string }, g: number, to: { per: Nut; prep?: string | null; cat?: string }, by: EqBy): Equivalence {
  const i = nk(by), a = from.per[i], b = to.per[i]; const zero = { v: NUT.map(() => 0), miss: NUT.map(() => 0) };
  const label = NUT_LABEL[by][0].toLowerCase();
  const fail = (reason: string): Equivalence => ({ ok: false, reason, g: 0, from: sum([{ per: from.per, g }]), to: zero, warnings: [] });
  if (a == null || b == null) return fail(`A tabela de origem não publica o valor de ${label} para um dos alimentos. Escolha outro critério.`);
  if (!(g > 0)) return fail('Informe uma quantidade maior que zero.');
  const min = by === 'kcal' ? 5 : 1;
  if (b < min) return fail(`O alimento escolhido quase não tem ${label}; igualar por esse critério daria uma quantidade sem sentido.`);
  if (a < min) return fail(`O alimento original quase não tem ${label}; use outro critério.`);
  const out = (g * a) / b; const w: string[] = [];
  if (out > 800) w.push('A quantidade equivalente é grande demais para uma refeição comum. Considere outro alimento.');
  const cru = (p?: string | null) => p === 'cru';
  if (cru(from.prep) !== cru(to.prep) && (cru(from.prep) || cru(to.prep))) w.push('Um alimento está cru e o outro pronto. Pese cada um no estado indicado: cozinhar muda o peso.');
  const A = sum([{ per: from.per, g }]), B = sum([{ per: to.per, g: out }]);
  const dif = (['p', 'c', 'f'] as const).filter((k) => k !== by).map((k) => [k, B.v[nk(k)]! - A.v[nk(k)]!] as const).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1]))[0]!;
  if (Math.abs(dif[1]) >= 5) w.push(`A troca iguala ${label}, mas muda ${NUT_LABEL[dif[0]][0].toLowerCase()} em ${dif[1] > 0 ? '+' : '−'}${Math.abs(dif[1]).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} g.`);
  return { ok: true, g: out, from: A, to: B, warnings: w };
}
/** Critério natural para a troca: o macronutriente que mais contribui com a energia. */
export function mainMacro(per: Nut): 'p' | 'c' | 'f' { const e = [['p', (per[1] ?? 0) * 4], ['c', (per[2] ?? 0) * 4], ['f', (per[3] ?? 0) * 9]] as const; return [...e].sort((a, b) => b[1] - a[1])[0]![0]; }

const FR: [number, string][] = [[0, ''], [0.25, '¼'], [0.5, '½'], [0.75, '¾'], [1, '']];
/** Expressa gramas em medida caseira arredondada a ¼; devolve também a diferença do arredondamento. */
export function household(g: number, m: [string, number, string?][]): { text: string; label: string; q: number; g: number }[] {
  return m.map(([label, w]) => { const q = Math.max(0.25, Math.round((g / w) * 4) / 4); const int = Math.floor(q); const fr = FR.find(([x]) => x === q - int)![1]; return { label, q, g: q * w, text: `${[int || '', fr].filter(Boolean).join(' ')} ${plural(label, q)}` }; })
    .sort((a, b) => score(a.q) - score(b.q) || Math.abs(a.g - g) - Math.abs(b.g - g));
}
const score = (q: number) => (q >= 0.5 && q <= 6 ? 0 : q < 0.5 ? 1 : 2);
export function plural(label: string, q: number) {
  if (q <= 1) return label;
  return label.replace(/^(\p{L}+)/u, (w) => (/s$/.test(w) ? w : /m$/.test(w) ? w.slice(0, -1) + 'ns' : /^pão$/i.test(w) ? w.slice(0, -2) + 'ães' : /ão$/.test(w) ? w.slice(0, -2) + 'ões' : /[rz]$/.test(w) ? w + 'es' : /l$/.test(w) ? w.slice(0, -1) + 'is' : w + 's'));
}

/* ---------- filtros por restrição (heurística por nome/categoria; rótulo sempre prevalece) ---------- */
export const DIETS = ['vegetariana', 'vegana', 'sem lactose', 'sem glúten', 'pouco sal', 'low carb'] as const;
export const ALLERGENS = ['leite', 'ovo', 'glúten/trigo', 'soja', 'amendoim', 'castanhas', 'peixe', 'crustáceos', 'gergelim'] as const;
export const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const T: Record<string, (n: string, f: Food) => boolean> = {
  leite: (n, f) => f.cat === 'Leite e derivados' || /leite(?! de coco)|queijo|iogurte|manteiga|lactea|margarina|chantilly|whey|requeijao|cream cheese|creme de leite|estrogonofe|pizza|chocolate|achocolatado|capuccino|quindim|curau|maria mole|bolo|parmegiana|lanchonete/.test(n.replace(/leite, de coco|manteiga, cr|couve, manteiga/g, '')),
  ovo: (n, f) => f.cat === 'Ovos e derivados' || /\bovos?\b|maionese|quindim|bolo,|milanesa|omelete|cavalo|salpicao|tropeiro|virado|bolinho|nhoque|croquete/.test(n),
  'glúten/trigo': (n) => /trigo|pao, (?!de queijo)|pao sirio|macarrao|biscoito, (doce|salgado)|bolo|centeio|cevada|aveia|lasanha|pastel|torrada|farinha, (de rosca|lactea)|cream cracker|empada|coxinha|croquete|quibe|milanesa|almondegas|tabule|yakisoba|pizza|hamburguer com pao|cerveja|gluten|bulgur|cuscuz marroquino|nhoque|shoyu|mingau tradicional|granola/.test(n),
  soja: (n) => /soja|tofu|shoyu|tempeh|edamame|margarina|yakisoba|hamburguer|linguica|mortadela|salame|apresuntado/.test(n.replace(/oleo, de soja|oleo de soja/g, '')),
  amendoim: (n) => /amendoim|pacoca|moleque|vatapa/.test(n),
  castanhas: (n) => /castanha|amendoa|\bnoz\b|avela|pistache|macadamia|granola|vatapa/.test(n),
  peixe: (n, f) => (f.cat === 'Pescados e frutos do mar' && !/camarao|caranguejo/.test(n)) || /peixe/.test(n),
  'crustáceos': (n) => /camarao|caranguejo|acaraje|tacaca|vatapa|cuxa/.test(n),
  gergelim: (n) => /gergelim|tahine|homus/.test(n),
};
const meat = (n: string, f: Food) => f.cat === 'Carnes e derivados' || f.cat === 'Pescados e frutos do mar' || /carne|frango|bacon|carreteiro|barreado|bife|camarao|charuto|dobradinha|feijoada|tropeiro|bolonhesa|manicoba|sarapatel|vaca atolada|virado|yakisoba|baiao|hamburguer|salpicao|cuscuz, paulista|acaraje|tacaca|vatapa|cuxa|mocoto|gelatina|maria mole/.test(n);
/** Motivos pelos quais o alimento conflita com o perfil. Vazio = nada identificado (não é garantia de ausência). */
export function conflicts(f: Food, p: Pick<Profile, 'diets' | 'allergies' | 'dislikes'>): string[] {
  const n = norm(f.name); const o: string[] = [];
  for (const a of p.allergies) { const t = T[a]; if (t ? t(n, f) : norm(a).length > 2 && n.includes(norm(a))) o.push(`alergia: ${a}`); }
  const d = p.diets;
  if ((d.includes('vegetariana') || d.includes('vegana')) && meat(n, f)) o.push('contém carne ou derivado');
  if (d.includes('vegana') && !o.length && (T.leite!(n, f) || T.ovo!(n, f) || /\bmel\b/.test(n))) o.push('origem animal');
  if (d.includes('sem lactose') && T.leite!(n, f)) o.push('contém leite');
  if (d.includes('sem glúten') && T['glúten/trigo']!(n, f)) o.push('pode conter glúten');
  if (d.includes('pouco sal') && (f.per[6] ?? 0) > 600) o.push('muito sódio');
  if (d.includes('low carb') && (f.per[2] ?? 0) > 40) o.push('muito carboidrato');
  for (const x of p.dislikes) if (x.trim().length > 2 && n.includes(norm(x.trim()))) o.push(`você não gosta: ${x}`);
  return o;
}

export function searchFoods(q: string, pool: Food[], opt: { cat?: string; prep?: string | null } = {}): Food[] {
  const w = norm(q).split(/[\s,]+/).filter(Boolean);
  const r = pool.filter((f) => (!opt.cat || f.cat === opt.cat) && (!opt.prep || f.prep === opt.prep)).map((f) => {
    const n = norm(`${f.name} ${f.brand ?? ''}`); if (!w.every((x) => n.includes(x))) return null;
    const words = n.split(/[\s,()]+/); const s = (w[0] && n.startsWith(w[0]) ? 0 : 3) + w.reduce((a, x) => a + (words.includes(x) ? 0 : 1), 0) + (f.prep === 'cru' && /arroz|feijao|carne|frango|batata|macarrao|peixe|ovo/.test(n) ? 1 : 0) + (f.custom ? -2 : 0);
    return { f, s };
  }).filter((x) => x !== null);
  return r.sort((a, b) => a.s - b.s || a.f.name.length - b.f.name.length).map((x) => x.f);
}

/** Alimentos parecidos para troca: mesma categoria ou mesmo macro dominante, com perfil energético próximo. */
export function substitutes(f: Food, pool: Food[], p?: Pick<Profile, 'diets' | 'allergies' | 'dislikes'>): Food[] {
  const share = (x: Food) => { const e = [(x.per[1] ?? 0) * 4, (x.per[2] ?? 0) * 4, (x.per[3] ?? 0) * 9]; const t = e[0]! + e[1]! + e[2]! || 1; return e.map((y) => y / t); };
  const a = share(f), raw = f.prep === 'cru';
  return pool.filter((x) => x.id !== f.id && (x.per[0] ?? 0) > 5 && (!p || !conflicts(x, p).length)).map((x) => { const b = share(x); return { x, d: a.reduce((s, y, i) => s + Math.abs(y - b[i]!), 0) + (x.cat === f.cat ? 0 : 0.18) + ((x.prep === 'cru') === raw ? 0 : 0.35) + Math.abs(Math.log(((x.per[0] ?? 1) + 20) / ((f.per[0] ?? 1) + 20))) * 0.25 + (/farinha|pó|industrial|fécula|amido|polvilho|biscoito|pastel/i.test(x.name) && !/farinha|pó|biscoito/i.test(f.name) ? 0.5 : 0) + (x.m.length ? 0 : 0.05) }; }).sort((m, n) => m.d - n.d).slice(0, 12).map((y) => y.x);
}

/* ---------- sugestões de refeição ---------- */
type Role = 'p' | 'c' | 'f' | 'v' | 'fr';
type Tpl = { name: string; slots: Slot[]; cost: 1 | 2 | 3; parts: [string, Role, number][] };
/** Combinações usuais. [alimento, papel, gramas-base]; as gramas são ajustadas às metas do perfil dentro de limites. */
const TPL: Tpl[] = [
  { name: 'Prato brasileiro com frango', slots: ['almoco', 'jantar'], cost: 1, parts: [['t3', 'c', 125], ['t561', 'c', 85], ['t410', 'p', 110], ['t77', 'v', 40], ['t157', 'v', 60], ['t260', 'f', 6]] },
  { name: 'Prato brasileiro com patinho', slots: ['almoco', 'jantar'], cost: 2, parts: [['t1', 'c', 125], ['t567', 'c', 85], ['t377', 'p', 100], ['t100', 'v', 80], ['t109', 'v', 50], ['t260', 'f', 6]] },
  { name: 'Tilápia com batata e legumes', slots: ['almoco', 'jantar'], cost: 2, parts: [['t91', 'c', 200], ['u59', 'p', 130], ['t70', 'v', 100], ['t152', 'v', 30], ['t260', 'f', 8]] },
  { name: 'Ovos com arroz, feijão e couve', slots: ['almoco', 'jantar'], cost: 1, parts: [['t3', 'c', 125], ['t561', 'c', 100], ['t488', 'p', 100], ['t116', 'v', 50], ['t157', 'v', 60]] },
  { name: 'Bowl vegetal de tofu, lentilha e quinoa', slots: ['almoco', 'jantar'], cost: 2, parts: [['u16', 'c', 140], ['t577', 'c', 100], ['t584', 'p', 150], ['t100', 'v', 80], ['t110', 'v', 40], ['t260', 'f', 6]] },
  { name: 'Macarrão integral com frango desfiado', slots: ['almoco', 'jantar'], cost: 1, parts: [['u20', 'c', 160], ['t408', 'p', 110], ['t157', 'v', 80], ['t260', 'f', 6]] },
  { name: 'Salmão, batata-doce e brócolis', slots: ['almoco', 'jantar'], cost: 3, parts: [['t88', 'c', 170], ['t317', 'p', 120], ['t100', 'v', 100]] },
  { name: 'Pão, ovos e fruta', slots: ['cafe', 'lanche_tarde', 'ceia'], cost: 1, parts: [['t53', 'c', 50], ['t488', 'p', 100], ['t226', 'fr', 150]] },
  { name: 'Iogurte, aveia e banana', slots: ['cafe', 'lanche_manha', 'lanche_tarde', 'pre', 'ceia'], cost: 1, parts: [['t448', 'p', 170], ['t7', 'c', 30], ['t182', 'fr', 80]] },
  { name: 'Iogurte grego com morango e chia', slots: ['cafe', 'lanche_manha', 'lanche_tarde', 'ceia'], cost: 3, parts: [['u6', 'p', 170], ['t239', 'fr', 120], ['u47', 'f', 10], ['t7', 'c', 20]] },
  { name: 'Pão integral com queijo minas e maçã', slots: ['cafe', 'lanche_manha', 'lanche_tarde'], cost: 2, parts: [['t52', 'c', 50], ['t461', 'p', 40], ['t222', 'fr', 130]] },
  { name: 'Banana com pasta de amendoim', slots: ['lanche_manha', 'lanche_tarde', 'pre', 'ceia'], cost: 1, parts: [['t182', 'fr', 100], ['u54', 'f', 16]] },
  { name: 'Cuscuz de milho com ovo', slots: ['cafe', 'pre', 'jantar'], cost: 1, parts: [['t533', 'c', 130], ['t488', 'p', 100]] },
  { name: 'Homus com pão sírio e cenoura', slots: ['lanche_manha', 'lanche_tarde', 'ceia'], cost: 2, parts: [['u39', 'p', 60], ['u26', 'c', 45], ['t110', 'v', 80]] },
  { name: 'Frutas com castanhas', slots: ['lanche_manha', 'lanche_tarde', 'ceia'], cost: 2, parts: [['t222', 'fr', 130], ['u48', 'f', 20]] },
  { name: 'Frango com batata-doce', slots: ['pos', 'jantar', 'almoco'], cost: 1, parts: [['t88', 'c', 180], ['t410', 'p', 120], ['t109', 'v', 60]] },
  { name: 'Whey, leite e banana', slots: ['pos', 'lanche_tarde'], cost: 3, parts: [['u12', 'p', 30], ['u3', 'p', 250], ['t182', 'fr', 100]] },
  { name: 'Atum com arroz e salada', slots: ['almoco', 'jantar', 'pos'], cost: 2, parts: [['t3', 'c', 130], ['u58', 'p', 110], ['t77', 'v', 50], ['t157', 'v', 80], ['t260', 'f', 8]] },
];
export interface Suggestion { name: string; items: FoodItem[]; total: Total; cost: number; why: string[]; swapped: string[] }
export function suggestMeals(slot: Slot, budget: { kcal: number; p: number; c: number; f: number }, p: Pick<Profile, 'diets' | 'allergies' | 'dislikes' | 'likes' | 'budget'>): Suggestion[] {
  const max = p.budget === 'economico' ? 1 : p.budget === 'moderado' ? 2 : 3; const out: (Suggestion & { s: number })[] = [];
  for (const t of TPL) {
    if (!t.slots.includes(slot)) continue; const swapped: string[] = []; let ok = true;
    const parts = t.parts.map(([id, role, g]) => {
      const f = FOOD.get(id)!; if (!conflicts(f, p).length) return { f, role, g };
      const alt = substitutes(f, FOODS.filter((x) => x.prep !== 'cru' || f.prep === 'cru'), p).find((x) => x.m.length || x.cat === f.cat);
      if (!alt || role === 'p') { ok = false; return null; } swapped.push(`${f.name} → ${alt.name}`); return { f: alt, role, g };
    }).filter((x) => x !== null);
    if (!ok) continue;
    /* proteína pelos gramas de proteína; carboidrato e gordura fecham a energia; limites evitam porções absurdas */
    const cl = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x)); const s1 = sum(parts.map((x) => ({ per: x.f.per, g: x.g })));
    const fp = budget.p > 0 ? cl(budget.p / Math.max(1, s1.v[1]!), 0.7, 1.7) : 1;
    parts.forEach((x) => { if (x.role === 'p') x.g *= fp; }); const s2 = sum(parts.map((x) => ({ per: x.f.per, g: x.g })));
    const flex = sum(parts.filter((x) => x.role === 'c' || x.role === 'fr' || x.role === 'f').map((x) => ({ per: x.f.per, g: x.g }))).v[0]!;
    const fc = flex > 0 && budget.kcal > 0 ? cl((budget.kcal - (s2.v[0]! - flex)) / flex, 0.5, 2) : 1;
    parts.forEach((x) => { if (x.role === 'c' || x.role === 'fr' || x.role === 'f') x.g *= fc; });
    const items = parts.map((x): FoodItem => { const g = x.role === 'f' ? Math.round(x.g) : Math.max(5, Math.round(x.g / 5) * 5); const h = household(g, x.f.m)[0]; if (h && /^unidade/.test(h.label)) { const q = Math.max(1, Math.round(h.q)); return { src: 'food', id: x.f.id, name: x.f.name, g: Math.round((h.g / h.q) * q), m: h.label, q }; } return { src: 'food', id: x.f.id, name: x.f.name, g, ...(h && Math.abs(h.g - g) / g < 0.12 ? { m: h.label, q: h.q } : {}) }; });
    const total = totals(items); const liked = p.likes.filter((l) => l.trim().length > 2 && parts.some((x) => norm(x.f.name).includes(norm(l.trim()))));
    const off = budget.kcal > 0 ? Math.abs(total.v[0]! - budget.kcal) / budget.kcal : 0; const why: string[] = [];
    if (budget.kcal > 0) why.push(off < 0.12 ? 'encaixa na energia desta refeição' : total.v[0]! > budget.kcal ? 'fica um pouco acima da energia planejada' : 'fica abaixo da energia planejada');
    if (budget.p > 0 && total.v[1]! >= budget.p * 0.85) why.push('atende a proteína planejada'); if (liked.length) why.push(`tem ${liked.join(', ')}, que você gosta`); if (t.cost <= max) why.push('dentro do orçamento informado'); else why.push('acima do orçamento informado');
    out.push({ name: t.name, items, total, cost: t.cost, why, swapped, s: off * 2 - liked.length * 0.5 + (t.cost > max ? 1.5 : 0) + swapped.length * 0.3 });
  }
  return out.sort((a, b) => a.s - b.s).map(({ s: _s, ...r }) => r);
}
/** Fração da energia diária por refeição ativa: principais pesam mais. */
export function mealShare(p: Pick<Profile, 'meals'>, slot: Slot) { const w: Record<Slot, number> = { cafe: 1.6, lanche_manha: 0.8, almoco: 2.4, lanche_tarde: 0.9, pre: 0.9, pos: 1.2, jantar: 2, ceia: 0.7 }; const on = p.meals.filter((m) => m.on); const t = on.reduce((s, m) => s + w[m.slot], 0) || 1; return on.some((m) => m.slot === slot) ? w[slot] / t : w[slot] / (t + w[slot]); }
