import { describe, expect, it } from "vitest"
import { DEFAULT_PREFERENCES, parsePreferences } from "./preferences"

describe("stored preferences", () => {
  it("recovers from missing, corrupt and out-of-range values", () => {
    for (const value of [
      null,
      "broken",
      "null",
      JSON.stringify({
        latency: -1,
        windDown: 999,
        hour12: "yes",
        language: "de",
      }),
    ]) {
      expect(parsePreferences(value)).toEqual(DEFAULT_PREFERENCES)
    }
  })
  it("accepts valid settings without requiring a complete object", () => {
    expect(parsePreferences('{"latency":30,"language":"sk"}')).toEqual({
      ...DEFAULT_PREFERENCES,
      latency: 30,
      language: "sk",
    })
  })
})
