import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"

import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Sleep cycle calculator — miqal",
  description:
    "Estimate bedtimes and wake-up times with a simple, local sleep cycle calculator by miqal.",
  metadataBase: new URL("https://www.sleep.miqal.xyz"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Sleep cycle calculator — miqal",
    description:
      "Choose a time and calculate bedtimes or wake-up times using estimated sleep cycles.",
    url: "/",
    siteName: "miqal / sleep",
    type: "website",
  },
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
