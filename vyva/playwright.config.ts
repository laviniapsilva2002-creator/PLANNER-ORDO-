import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';
const exe = process.env.CHROMIUM_PATH ?? (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
const base = { launchOptions: exe ? { executablePath: exe } : {}, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', baseURL: 'http://localhost:8797' };
export default defineConfig({
  testDir: 'tests/e2e', timeout: 60000, workers: 3, fullyParallel: true, reporter: 'list', use: base,
  projects: [{ name: 'celular', use: { ...base, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } }, { name: 'computador', testMatch: /telas/, use: { ...base, viewport: { width: 1280, height: 860 } } }],
  webServer: { command: 'npm run build && node dist-server/index.js', url: 'http://localhost:8797/api/health', timeout: 90000, env: { PORT: '8797', DATA_DIR: 'test-results/db-' + Date.now(), APP_ORIGIN: 'http://localhost:8797' } },
});
