import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4317";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4317 --strictPort --bypass-lock",
    url: baseURL,
  },
});
