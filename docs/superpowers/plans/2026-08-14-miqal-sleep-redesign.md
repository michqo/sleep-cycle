# Miqal Sleep Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the marketing site with a compact, local-first `miqal / sleep` calculator on `/` while preserving `/calculator` through a redirect.

**Architecture:** Keep the route shell and metadata server-rendered, isolate the interactive workspace in one client component, and move all date arithmetic into a pure typed module. Consume `@miqal/theme` for tokens and background treatment, retaining the existing provider and small UI primitives where they remain useful.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript 5.9, Tailwind CSS 4, Radix UI tabs, next-themes, Lucide, Vitest.

## Global Constraints

- Visible product identity is exactly `miqal / sleep`.
- `/` is the complete calculator and `/calculator` redirects to `/`.
- Calculations remain device-local with no accounts, persistence, tracking, APIs, alarm export, or AI features.
- One sleep cycle is 90 minutes and sleep latency is 15 minutes.
- Display exactly four-, five-, and six-cycle options; five and six are recommended.
- Display times through the browser locale and use native `Date` arithmetic for midnight rollover.
- No route transitions, result staggering, loading UI, or artificial delays; respect reduced motion.
- Use `@miqal/theme/theme.css`, Inter, and JetBrains Mono.

---

### Task 1: Pure sleep calculation model

**Files:**
- Create: `lib/sleep.ts`
- Create: `lib/sleep.test.ts`
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`

**Interfaces:**
- Produces: `SleepOption`, `calculateWakeTimes(start: Date): SleepOption[]`, `calculateBedtimes(wakeTime: Date): SleepOption[]`, `isRecommendedCycle(cycles: number): boolean`, and `formatSleepTime(time: Date, locale?: string | string[]): string`.
- `SleepOption` contains `{ time: Date; cycles: 4 | 5 | 6; hours: number; recommended: boolean }`.

- [ ] **Step 1: Add Vitest and the test command**

Run: `pnpm add -D vitest`

Add to `package.json` scripts:

```json
"test": "vitest run"
```

- [ ] **Step 2: Write the failing calculation tests**

Create `lib/sleep.test.ts` with real-date assertions covering:

```ts
import { describe, expect, it } from "vitest"
import {
  calculateBedtimes,
  calculateWakeTimes,
  formatSleepTime,
  isRecommendedCycle,
} from "./sleep"

describe("calculateWakeTimes", () => {
  it("returns four through six cycles with 15 minutes of latency", () => {
    const results = calculateWakeTimes(new Date(2026, 7, 14, 22, 0))
    expect(results.map(({ cycles }) => cycles)).toEqual([4, 5, 6])
    expect(results.map(({ time }) => [time.getDate(), time.getHours(), time.getMinutes()])).toEqual([
      [15, 4, 15], [15, 5, 45], [15, 7, 15],
    ])
  })
})

describe("calculateBedtimes", () => {
  it("subtracts sleep duration and latency across midnight", () => {
    const results = calculateBedtimes(new Date(2026, 7, 15, 7, 0))
    expect(results.map(({ cycles }) => cycles)).toEqual([4, 5, 6])
    expect(results.map(({ time }) => [time.getDate(), time.getHours(), time.getMinutes()])).toEqual([
      [15, 0, 45], [14, 23, 15], [14, 21, 45],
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
    expect(formatSleepTime(new Date(2026, 7, 14, 23, 15), "en-GB")).toBe("23:15")
  })
})
```

- [ ] **Step 3: Run the tests and confirm the expected failure**

Run: `pnpm test lib/sleep.test.ts`

Expected: FAIL because `lib/sleep.ts` does not exist.

- [ ] **Step 4: Implement the minimal pure model**

Create `lib/sleep.ts` with constants for 90-minute cycles and 15-minute latency, a private `shiftMinutes` helper based on `Date#getTime`, and map the literal cycle tuple `[4, 5, 6]` into `SleepOption` values. `formatSleepTime` must call `toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })` without `hour12`.

- [ ] **Step 5: Run the focused tests**

Run: `pnpm test lib/sleep.test.ts`

Expected: PASS with four tests.

### Task 2: Compact calculator workspace

**Files:**
- Modify: `components/sleep-calculator.tsx`
- Consume: `lib/sleep.ts`

**Interfaces:**
- Consumes: `calculateWakeTimes`, `calculateBedtimes`, `formatSleepTime`, and `SleepOption` from Task 1.
- Produces: `SleepCalculator`, a client component with three keyboard-operable modes and an `aria-live="polite"` result region.

- [ ] **Step 1: Replace animation-driven state with direct state**

Use a `mode` union of `"sleep-now" | "bedtime" | "wake-time"`, native time strings, and `SleepOption[] | null`. Clear results in the tabs `onValueChange` handler. Parse time input by cloning `new Date()` and calling `setHours(hours, minutes, 0, 0)`.

- [ ] **Step 2: Build the compact mode and action controls**

Render one three-column Radix tabs list. `Sleep now` renders concise context and one `Calculate wake times` button. The other modes render a visible `<label>` plus a native `<input type="time">` and one contextual action button. Keep controls at least 40px high and apply token-based focus rings.

- [ ] **Step 3: Render immediate, accessible results**

Below the controls, render a `role="status" aria-live="polite" aria-atomic="true"` region. Show three compact rows in four-to-six order, use `formatSleepTime(result.time)` for the primary mono time, and add a `Recommended` label only when `result.recommended` is true. Use CSS hover/focus/active feedback only.

- [ ] **Step 4: Re-run the model tests and TypeScript**

Run: `pnpm test && pnpm typecheck`

Expected: PASS with no TypeScript errors.

### Task 3: Single-route Miqal shell and shared visual system

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `app/calculator/page.tsx`
- Modify: `components/theme-toggle.tsx`
- Delete: `components/layout-transition.tsx`
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`

**Interfaces:**
- Consumes: `SleepCalculator` from Task 2 and the existing `ThemeProvider`.
- Produces: the complete calculator at `/`, metadata titled `miqal / sleep`, and a server redirect from `/calculator` to `/`.

- [ ] **Step 1: Install and consume the shared theme**

Run: `pnpm add @miqal/theme@^0.1.1`

Replace local color token definitions in `app/globals.css` with:

```css
@import "tailwindcss";
@import "@miqal/theme/theme.css";
@import "shadcn/tailwind.css";
```

Add only sleep-specific structural rules and a reduced-motion media query; do not duplicate shared tokens.

- [ ] **Step 2: Update fonts, metadata, and remove route motion**

In `app/layout.tsx`, use `Inter` with `--font-inter` and `JetBrains_Mono` with `--font-jetbrains-mono`, set title to `miqal / sleep`, and use the factual description `A local sleep-cycle calculator for finding practical bedtimes and wake times.` Render children directly inside `ThemeProvider` and remove `LayoutTransition`.

- [ ] **Step 3: Replace the marketing page with the calculator shell**

Build four compact regions in `app/page.tsx`: a sticky header with mono `/miqal / sleep`, a `Portfolio` link to `https://miqal.xyz`, and the theme toggle; a short introduction; the calculator workspace; and a one-paragraph methodology note stating the 90-minute estimate and 15-minute assumed latency. Keep the main container near `max-w-3xl` and make the first calculation action visible on mobile without scrolling past marketing content.

- [ ] **Step 4: Implement compatibility redirect**

Replace `app/calculator/page.tsx` with a server component that calls `redirect("/")` from `next/navigation`.

- [ ] **Step 5: Keep theme interactions restrained**

Retain the existing light/dark/system dropdown behavior, but remove icon rotation/scale animation and use simple color feedback compatible with `prefers-reduced-motion`.

- [ ] **Step 6: Remove obsolete motion dependency if unused**

Run `rg -n 'motion/react|from "motion"' app components lib`. If no imports remain, run `pnpm remove motion` and delete `components/layout-transition.tsx`.

- [ ] **Step 7: Run static checks**

Run: `pnpm lint && pnpm typecheck && pnpm build`

Expected: all commands exit 0 with no errors.

### Task 4: Browser verification and polish

**Files:**
- Modify only files from Tasks 2-3 if verification exposes a spec violation.

**Interfaces:**
- Validates the complete page and compatibility route from Tasks 2-3.

- [ ] **Step 1: Start the production server**

Run: `pnpm start` after a successful production build.

- [ ] **Step 2: Verify desktop and mobile layouts**

Open `/` at desktop and narrow mobile widths. Confirm the first action is in the first viewport, no horizontal overflow exists, touch targets remain usable, and the four-region hierarchy is visually compact.

- [ ] **Step 3: Verify calculator interactions**

Operate each mode with keyboard and pointer. Confirm mode changes clear results; time inputs have visible labels; each action immediately shows exactly three options; only five and six cycles are marked recommended; and results update without moving focus.

- [ ] **Step 4: Verify themes, locale behavior, and reduced motion**

Check light and dark themes, visible focus states, readable contrast, locale-aware time output, and no route/result stagger animations under normal or reduced-motion preferences.

- [ ] **Step 5: Verify the legacy route**

Open `/calculator` and confirm it redirects to `/`.

- [ ] **Step 6: Run the final verification suite**

Run: `pnpm test && pnpm lint && pnpm typecheck && pnpm build`

Expected: every command exits 0.

