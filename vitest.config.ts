import { defineConfig } from "vitest/config"

export default defineConfig({
  test: { include: ["lib/**/*.test.ts"], env: { TZ: "Europe/Bratislava" } },
})
