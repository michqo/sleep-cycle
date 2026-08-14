# Simple Utility Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the existing sleep calculator feel like a small, credible utility without adding product scope or generated-looking decoration.

**Architecture:** Preserve the current one-page Next.js structure and all three calculator modes. Simplify copy and visual hierarchy in place, remove unsupported recommendation metadata, and rely on the existing calculation module and test suite.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS, Radix UI, Vitest

## Global Constraints

- Add no dependencies, routes, persistence, accounts, analytics, timelines, calendar export, or configurable sleep assumptions.
- Preserve the existing `sleep-now`, `bedtime`, and `wake-time` calculations.
- Keep all calculations local to the browser.
- Use plain, specific copy; avoid slogans, feature grids, badges, fake metrics, testimonials, oversized hero text, decorative gradients, and unnecessary animation.
- Retain semantic HTML, visible focus states, 44px minimum touch targets, light/dark themes, and the 320px mobile layout.
- Do not describe any result as medically recommended.

---

### Task 1: Replace promotional framing with direct utility copy

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: the existing `SleepCalculator` and `ThemeToggle` components.
- Produces: a direct page introduction and matching metadata; no new exported API.

- [ ] **Step 1: Simplify the page introduction**

Remove the `MoonStar` import and the `Local sleep utility` eyebrow. Replace the current heading and description with:

```tsx
<section aria-labelledby="page-title" className="max-w-xl">
  <h1
    id="page-title"
    className="text-3xl font-semibold tracking-tight sm:text-4xl"
  >
    Sleep cycle calculator
  </h1>
  <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
    Calculate when to sleep or wake using 90-minute cycles and a 15-minute
    estimate for falling asleep.
  </p>
</section>
```

- [ ] **Step 2: Keep metadata equally direct**

Set the metadata to:

```ts
export const metadata: Metadata = {
  title: "Sleep cycle calculator — miqal",
  description:
    "Calculate bedtimes and wake times using 90-minute sleep-cycle estimates.",
}
```

- [ ] **Step 3: Verify the content hierarchy**

Run: `pnpm lint && pnpm typecheck`

Expected: both commands exit 0; the page has one `h1`, followed by the calculator `h2` and method `h2`.

- [ ] **Step 4: Commit the copy simplification**

```bash
git add app/page.tsx app/layout.tsx
git commit -m "refactor: simplify sleep utility copy"
```

---

### Task 2: Reduce decorative nesting and unsupported guidance

**Files:**
- Modify: `app/page.tsx`
- Modify: `components/sleep-calculator.tsx`
- Modify: `lib/sleep.ts`
- Modify: `lib/sleep.test.ts`

**Interfaces:**
- Consumes: `calculateWakeTimes`, `calculateBedtimes`, `formatSleepTime`, and `parseTimeInput` from `lib/sleep.ts`.
- Produces: the same `SleepOption[]` calculation results without a `recommended` field.

- [ ] **Step 1: Remove unsupported recommendation metadata**

Remove `recommended` from `SleepOption`, remove `isRecommendedCycle`, and return only calculation data:

```ts
export type SleepOption = {
  time: Date
  cycles: SleepCycle
  hours: number
}

return {
  time: shiftMinutes(referenceTime, direction * totalMinutes),
  cycles,
  hours: (cycles * CYCLE_MINUTES) / 60,
}
```

Remove `isRecommendedCycle` from the test imports and delete the
recommendation-only test. Do not replace it with a brittle object-shape test;
the existing calculation tests continue to protect the user-visible times,
durations, and cycle counts.

Run: `pnpm test -- lib/sleep.test.ts`

Expected: all tests pass.

- [ ] **Step 2: Simplify the calculator frame**

In `components/sleep-calculator.tsx`:

- Remove the decorative `Calculator` eyebrow and top-right alarm icon.
- Keep a single heading: `Choose a starting point`.
- Keep the outer calculator card, but remove the extra bordered card around the active control and action button.
- Preserve the tabs, labeled time input, primary button, result list, `role="status"`, and all 44px touch targets.
- Remove the `Recommended` badge branch from every result row.
- Keep the factual labels: formatted time, hours asleep, and cycle count.

Use this result-row structure:

```tsx
<div className="flex min-h-16 items-center justify-between gap-4 border-t border-border/70 py-3 first:border-t-0">
  <div>
    <p className="font-mono text-xl font-semibold tracking-tight tabular-nums">
      {formatSleepTime(result.time)}
    </p>
    <p className="text-xs text-muted-foreground">
      {result.hours} hours asleep
    </p>
  </div>
  <p className="font-mono text-xs text-muted-foreground">
    {result.cycles} cycles
  </p>
</div>
```

- [ ] **Step 3: Make the method note visually secondary**

In `app/page.tsx`, replace the rounded method card with a plain top-border note:

```tsx
<aside
  aria-labelledby="method-title"
  className="border-t border-border/70 pt-4"
>
```

Keep the existing factual method text. Do not add citations, health claims, accordions, or extra educational content in this pass.

- [ ] **Step 4: Verify behavior after simplification**

Run: `pnpm test && pnpm lint && pnpm typecheck`

Expected: all tests pass and both static checks exit 0.

- [ ] **Step 5: Commit the interface simplification**

```bash
git add app/page.tsx components/sleep-calculator.tsx lib/sleep.ts lib/sleep.test.ts
git commit -m "refactor: reduce calculator decoration"
```

---

### Task 3: Run restrained visual and release QA

**Files:**
- Modify only if QA reveals a regression in a file changed by Tasks 1–2.

**Interfaces:**
- Consumes: the completed page and calculator.
- Produces: a verified release candidate; no new runtime API.

- [ ] **Step 1: Check mobile layouts**

At 320px and 375px widths, verify:

- No horizontal page or tab overflow.
- All three tab labels remain readable.
- Time inputs and buttons remain at least 44px tall.
- Result rows do not collide or truncate.
- The page reads as one utility, not a stack of unrelated cards.

- [ ] **Step 2: Check interaction and accessibility**

Verify with keyboard and pointer input:

- All tabs can be reached and activated.
- Empty time input disables calculation.
- Results update correctly in all three modes.
- Focus indicators remain visible.
- Result updates are announced through the existing live region.
- Light, dark, and system themes remain usable.

- [ ] **Step 3: Apply the anti-slop review gate**

Reject the result if any of these appear:

- Generic slogan or unnecessary eyebrow copy.
- Repeated nested rounded cards.
- Decorative icon with no information or action.
- Gradient, glow, glass effect, or animation added without a functional reason.
- Unsupported `Recommended`, `Optimal`, or wellness claim.
- New section added only to make the page look longer.
- Copy that could belong to any generic wellness product.

- [ ] **Step 4: Run the release suite**

Run: `pnpm test && pnpm lint && pnpm typecheck && pnpm build && git diff --check`

Expected: every command exits 0. The known worktree-root and Node deprecation warnings may remain, but no new warning is introduced.

- [ ] **Step 5: Commit QA-only corrections if needed**

If QA required code changes:

```bash
git add app/page.tsx app/layout.tsx components/sleep-calculator.tsx lib/sleep.ts lib/sleep.test.ts
git commit -m "fix: polish utility layout"
```

If QA required no changes, do not create an empty commit.

## Explicitly Deferred

- Interactive timeline
- Copy and calendar actions
- Custom sleep latency or cycle count
- Saved schedules or local storage
- PWA installation
- Analytics or accounts
- Feature grids, testimonials, metrics, and ecosystem cross-promotion sections
