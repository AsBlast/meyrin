import { defineConfig, devices } from '@playwright/test';

const executablePath = process.env.CHROMIUM_PATH;
const chromium = executablePath ? { launchOptions: { executablePath } } : {};
// En CI : WebKit pour les profils Apple. CHROMIUM_PATH force Chromium partout.
const apple = (name: 'iPhone SE (3rd gen)' | 'iPad Mini') => ({
  ...devices[name],
  ...(executablePath ? { ...chromium, defaultBrowserType: 'chromium' as const } : {}),
});

export default defineConfig({
  testDir: 'tests/e2e',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://localhost:4173' },
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    {
      name: 'desktop-1440',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, ...chromium },
    },
    { name: 'iphone-se', use: apple('iPhone SE (3rd gen)') },
    { name: 'ipad-mini', use: apple('iPad Mini') },
  ],
});
