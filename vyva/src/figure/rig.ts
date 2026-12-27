/**
 * Rig 2D paramétrico do VYVA. Cada exercício descreve a pose inicial e a final;
 * o corpo, os músculos destacados, o trajeto do movimento e as etapas intermediárias
 * são calculados a partir das duas poses, então a seta sempre corresponde ao gesto real.
 * Ângulos em graus na tela: 0 = direita, 90 = baixo, -90 = cima, 180 = esquerda.
 */
export type P = [number, number];
export type Pose = {
  hip: P;
  /** direção quadril → ombro */
  t?: number;
  /** inclinação da cabeça em relação ao tronco */
  head?: number;
  /** tornozelo (cinemática inversa) ou ângulos [coxa, canela] */
  foot?: P; leg?: P; knee?: 1 | -1; toe?: number;
  foot2?: P; leg2?: P; knee2?: 1 | -1; toe2?: number;
  /** mão (cinemática inversa) ou ângulos [braço, antebraço] */
  hand?: P; arm?: P; elbow?: 1 | -1;
  hand2?: P; arm2?: P; elbow2?: 1 | -1;
  /** curvatura da coluna (+ frente/extensão, − costas/flexão) */
  arch?: number;
  /** elevação dos ombros (encolhimento) */
  lift?: number;
  /** posição projetada de cotovelo e mão, para gestos em direção à câmera */
  free?: [P, P];
  /** encurtamento projetado da coxa (sentada de frente) */
  fs?: number;
};
export type Joint = 'hip' | 'sh' | 'hand' | 'hand2' | 'elbow' | 'knee' | 'foot' | 'foot2' | 'knee2' | 'head' | 'shB' | 'shF' | 'lap' | 'toe' | 'chest';
export type Prop = [string, ...(number | string | P)[]];
export type Fig = { v?: 's' | 'f' | 'b'; a: Pose; b?: Pose; props?: Prop[]; track?: Joint; off?: P; iso?: boolean; top?: boolean };

export const GROUND = 184;
const L = { torso: 44, neck: 17, ua: 24, fa: 23, th: 38, sh: 37 };
const rad = (d: number) => (d * Math.PI) / 180;
const dir = (d: number): P => [Math.cos(rad(d)), Math.sin(rad(d))];
const add = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k];
const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const len = (a: P) => Math.hypot(a[0], a[1]);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lp = (a: P, b: P, t: number): P => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

function ik(o: P, target: P, l1: number, l2: number, sign: number): [P, P] {
  let d = sub(target, o);
  let D = len(d) || 0.01;
  const max = l1 + l2 - 0.4;
  if (D > max) { d = [(d[0] / D) * max, (d[1] / D) * max]; D = max; }
  const u: P = [d[0] / D, d[1] / D];
  const a = (l1 * l1 - l2 * l2 + D * D) / (2 * D);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const front: P = [u[1], -u[0]];
  return [add(add(o, u, a), front, h * sign), add(o, d)];
}
const limb = (o: P, target: P | undefined, ang: P | undefined, l1: number, l2: number, sign: number): [P, P] => {
  if (ang) { const m = add(o, dir(ang[0]), l1); return [m, add(m, dir(ang[1]), l2)]; }
  return ik(o, target ?? add(o, [2, l1 + l2]), l1, l2, sign);
};
const mix = <T extends P | number | undefined>(a: T, b: T, t: number): T =>
  (a === undefined || b === undefined ? a ?? b : typeof a === 'number' ? lerp(a, b as number, t) : lp(a as P, b as P, t)) as T;

export function blend(f: Fig, t: number): Pose {
  const { a } = f; const b = f.b ?? a;
  const k: (keyof Pose)[] = ['hip', 't', 'head', 'foot', 'leg', 'foot2', 'leg2', 'hand', 'arm', 'hand2', 'arm2', 'toe', 'toe2', 'arch', 'lift', 'fs'];
  const out: Record<string, unknown> = { ...a };
  for (const key of k) {
    let x = a[key], y = b[key];
    if (typeof (x ?? y) === 'number') { const d = key === 't' ? -90 : key === 'fs' ? 1 : 0; x ??= d; y ??= d; }
    out[key] = mix(x as P, y as P, t);
  }
  if (a.free && b.free) out.free = [lp(a.free[0], b.free[0], t), lp(a.free[1], b.free[1], t)];
  return out as Pose;
}

export function skeleton(p: Pose, front: boolean) {
  const t = p.t ?? -90;
  const u = dir(t);
  const sh0 = add(p.hip, u, L.torso);
  const sh = add(sh0, u, p.lift ?? 0);
  const head = add(sh0, dir(t + (p.head ?? 0)), L.neck);
  const th = L.th * (p.fs ?? 1);
  const arch = p.arch ?? 0;
  if (front) {
    const side: P = [-u[1], u[0]]; // direita da tela quando em pé
    const shR = add(sh, side, 15), shL = add(sh, side, -15), hipR = add(p.hip, side, 7), hipL = add(p.hip, side, -7);
    const cx = p.hip[0];
    const mir = (q?: P): P | undefined => q && [2 * cx - q[0], q[1]];
    const mirA = (q?: P): P | undefined => q && [180 - q[0], 180 - q[1]];
    const [elbow, hand] = p.free ?? limb(shR, p.hand, p.arm, L.ua, L.fa, p.elbow ?? 1);
    const [elbow2, hand2] = p.free && !p.arm2 && !p.hand2 ? [mir(p.free[0])!, mir(p.free[1])!] : limb(shL, p.hand2 ?? mir(p.hand), p.arm2 ?? mirA(p.arm), L.ua, L.fa, p.elbow2 ?? -(p.elbow ?? 1));
    const [knee, foot] = limb(hipR, p.foot, p.leg, th, L.sh, p.knee ?? 1);
    const [knee2, foot2] = limb(hipL, p.foot2 ?? mir(p.foot), p.leg2 ?? mirA(p.leg), th, L.sh, p.knee2 ?? -(p.knee ?? 1));
    return { arch, t, u, side, hip: p.hip, sh, head, shR, shL, hipR, hipL, elbow, hand, elbow2, hand2, knee, foot, knee2, foot2 };
  }
  const [elbow, hand] = limb(sh, p.hand, p.arm, L.ua, L.fa, p.elbow ?? -1);
  const [elbow2, hand2] = limb(sh, p.hand2 ?? p.hand, p.arm2 ?? p.arm, L.ua, L.fa, p.elbow2 ?? p.elbow ?? -1);
  const [knee, foot] = limb(p.hip, p.foot, p.leg, th, L.sh, p.knee ?? 1);
  const [knee2, foot2] = limb(p.hip, p.foot2 ?? p.foot, p.leg2 ?? p.leg, th, L.sh, p.knee2 ?? p.knee ?? 1);
  const side: P = [-u[1], u[0]]; // frente do tronco
  return { arch, t, u, side, hip: p.hip, sh, head, shR: sh, shL: sh, hipR: p.hip, hipL: p.hip, elbow, hand, elbow2, hand2, knee, foot, knee2, foot2 };
}
export type Skeleton = ReturnType<typeof skeleton>;

export function jointAt(s: Skeleton, j: Joint, toe?: number): P {
  switch (j) {
    case 'shB': return add(add(s.sh, s.side, -8), s.u, 3);
    case 'shF': return add(add(s.sh, s.side, 10), s.u, 1);
    case 'chest': return add(add(s.sh, s.side, 12), s.u, -8);
    case 'lap': return add(add(s.hip, s.side, 12), s.u, 1);
    case 'toe': return add(s.foot, dir(toe ?? 0), 12);
    default: return (s as unknown as Record<string, P>)[j];
  }
}

/* ---------- formas ---------- */
type Prof = [number, number, number][]; // [posição 0–1, frente, costas]
export const PROF: Record<string, Prof> = {
  thigh: [[-0.06, 8, 8], [0.2, 9.6, 9.4], [0.45, 9.2, 8.6], [0.8, 6.8, 6.6], [1.02, 6.2, 5.4]],
  shin: [[-0.03, 6, 5.4], [0.22, 5.2, 8], [0.45, 4.6, 7.4], [0.75, 3.9, 4.4], [1.02, 3.6, 3.6]],
  ua: [[-0.1, 5.6, 5.6], [0.25, 6.2, 6.2], [0.55, 5.8, 5.6], [1.02, 4.2, 4.2]],
  fa: [[-0.03, 4.3, 4.3], [0.28, 4.9, 4.5], [0.7, 3.4, 3.3], [1.02, 2.8, 2.8]],
  torso: [[-0.14, 6, 8], [0.05, 9, 10.5], [0.3, 7.6, 7.6], [0.5, 8, 7.4], [0.78, 11, 9.2], [0.96, 8.6, 8.6], [1.08, 4, 5]],
};
const bow = (arch: number, s: number) => (arch ? arch * Math.sin(Math.PI * Math.min(1, Math.max(0, s))) : 0);
const f1 = (n: number) => n.toFixed(1);
export function smooth(pts: P[], closed = true): string {
  const n = pts.length;
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const g = (k: number) => (closed ? pts[(k + n) % n] : pts[Math.max(0, Math.min(n - 1, k))]);
    const [p0, p1, p2, p3] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
}
const at = (pr: Prof, s: number, i: 1 | 2) => {
  for (let k = 0; k < pr.length - 1; k++) if (s <= pr[k + 1][0]) { const q = (s - pr[k][0]) / (pr[k + 1][0] - pr[k][0]); return lerp(pr[k][i], pr[k + 1][i], Math.max(0, q)); }
  return pr[pr.length - 1][i];
};
/** frente do segmento: para membros (d.y,-d.x); para o tronco o contrário */
function axes(a: P, b: P, torso: boolean) {
  const v = sub(b, a); const l = len(v) || 1; const u: P = [v[0] / l, v[1] / l];
  const fr: P = torso ? [-u[1], u[0]] : [u[1], -u[0]];
  return { l, u, fr };
}
export function segment(a: P, b: P, key: string, scale = 1, arch = 0): string {
  const pr = PROF[key]; const { l, u, fr } = axes(a, b, key === 'torso');
  const pt = (s: number, o: number): P => add(add(a, u, s * l), fr, o * scale + bow(arch, s));
  return smooth([...pr.map(([s, f]) => pt(s, f)), ...[...pr].reverse().map(([s, , k]) => pt(s, -k))]);
}
/** fatia de um segmento (músculo ou roupa). side: 1 frente, -1 costas, 0 inteiro */
export function slice(a: P, b: P, key: string, s0: number, s1: number, side: 1 | -1 | 0, inner = 0.05, grow = 0, arch = 0): string {
  const pr = PROF[key]; const { l, u, fr } = axes(a, b, key === 'torso');
  const pt = (s: number, o: number): P => add(add(a, u, s * l), fr, o + bow(arch, s));
  const N = 5; const out: P[] = [], inn: P[] = [];
  for (let i = 0; i <= N; i++) {
    const q = i / N, s = lerp(s0, s1, q);
    if (side === 0) { out.push(pt(s, at(pr, s, 1) + grow)); inn.unshift(pt(s, -at(pr, s, 2) - grow)); continue; }
    const w = at(pr, s, side === 1 ? 1 : 2); const taper = Math.sin(Math.PI * Math.min(1, Math.max(0, 0.08 + q * 0.84)));
    const mid = inner * w;
    out.push(pt(s, side * lerp(mid + w * 0.25, w * 0.96, Math.sqrt(taper))));
    inn.unshift(pt(s, side * lerp(mid + w * 0.25, mid, Math.sqrt(taper))));
  }
  return smooth([...out, ...inn]);
}

export function trackPath(f: Fig): P[] {
  if (!f.track || f.iso) return [];
  const front = f.v === 'f' || f.v === 'b';
  const pts: P[] = [];
  let c: P = [0, 0];
  for (let i = 0; i <= 14; i++) {
    const pose = blend(f, i / 14); const s = skeleton(pose, front);
    pts.push(jointAt(s, f.track, pose.toe));
    if (i === 7) c = lp(s.hip, s.sh, 0.5);
  }
  if (len(sub(pts[14], pts[0])) < 4) return [];
  const m = pts[7]; let o = f.off;
  if (!o) { const v = sub(m, c); const l = len(v) || 1; o = [(v[0] / l) * 19, (v[1] / l) * 19]; }
  return pts.map((q) => add(q, o as P));
}
export { add, dir, lp, len, sub };
