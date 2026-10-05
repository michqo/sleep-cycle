# miqal / sleep

A small, local sleep cycle calculator in the Miqal collection. Uses the published
`@miqal/theme@0.2.0` foundation, with English/Slovak and light/dark/system themes.

Choose a wake-up time, bedtime, or sleep now, then press **Calculate**. Results
show four, five and six estimated 90-minute cycles. Changing the time or sleep
latency clears the old results; only the button calculates a new result.
Sleep-now captures device time when pressed and does not update in the background.

Optional time-to-fall-asleep and 12/24-hour settings live in a collapsed Options
disclosure and stay in the browser. No accounts, tracking, calendar export,
wind-down planner, or server-side schedules. Real cycles vary; the method links
to [NHLBI](https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep).

## Development

```sh
pnpm install
pnpm dev
```

Open `http://localhost:3000`. `/calculator` redirects to `/`.

## Verification

```sh
pnpm test
pnpm typecheck
pnpm lint
pnpm build
pnpm exec playwright install chromium # first setup only
pnpm test:e2e
```

Browser tests cover explicit submission, clearing changed results, all modes,
keyboard submission, frozen sleep-now results, settings, language/theme
persistence, blocked storage and 320–1440px layouts. They start a development
server on port 4030. Use `PLAYWRIGHT_BASE_URL` for an existing production preview.

The portfolio uses a real screenshot in `public/projects/sleep/planner-preview.png`
with English/Slovak captions. Update it when the interface changes.
