"use client"

import { useState } from "react"
import { AlarmClock, BedDouble, Moon, Sunrise } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  calculateBedtimes,
  calculateWakeTimes,
  formatSleepTime,
  type SleepOption,
} from "@/lib/sleep"

type Mode = "sleep-now" | "bedtime" | "wake-time"
type ResultType = "wake" | "bed"

const modes: { value: Mode; label: string }[] = [
  { value: "sleep-now", label: "Sleep now" },
  { value: "bedtime", label: "Set bedtime" },
  { value: "wake-time", label: "Set wake time" },
]

function dateFromTime(value: string, useNextOccurrence = false) {
  const [hours, minutes] = value.split(":").map(Number)
  const date = new Date()
  date.setHours(hours, minutes, 0, 0)

  if (useNextOccurrence && date <= new Date()) {
    date.setDate(date.getDate() + 1)
  }

  return date
}

export function SleepCalculator() {
  const [mode, setMode] = useState<Mode>("sleep-now")
  const [bedtime, setBedtime] = useState("22:00")
  const [wakeTime, setWakeTime] = useState("07:00")
  const [results, setResults] = useState<SleepOption[] | null>(null)
  const [resultType, setResultType] = useState<ResultType>("wake")

  function changeMode(value: string) {
    setMode(value as Mode)
    setResults(null)
  }

  function calculate() {
    if (mode === "wake-time") {
      setResults(calculateBedtimes(dateFromTime(wakeTime, true)))
      setResultType("bed")
      return
    }

    const start = mode === "bedtime" ? dateFromTime(bedtime) : new Date()
    setResults(calculateWakeTimes(start))
    setResultType("wake")
  }

  const isWakeTimeMode = mode === "wake-time"
  const inputId = isWakeTimeMode ? "wake-time" : "bedtime"
  const inputValue = isWakeTimeMode ? wakeTime : bedtime
  const inputLabel = isWakeTimeMode ? "Wake time" : "Bedtime"
  const actionLabel = isWakeTimeMode
    ? "Calculate bedtimes"
    : "Calculate wake times"

  return (
    <section
      aria-labelledby="calculator-title"
      className="rounded-xl border border-border/80 bg-card/90 p-4 shadow-sm backdrop-blur-sm sm:p-5"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-primary uppercase">
            Calculator
          </p>
          <h2 id="calculator-title" className="mt-1 text-lg font-semibold">
            Choose a starting point
          </h2>
        </div>
        <AlarmClock aria-hidden="true" className="mt-1 size-5 text-primary" />
      </div>

      <Tabs value={mode} onValueChange={changeMode}>
        <TabsList className="grid !h-auto w-full grid-cols-3 rounded-lg bg-muted/80 p-1">
          {modes.map(({ value, label }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="!h-auto min-h-11 rounded-md px-1 text-[0.6875rem] leading-none font-medium whitespace-nowrap sm:px-2 sm:text-sm"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="mt-4 rounded-lg border border-border/70 bg-background/70 p-4">
        {mode === "sleep-now" ? (
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
              <BedDouble aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="text-sm font-medium">Ready to sleep?</p>
              <p className="text-xs leading-5 text-muted-foreground">
                Start from the current time on this device.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-2">
            <label htmlFor={inputId} className="text-sm font-medium">
              {inputLabel}
            </label>
            <div className="relative">
              {isWakeTimeMode ? (
                <Sunrise
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                />
              ) : (
                <Moon
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                />
              )}
              <input
                id={inputId}
                type="time"
                value={inputValue}
                onChange={(event) =>
                  isWakeTimeMode
                    ? setWakeTime(event.target.value)
                    : setBedtime(event.target.value)
                }
                className="h-11 w-full rounded-md border border-input bg-background pr-3 pl-10 font-mono text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
              />
            </div>
          </div>
        )}

        <Button
          type="button"
          onClick={calculate}
          className="mt-4 h-11 w-full cursor-pointer rounded-md"
        >
          {isWakeTimeMode ? (
            <BedDouble aria-hidden="true" />
          ) : (
            <AlarmClock aria-hidden="true" />
          )}
          {actionLabel}
        </Button>
      </div>

      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="mt-4"
      >
        {results ? (
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <h3 className="text-sm font-semibold">
                {resultType === "wake" ? "Wake times" : "Bedtimes"}
              </h3>
              <span className="font-mono text-[0.6875rem] text-muted-foreground uppercase">
                Local time
              </span>
            </div>

            <div className="grid gap-2">
              {results.map((result) => (
                <div
                  key={result.cycles}
                  className="flex min-h-16 items-center justify-between gap-4 rounded-lg border border-border/70 bg-background/65 px-3 py-2.5 transition-colors hover:border-primary/40"
                >
                  <div>
                    <p className="font-mono text-xl font-semibold tracking-tight tabular-nums">
                      {formatSleepTime(result.time)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {result.hours} hours asleep
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs text-foreground">
                      {result.cycles} cycles
                    </p>
                    {result.recommended ? (
                      <span className="mt-1 inline-flex rounded-full bg-primary/10 px-2 py-0.5 text-[0.625rem] font-medium tracking-wide text-primary uppercase">
                        Recommended
                      </span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
