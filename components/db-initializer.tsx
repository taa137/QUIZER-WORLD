"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, Database, Check, X } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export default function DBInitializer() {
  const [dbStatus, setDbStatus] = useState<{
    profiles: boolean
    quizzes: boolean
    isReady: boolean
  } | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showCard, setShowCard] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [envVars, setEnvVars] = useState<{
    url: boolean
    anonKey: boolean
  }>({ url: false, anonKey: false })

  // Check environment variables
  useEffect(() => {
    // Check if environment variables are available on the client
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    setEnvVars({
      url: Boolean(url),
      anonKey: Boolean(anonKey),
    })

    if (!url || !anonKey) {
      setError("Supabase configuration is incomplete. Please check your environment variables.")
      setShowCard(true)
    }
  }, [])

  const checkDatabase = async () => {
    try {
      setError(null)

      // First check if environment variables are available
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        setError("Supabase configuration is incomplete. Please check your environment variables.")
        setShowCard(true)
        return
      }

      const response = await fetch("/api/check-db", {
        method: "GET",
        headers: {
          "Cache-Control": "no-cache",
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Server responded with ${response.status}`)
      }

      const data = await response.json()

      if (data.success) {
        setDbStatus(data.status)

        // Only show the card if the database is not ready
        if (!data.status.isReady) {
          setShowCard(true)
        }
      } else {
        setError(data.error || "Failed to check database status")
        setShowCard(true)
      }
    } catch (error) {
      console.error("Error checking database:", error)
      setError(error instanceof Error ? error.message : "Unknown error checking database")
      setShowCard(true)
    }
  }

  useEffect(() => {
    // Only run on client-side
    if (typeof window !== "undefined") {
      checkDatabase()
    }
  }, [])

  const initializeDatabase = async () => {
    // Check if environment variables are available
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      toast({
        title: "Environment Error",
        description: "Supabase configuration is incomplete. Please check your environment variables.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/init-db", {
        method: "GET",
        headers: {
          "Cache-Control": "no-cache",
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Server responded with ${response.status}`)
      }

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Database initialized successfully",
          description: "The database tables have been created.",
        })

        // Check database status again
        await checkDatabase()
      } else {
        setError(data.error || "Failed to initialize database")
        toast({
          title: "Database initialization failed",
          description: data.error || "Unknown error",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error initializing database:", error)
      const errorMessage = error instanceof Error ? error.message : "Unknown error"
      setError(errorMessage)
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const closeCard = () => {
    setShowCard(false)
  }

  if (!showCard) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-[calc(100vw-2rem)]">
      <Card className="w-full sm:w-80 shadow-lg">
        <CardHeader className="pb-2 flex flex-row justify-between items-start">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <Database className="h-5 w-5" />
              Database Setup
            </CardTitle>
            <CardDescription>Database tables need to be created</CardDescription>
          </div>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={closeCard}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="pb-2">
          {error ? (
            <Alert variant="destructive" className="p-2">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle className="text-sm">Database Error</AlertTitle>
              <AlertDescription className="text-xs">{error}</AlertDescription>
            </Alert>
          ) : dbStatus ? (
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                {dbStatus.profiles ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                )}
                <span>Profiles table: {dbStatus.profiles ? "Ready" : "Missing"}</span>
              </div>
              <div className="flex items-center gap-2">
                {dbStatus.quizzes ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                )}
                <span>Quizzes table: {dbStatus.quizzes ? "Ready" : "Missing"}</span>
              </div>
            </div>
          ) : (
            <Alert variant="destructive" className="p-2">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle className="text-sm">Database Error</AlertTitle>
              <AlertDescription className="text-xs">Could not check database status</AlertDescription>
            </Alert>
          )}

          {/* Show environment variable status */}
          {(!envVars.url || !envVars.anonKey) && (
            <div className="mt-2 text-xs text-red-500">
              <p>Missing environment variables:</p>
              <ul className="list-disc list-inside">
                {!envVars.url && <li>NEXT_PUBLIC_SUPABASE_URL</li>}
                {!envVars.anonKey && <li>NEXT_PUBLIC_SUPABASE_ANON_KEY</li>}
              </ul>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button
            onClick={initializeDatabase}
            disabled={isLoading || !envVars.url || !envVars.anonKey}
            className="w-full"
          >
            {isLoading ? "Initializing..." : "Initialize Database"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
