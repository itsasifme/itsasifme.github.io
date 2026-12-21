import { defineConfig, devices } from '@playwright/test';

// Runs against the built site in dist/, served by `astro preview`.
// Build first: `npm test` does both.
const port = 4400;

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    // More workers is slower on a laptop: each browser fights for the CPU
    workers: process.env.CI ? 2 : 1,
    timeout: 60_000,
    reporter: process.env.CI ? 'github' : 'list',
    use: {
        baseURL: `http://localhost:${port}`,
        colorScheme: 'light',
        // Stops the animated background, so parallel browsers don't max out the CPU
        reducedMotion: 'reduce',
        locale: 'en-US',
        trace: 'retain-on-failure',
    },
    projects: [
        { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
        // The text check doesn't use a browser, so it only runs once, on desktop
        { name: 'mobile', use: { ...devices['Pixel 7'] }, testIgnore: /i18n\.spec\.ts/ },
    ],
    webServer: {
        command: `npx astro preview --port ${port}`,
        url: `http://localhost:${port}`,
        reuseExistingServer: !process.env.CI,
    },
});
