import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Learn Programming | Beginner's Guide",
  description: "A comprehensive guide to help beginners start their programming journey in multiple languages.",
}

export default function LearnProgrammingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <main>{children}</main>
}
