/* eslint-disable import/no-extraneous-dependencies */
import type { PlaywrightTestConfig } from '@playwright/test'
import { devices } from '@playwright/test'

// Use a distinct port on CI to avoid conflicts during concurrent tests
const PORT = process.env.CI ? 3001 : 3000

const config: PlaywrightTestConfig = {
    retries: process.env.CI ? 1 : 0,
    testDir: './tests',
    projects: [
        {
            name: 'Chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        // {
        //   name: 'Firefox',
        //   use: { ...devices['Desktop Firefox'] },
        // },
        {
            name: 'WebKit',
            use: { ...devices['Desktop Safari'] },
        },
    ],
    fullyParallel: true,
    webServer: {
        command: `cross-env PORT=${PORT} yarn start`,
        port: PORT,
        timeout: 120 * 1000,
        reuseExistingServer: true,
    },
}

export default config
