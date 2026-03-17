import { Geist_Mono, Inter } from "next/font/google"
import type { Metadata } from 'next'

import "./globals.css"
import { LayoutTransition } from "@/components/layout-transition"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: 'SleepCycle - Optimize Your Sleep',
  description: 'Calculate the perfect bedtime and wake-up time based on 90-minute sleep cycles for optimal rest'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable)}
    >
      <body>
        <ThemeProvider>
          <LayoutTransition>{children}</LayoutTransition>
        </ThemeProvider>
      </body>
    </html>
  )
}
