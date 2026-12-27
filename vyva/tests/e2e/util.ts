import { expect, type Page } from '@playwright/test';
export const PASS = 'senha-longa-de-teste';
export const mail = () => `t${Date.now()}${Math.floor(Math.random() * 1e6)}@example.com`;
export async function signup(p: Page, email = mail(), basics = true) {
  await p.goto('/'); await p.getByRole('button', { name: 'Criar uma conta' }).click(); await p.getByLabel('E-mail').fill(email); await p.getByLabel('Senha').fill(PASS); await p.getByRole('button', { name: 'Criar conta', exact: true }).click();
  await p.getByRole('heading', { name: 'Vamos nos conhecer' }).waitFor();
  if (basics) { await p.getByLabel('Como quer que eu chame você?').fill('Alex'); await p.getByLabel('Nascimento').fill('1996-04-12'); await p.getByLabel('Altura').fill('170'); await p.getByRole('button', { name: 'Feminino' }).click(); await p.getByLabel('Peso').fill('65'); }
  for (let i = 0; i < 3; i++) await p.getByRole('button', { name: 'Continuar' }).click(); await p.getByRole('button', { name: 'Abrir o VYVA' }).click(); await expect(p.getByRole('navigation', { name: 'Principal' })).toBeVisible(); return email;
}
export const open = async (p: Page, r: string) => { await p.evaluate((h) => { location.hash = h; }, r); await p.waitForTimeout(150); };
/** espera a fila local ir para o servidor */
export const synced = async (p: Page) => { await expect.poll(() => p.evaluate(() => new Promise<number>((ok) => { const q = indexedDB.open('vyva'); q.onsuccess = () => { const s = q.result.transaction('rows').objectStore('rows').getAll(); s.onsuccess = () => { ok(s.result.filter((x: { p: number }) => x.p).length); q.result.close(); }; }; })), { timeout: 15000 }).toBe(0); };
