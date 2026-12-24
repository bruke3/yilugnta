import { defineConfig } from '@playwright/test'

const url = 'http://localhost:4173'

// Tests run against the real build, because offline support exists only there.
export default defineConfig({
  testDir: 'tests',
  forbidOnly: true,
  fullyParallel: true, // Each test has its own storage, so they cannot affect each other.
  workers: 4,
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url,
    reuseExistingServer: false,
  },
  use: {
    baseURL: url,
    // Uses the Edge already on Windows instead of downloading another browser.
    channel: 'msedge',
    viewport: { width: 360, height: 740 },
    hasTouch: true,
  },
})
