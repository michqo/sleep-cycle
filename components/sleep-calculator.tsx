"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  calculateBedtimes,
  calculateWakeTimes,
  formatSleepTime,
  parseTimeInput,
  type SleepOption,
} from "@/lib/sleep"
import { usePreferences } from "@/lib/preferences"
import { copy } from "@/lib/copy"

type Mode = "wake-time" | "bedtime" | "sleep-now"
type Calculation = {
  mode: Mode
  latency: number
  reference: Date
  calculatedAt: Date
  options: SleepOption[]
}
const durations = [0, 5, 10, 15, 20, 30, 45, 60]

export function SleepCalculator() {
  const [mode, setMode] = useState<Mode>("wake-time")
  const [bedtime, setBedtime] = useState("23:00")
  const [wakeTime, setWakeTime] = useState("07:00")
  const [calculation, setCalculation] = useState<Calculation | null>(null)
  const [edited, setEdited] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const [preferences, update] = usePreferences()
  const t = copy[preferences.language]
  const locale = preferences.language === "sk" ? "sk-SK" : "en-GB"
  const isWake = mode === "wake-time"
  const timeValue = isWake ? wakeTime : bedtime
  const clock = (date: Date) =>
    formatSleepTime(date, locale, preferences.hour12)

  function clearCalculation() {
    if (calculation) setEdited(true)
    setCalculation(null)
    setInvalid(false)
  }
  function changeMode(value: string) {
    setMode(value as Mode)
    setCalculation(null)
    setEdited(false)
    setInvalid(false)
  }
  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const now = new Date()
    const reference =
      mode === "sleep-now" ? now : parseTimeInput(timeValue, now, true)
    if (!reference) {
      setInvalid(true)
      setCalculation(null)
      return
    }
    setCalculation({
      mode,
      latency: preferences.latency,
      reference,
      calculatedAt: now,
      options: isWake
        ? calculateBedtimes(reference, preferences.latency)
        : calculateWakeTimes(reference, preferences.latency),
    })
    setEdited(false)
    setInvalid(false)
  }
  function dayLabel(date: Date) {
    if (!calculation) return ""
    const day = new Date(date)
    day.setHours(0, 0, 0, 0)
    const today = new Date(calculation.calculatedAt)
    today.setHours(0, 0, 0, 0)
    if (day.getTime() === today.getTime()) return t.today
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    if (day.getTime() === tomorrow.getTime()) return t.tomorrow
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    if (day.getTime() === yesterday.getTime()) return t.yesterday
    return date.toLocaleDateString(locale, { day: "numeric", month: "short" })
  }
  const modes = [
    { value: "wake-time", label: t.wake },
    { value: "bedtime", label: t.bed },
    { value: "sleep-now", label: t.now },
  ]

  return (
    <section
      id="planner"
      aria-label={t.planner}
      className="scroll-mt-5 rounded-xl border border-border bg-card p-5 sm:p-7"
    >
      <form onSubmit={calculate}>
        <Tabs value={mode} onValueChange={changeMode} className="gap-0">
          <TabsList
            aria-label={t.planner}
            className="grid !h-auto w-full grid-cols-3 gap-0 rounded-md bg-muted p-1"
          >
            {modes.map(({ value, label }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="!h-auto min-h-11 cursor-pointer rounded-sm px-1 text-xs font-medium sm:text-sm"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={mode} className="mt-6">
            {mode === "sleep-now" ? (
              <p className="text-sm leading-6 text-muted-foreground">
                {t.nowHint}
              </p>
            ) : (
              <div>
                <label
                  htmlFor="plan-time"
                  className="block text-sm font-medium"
                >
                  {isWake ? t.wakeLabel : t.bedLabel}
                </label>
                <input
                  id="plan-time"
                  type="time"
                  required
                  value={timeValue}
                  onChange={(event) => {
                    if (isWake) setWakeTime(event.target.value)
                    else setBedtime(event.target.value)
                    clearCalculation()
                  }}
                  className="mt-3 h-14 w-full min-w-0 rounded-md border border-input bg-background px-3 font-mono text-2xl tabular-nums"
                />
              </div>
            )}
            <Button
              type="submit"
              disabled={mode !== "sleep-now" && !timeValue}
              className="mt-4 min-h-11 w-full cursor-pointer rounded-md"
            >
              {isWake ? t.calculateBed : t.calculateWake}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </TabsContent>
        </Tabs>
        <details className="group/options mt-3">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm text-xs text-muted-foreground hover:text-foreground [&::-webkit-details-marker]:hidden">
            {t.options}
            <span
              aria-hidden="true"
              className="font-mono group-open/options:hidden"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="hidden font-mono group-open/options:inline"
            >
              −
            </span>
          </summary>
          <div className="grid gap-4 pb-2 sm:grid-cols-2">
            <div>
              <label
                htmlFor="latency"
                className="mb-2 block text-xs text-muted-foreground"
              >
                {t.latency}
              </label>
              <select
                id="latency"
                value={preferences.latency}
                onChange={(event) => {
                  update({ latency: Number(event.target.value) })
                  clearCalculation()
                }}
                className="h-11 w-full cursor-pointer rounded-md border border-input bg-background px-2 font-mono text-sm"
              >
                {[...new Set([...durations, preferences.latency])]
                  .sort((a, b) => a - b)
                  .map((value) => (
                    <option key={value} value={value}>
                      {value} {t.minute}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="clock-format"
                className="mb-2 block text-xs text-muted-foreground"
              >
                {t.format}
              </label>
              <select
                id="clock-format"
                value={preferences.hour12 ? "12" : "24"}
                onChange={(event) =>
                  update({ hour12: event.target.value === "12" })
                }
                className="h-11 w-full cursor-pointer rounded-md border border-input bg-background px-2 font-mono text-sm"
              >
                <option value="24">24 h</option>
                <option value="12">12 h</option>
              </select>
            </div>
          </div>
        </details>
      </form>
      <div role="status" aria-live="polite" aria-atomic="true">
        {invalid && <p className="mt-3 text-sm text-warning">{t.invalid}</p>}
        {edited && !invalid && (
          <p className="mt-3 text-xs text-muted-foreground">{t.changed}</p>
        )}
        {calculation && (
          <div className="mt-4 border-t border-border pt-5">
            <h2 className="text-base font-semibold">
              {calculation.mode === "wake-time" ? t.optionsBed : t.optionsWake}
            </h2>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {calculation.mode === "wake-time" ? t.forWake : t.forBed}{" "}
              <span className="font-mono">{clock(calculation.reference)}</span>{" "}
              · {dayLabel(calculation.reference)}
            </p>
            <ul className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
              {calculation.options.map((option) => {
                const formatted = clock(option.time)
                const period = /\s([ap]m)$/i.exec(formatted)
                return (
                  <li
                    key={option.cycles}
                    className="min-w-0 rounded-md border border-border p-2.5 sm:p-4"
                  >
                    <p className="font-mono text-xl font-medium tracking-tight tabular-nums sm:text-2xl">
                      {period ? formatted.slice(0, period.index) : formatted}
                      {period && (
                        <span className="block text-xs font-normal">
                          {period[1]}
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-[0.6875rem] text-muted-foreground">
                      {dayLabel(option.time)}
                    </p>
                    <p className="mt-3 text-xs font-medium">
                      {option.hours === 7.5
                        ? "7 h 30 min"
                        : `${option.hours} h`}
                    </p>
                    <p className="mt-1 text-[0.625rem] text-muted-foreground">
                      {option.cycles} {t.cycles}
                    </p>
                  </li>
                )
              })}
            </ul>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              {t.included} {calculation.latency} {t.minute} {t.toFallAsleep}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
