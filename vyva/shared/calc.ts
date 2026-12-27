import type { Profile, Body } from './schema';
import { parse } from './dates';
export type Sex = 'f' | 'm';
export function age(birth: string, on: string) { const b = parse(birth), d = parse(on); let a = d.getFullYear() - b.getFullYear(); if (d.getMonth() < b.getMonth() || (d.getMonth() === b.getMonth() && d.getDate() < b.getDate())) a--; return a; }
/** IMC (kg/m²). Classificação OMS para adultos. */
export const bmi = (kg: number, cm: number) => kg / (cm / 100) ** 2;
export function bmiClass(v: number) { return v < 18.5 ? 'Abaixo da faixa de referência' : v < 25 ? 'Dentro da faixa de referência' : v < 30 ? 'Faixa de sobrepeso' : v < 35 ? 'Faixa de obesidade grau I' : v < 40 ? 'Faixa de obesidade grau II' : 'Faixa de obesidade grau III'; }
export const bmiRange = (cm: number): [number, number] => [18.5 * (cm / 100) ** 2, 24.9 * (cm / 100) ** 2];
/** Mifflin–St Jeor (1990), validada em adultos de 19 a 78 anos. */
export const mifflin = (sex: Sex, kg: number, cm: number, y: number) => 10 * kg + 6.25 * cm - 5 * y + (sex === 'm' ? 5 : -161);
export const PALS: [number, string, string][] = [[1.4, 'Sedentário', 'Trabalho sentado, pouca caminhada, sem treino'], [1.55, 'Pouco ativo', 'Rotina sentada com caminhadas ou 1–2 treinos leves por semana'], [1.7, 'Ativo', 'Treino 3–5× por semana ou trabalho em pé'], [1.85, 'Bem ativo', 'Treino quase diário e rotina movimentada'], [2.05, 'Muito ativo', 'Trabalho físico pesado ou treinos longos diários']];
export type G = Profile['goal'];
export const GOALS: Record<G, string> = { emagrecer: 'Perder gordura', hipertrofia: 'Ganhar massa muscular', recomposicao: 'Recomposição corporal', manter: 'Manter o peso', saude: 'Saúde e energia' };
/** Ajuste inicial conservador sobre a manutenção. Ponto de partida, a ser corrigido pela evolução real. */
export const ADJ: Record<G, number> = { emagrecer: -0.15, hipertrofia: 0.1, recomposicao: -0.05, manter: 0, saude: 0 };
const PROT: Record<G, number> = { emagrecer: 1.8, hipertrofia: 1.6, recomposicao: 1.8, manter: 1.4, saude: 1.2 };
export interface Targets { kcal: number; p: number; c: number; f: number; fiber: number }
export interface Energy { bmr: number; tdee: number; range: [number, number]; targets: Targets; notes: string[]; blocked?: string }
export function energy(i: { sex: Sex; kg: number; cm: number; age: number; pal: number; goal: G; fat?: number | null }): Energy {
  const bmr = mifflin(i.sex, i.kg, i.cm, i.age), tdee = bmr * i.pal; const notes: string[] = []; let adj = ADJ[i.goal]; const b = bmi(i.kg, i.cm);
  if (i.goal === 'emagrecer' && b < 18.5) { adj = 0; notes.push('Seu IMC está abaixo de 18,5. O VYVA não calcula déficit nessa situação: procure avaliação profissional antes de tentar perder peso.'); }
  let kcal = tdee * (1 + adj);
  if (kcal < bmr) { kcal = bmr; notes.push('A meta foi limitada ao seu gasto de repouso estimado. Déficits maiores pedem acompanhamento profissional.'); }
  /* em IMC ≥ 30, proteína por kg de peso total superestima: usa o peso correspondente a IMC 25 como referência */
  const ref = b >= 30 ? 25 * (i.cm / 100) ** 2 : i.kg; if (b >= 30) notes.push('A proteína foi calculada sobre um peso de referência (IMC 25), porque usar o peso total superestimaria a necessidade.');
  const p = PROT[i.goal] * ref, f = (kcal * 0.28) / 9, c = Math.max(0, (kcal - p * 4 - f * 9) / 4);
  if ((c * 4) / kcal < 0.45) notes.push('Com essa meta de proteína, os carboidratos ficam abaixo da faixa populacional da OMS (45–75% da energia). Ajuste se preferir.');
  const r = (x: number, s: number) => Math.round(x / s) * s;
  return { bmr, tdee, range: [tdee * 0.9, tdee * 1.1], targets: { kcal: r(kcal, 10), p: r(p, 5), c: r(c, 5), f: r(f, 1), fiber: Math.max(25, r((kcal / 1000) * 14, 1)) }, notes };
}
/** Só calcula quando há dados suficientes e a fórmula se aplica. */
export function profileEnergy(p: Profile, kg: number | null, on: string): Energy | { blocked: string } {
  if (!kg || !p.height || !p.birth || !p.sex) return { blocked: 'Complete peso, altura, nascimento e sexo biológico (usado na fórmula) para calcular.' };
  const a = age(p.birth, on); if (a < 19) return { blocked: 'A fórmula usada foi validada para adultos a partir de 19 anos. Para menores, as necessidades devem ser definidas com pediatra ou nutricionista.' };
  return energy({ sex: p.sex, kg, cm: p.height, age: a, pal: p.pal, goal: p.goal });
}
/** EFSA (2010): água total 2,0 L (mulheres) e 2,5 L (homens); ~80% costuma vir de bebidas. */
export function waterGoal(sex: Sex | null) { const total = sex === 'm' ? 2500 : 2000; return { total, drinks: Math.round((total * 0.8) / 100) * 100 }; }
/** Método de circunferências da Marinha dos EUA (Hodgdon & Beckett, 1984). Erro típico de 3–4 pontos percentuais. */
export function navyFat(sex: Sex, cm: number, neck: number, waist: number, hip?: number | null): number | null {
  const n = (x: number) => x / 2.54;
  const v = sex === 'm' ? (waist > neck ? 86.01 * Math.log10(n(waist - neck)) - 70.041 * Math.log10(n(cm)) + 36.76 : NaN) : hip && waist + hip > neck ? 163.205 * Math.log10(n(waist + hip - neck)) - 97.684 * Math.log10(n(cm)) - 78.387 : NaN;
  return Number.isFinite(v) && v > 2 && v < 70 ? v : null;
}
export const lbm = (kg: number, fat: number) => kg * (1 - fat / 100);
export const waistHeight = (waist: number, cm: number) => waist / cm;

export const KG_LB = 2.2046226218;
export const toUnitW = (kg: number, u: 'kg' | 'lb') => (u === 'lb' ? kg * KG_LB : kg); export const fromUnitW = (v: number, u: 'kg' | 'lb') => (u === 'lb' ? v / KG_LB : v);
export const toUnitL = (cm: number, u: 'cm' | 'in') => (u === 'in' ? cm / 2.54 : cm); export const fromUnitL = (v: number, u: 'cm' | 'in') => (u === 'in' ? v * 2.54 : v);

export interface Trend { slope: number; perWeek: number; n: number; days: number; r2: number; from: number; to: number }
/** Regressão linear; exige pelo menos 3 medidas em 14 dias para falar em tendência. */
export function trend(pts: { x: number; y: number }[]): Trend | null {
  if (pts.length < 3) return null; const days = pts[pts.length - 1]!.x - pts[0]!.x; if (days < 14) return null; const n = pts.length;
  const mx = pts.reduce((s, p) => s + p.x, 0) / n, my = pts.reduce((s, p) => s + p.y, 0) / n; let sxy = 0, sxx = 0, syy = 0;
  for (const p of pts) { sxy += (p.x - mx) * (p.y - my); sxx += (p.x - mx) ** 2; syy += (p.y - my) ** 2; }
  const slope = sxy / sxx, b = my - slope * mx; return { slope, perWeek: slope * 7, n, days, r2: syy === 0 ? 1 : (sxy * sxy) / (sxx * syy), from: b + slope * pts[0]!.x, to: b + slope * pts[n - 1]!.x };
}
export const BODY_FIELDS: { k: keyof Body & string; label: string; unit: 'w' | 'l' | '%' }[] = [
  { k: 'weight', label: 'Peso', unit: 'w' }, { k: 'fat', label: 'Percentual de gordura', unit: '%' }, { k: 'muscle', label: 'Massa muscular', unit: 'w' }, { k: 'neck', label: 'Pescoço', unit: 'l' }, { k: 'waist', label: 'Cintura', unit: 'l' }, { k: 'abdomen', label: 'Abdômen', unit: 'l' }, { k: 'hip', label: 'Quadril', unit: 'l' },
  { k: 'thighR', label: 'Coxa direita', unit: 'l' }, { k: 'thighL', label: 'Coxa esquerda', unit: 'l' }, { k: 'armR', label: 'Braço direito', unit: 'l' }, { k: 'armL', label: 'Braço esquerdo', unit: 'l' }, { k: 'calfR', label: 'Panturrilha direita', unit: 'l' }, { k: 'calfL', label: 'Panturrilha esquerda', unit: 'l' },
];
export const latest = (bodies: Body[], k: keyof Body, until?: string): { v: number; date: string } | null => { const b = bodies.filter((x) => typeof x[k] === 'number' && (!until || x.date <= until)).sort((a, z) => (a.date < z.date ? 1 : -1))[0]; return b ? { v: b[k] as number, date: b.date } : null; };
