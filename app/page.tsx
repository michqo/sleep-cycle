import Link from "next/link"
import { ArrowUpRight, MoonStar } from "lucide-react"

import { SleepCalculator } from "@/components/sleep-calculator"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-sm font-mono text-sm font-medium tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="text-primary">/</span>miqal / sleep
          </Link>

          <div className="flex items-center gap-2">
            <a
              href="https://miqal.xyz"
              className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Portfolio
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6 sm:py-10">
        <section aria-labelledby="page-title" className="max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.16em] text-primary uppercase">
            <MoonStar aria-hidden="true" className="size-3.5" />
            Local sleep utility
          </div>
          <h1
            id="page-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Plan sleep around complete cycles.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Find practical bedtimes or wake times using a simple 90-minute
            cycle estimate—all calculated on this device.
          </p>
        </section>

        <SleepCalculator />

        <aside
          aria-labelledby="method-title"
          className="rounded-lg border border-border/70 bg-background/60 px-4 py-3"
        >
          <h2
            id="method-title"
            className="font-mono text-[0.6875rem] tracking-[0.14em] text-foreground uppercase"
          >
            Method
          </h2>
          <p className="mt-1.5 text-xs leading-5 text-muted-foreground sm:text-sm">
            Results estimate 90 minutes per sleep cycle and include an assumed
            15 minutes to fall asleep. Individual sleep patterns vary.
          </p>
        </aside>
      </main>
    </div>
  )
}
