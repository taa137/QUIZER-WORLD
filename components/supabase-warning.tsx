"use client"

import { useEffect, useState } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

export default function SupabaseWarning() {
  const [showWarning, setShowWarning] = useState(false)

  useEffect(() => {
    // Only show warning on client-side
    if (typeof window !== "undefined") {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      setShowWarning(!supabaseUrl || !supabaseAnonKey)
    }
  }, [])

  if (!showWarning) return null

  return (
    <div className="container mx-auto py-4">
      <Alert variant="warning" className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
        <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
        <AlertTitle>Supabase Not Configured</AlertTitle>
        <AlertDescription className="flex flex-col gap-2">
          <p>
            Your Supabase environment variables are missing or incomplete. The application is running in demo mode with
            limited functionality.
          </p>
          <div className="flex gap-2 mt-2">
            <Button size="sm" variant="outline" asChild>
              <a href="/env-setup" className="flex items-center gap-1">
                Setup Environment
              </a>
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a href="/db-diagnostics" className="flex items-center gap-1">
                Run Diagnostics
              </a>
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  )
}
