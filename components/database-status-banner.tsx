"use client"

import { useState, useEffect } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertCircle, Database } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export default function DatabaseStatusBanner() {
  const [dbStatus, setDbStatus] = useState<{
    success: boolean
    status?: {
      profiles: boolean
      quizzes: boolean
      isReady: boolean
    }
    error?: string
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [isDemoMode, setIsDemoMode] = useState(false)

  useEffect(() => {
    // Check if demo mode is enabled
    setIsDemoMode(process.env.NEXT_PUBLIC_DEMO_MODE === "true")

    // If in demo mode, we don't need to check the database
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      setLoading(false)
      return
    }

    checkDatabase()
  }, [])

  const checkDatabase = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/check-db", {
        method: "GET",
        headers: {
          "Cache-Control": "no-cache",
        },
      })

      const data = await response.json()
      setDbStatus(data)
    } catch (error) {
      console.error("Error checking database:", error)
      setDbStatus({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error checking database",
      })
    } finally {
      setLoading(false)
    }
  }

  const setupDatabase = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/db-setup", {
        method: "POST",
        headers: {
          "Cache-Control": "no-cache",
        },
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Success",
          description: "Database setup completed successfully",
        })
        // Check database status again
        await checkDatabase()
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to set up database",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  // Don't show anything if in demo mode, loading, or if database is ready
  if (isDemoMode || loading || (dbStatus?.success && dbStatus?.status?.isReady)) {
    return null
  }

  return (
    <div className="container mx-auto py-4">
      <Alert variant="warning" className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
        <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
        <AlertTitle>Database Issues Detected</AlertTitle>
        <AlertDescription className="flex flex-col gap-2">
          <p>{dbStatus?.error || "Your database is not properly set up. Some features may not work correctly."}</p>
          <div className="flex gap-2 mt-2">
            <Button size="sm" onClick={setupDatabase} disabled={loading}>
              <Database className="h-4 w-4 mr-1" />
              Fix Database
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a href="/db-troubleshoot" className="flex items-center gap-1">
                Advanced Troubleshooting
              </a>
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  )
}
