import { expect, test } from '@playwright/test';
import { open, signup } from './util';
const R = ['hoje', 'treino', 'plano', 'biblioteca', 'historico', 'ia', 'nutricao', 'cardapio', 'conversor', 'receitas', 'alimentos', 'evolucao', 'fotos', 'agua', 'habitos', 'metas', 'calculadoras', 'relatorios', 'lembretes', 'agenda', 'perfil', 'fontes', 'mais', 'sessao'];
test('todas as telas abrem sem erro nem rolagem lateral, no claro e no escuro', async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message)); await signup(page, undefined, false);
  for (const mode of ['light', 'dark'] as const) { await page.emulateMedia({ colorScheme: mode }); for (const r of R) { await open(page, r); await expect(page.locator('h1, h2').first()).toBeVisible(); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), r).toBeLessThanOrEqual(0); expect(await page.locator('button:visible').evaluateAll((b) => b.filter((x) => !x.textContent?.trim() && !x.getAttribute('aria-label')).length), `botão sem nome em ${r}`).toBe(0); } } expect(errs).toEqual([]);
});
