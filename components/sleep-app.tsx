"use client"

import { useEffect } from "react"
import Link from "next/link"
import { ArrowUpRight, Github } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { SleepCalculator } from "@/components/sleep-calculator"
import { usePreferences } from "@/lib/preferences"
import { copy } from "@/lib/copy"

export function SleepApp() {
  const [preferences, update] = usePreferences()
  const t = copy[preferences.language]
  useEffect(() => {
    document.documentElement.lang = preferences.language
  }, [preferences.language])

  return (
    <div className="flex min-h-svh flex-col">
      <a href="#planner" className="skip-link">
        {t.skip}
      </a>
      <header className="border-b border-border">
        <div className="mx-auto flex min-h-18 max-w-3xl items-center justify-between gap-2 px-5 sm:px-8">
          <Link
            href="/"
            aria-label="miqal / sleep"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm font-mono text-sm tracking-tight"
          >
            <span className="text-primary">/miqal</span>
            <span className="text-muted-foreground">/</span>
            <span>sleep</span>
          </Link>
          <nav
            aria-label={t.portfolio}
            className="flex items-center gap-1 sm:gap-3"
          >
            <a
              href={`https://miqal.xyz/${preferences.language}`}
              aria-label={t.portfolio}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-sm text-xs text-muted-foreground hover:text-primary sm:px-2 sm:text-sm"
            >
              <span className="hidden sm:inline">{t.portfolio}</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
            <span className="h-4 border-l border-border" aria-hidden="true" />
            <button
              onClick={() =>
                update({
                  language: preferences.language === "en" ? "sk" : "en",
                })
              }
              aria-label={t.language}
              className="min-h-11 min-w-11 cursor-pointer rounded-md font-mono text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {preferences.language.toUpperCase()}
            </button>
            <ThemeToggle language={preferences.language} />
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-5 pt-10 pb-10 sm:px-8 sm:pt-10">
        <section className="mb-6" aria-labelledby="page-title">
          <h1
            id="page-title"
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            {t.title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {t.intro}
          </p>
        </section>
        <SleepCalculator />
        <aside className="mt-5 text-xs leading-6 text-muted-foreground">
          <p>{t.methodText}</p>
          <a
            href="https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1 rounded-sm text-primary hover:underline"
          >
            {t.source}
            <ArrowUpRight aria-hidden="true" className="size-3" />
          </a>
        </aside>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-4 px-5 py-4 text-xs text-muted-foreground sm:px-8">
          <a
            href={`https://miqal.xyz/${preferences.language}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-sm hover:text-primary"
          >
            <span className="font-mono text-primary">/</span>
            {t.footer}
          </a>
          <a
            href="https://github.com/michqo/sleep-cycle"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-sm hover:text-foreground"
          >
            <Github aria-hidden="true" className="size-3.5" />
            {t.github}
          </a>
        </div>
      </footer>
    </div>
  )
}
