"use client"

import { useEffect, useState } from "react"
import { AlertCircle, X } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function DemoModeIndicator() {
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [reason, setReason] = useState("")

  useEffect(() => {
    // Browser-safe check for demo mode
    const checkDemoMode = () => {
      const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true"
      const vercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV
      const hostname = window.location.hostname

      if (demoMode) {
        setReason("NEXT_PUBLIC_DEMO_MODE is enabled")
        return true
      }

      if (vercelEnv === "preview") {
        setReason("Running in Vercel preview environment")
        return true
      }

      if (hostname === "localhost") {
        setReason("Running on localhost")
        return true
      }

      if (hostname.includes("vercel.app")) {
        setReason("Running on Vercel deployment")
        return true
      }

      if (hostname.includes("netlify.app")) {
        setReason("Running on Netlify deployment")
        return true
      }

      return false
    }

    setIsDemoMode(checkDemoMode())
  }, [])

  if (!isDemoMode || !isVisible) {
    return null
  }

  return (
    <div className="container mx-auto px-4 md:px-6 mt-4">
      <Alert className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
        <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
        <AlertTitle className="flex items-center justify-between">
          Demo Mode Active
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
            className="h-auto p-1 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/20"
          >
            <X className="h-4 w-4" />
          </Button>
        </AlertTitle>
        <AlertDescription>
          <div className="space-y-2">
            <p>You're running in demo mode. Database operations are simulated and no real data is being stored.</p>
            <p className="text-xs opacity-75">Reason: {reason}</p>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  )
}
