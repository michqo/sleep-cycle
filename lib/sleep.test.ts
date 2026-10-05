import { describe, expect, it } from "vitest"

import {
  calculateBedtimes,
  calculateWakeTimes,
  formatSleepTime,
  parseTimeInput,
  parseLocalDateTime,
  localDateValue,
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
      ])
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
      ])
    ).toEqual([
      [15, 0, 45],
      [14, 23, 15],
      [14, 21, 45],
    ])
  })
})

describe("formatSleepTime", () => {
  it("uses the requested locale without forcing a 12-hour clock", () => {
    expect(formatSleepTime(new Date(2026, 7, 14, 23, 15), "en-GB")).toBe(
      "23:15"
    )
  })
})

describe("personal sleep plans", () => {
  it("includes custom latency without counting it as time asleep", () => {
    const option = calculateBedtimes(new Date(2026, 9, 6, 7), 30)[1]
    expect([option.bedtime.getHours(), option.bedtime.getMinutes()]).toEqual([
      23, 0,
    ])
    expect([option.asleepAt.getHours(), option.asleepAt.getMinutes()]).toEqual([
      23, 30,
    ])
    expect(option.wakeTime.getTime() - option.asleepAt.getTime()).toBe(
      450 * 60_000
    )
    expect(option.hours).toBe(7.5)
  })

  it("works with zero latency and does not mutate the reference", () => {
    const start = new Date(2026, 9, 5, 23)
    const stamp = start.getTime()
    const option = calculateWakeTimes(start, 0)[1]
    expect(option.asleepAt.getTime()).toBe(stamp)
    expect(start.getTime()).toBe(stamp)
    expect(option.wakeTime.getTime() - stamp).toBe(450 * 60_000)
  })

  it("rejects invalid dates and latency", () => {
    expect(() => calculateWakeTimes(new Date(NaN))).toThrow(RangeError)
    for (const latency of [-1, 61, NaN])
      expect(() => calculateBedtimes(new Date(), latency)).toThrow(RangeError)
  })

  it("preserves elapsed sleep duration across both daylight saving changes", () => {
    for (const [start, expectedHour] of [
      ["2026-03-29T00:30:00+01:00", 9],
      ["2026-10-25T00:30:00+02:00", 7],
    ] as const) {
      const option = calculateWakeTimes(new Date(start))[1]
      expect(option.wakeTime.getHours()).toBe(expectedHour)
      expect(option.wakeTime.getMinutes()).toBe(15)
      expect(option.wakeTime.getTime() - option.asleepAt.getTime()).toBe(
        450 * 60_000
      )
    }
  })
})

describe("explicit local dates", () => {
  it("rejects impossible dates and a time skipped by daylight saving", () => {
    for (const date of ["", "2026-02-30", "2026-13-01"])
      expect(parseLocalDateTime(date, "07:00")).toBeNull()
    expect(parseLocalDateTime("2026-03-29", "02:30")).toBeNull()
  })
  it("keeps a local date rather than converting it to UTC", () => {
    const result = parseLocalDateTime("2026-10-06", "00:15")!
    expect(localDateValue(result)).toBe("2026-10-06")
    expect([result.getHours(), result.getMinutes()]).toEqual([0, 15])
  })
})
