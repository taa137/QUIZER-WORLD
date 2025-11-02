"use client"

import { useEffect, useState } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Check, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function DatabaseStatus() {
  const [status, setStatus] = useState<"loading" | "connected" | "error">("loading")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const checkDatabase = async () => {
      try {
        const response = await fetch("/api/db-diagnostics", {
          method: "GET",
          headers: {
            "Cache-Control": "no-cache",
          },
        })

        if (!response.ok) {
          throw new Error(`Server responded with ${response.status}`)
        }

        const data = await response.json()

        if (data.connection.status === "success") {
          setStatus("connected")
        } else {
          setStatus("error")
          setError(data.connection.error || "Could not connect to database")
        }
      } catch (err) {
        setStatus("error")
        setError(err instanceof Error ? err.message : "Failed to check database status")
      }
    }

    checkDatabase()
  }, [])

  if (status === "loading") {
    return null
  }

  if (status === "connected") {
    return (
      <Alert className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800 mb-6">
        <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
        <AlertTitle>Database Connected</AlertTitle>
        <AlertDescription>Your Supabase database is connected and working properly.</AlertDescription>
      </Alert>
    )
  }

  return (
    <Alert variant="destructive" className="mb-6">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Database Error</AlertTitle>
      <AlertDescription className="flex flex-col gap-2">
        <p>{error}</p>
        <Button size="sm" asChild className="w-fit">
          <Link href="/admin/database-setup">Fix Database</Link>
        </Button>
      </AlertDescription>
    </Alert>
  )
}
