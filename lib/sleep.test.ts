import { describe, expect, it } from "vitest"

import {
  calculateBedtimes,
  calculateWakeTimes,
  formatSleepTime,
  isRecommendedCycle,
  parseTimeInput,
} from "./sleep"

describe("parseTimeInput", () => {
  it("rejects an empty time value", () => {
    expect(parseTimeInput("", new Date(2026, 7, 14, 20, 0))).toBeNull()
  })

  it("uses the next occurrence when the requested time has passed", () => {
    const result = parseTimeInput("07:00", new Date(2026, 7, 14, 20, 0), true)

    expect(result).not.toBeNull()
    expect([
      result?.getDate(),
      result?.getHours(),
      result?.getMinutes(),
    ]).toEqual([15, 7, 0])
  })
})

describe("calculateWakeTimes", () => {
  it("returns four through six cycles with 15 minutes of latency", () => {
    const results = calculateWakeTimes(new Date(2026, 7, 14, 22, 0))

    expect(results.map(({ cycles }) => cycles)).toEqual([4, 5, 6])
    expect(
      results.map(({ time }) => [
        time.getDate(),
        time.getHours(),
        time.getMinutes(),
      ]),
    ).toEqual([
      [15, 4, 15],
      [15, 5, 45],
      [15, 7, 15],
    ])
  })
})

describe("calculateBedtimes", () => {
  it("subtracts sleep duration and latency across midnight", () => {
    const results = calculateBedtimes(new Date(2026, 7, 15, 7, 0))

    expect(results.map(({ cycles }) => cycles)).toEqual([4, 5, 6])
    expect(
      results.map(({ time }) => [
        time.getDate(),
        time.getHours(),
        time.getMinutes(),
      ]),
    ).toEqual([
      [15, 0, 45],
      [14, 23, 15],
      [14, 21, 45],
    ])
  })
})

describe("cycle metadata", () => {
  it("recommends only five and six cycles", () => {
    expect([4, 5, 6].map(isRecommendedCycle)).toEqual([false, true, true])
  })
})

describe("formatSleepTime", () => {
  it("uses the requested locale without forcing a 12-hour clock", () => {
    expect(formatSleepTime(new Date(2026, 7, 14, 23, 15), "en-GB")).toBe(
      "23:15",
    )
  })
})
