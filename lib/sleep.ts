const CYCLE_MINUTES = 90
const SLEEP_LATENCY_MINUTES = 15
const CYCLES = [4, 5, 6] as const
const TIME_INPUT_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/

export type SleepCycle = (typeof CYCLES)[number]

export type SleepOption = {
  time: Date
  cycles: SleepCycle
  hours: number
  recommended: boolean
}

function shiftMinutes(time: Date, minutes: number) {
  return new Date(time.getTime() + minutes * 60_000)
}

export function parseTimeInput(
  value: string,
  now = new Date(),
  useNextOccurrence = false,
) {
  const match = TIME_INPUT_PATTERN.exec(value)

  if (!match) {
    return null
  }

  const date = new Date(now)
  date.setHours(Number(match[1]), Number(match[2]), 0, 0)

  if (useNextOccurrence && date <= now) {
    date.setDate(date.getDate() + 1)
  }

  return date
}

function createOption(
  referenceTime: Date,
  cycles: SleepCycle,
  direction: 1 | -1,
): SleepOption {
  const totalMinutes = cycles * CYCLE_MINUTES + SLEEP_LATENCY_MINUTES

  return {
    time: shiftMinutes(referenceTime, direction * totalMinutes),
    cycles,
    hours: (cycles * CYCLE_MINUTES) / 60,
    recommended: isRecommendedCycle(cycles),
  }
}

export function isRecommendedCycle(cycles: number) {
  return cycles === 5 || cycles === 6
}

export function calculateWakeTimes(start: Date): SleepOption[] {
  return CYCLES.map((cycles) => createOption(start, cycles, 1))
}

export function calculateBedtimes(wakeTime: Date): SleepOption[] {
  return CYCLES.map((cycles) => createOption(wakeTime, cycles, -1))
}

export function formatSleepTime(
  time: Date,
  locale?: string | string[],
): string {
  return time.toLocaleTimeString(locale, {
    hour: "numeric",
    minute: "2-digit",
  })
}
