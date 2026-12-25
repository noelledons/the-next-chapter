import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // The same "@/" shortcut as in tsconfig.json.
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    // Keeps Vitest away from the Playwright tests in e2e/.
    include: ["lib/**/*.test.ts"],
    // A place where the clocks change, so the date tests mean the same everywhere.
    env: { TZ: "Europe/London" },
  },
});
