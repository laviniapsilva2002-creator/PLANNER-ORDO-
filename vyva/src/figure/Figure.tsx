import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FIGS } from './poses';
import { GROUND, add, blend, dir, jointAt, segment, skeleton, slice, smooth, trackPath, len, sub, type Fig, type Joint, type P, type Prop, type Skeleton } from './rig';

export type MuscleHi = { primary: string[]; secondary: string[] };

function PropView({ p, s, front, layer, toe }: { p: Prop; s: Skeleton; front: boolean; layer: 'back' | 'front'; toe?: number }) {
  const [k, ...a] = p;
  const J = (x: unknown): P => (Array.isArray(x) ? (x as P) : jointAt(s, x as Joint, toe));
  const metal = 'var(--fig-metal)', dark = 'var(--fig-dark)', pad = 'var(--fig-pad)';
  const line = (A: P, B: P, w = 3, c = metal) => <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  const back = layer === 'back';
  switch (k) {
    case 'bench': { if (!back) return null; const [x, y, w] = a as number[]; return <g><rect x={x} y={y} width={w} height={7} rx={3.5} fill={pad} />{line([x + 9, y + 7], [x + 9, GROUND], 4)}{line([x + w - 9, y + 7], [x + w - 9, GROUND], 4)}</g>; }
    case 'incl': { if (!back) return null; const [x, y, l, ang, seat] = a as number[]; const e = add([x, y], dir(ang), l); return <g>{line([x, y + 4], [x, GROUND], 4)}{line(add([x, y], dir(ang), l * 0.6), [x + Math.cos((ang * Math.PI) / 180) * l * 0.6, GROUND], 4)}{line([x, y], e, 8, pad)}{seat ? line([x, y], [x + seat, y - 2], 8, pad) : null}</g>; }
    case 'box': { if (!back) return null; const [x, y, w] = a as number[]; return <g><rect x={x} y={y} width={w} height={GROUND - y} rx={3} fill={pad} /><rect x={x} y={y} width={w} height={5} rx={2.5} fill={dark} opacity={0.55} /></g>; }
    case 'wall': { if (!back) return null; const [x] = a as number[]; return <rect x={x} y={14} width={8} height={GROUND - 14} rx={2} fill={pad} />; }
    case 'ball': { if (!back) return null; const [x, y, r] = a as number[]; return <g><circle cx={x} cy={y} r={r} fill={pad} /><path d={`M${x - r * 0.6} ${y - r * 0.5}A${r} ${r} 0 0 1 ${x + r * 0.2} ${y - r * 0.8}`} stroke="var(--fig-metal)" strokeWidth={2} fill="none" /></g>; }
    case 'fix': { if (!back) return null; const [x, y] = a as number[]; return front ? <g>{line([x - 62, y], [x + 62, y], 4.5)}{line([x - 62, y], [x - 62, GROUND], 4)}{line([x + 62, y], [x + 62, GROUND], 4)}</g> : <circle cx={x} cy={y} r={4} fill={metal} />; }
    case 'post': { if (!back) return null; const [x, y0, y1] = a as number[]; return line([x, y0], [x, y1 ?? GROUND], 5); }
    case 'rod': { if (!back) return null; const [x0, y0, x1, y1, w] = a as number[]; return line([x0, y0], [x1, y1], w ?? 4); }
    case 'padbar': { if (!back) return null; const [x0, y0, x1, y1] = a as number[]; return line([x0, y0], [x1, y1], 9, pad); }
    case 'rail': { if (!back) return null; const [j] = a; const q = J(j); return <g>{line([q[0], 12], [q[0], GROUND], 3)}</g>; }
    case 'cable': { const [from, j] = a; const A = from as P, B = J(j); if (back) return <g>{line([A[0], Math.min(A[1], 20)], [A[0], GROUND], 7, pad)}<circle cx={A[0]} cy={A[1]} r={5} fill={metal} /></g>; return <g>{line(A, B, 1.6, dark)}<circle cx={B[0]} cy={B[1]} r={3.2} fill={dark} /></g>; }
    case 'lever': { const [from, j] = a; if (!back) return null; const A = from as P, B = J(j); return <g><circle cx={A[0]} cy={A[1]} r={6} fill={pad} />{line(A, B, 4.5)}<circle cx={A[0]} cy={A[1]} r={2.6} fill={dark} /></g>; }
    case 'band': { if (back) return null; const A = J(a[0]), B = J(a[1]); return line(A, B, 3, 'var(--fig-band)'); }
    case 'roller': { if (back) return null; const [j, dx, dy, r] = a as [string, number, number, number]; const q = J(j); return <circle cx={q[0] + dx} cy={q[1] + dy} r={r ?? 5.5} fill={dark} />; }
    case 'shinpad': { if (back) return null; const side = a[0] as number; const v = sub(s.foot, s.knee); const l = len(v) || 1; const q = add(add(s.foot, [v[1] / l, -v[0] / l], side * 9), [v[0] / l, v[1] / l], -4); return <circle cx={q[0]} cy={q[1]} r={6} fill={dark} />; }
    case 'backpad': { if (!back) return null; const A = add(add(s.hip, s.side, -14), s.u, -6), B = add(add(s.sh, s.side, -14), s.u, 6); return line(A, B, 8, pad); }
    case 'ballj': { if (!back) return null; const [j, dx, dy, r] = a as [string, number, number, number]; const q = J(j); return <circle cx={q[0] + dx} cy={q[1] + dy} r={r} fill={pad} />; }
    case 'cable2': { const A = a[0] as P, M: P = [240 - A[0], A[1]]; if (back) return <g>{[A, M].map((q, i) => <g key={i}>{line([q[0], Math.min(q[1], 16)], [q[0], GROUND], 7, pad)}<circle cx={q[0]} cy={q[1]} r={5} fill={metal} /></g>)}</g>; return <g>{line(A, s.hand, 1.6, dark)}{line(M, s.hand2, 1.6, dark)}</g>; }
    case 'handbar': { if (back) return null; const w = (a[0] as number) ?? 40; const y = (s.hand[1] + s.hand2[1]) / 2; const cx = s.sh[0]; return <g>{line([cx - w, y + 3], [cx - w * 0.5, y], 4)}{line([cx - w * 0.5, y], [cx + w * 0.5, y], 4)}{line([cx + w * 0.5, y], [cx + w, y + 3], 4)}{line([cx, y], [cx, 8], 1.6, dark)}</g>; }
    case 'topbench': { if (!back) return null; return <rect x={105} y={20} width={30} height={100} rx={8} fill={pad} />; }
    case 'elbowpads': { if (back) return null; return <g>{[s.elbow, s.elbow2].map((q, i) => <circle key={i} cx={q[0]} cy={q[1] - 9} r={5} fill={dark} />)}</g>; }
    case 'sled': { if (!back) return null; const [j, ang] = a as [string, number]; const q = add(J(j), dir(ang), 6); const u = dir(ang + 90); return line(add(q, u, 22), add(q, u, -22), 6, pad); }
    case 'bar': case 'smallbar': {
      const j = a[0] as Joint; const r = k === 'bar' ? 15 : 8.5;
      if (front) { if (back) return null; const A = J(j), B = j === 'hand' ? s.hand2 : j === 'shB' ? A : A; const y = (A[1] + B[1]) / 2, cx = s.sh[0]; const w = k === 'bar' ? 58 : 38; return <g>{line([cx - w, y], [cx + w, y], 3, metal)}{[-1, 1].map((q) => <rect key={q} x={cx + q * w - 4} y={y - r} width={8} height={r * 2} rx={3} fill={dark} />)}</g>; }
      const q = J(j); if (back) return null;
      return <g><circle cx={q[0]} cy={q[1]} r={r} fill={dark} opacity={0.92} /><circle cx={q[0]} cy={q[1]} r={r * 0.62} fill="none" stroke={metal} strokeWidth={1.4} opacity={0.7} /><circle cx={q[0]} cy={q[1]} r={2.8} fill={metal} /></g>;
    }
    case 'db': case 'dbh': case 'dbv': {
      if (back) return null; const js = (a.length ? a : ['hand']) as Joint[]; const list = front && a.length === 0 ? (['hand', 'hand2'] as Joint[]) : js;
      return <g>{list.map((j) => { const q = J(j); if (k === 'db' && !front) return <g key={j}><circle cx={q[0]} cy={q[1]} r={6.6} fill={dark} /><circle cx={q[0]} cy={q[1]} r={2.2} fill={metal} /></g>; const v = k === 'dbv'; return <g key={j} transform={`translate(${q[0]} ${q[1]}) rotate(${v ? 90 : 0})`}><rect x={-10} y={-1.6} width={20} height={3.2} fill={metal} /><rect x={-12} y={-5.2} width={6} height={10.4} rx={2} fill={dark} /><rect x={6} y={-5.2} width={6} height={10.4} rx={2} fill={dark} /></g>; })}</g>;
    }
    case 'kb': { if (back) return null; const q = J((a[0] ?? 'hand') as Joint); const v = sub(s.hand, s.elbow); const l = len(v) || 1; const c = add(q, [v[0] / l, v[1] / l], 12); return <g><circle cx={q[0] + (v[0] / l) * 3} cy={q[1] + (v[1] / l) * 3} r={5} fill="none" stroke={dark} strokeWidth={2.6} /><circle cx={c[0]} cy={c[1]} r={8} fill={dark} /></g>; }
    case 'plate': { if (back) return null; const q = J(a[0] as Joint); return <rect x={q[0] - 4} y={q[1] - 11} width={8} height={22} rx={2.5} fill={dark} />; }
    case 'wheel': { if (back) return null; const q = J('hand'); return <g><circle cx={q[0]} cy={GROUND - 9} r={9} fill={dark} /><circle cx={q[0]} cy={GROUND - 9} r={3} fill={metal} /></g>; }
    case 'tread': { if (!back) return null; const inc = (a[0] as number) ?? 0; return <g>{line([54, GROUND - 1], [186, GROUND - 1 - inc], 7, pad)}{line([184, GROUND - inc], [194, 96 - inc], 4)}{line([194, 96 - inc], [178, 100 - inc], 4)}</g>; }
    case 'bike': { if (!back) return null; return <g><circle cx={176} cy={156} r={24} fill="none" stroke={pad} strokeWidth={7} />{line([100, 114], [116, 160], 4)}{line([116, 160], [176, 156], 4)}{line([176, 156], [166, 92], 4)}{line([166, 92], [154, 90], 4)}{line([86, 112], [112, 112], 7, pad)}{line([92, GROUND], [186, GROUND], 4)}<circle cx={122} cy={158} r={7} fill={dark} /></g>; }
    case 'ellip': { if (!back) return null; return <g><circle cx={64} cy={156} r={22} fill="none" stroke={pad} strokeWidth={7} />{line([64, 156], add(s.foot, [8, 7]), 5)}{line([64, 156], add(s.foot2, [8, 7]), 5)}{line([176, GROUND], [168, 76], 4)}{line([52, GROUND], [184, GROUND], 4)}</g>; }
    case 'stairs': { if (!back) return null; return <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={86 + i * 26} y={GROUND - 14 - i * 16} width={27} height={14 + i * 16} fill={pad} rx={2} />)}{line([196, 120], [186, 74], 4)}</g>; }
    case 'rower': { if (!back) return null; return <g>{line([40, 164], [196, 164], 5)}<circle cx={204} cy={146} r={17} fill="none" stroke={pad} strokeWidth={7} />{line([52, 164], [52, GROUND], 4)}{line([190, 164], [190, GROUND], 4)}<rect x={s.hip[0] - 13} y={154} width={26} height={6} rx={3} fill={dark} />{line([196, 134], s.hand, 1.6, dark)}</g>; }
    case 'rope': { if (back) return null; const A = s.hand, B = s.hand2; return <path d={`M${A[0]} ${A[1]}C${A[0] + 40} ${GROUND + 14} ${B[0] - 40} ${GROUND + 14} ${B[0]} ${B[1]}`} fill="none" stroke="var(--fig-band)" strokeWidth={2.4} />; }
    case 'mat': { if (!back) return null; const [x, w] = a as number[]; return <rect x={x} y={GROUND - 3} width={w} height={5} rx={2.5} fill="var(--fig-mat)" />; }
    default: return null;
  }
}

function muscleShapes(s: Skeleton, m: string, view: 's' | 'f' | 'b'): string[] {
  const { hip, sh, knee, foot, elbow, hand } = s;
  const el = (c: P, rx: number, ry: number, rot = 0) => { const pts: P[] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const x = Math.cos(a) * rx, y = Math.sin(a) * ry; const r = (rot * Math.PI) / 180; pts.push([c[0] + x * Math.cos(r) - y * Math.sin(r), c[1] + x * Math.sin(r) + y * Math.cos(r)]); } return smooth(pts); };
  if (view === 's') {
    switch (m) {
      case 'glmax': return [el(add(add(hip, s.side, -4.6), s.u, 0), 7.4, 9.6, s.t + 90)];
      case 'glmed': return [el(add(add(hip, s.side, -2), s.u, 8), 6, 5, s.t + 90)];
      case 'quad': return [slice(hip, knee, 'thigh', 0.12, 0.98, 1, 0.05)];
      case 'ham': return [slice(hip, knee, 'thigh', 0.2, 1, -1, 0.05)];
      case 'add': return [slice(hip, knee, 'thigh', 0.08, 0.62, -1, -0.45)];
      case 'hipf': return [slice(hip, knee, 'thigh', -0.02, 0.3, 1, 0.1)];
      case 'calf': return [slice(knee, foot, 'shin', 0.03, 0.6, -1, 0)];
      case 'sol': return [slice(knee, foot, 'shin', 0.4, 0.88, -1, -0.1)];
      case 'tib': return [slice(knee, foot, 'shin', 0.1, 0.8, 1, 0)];
      case 'lats': return [slice(hip, sh, 'torso', 0.32, 0.86, -1, -0.2, 0, s.arch)];
      case 'mid': return [slice(hip, sh, 'torso', 0.62, 1, -1, 0.15, 0, s.arch)];
      case 'trap': return [slice(hip, sh, 'torso', 0.82, 1.08, -1, -0.2, 0, s.arch)];
      case 'low': return [slice(hip, sh, 'torso', 0.08, 0.5, -1, 0.35, 0, s.arch)];
      case 'chest': return [slice(hip, sh, 'torso', 0.6, 0.96, 1, 0.1, 0, s.arch)];
      case 'upchest': return [slice(hip, sh, 'torso', 0.76, 1, 1, 0.1, 0, s.arch)];
      case 'serr': return [slice(hip, sh, 'torso', 0.52, 0.76, 1, -0.2, 0, s.arch)];
      case 'abs': return [slice(hip, sh, 'torso', 0.06, 0.62, 1, 0.35, 0, s.arch)];
      case 'obl': return [slice(hip, sh, 'torso', 0.12, 0.52, 1, -0.4, 0, s.arch)];
      case 'delta': return [el(add(sh, axisFront(sh, elbow), 2.6), 4.6, 6.2, ang(sh, elbow) - 90)];
      case 'deltl': return [el(add(sh, dir(ang(sh, elbow)), 2), 5.6, 6.6, ang(sh, elbow) - 90)];
      case 'deltp': return [el(add(sh, axisFront(sh, elbow), -2.6), 4.6, 6.2, ang(sh, elbow) - 90)];
      case 'cuff': return [el(add(sh, s.side, -4), 4.6, 4.6)];
      case 'bi': case 'brach': return [slice(sh, elbow, 'ua', m === 'bi' ? 0.22 : 0.5, 0.98, 1, 0)];
      case 'tri': return [slice(sh, elbow, 'ua', 0.18, 0.95, -1, 0)];
      case 'fore': return [slice(elbow, hand, 'fa', 0.04, 0.7, 1, -0.7)];
    }
    return [];
  }
  const both = (fn: (r: 1 | -1) => string) => [fn(1), fn(-1)];
  const T = (x: number, y: number): P => add(add(hip, s.side, x), s.u, y);
  const S = (r: 1 | -1) => (r === 1 ? { h: s.hipR, k: s.knee, f: s.foot, sh: s.shR, e: s.elbow, w: s.hand } : { h: s.hipL, k: s.knee2, f: s.foot2, sh: s.shL, e: s.elbow2, w: s.hand2 });
  const rot = s.t + 90;
  switch (m) {
    case 'glmax': return view === 'b' ? both((r) => el(T(r * 6, -2), 6.6, 8, rot)) : [];
    case 'glmed': return both((r) => el(T(r * 9, 5), 4.4, 5.6, rot));
    case 'quad': return view === 'f' ? both((r) => { const q = S(r); return slice(q.h, q.k, 'thigh', 0.1, 0.95, 0 as never, 0, -2.6); }) : [];
    case 'ham': return view === 'b' ? both((r) => { const q = S(r); return slice(q.h, q.k, 'thigh', 0.24, 0.98, 0, 0, -2.6); }) : [];
    case 'add': return both((r) => { const q = S(r); return slice(q.h, q.k, 'thigh', 0.04, 0.6, r === 1 ? -1 : 1, 0.1); });
    case 'calf': return both((r) => { const q = S(r); return slice(q.k, q.f, 'shin', 0.06, 0.6, 0, 0, -1.4); });
    case 'lats': return both((r) => smooth([T(r * 12.5, 37), T(r * 13, 28), T(r * 8.5, 13), T(r * 3, 12), T(r * 4, 26)]));
    case 'mid': return [smooth([T(0, 42), T(8, 38), T(6, 27), T(0, 18), T(-6, 27), T(-8, 38)])];
    case 'trap': return [smooth([T(0, 52), T(12, 46), T(4, 40), T(0, 34), T(-4, 40), T(-12, 46)])];
    case 'low': return both((r) => el(T(r * 3.4, 12), 2.6, 8.5, rot));
    case 'chest': return both((r) => el(T(r * 6.6, 33.5), 6.6, 5.2, rot));
    case 'upchest': return both((r) => el(T(r * 6.6, 38), 6.4, 3.2, rot));
    case 'abs': return both((r) => smooth([T(r * 0.7, 26), T(r * 4.8, 26), T(r * 4.8, 12), T(r * 3, 1), T(r * 0.7, 1)]));
    case 'obl': return both((r) => smooth([T(r * 10, 24), T(r * 9.4, 13), T(r * 9.6, 5), T(r * 6, 6), T(r * 6, 20)]));
    case 'serr': return both((r) => el(T(r * 10, 25), 2.4, 4.8, rot));
    case 'delta': case 'deltl': case 'deltp': return both((r) => { const q = S(r); return el(add(q.sh, dir(ang(q.sh, q.e)), 2.5), 5.6, 7, ang(q.sh, q.e) - 90); });
    case 'cuff': return both((r) => el(T(r * 10, 38), 4, 3.4, rot));
    case 'bi': case 'brach': case 'tri': return both((r) => { const q = S(r); return slice(q.sh, q.e, 'ua', 0.28, 0.95, 0, 0, -1.3); });
    case 'fore': return both((r) => { const q = S(r); return slice(q.e, q.w, 'fa', 0.04, 0.72, 0, 0, -0.9); });
    case 'hipf': return both((r) => { const q = S(r); return slice(q.h, q.k, 'thigh', 0, 0.28, 0, 0, -3); });
  }
  return [];
}
const ang = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
const axisFront = (a: P, b: P): P => { const v = sub(b, a); const l = len(v) || 1; return [v[1] / l, -v[0] / l]; };
const HIDE_UNDER_ARM = new Set(['bi', 'tri', 'brach', 'fore', 'delta', 'deltl', 'deltp']);

export function Body({ fig, t, hi, ghost }: { fig: Fig; t: number; hi: MuscleHi; ghost?: boolean }) {
  const view = fig.v ?? 's'; const front = view !== 's';
  const pose = blend(fig, t); const s = skeleton(pose, front);
  const skin = 'var(--fig-skin)', far = 'var(--fig-far)', kit = 'var(--fig-kit)', kitFar = 'var(--fig-kit2)', hair = 'var(--fig-hair)';
  const paint = (list: string[], arm: boolean) => list.filter((m) => HIDE_UNDER_ARM.has(m) === arm).flatMap((m) => muscleShapes(s, m, view).map((d, i) => ({ d, k: m + i })));
  const mus = (arm: boolean) => <g>{paint(hi.secondary, arm).map((x) => <path key={x.k} d={x.d} fill="var(--fig-sec)" />)}{paint(hi.primary, arm).map((x) => <path key={x.k} d={x.d} fill="var(--fig-pri)" />)}</g>;
  const footShape = (f: P, k: P, toe: number | undefined, c: string) => {
    if (front) { const d = Math.sign(f[0] - s.hip[0]) || 1; return <path d={smooth([[f[0] - 3.4, f[1] - 2], [f[0] + 3.4, f[1] - 2], [f[0] + d * 4 + 3, f[1] + 5], [f[0] + d * 4 - 3, f[1] + 5]])} fill={c} />; }
    const shinA = ang(k, f); const a = toe ?? shinA - 90; const u = dir(a); const n: P = [-u[1], u[0]];
    return <path d={smooth([add(add(f, u, -4.5), n, -2), add(add(f, u, 3), n, -4), add(add(f, u, 14), n, 1.4), add(add(f, u, 14.5), n, 4.6), add(add(f, u, -5.5), n, 4.8)])} fill={c} />;
  };
  const handDot = (h: P, c: string) => <circle cx={h[0]} cy={h[1]} r={3.7} fill={c} />;
  const props = fig.props ?? [];
  const hd = s.head, hu = dir(s.t + (pose.head ?? 0)); const hs: P = [-hu[1], hu[0]];
  const headEl = front ? (
    <g>
      {view === 'f' && <circle cx={hd[0]} cy={hd[1] - 1.5} r={10.4} fill={hair} />}
      <path d={segmentNeck(s.sh, hd)} stroke={skin} strokeWidth={7} strokeLinecap="round" />
      <ellipse cx={hd[0]} cy={hd[1]} rx={7.8} ry={9.4} fill={view === 'b' ? hair : skin} />
      {view === 'f' && <path d={`M${hd[0] - 8} ${hd[1] - 1}Q${hd[0] - 6} ${hd[1] - 9} ${hd[0]} ${hd[1] - 7}Q${hd[0] + 6} ${hd[1] - 9} ${hd[0] + 8} ${hd[1] - 1}Q${hd[0] + 9} ${hd[1] - 11} ${hd[0]} ${hd[1] - 12}Q${hd[0] - 9} ${hd[1] - 11} ${hd[0] - 8} ${hd[1] - 1}`} fill={hair} />}
      <circle cx={hd[0]} cy={hd[1] - 12.5} r={4.6} fill={hair} />
    </g>
  ) : (
    <g>
      <path d={segmentNeck(s.sh, hd)} stroke={skin} strokeWidth={7.4} strokeLinecap="round" />
      <path d={smooth([add(hd, hu, 9.4), add(add(hd, hs, 7), hu, 4.6), add(add(hd, hs, 8.6), hu, -1.6), add(add(hd, hs, 5.6), hu, -8), add(add(hd, hs, -3), hu, -7.6), add(add(hd, hs, -8), hu, 0), add(add(hd, hs, -6), hu, 6.6)])} fill={skin} />
      <path d={smooth([add(hd, hu, 10.6), add(add(hd, hs, 6.6), hu, 6.4), add(add(hd, hs, 1), hu, 4), add(add(hd, hs, -1.4), hu, -4), add(add(hd, hs, -6.6), hu, -6), add(add(hd, hs, -9.2), hu, 0), add(add(hd, hs, -6.8), hu, 7.4)])} fill={hair} />
      <circle cx={add(add(hd, hs, -8.6), hu, 6)[0]} cy={add(add(hd, hs, -8.6), hu, 6)[1]} r={4.6} fill={hair} />
    </g>
  );
  const pv = (layer: 'back' | 'front') => props.map((p, i) => <PropView key={i} p={p} s={s} front={front} layer={layer} toe={pose.toe} />);
  if (front) {
    const T = (x: number, y: number): P => add(add(s.hip, s.side, x), s.u, y);
    const torso = smooth([T(4, 50), T(14, 45), T(14.5, 36), T(10, 20), T(11.8, 6), T(12.4, -4), T(6, -10), T(-6, -10), T(-12.4, -4), T(-11.8, 6), T(-10, 20), T(-14.5, 36), T(-14, 45), T(-4, 50)]);
    return (
      <g opacity={ghost ? 0.35 : 1}>
        {pv('back')}
        {[[s.hipL, s.knee2, s.foot2], [s.hipR, s.knee, s.foot]].map(([h, k, f], i) => <g key={i}>{footShape(f, k, undefined, hair)}<path d={segment(k, f, 'shin')} fill={skin} /><path d={segment(h, k, 'thigh')} fill={skin} /><path d={slice(h, k, 'thigh', -0.05, 0.42, 0, 0, 0.5)} fill={kit} /></g>)}
        <path d={torso} fill={skin} />
        <path d={smooth([T(12, 8), T(12.6, -4), T(6, -10.5), T(-6, -10.5), T(-12.6, -4), T(-12, 8)])} fill={kit} />
        <path d={smooth([T(8, 45), T(13.6, 40), T(12.6, 27), T(-12.6, 27), T(-13.6, 40), T(-8, 45), T(-4, 39), T(4, 39)])} fill={kit} />
        {mus(false)}
        {headEl}
        {[[s.shL, s.elbow2, s.hand2], [s.shR, s.elbow, s.hand]].map(([a, e, h], i) => <g key={i}><path d={segment(e, h, 'fa')} fill={skin} /><path d={segment(a, e, 'ua')} fill={skin} />{handDot(h, skin)}</g>)}
        {mus(true)}
        {pv('front')}
      </g>
    );
  }
  return (
    <g opacity={ghost ? 0.35 : 1}>
      {pv('back')}
      <path d={segment(s.sh, s.elbow2, 'ua')} fill={far} /><path d={segment(s.elbow2, s.hand2, 'fa')} fill={far} />{handDot(s.hand2, far)}
      {footShape(s.foot2, s.knee2, pose.toe2 ?? (pose.foot2 || pose.leg2 ? undefined : pose.toe), hair)}
      <path d={segment(s.knee2, s.foot2, 'shin')} fill={far} /><path d={segment(s.hip, s.knee2, 'thigh')} fill={far} /><path d={slice(s.hip, s.knee2, 'thigh', -0.05, 0.42, 0, 0, 0.5)} fill={kitFar} />
      {headEl}
      <path d={segment(s.hip, s.sh, 'torso', 1, s.arch)} fill={skin} />
      <path d={slice(s.hip, s.sh, 'torso', 0.56, 0.93, 0, 0, 0.4, s.arch)} fill={kit} />
      {footShape(s.foot, s.knee, pose.toe, hair)}
      <path d={segment(s.knee, s.foot, 'shin')} fill={skin} /><path d={segment(s.hip, s.knee, 'thigh')} fill={skin} />
      <path d={slice(s.hip, s.sh, 'torso', -0.12, 0.22, 0, 0, 0.5, s.arch)} fill={kit} /><path d={slice(s.hip, s.knee, 'thigh', -0.05, 0.42, 0, 0, 0.5)} fill={kit} />
      {mus(false)}
      {props.filter((p) => ['bar', 'smallbar'].includes(p[0]) && p[1] === 'shB').map((p, i) => <PropView key={'q' + i} p={p} s={s} front={front} layer="front" />)}
      <path d={segment(s.elbow, s.hand, 'fa')} fill={skin} /><path d={segment(s.sh, s.elbow, 'ua')} fill={skin} />
      {mus(true)}
      {props.filter((p) => !(['bar', 'smallbar'].includes(p[0]) && p[1] === 'shB')).map((p, i) => <PropView key={i} p={p} s={s} front={front} layer="front" toe={pose.toe} />)}
      {handDot(s.hand, skin)}
    </g>
  );
}
const segmentNeck = (a: P, b: P) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;

function Arrow({ fig }: { fig: Fig }) {
  const id = useId().replace(/:/g, '');
  const pts = useMemo(() => trackPath(fig), [fig]);
  if (!pts.length) return null;
  return (
    <g>
      <marker id={id} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10L2.6 5Z" fill="var(--fig-arrow)" /></marker>
      <path d={smooth(pts, false)} fill="none" stroke="var(--fig-arrow)" strokeWidth={3.4} strokeLinecap="round" markerEnd={`url(#${id})`} />
    </g>
  );
}

const VB = '0 0 240 196';
const Ground = () => <line x1={16} x2={224} y1={GROUND + 1.5} y2={GROUND + 1.5} stroke="var(--fig-ground)" strokeWidth={2} strokeLinecap="round" />;

const TopTag = () => <text x={232} y={190} textAnchor="end" fontSize={10} fill="var(--fig-metal)">vista de cima</text>;

const boxes = new Map<string, string>();
/** Enquadra a figura pelo espaço que ela ocupa em todo o movimento (medido uma vez por exercício). */
function useFit(fig: string, on?: boolean) {
  const probe = useRef<SVGGElement>(null); const [box, set] = useState(boxes.get(fig));
  useLayoutEffect(() => { const k = boxes.get(fig); if (!on || k || !probe.current) { set(k); return; } const b = probe.current.getBBox(); if (!b.width) return; const x = Math.max(0, b.x - 8), y = Math.max(0, b.y - 8), r = Math.min(240, b.x + b.width + 8); const v = `${x} ${y} ${r - x} ${196 - y}`; boxes.set(fig, v); set(v); }, [fig, on]);
  const f = FIGS[fig]; return { vb: on && box ? box : VB, probe: on && !box && f ? <g ref={probe} visibility="hidden">{[0, 0.5, 1].map((t) => <Body key={t} fig={f} t={t} hi={{ primary: [], secondary: [] }} />)}</g> : null };
}
export function Frame({ fig, t, hi, arrow, label, className, fit }: { fig: string; t: number; hi: MuscleHi; arrow?: boolean; label?: string; className?: string; fit?: boolean }) {
  const f = FIGS[fig], z = useFit(fig, fit);
  if (!f) return null;
  return (
    <svg viewBox={z.vb} className={className} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      {z.probe}{f.top ? <TopTag /> : <Ground />}<Body fig={f} t={t} hi={hi} />{arrow && <Arrow fig={f} />}
    </svg>
  );
}

export function AnimatedFigure({ fig, hi, playing = true, label, className, fit }: { fig: string; hi: MuscleHi; playing?: boolean; label: string; className?: string; fit?: boolean }) {
  const z = useFit(fig, fit);
  const [t, setT] = useState(0);
  const ref = useRef<SVGSVGElement>(null);
  const f = FIGS[fig];
  useEffect(() => {
    if (!playing || !f?.b || f.iso || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0; const t0 = performance.now();
    const loop = (now: number) => {
      const c = ((now - t0) / 1000) % 4; // 1,3 s ida · 0,4 s pausa · 1,9 s volta controlada · 0,4 s
      const ease = (x: number) => x * x * (3 - 2 * x);
      setT(c < 1.3 ? ease(c / 1.3) : c < 1.7 ? 1 : c < 3.6 ? 1 - ease((c - 1.7) / 1.9) : 0);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, f]);
  if (!f) return null;
  return <svg ref={ref} viewBox={z.vb} className={className} role="img" aria-label={label}>{z.probe}{f.top ? <TopTag /> : <Ground />}<Body fig={f} t={t} hi={hi} /><Arrow fig={f} /></svg>;
}
