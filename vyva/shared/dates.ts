export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const today = () => iso(new Date());
export const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y!, m! - 1, d ?? 1, 12); };
export const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const diffDays = (a: string, b: string) => Math.round((parse(b).getTime() - parse(a).getTime()) / 864e5);
export const dow = (s: string) => parse(s).getDay();
/** semana começa na segunda-feira */
export const weekStart = (s: string) => addDays(s, -((dow(s) + 6) % 7));
export const monthOf = (s: string) => s.slice(0, 7);
export const addMonths = (m: string, n: number) => { const [y, k] = m.split('-').map(Number); const d = new Date(y!, k! - 1 + n, 1, 12); return iso(d).slice(0, 7); };
export const monthDays = (m: string) => { const [y, k] = m.split('-').map(Number); return new Date(y!, k!, 0).getDate(); };
export const range = (from: string, to: string) => { const o: string[] = []; for (let d = from; d <= to; d = addDays(d, 1)) o.push(d); return o; };
export const WD = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
export const WDL = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
export const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const fmtDay = (s: string) => `${parse(s).getDate()} ${MES[parse(s).getMonth()]!.slice(0, 3)}`;
export const fmtLong = (s: string) => `${WDL[dow(s)]}, ${parse(s).getDate()} de ${MES[parse(s).getMonth()]}`;
export const fmtMonth = (m: string) => { const [y, k] = m.split('-').map(Number); return `${MES[k! - 1]} de ${y}`; };
export const toMin = (hm: string) => { const [h, m] = hm.split(':').map(Number); return h! * 60 + m!; };
/** janela que pode atravessar a meia-noite */
export const inWindow = (min: number, from: string, to: string) => { const a = toMin(from), b = toMin(to); return a === b ? false : a < b ? min >= a && min < b : min >= a || min < b; };
export const n1 = (v: number, d = 1) => v.toLocaleString('pt-BR', { maximumFractionDigits: d });
