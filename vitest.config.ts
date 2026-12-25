import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Keeps Vitest away from the Playwright tests in e2e/.
    include: ["lib/**/*.test.ts"],
  },
});
