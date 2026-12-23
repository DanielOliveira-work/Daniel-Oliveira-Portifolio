import { defineConfig } from '@playwright/test';

const PORTA = 3210;
const urlExterna = process.env.E2E_URL;

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  use: { baseURL: urlExterna ?? `http://localhost:${PORTA}` },
  projects: [
    { name: 'computador', use: { viewport: { width: 1440, height: 860 } } },
    { name: 'medio', use: { viewport: { width: 750, height: 940 } } },
    { name: 'celular', use: { viewport: { width: 375, height: 812 } } },
  ],
  webServer: urlExterna
    ? undefined
    : {
        command: `npm run build && npm run start -- -p ${PORTA}`,
        url: `http://localhost:${PORTA}`,
        timeout: 180_000,
      },
});
