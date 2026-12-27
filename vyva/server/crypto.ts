import { createCipheriv, createDecipheriv, createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
const kdf = (p: string, salt: Buffer) => new Promise<Buffer>((ok, no) => scrypt(p.normalize('NFKC'), salt, 32, { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (e, k) => (e ? no(e) : ok(k))));
export async function hashPass(p: string) { const s = randomBytes(16); return `s1$${s.toString('base64')}$${(await kdf(p, s)).toString('base64')}`; }
export async function checkPass(p: string, h: string) { const [, s, k] = h.split('$'); const a = await kdf(p, Buffer.from(s!, 'base64')), b = Buffer.from(k!, 'base64'); return a.length === b.length && timingSafeEqual(a, b); }
export const token = () => randomBytes(32).toString('base64url'); export const uid = () => randomBytes(12).toString('base64url'); export const sha = (s: string) => createHash('sha256').update(s).digest('hex');
export const same = (a: string, b: string) => timingSafeEqual(Buffer.from(sha(a)), Buffer.from(sha(b)));
/** AES-256-GCM. O contexto (usuário + registro) entra como dado autenticado: um bloco não pode ser trocado por outro. */
export class Box {
  constructor(private key: Buffer) { if (key.length !== 32) throw new Error('DATA_KEY deve ter 32 bytes em base64. Gere com: npm run keys'); }
  seal(b: Buffer | string, ctx: string) { const iv = randomBytes(12); const c = createCipheriv('aes-256-gcm', this.key, iv); c.setAAD(Buffer.from(ctx)); const d = Buffer.concat([c.update(b), c.final()]); return Buffer.concat([iv, c.getAuthTag(), d]); }
  open(x: Uint8Array, ctx: string) { const b = Buffer.from(x); const d = createDecipheriv('aes-256-gcm', this.key, b.subarray(0, 12)); d.setAAD(Buffer.from(ctx)); d.setAuthTag(b.subarray(12, 28)); return Buffer.concat([d.update(b.subarray(28)), d.final()]); }
}
/** Segredos vindos do ambiente; em desenvolvimento são gerados uma vez e guardados em arquivo local ignorado pelo git. */
export function devSecret(file: string, make: () => string) { if (existsSync(file)) return readFileSync(file, 'utf8').trim(); const v = make(); mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, v, { mode: 0o600 }); return v; }
