# miqal / sleep redesign

## Goal

Turn SleepCycle into a compact Miqal ecosystem utility. Make the calculator the product, remove generic marketing content, and keep every interaction local and immediate.

## Product scope

- Rename visible product identity to `miqal / sleep`.
- Make `/` the complete calculator experience.
- Redirect `/calculator` to `/` so existing links continue working.
- Keep three modes: sleep now, set bedtime, and set wake time.
- Keep calculations device-local. Add no accounts, persistence, tracking, alarm export, external API, or AI feature.

## Information architecture

The page contains four compact regions:

1. A sticky header with `/miqal / sleep`, portfolio access, and theme control.
2. A short introduction with a mono product label, direct heading, and one explanatory sentence.
3. The calculator workspace with mode selection, contextual input/action, and results.
4. A small methodology note covering the 90-minute estimate and assumed 15-minute sleep latency.

Remove feature cards, mobile-app promotion, repeated calls to action, large marketing sections, duplicated navigation, and long sales copy.

## Visual system

- Consume `@miqal/theme/theme.css` as the source of color, spacing-adjacent, radius, light/dark, and background treatments.
- Use the Miqal blue palette, ambient gradient, and dot grid.
- Use Inter for interface text and a mono font for product identity, labels, times, and compact metadata.
- Match portfolio and Subnify density: restrained maximum width near 48rem, thin borders, compact radii, minimal shadows, and concise typography.
- Keep layout responsive from narrow mobile screens through desktop.
- Use Lucide icons sparingly where they improve recognition.

## Interaction design

- Mode control exposes `Sleep now`, `Set bedtime`, and `Set wake time`.
- `Sleep now` needs no input. Other modes show one labeled native time input.
- One primary action performs each calculation.
- Switching modes clears results from the previous mode.
- Results render directly below the controls without loading UI.
- Show three options representing four, five, and six sleep cycles.
- Emphasize five- and six-cycle options as recommended while preserving the four-cycle option.
- Format displayed times using the browser locale rather than forcing US 12-hour output.
- Remove route transitions and staggered result animation. Retain fast CSS hover, focus, and active-state feedback.
- Respect reduced-motion preferences.

## Calculation model

- Treat one sleep cycle as 90 minutes.
- Add 15 minutes when calculating wake times from a bedtime or the current time.
- Subtract sleep duration plus 15 minutes when calculating bedtimes from a wake time.
- Keep calculation functions pure, typed, and separate from rendering.
- Handle date rollover across midnight through native `Date` arithmetic.

## Accessibility

- Give time inputs visible labels.
- Preserve keyboard-operable tabs, buttons, links, and theme control.
- Provide visible focus states through Miqal tokens.
- Maintain readable contrast in light and dark themes.
- Keep touch targets usable on mobile.
- Announce updated results through an appropriate live region without disruptive focus movement.

## Metadata and compatibility

- Set title to `miqal / sleep`.
- Use a short factual description of the sleep-cycle calculator.
- Preserve existing Next.js, React, TypeScript, Tailwind, and theme-provider structure where useful.
- Remove dependencies only when no remaining code imports them.

## Verification

- Unit tests cover wake-time calculation, bedtime calculation, four-to-six cycle ordering, 15-minute latency, midnight rollover, and recommended-cycle classification.
- Static checks cover TypeScript, lint, and production build.
- Manual review covers mobile layout, keyboard operation, both themes, mode switching, locale-aware time display, and the `/calculator` redirect.

## Success criteria

- User can reach useful output from the first viewport with one action.
- No artificial waiting, loading language, AI framing, or decorative transition delays remain.
- Page visually belongs beside portfolio and Subnify.
- Copy stays factual, compact, and non-repetitive.
- Existing calculator behavior remains available through the single-route experience.
