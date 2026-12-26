import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 3100);
/** Run against an already deployed instance (e.g. the Docker stack): E2E_BASE_URL=https://localhost */
const EXTERNAL = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: EXTERNAL ?? `http://localhost:${PORT}`,
    ignoreHTTPSErrors: !!EXTERNAL,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'mobile', use: { ...devices['Pixel 7'] } }],
  webServer: EXTERNAL
    ? undefined
    : {
        command: `pnpm exec next start --port ${PORT}`,
        url: `http://localhost:${PORT}/uz`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
        env: {
          MOCK_AI: 'true',
          TTS_PROVIDER: 'mock',
          ALLOW_STUB_PAYMENTS: 'true',
          SEED_DEMO_USERS: 'true',
          // e2e/payments.spec.ts plays the providers
          PAYME_MERCHANT_ID: 'e2e-merchant',
          PAYME_KEY: 'e2e-payme-key',
          CLICK_SERVICE_ID: '1001',
          CLICK_MERCHANT_ID: '2002',
          CLICK_SECRET_KEY: 'e2e-click-secret',
        },
      },
});
