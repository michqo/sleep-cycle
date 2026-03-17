import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Moon,
  Clock,
  Smartphone,
  ArrowRight,
  Sparkles,
  Zap,
  Target,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Moon className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold text-foreground">
              SleepCycle
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/calculator">
              <Button variant="secondary" size="sm" className="cursor-pointer">
                Open Calculator
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="mx-auto max-w-6xl px-4 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Science-backed sleep optimization
          </div>

          <h1 className="mb-6 text-4xl font-bold text-balance text-foreground md:text-6xl">
            Wake Up Feeling Refreshed Every Day
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-pretty text-muted-foreground">
            Calculate the perfect bedtime and wake-up time based on 90-minute
            sleep cycles. Stop waking up groggy and start each day energized.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/calculator">
              <Button size="lg" className="w-full gap-2 sm:w-auto">
                Start Calculating
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          <FeatureCard
            icon={<Clock className="h-6 w-6" />}
            title="Smart Cycle Calculation"
            description="Our algorithm calculates optimal sleep times based on 90-minute REM cycles for better rest quality."
          />
          <FeatureCard
            icon={<Zap className="h-6 w-6" />}
            title="Wake Up Energized"
            description="Time your wake-up to align with your lightest sleep phase, avoiding that groggy feeling."
          />
          <FeatureCard
            icon={<Target className="h-6 w-6" />}
            title="Personalized Goals"
            description="Choose 4-6 complete sleep cycles based on your lifestyle and sleep needs."
          />
        </div>

        {/* Mobile App Section */}
        <div className="mt-32 rounded-2xl border border-border bg-card p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm text-muted-foreground">
                <Smartphone className="h-4 w-4" />
                Coming Soon
              </div>
              <h2 className="mb-4 text-3xl font-bold text-balance text-foreground">
                Sleep Better with Our React Native App
              </h2>
              <p className="mb-6 text-pretty text-muted-foreground">
                Take your sleep optimization on the go. Our mobile app includes
                smart alarms, sleep tracking, and personalized recommendations
                to improve your sleep quality over time.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Smart alarm that wakes you at optimal times
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Sleep quality tracking and insights
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Cross-platform sync with web calculator
                </li>
              </ul>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="flex h-125 w-64 items-center justify-center rounded-[3rem] border-4 border-border bg-secondary">
                  <div className="p-6 text-center">
                    <Moon className="mx-auto mb-4 h-16 w-16 text-primary" />
                    <p className="text-lg font-semibold text-foreground">
                      SleepCycle
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      iOS & Android
                    </p>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/20">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            Ready to Transform Your Sleep?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
            Join those who wake up feeling refreshed and energized
            every morning.
          </p>
          <Link href="/calculator">
            <Button size="lg" className="gap-2">
              Try the Calculator Now
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex flex-col items-start md:items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <Moon className="h-5 w-5 text-primary" />
              <span className="font-medium text-foreground">SleepCycle</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Optimize your sleep with science-backed calculations.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
