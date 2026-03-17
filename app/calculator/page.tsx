import Link from "next/link"
import { Moon, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SleepCalculator } from "@/components/sleep-calculator"
import { ThemeToggle } from "@/components/theme-toggle"

export default function CalculatorPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Moon className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold text-foreground">SleepCycle</span>
          </Link>
          <div className="flex gap-4 items-center">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Calculator */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Sleep Cycle Calculator
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Calculate the optimal times to sleep and wake up based on 90-minute sleep cycles.
          </p>
        </div>

        <SleepCalculator />

        {/* Info Section */}
        <div className="mt-16 rounded-xl bg-card border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">How It Works</h2>
          <div className="space-y-4 text-muted-foreground text-sm">
            <p>
              Sleep occurs in cycles of approximately 90 minutes. Each cycle includes light sleep, 
              deep sleep, and REM sleep phases. Waking up at the end of a complete cycle—during 
              light sleep—helps you feel more refreshed.
            </p>
            <p>
              Most adults need 4-6 complete sleep cycles (6-9 hours) per night. The calculator 
              also accounts for approximately 15 minutes of time to fall asleep.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 rounded-lg bg-secondary">
                <p className="text-2xl font-bold text-primary">90</p>
                <p className="text-xs">Minutes per cycle</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary">
                <p className="text-2xl font-bold text-primary">5-6</p>
                <p className="text-xs">Optimal cycles</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary">
                <p className="text-2xl font-bold text-primary">15</p>
                <p className="text-xs">Min to fall asleep</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
