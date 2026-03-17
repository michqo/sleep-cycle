"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, Sun, Moon, Bed, AlarmClock, Sparkles } from "lucide-react"

const CYCLE_DURATION = 90 // minutes
const TIME_TO_FALL_ASLEEP = 15 // minutes

const transition = {
  duration: 0.28,
  ease: [0.22, 1, 0.36, 1] as const,
}

const panelVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

const resultsContainerVariants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      ...transition,
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
  exit: { opacity: 0, y: -10 },
}

const resultItemVariants = {
  initial: { opacity: 0, y: 12, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition,
  },
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}

function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60000)
}

function subtractMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() - minutes * 60000)
}

function calculateWakeUpTimes(bedtime: Date): { time: Date; cycles: number; hours: number }[] {
  const results = []
  const fallAsleepTime = addMinutes(bedtime, TIME_TO_FALL_ASLEEP)
  
  for (let cycles = 4; cycles <= 6; cycles++) {
    const sleepDuration = cycles * CYCLE_DURATION
    const wakeTime = addMinutes(fallAsleepTime, sleepDuration)
    results.push({
      time: wakeTime,
      cycles,
      hours: sleepDuration / 60,
    })
  }
  
  return results
}

function calculateBedtimes(wakeTime: Date): { time: Date; cycles: number; hours: number }[] {
  const results = []
  
  for (let cycles = 6; cycles >= 4; cycles--) {
    const sleepDuration = cycles * CYCLE_DURATION + TIME_TO_FALL_ASLEEP
    const bedTime = subtractMinutes(wakeTime, sleepDuration)
    results.push({
      time: bedTime,
      cycles,
      hours: (cycles * CYCLE_DURATION) / 60,
    })
  }
  
  return results
}

function calculateSleepNow(): { time: Date; cycles: number; hours: number }[] {
  const now = new Date()
  return calculateWakeUpTimes(now)
}

export function SleepCalculator() {
  const [activeTab, setActiveTab] = useState("sleep-now")
  const [bedtimeInput, setBedtimeInput] = useState("22:00")
  const [wakeTimeInput, setWakeTimeInput] = useState("07:00")
  const [results, setResults] = useState<{ time: Date; cycles: number; hours: number }[] | null>(null)
  const [resultType, setResultType] = useState<"wake" | "bed">("wake")

  const handleSleepNow = () => {
    setResults(calculateSleepNow())
    setResultType("wake")
  }

  const handleCalculateFromBedtime = () => {
    const [hours, minutes] = bedtimeInput.split(":").map(Number)
    const bedtime = new Date()
    bedtime.setHours(hours, minutes, 0, 0)
    setResults(calculateWakeUpTimes(bedtime))
    setResultType("wake")
  }

  const handleCalculateFromWakeTime = () => {
    const [hours, minutes] = wakeTimeInput.split(":").map(Number)
    const wakeTime = new Date()
    wakeTime.setHours(hours, minutes, 0, 0)
    // If wake time is before current time, assume next day
    if (wakeTime < new Date()) {
      wakeTime.setDate(wakeTime.getDate() + 1)
    }
    setResults(calculateBedtimes(wakeTime))
    setResultType("bed")
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-foreground flex items-center justify-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          Calculate Your Sleep
        </CardTitle>
        <CardDescription>
          Choose how you want to calculate your optimal sleep times
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="sleep-now" className="gap-2 text-xs sm:text-sm">
              <Bed className="h-4 w-4 hidden sm:block" />
              Sleep Now
            </TabsTrigger>
            <TabsTrigger value="bedtime" className="gap-2 text-xs sm:text-sm">
              <Moon className="h-4 w-4 hidden sm:block" />
              Set Bedtime
            </TabsTrigger>
            <TabsTrigger value="wake-time" className="gap-2 text-xs sm:text-sm">
              <Sun className="h-4 w-4 hidden sm:block" />
              Set Wake Time
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sleep-now" className="space-y-6">
            <motion.div
              variants={panelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={transition}
              className="rounded-lg bg-secondary px-4 py-8 text-center"
            >
              <Bed className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Going to Sleep Now?
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                {"We'll calculate the best times for you to wake up"}
              </p>
              <Button onClick={handleSleepNow} className="gap-2">
                <AlarmClock className="h-4 w-4" />
                Calculate Wake Times
              </Button>
            </motion.div>
          </TabsContent>

          <TabsContent value="bedtime" className="space-y-6">
            <motion.div
              variants={panelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={transition}
              className="rounded-lg bg-secondary px-4 py-8 text-center"
            >
              <Moon className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                When Do You Want to Sleep?
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                {"Set your preferred bedtime and we'll find the optimal wake times"}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <input
                  type="time"
                  value={bedtimeInput}
                  onChange={(e) => setBedtimeInput(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-background border border-border text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button onClick={handleCalculateFromBedtime} className="gap-2">
                  <AlarmClock className="h-4 w-4" />
                  Calculate Wake Times
                </Button>
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="wake-time" className="space-y-6">
            <motion.div
              variants={panelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={transition}
              className="rounded-lg bg-secondary px-4 py-8 text-center"
            >
              <Sun className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                When Do You Need to Wake Up?
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                {"Set your wake-up time and we'll calculate when to go to bed"}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <input
                  type="time"
                  value={wakeTimeInput}
                  onChange={(e) => setWakeTimeInput(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-background border border-border text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button onClick={handleCalculateFromWakeTime} className="gap-2">
                  <Bed className="h-4 w-4" />
                  Calculate Bedtimes
                </Button>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* Results */}
        <AnimatePresence mode="wait">
          {results && (
            <motion.div
              key={`${resultType}-${results[0]?.time.getTime() ?? "none"}`}
              className="mt-8"
              variants={resultsContainerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <motion.div className="mb-4 flex items-center gap-2" variants={resultItemVariants}>
                <Sparkles className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">
                  {resultType === "wake" ? "Optimal Wake-Up Times" : "Optimal Bedtimes"}
                </h3>
              </motion.div>
              <motion.div className="grid gap-3" variants={resultsContainerVariants}>
                {results.map((result, index) => (
                  <motion.div
                    key={index}
                    variants={resultItemVariants}
                    className={`flex items-center justify-between rounded-lg border p-4 transition-colors ${
                      result.cycles === 5 || result.cycles === 6
                        ? "bg-primary/10 border-primary/30"
                        : "bg-secondary border-border"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                        {resultType === "wake" ? (
                          <Sun className="h-5 w-5 text-primary" />
                        ) : (
                          <Moon className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div>
                        <p className="text-xl font-bold text-foreground">
                          {formatTime(result.time)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {result.hours} hours of sleep
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">
                        {result.cycles} cycles
                      </p>
                      {(result.cycles === 5 || result.cycles === 6) && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">
                          Recommended
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              <motion.p className="text-xs text-muted-foreground mt-4 text-center" variants={resultItemVariants}>
                Times include 15 minutes to fall asleep. 5-6 cycles (7.5-9 hours) is optimal for most adults.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}
