"use client"

import { useSyncExternalStore } from "react"

export type Preferences = {
  latency: number
  hour12: boolean
  language: "en" | "sk"
}
export const DEFAULT_PREFERENCES: Preferences = {
  latency: 15,
  hour12: false,
  language: "en",
}
const KEY = "miqal-sleep-preferences-v1"
const EVENT = "miqal-sleep-preferences"
let memory: string | null = null

export function parsePreferences(raw: string | null): Preferences {
  try {
    const value = JSON.parse(raw ?? "null")
    return {
      latency:
        Number.isInteger(value?.latency) &&
        value.latency >= 0 &&
        value.latency <= 60
          ? value.latency
          : 15,
      hour12: typeof value?.hour12 === "boolean" ? value.hour12 : false,
      language: value?.language === "sk" ? "sk" : "en",
    }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(EVENT, callback)
  }
}
function snapshot() {
  try {
    return memory ?? window.localStorage.getItem(KEY)
  } catch {
    return memory
  }
}
export function usePreferences() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null)
  const preferences = parsePreferences(raw)
  function update(patch: Partial<Preferences>) {
    const value = JSON.stringify({ ...parsePreferences(snapshot()), ...patch })
    try {
      window.localStorage.setItem(KEY, value)
      memory = null
    } catch {
      memory = value
    }
    window.dispatchEvent(new Event(EVENT))
  }
  return [preferences, update] as const
}
