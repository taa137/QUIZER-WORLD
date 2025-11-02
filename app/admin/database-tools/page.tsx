"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Database, Check, X, RefreshCw, Play, Info } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export default function DatabaseTools() {
  const [dbStatus, setDbStatus] = useState<{
    connected: boolean
    tables: Record<string, boolean>
    isReady: boolean
  } | null>(null)

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [customSQL, setCustomSQL] = useState("")
  const [sqlResult, setSqlResult] = useState<any>(null)
  const [sqlError, setSqlError] = useState<string | null>(null)
  const [envVars, setEnvVars] = useState<{
    url: boolean
    anonKey: boolean
    serviceKey: boolean
  }>({ url: false, anonKey: false, serviceKey: false })

  // Check environment variables
  useEffect(() => {
    const checkEnvVars = async () => {
      try {
        const response = await fetch("/api/check-env")
        const data = await response.json()

        setEnvVars({
          url: data.hasUrl,
          anonKey: data.hasAnonKey,
          serviceKey: data.hasServiceKey,
        })
      } catch (error) {
        console.error("Error checking environment variables:", error)
      }
    }

    checkEnvVars()
  }, [])

  // Check database status
  const checkDatabase = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/check-db", {
        method: "GET",
        headers: { "Cache-Control": "no-cache" },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Server responded with ${response.status}`)
      }

      const data = await response.json()
      setDbStatus(data.status)

      if (data.success) {
        toast({
          title: "Database check complete",
          description: data.status.isReady ? "All required tables exist" : "Some tables are missing",
        })
      } else {
        setError(data.error || "Failed to check database status")
        toast({
          title: "Database check failed",
          description: data.error || "Unknown error",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error checking database:", error)
      setError(error instanceof Error ? error.message : "Unknown error checking database")
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Initialize database
  const initializeDatabase = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/init-db", {
        method: "GET",
        headers: { "Cache-Control": "no-cache" },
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

  // Execute custom SQL
  const executeSQL = async () => {
    if (!customSQL.trim()) {
      toast({
        title: "SQL Required",
        description: "Please enter SQL to execute",
        variant: "destructive",
      })
      return
    }

    setSqlResult(null)
    setSqlError(null)
    setIsLoading(true)

    try {
      const response = await fetch("/api/execute-sql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sql: customSQL }),
      })

      const data = await response.json()

      if (data.success) {
        setSqlResult(data.result)
        toast({
          title: "SQL executed successfully",
          description: "The query has been executed.",
        })
      } else {
        setSqlError(data.error)
        toast({
          title: "SQL execution failed",
          description: data.error || "Unknown error",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error executing SQL:", error)
      setSqlError(error instanceof Error ? error.message : "Unknown error")
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Reset database
  const resetDatabase = async () => {
    if (!confirm("Are you sure you want to reset the database? This will delete all data.")) {
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/reset-db", {
        method: "POST",
        headers: { "Cache-Control": "no-cache" },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Server responded with ${response.status}`)
      }

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Database reset successfully",
          description: "All tables have been dropped and recreated.",
        })

        // Check database status again
        await checkDatabase()
      } else {
        setError(data.error || "Failed to reset database")
        toast({
          title: "Database reset failed",
          description: data.error || "Unknown error",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error resetting database:", error)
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

  useEffect(() => {
    checkDatabase()
  }, [])

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Database Management Tools</h1>

      <div className="grid gap-6">
        {/* Environment Variables Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Environment Variables
            </CardTitle>
            <CardDescription>Check if your Supabase environment variables are properly configured</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span>NEXT_PUBLIC_SUPABASE_URL</span>
                {envVars.url ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Check className="h-3 w-3 mr-1" /> Configured
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                    <X className="h-3 w-3 mr-1" /> Missing
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span>NEXT_PUBLIC_SUPABASE_ANON_KEY</span>
                {envVars.anonKey ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Check className="h-3 w-3 mr-1" /> Configured
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                    <X className="h-3 w-3 mr-1" /> Missing
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span>SUPABASE_SERVICE_ROLE_KEY</span>
                {envVars.serviceKey ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Check className="h-3 w-3 mr-1" /> Configured
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                    <Info className="h-3 w-3 mr-1" /> Optional
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Database Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Database Status
            </CardTitle>
            <CardDescription>Check the status of your Supabase database and tables</CardDescription>
          </CardHeader>
          <CardContent>
            {error ? (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Database Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : dbStatus ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  {dbStatus.connected ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Connected</Badge>
                  ) : (
                    <Badge variant="destructive">Disconnected</Badge>
                  )}

                  {dbStatus.isReady ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Tables Ready</Badge>
                  ) : (
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                      Tables Missing
                    </Badge>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Table Status:</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {dbStatus.tables &&
                      Object.entries(dbStatus.tables).map(([table, exists]) => (
                        <div key={table} className="flex items-center gap-2">
                          {exists ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : (
                            <X className="h-4 w-4 text-red-500" />
                          )}
                          <span>{table}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-20">
                <RefreshCw className="h-5 w-5 animate-spin text-muted-foreground" />
                <span className="ml-2 text-muted-foreground">Checking database status...</span>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button onClick={checkDatabase} disabled={isLoading}>
              {isLoading ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> Checking...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 mr-2" /> Check Status
                </>
              )}
            </Button>

            <Button onClick={initializeDatabase} disabled={isLoading || (dbStatus && dbStatus.isReady)}>
              {isLoading ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> Initializing...
                </>
              ) : (
                <>
                  <Database className="h-4 w-4 mr-2" /> Initialize Database
                </>
              )}
            </Button>
          </CardFooter>
        </Card>

        {/* Database Tools */}
        <Tabs defaultValue="sql">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="sql">Execute SQL</TabsTrigger>
            <TabsTrigger value="reset">Reset Database</TabsTrigger>
          </TabsList>

          <TabsContent value="sql" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Execute Custom SQL</CardTitle>
                <CardDescription>Run custom SQL queries against your Supabase database</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={customSQL}
                  onChange={(e) => setCustomSQL(e.target.value)}
                  placeholder="Enter SQL query here..."
                  className="font-mono h-32 mb-4"
                />

                {sqlError && (
                  <Alert variant="destructive" className="mb-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>SQL Error</AlertTitle>
                    <AlertDescription>{sqlError}</AlertDescription>
                  </Alert>
                )}

                {sqlResult && (
                  <div className="mt-4">
                    <h3 className="text-sm font-medium mb-2">Result:</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-auto max-h-60 text-xs">
                      {JSON.stringify(sqlResult, null, 2)}
                    </pre>
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button onClick={executeSQL} disabled={isLoading || !customSQL.trim()}>
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> Executing...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" /> Execute SQL
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="reset" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Reset Database</CardTitle>
                <CardDescription>Drop and recreate all tables in your Supabase database</CardDescription>
              </CardHeader>
              <CardContent>
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Warning</AlertTitle>
                  <AlertDescription>
                    This will delete all data in your database and recreate the tables from scratch. This action cannot
                    be undone.
                  </AlertDescription>
                </Alert>
              </CardContent>
              <CardFooter>
                <Button variant="destructive" onClick={resetDatabase} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> Resetting...
                    </>
                  ) : (
                    <>
                      <Database className="h-4 w-4 mr-2" /> Reset Database
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
