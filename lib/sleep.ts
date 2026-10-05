export const CYCLE_MINUTES = 90
export const DEFAULT_LATENCY = 15
const CYCLES = [4, 5, 6] as const
const TIME_INPUT_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/

export type SleepCycle = (typeof CYCLES)[number]
export type SleepOption = {
  time: Date
  cycles: SleepCycle
  hours: number
  bedtime: Date
  asleepAt: Date
  wakeTime: Date
}

export function shiftMinutes(time: Date, minutes: number) {
  return new Date(time.getTime() + minutes * 60_000)
}

export function parseTimeInput(
  value: string,
  now = new Date(),
  useNextOccurrence = false
) {
  const match = TIME_INPUT_PATTERN.exec(value)
  if (!match || !Number.isFinite(now.getTime())) return null
  const date = new Date(now)
  date.setHours(Number(match[1]), Number(match[2]), 0, 0)
  if (useNextOccurrence && date <= now) date.setDate(date.getDate() + 1)
  return date
}

export function localDateValue(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
}

export function parseLocalDateTime(date: string, time: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null
  const reference = new Date(`${date}T12:00:00`)
  if (
    !Number.isFinite(reference.getTime()) ||
    localDateValue(reference) !== date
  )
    return null
  const result = parseTimeInput(time, reference)
  // A local clock time can be skipped when daylight saving begins.
  if (
    !result ||
    `${String(result.getHours()).padStart(2, "0")}:${String(result.getMinutes()).padStart(2, "0")}` !==
      time
  )
    return null
  return result
}

function createOption(
  reference: Date,
  cycles: SleepCycle,
  direction: 1 | -1,
  latency: number
): SleepOption {
  if (
    !Number.isFinite(reference.getTime()) ||
    !Number.isFinite(latency) ||
    latency < 0 ||
    latency > 60
  ) {
    throw new RangeError(
      "Use a valid date and a sleep latency between 0 and 60 minutes."
    )
  }
  const duration = cycles * CYCLE_MINUTES
  const bedtime =
    direction === 1
      ? new Date(reference)
      : shiftMinutes(reference, -(duration + latency))
  const asleepAt = shiftMinutes(bedtime, latency)
  const wakeTime =
    direction === -1 ? new Date(reference) : shiftMinutes(asleepAt, duration)
  return {
    time: direction === 1 ? wakeTime : bedtime,
    cycles,
    hours: duration / 60,
    bedtime,
    asleepAt,
    wakeTime,
  }
}

export function calculateWakeTimes(
  start: Date,
  latency = DEFAULT_LATENCY
): SleepOption[] {
  return CYCLES.map((cycles) => createOption(start, cycles, 1, latency))
}

export function calculateBedtimes(
  wakeTime: Date,
  latency = DEFAULT_LATENCY
): SleepOption[] {
  return CYCLES.map((cycles) => createOption(wakeTime, cycles, -1, latency))
}

export function formatSleepTime(
  time: Date,
  locale?: string | string[],
  hour12?: boolean
): string {
  return time.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12,
  })
}
