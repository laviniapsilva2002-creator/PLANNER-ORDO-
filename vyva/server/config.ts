import * as webpush from 'web-push';
import { randomBytes } from 'node:crypto';
import { devSecret } from './crypto';
export interface Config { prod: boolean; port: number; origin: string; dbUrl?: string; dir?: string; dataKey: Buffer; anthropicKey?: string; anthropicBase?: string; model: string; effort: 'low' | 'medium' | 'high'; aiDaily: number; vapid: { pub: string; priv: string; subject: string } | null; invite?: string; cron?: string }
export function loadConfig(e = process.env): Config {
  const prod = e.NODE_ENV === 'production'; const dir = e.DATA_DIR ?? './data'; const port = Number(e.PORT ?? 8787);
  if (prod) for (const k of ['APP_ORIGIN', 'DATA_KEY']) if (!e[k]) throw new Error(`Defina ${k} antes de iniciar em produção (veja .env.example).`);
  const key = e.DATA_KEY ?? devSecret(`${dir}/data.key`, () => randomBytes(32).toString('base64'));
  let vapid: Config['vapid'] = null; const subject = e.VAPID_SUBJECT ?? e.APP_ORIGIN ?? 'https://localhost';
  if (e.VAPID_PUBLIC && e.VAPID_PRIVATE) vapid = { pub: e.VAPID_PUBLIC, priv: e.VAPID_PRIVATE, subject };
  else if (!prod) { const k = JSON.parse(devSecret(`${dir}/vapid.json`, () => JSON.stringify(webpush.generateVAPIDKeys()))); vapid = { pub: k.publicKey, priv: k.privateKey, subject }; }
  const effort = (['low', 'medium', 'high'] as const).find((x) => x === e.ANTHROPIC_EFFORT) ?? 'medium';
  return { prod, port, origin: (e.APP_ORIGIN ?? `http://localhost:${port}`).replace(/\/$/, ''), dbUrl: e.DATABASE_URL || undefined, dir: `${dir}/pg`, dataKey: Buffer.from(key, 'base64'), anthropicKey: e.ANTHROPIC_API_KEY || undefined, anthropicBase: e.ANTHROPIC_BASE_URL || undefined, model: e.ANTHROPIC_MODEL ?? 'claude-opus-5-6', effort, aiDaily: Number(e.AI_DAILY_LIMIT ?? 60), vapid, invite: e.INVITE_CODE || undefined, cron: e.CRON_SECRET || undefined };
}
