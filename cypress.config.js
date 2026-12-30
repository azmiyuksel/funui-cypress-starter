import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: process.env.FUNUI_BASE_URL || 'https://funui.dev',
    supportFile: false,
    video: false,
    viewportWidth: 1366,
    viewportHeight: 900
  }
});
