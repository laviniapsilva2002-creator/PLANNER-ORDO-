import type { Collection, Rec, Profile } from './schema';
import { COLLECTIONS, defaultProfile } from './schema';
import { lookup } from './training';
import { latest, profileEnergy, type Targets } from './calc';
import type { Store } from './goals';
import type { Exercise } from './data/exercises';
export type Data = { [C in Collection]: Rec<C>[] };
export const emptyData = () => Object.fromEntries(COLLECTIONS.map((c) => [c, []])) as unknown as Data;
export function targetsOf(p: Profile, body: Data['body'], today: string): Targets | null { if (p.targets && !p.targets.auto) return p.targets; const e = profileEnergy(p, latest(body, 'weight', today)?.v ?? null, today); return 'targets' in e ? e.targets : null; }
export interface Full extends Store { data: Data; targets: Targets | null; weight: number | null; ex: (id: string) => Exercise | undefined; checkins: Data['checkin'] }
export function full(d: Data, today: string): Full { const profile = d.profile[0] ?? defaultProfile('America/Sao_Paulo'); const targets = targetsOf(profile, d.body, today); return { data: d, profile, targets, proteinTarget: targets?.p ?? null, weight: latest(d.body, 'weight', today)?.v ?? null, sessions: d.session, body: d.body, habits: d.habit, habitLogs: d.habitLog, water: d.water, meals: d.mealLog, checkins: d.checkin, ex: lookup(d.customExercise) }; }
