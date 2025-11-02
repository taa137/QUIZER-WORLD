import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import PerformanceOptimizer from "@/components/performance-optimizer"
import SupabaseWarning from "@/components/supabase-warning"
import DatabaseStatusBanner from "@/components/database-status-banner"
import DemoModeIndicator from "@/components/demo-mode-indicator"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "QuizerWorld - Interactive Programming Learning Platform",
  description: "Learn programming through interactive quizzes, live coding, and guided projects",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <DemoModeIndicator />
          <SupabaseWarning />
          <DatabaseStatusBanner />
          <PerformanceOptimizer />
          <main>{children}</main>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
