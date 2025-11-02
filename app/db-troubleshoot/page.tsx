"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AlertCircle, Check, X, RefreshCw, Database, Shield, Table, Wrench, Info } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export default function DatabaseTroubleshoot() {
  const [diagnostics, setDiagnostics] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [setupLoading, setSetupLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDemoMode, setIsDemoMode] = useState(false)

  useEffect(() => {
    // Check if demo mode is enabled
    setIsDemoMode(process.env.NEXT_PUBLIC_DEMO_MODE === "true")
    runDiagnostics()
  }, [])

  const runDiagnostics = async () => {
    setLoading(true)
    setError(null)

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
      setDiagnostics(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
    }
  }

  const setupDatabase = async () => {
    setSetupLoading(true)

    try {
      const response = await fetch("/api/db-setup", {
        method: "POST",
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
          title: "Success",
          description: "Database setup completed successfully",
        })
        // Run diagnostics again to see the changes
        await runDiagnostics()
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to set up database",
          variant: "destructive",
        })
      }
    } catch (err) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Unknown error",
        variant: "destructive",
      })
    } finally {
      setSetupLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Database className="h-6 w-6" />
                Database Troubleshooter
              </CardTitle>
              <CardDescription>Comprehensive diagnostics and fixes for your Supabase database</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button onClick={runDiagnostics} disabled={loading} variant="outline" size="sm">
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Running...
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Run Diagnostics
                  </>
                )}
              </Button>
              {!isDemoMode && (
                <Button onClick={setupDatabase} disabled={setupLoading} size="sm">
                  {setupLoading ? (
                    <>
                      <Wrench className="h-4 w-4 mr-2 animate-spin" />
                      Setting Up...
                    </>
                  ) : (
                    <>
                      <Wrench className="h-4 w-4 mr-2" />
                      Fix All Issues
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isDemoMode && (
            <Alert className="mb-4 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <AlertTitle>Demo Mode Active</AlertTitle>
              <AlertDescription>
                You're running in demo mode. Database operations are simulated and no actual database connection is
                required.
              </AlertDescription>
            </Alert>
          )}

          {error ? (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : loading ? (
            <div className="flex items-center justify-center py-8">
              <RefreshCw className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2">Running diagnostics...</span>
            </div>
          ) : diagnostics ? (
            <Tabs defaultValue="summary">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="environment">Environment</TabsTrigger>
                <TabsTrigger value="tables">Tables</TabsTrigger>
              </TabsList>

              <TabsContent value="summary" className="py-4">
                <div className="space-y-4">
                  <Alert variant={diagnostics.connection.status === "success" ? "default" : "destructive"}>
                    {diagnostics.connection.status === "success" ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <AlertCircle className="h-4 w-4" />
                    )}
                    <AlertTitle>
                      {diagnostics.connection.status === "success"
                        ? "Database Connection Successful"
                        : "Database Connection Failed"}
                    </AlertTitle>
                    <AlertDescription>
                      {diagnostics.connection.status === "success"
                        ? "Your application is successfully connected to Supabase."
                        : diagnostics.connection.error || "Could not connect to your Supabase database."}
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="py-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Environment Variables
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="py-2">
                        <ul className="space-y-2">
                          <li className="flex items-center justify-between">
                            <span className="text-sm font-medium">Supabase URL:</span>
                            <span className="flex items-center">
                              {diagnostics.environment.supabaseUrl.exists ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <X className="h-4 w-4 text-red-500" />
                              )}
                            </span>
                          </li>
                          <li className="flex items-center justify-between">
                            <span className="text-sm font-medium">Anon Key:</span>
                            <span className="flex items-center">
                              {diagnostics.environment.supabaseAnonKey.exists ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <X className="h-4 w-4 text-red-500" />
                              )}
                            </span>
                          </li>
                          <li className="flex items-center justify-between">
                            <span className="text-sm font-medium">Service Role Key:</span>
                            <span className="flex items-center">
                              {diagnostics.environment.supabaseServiceKey.exists ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <X className="h-4 w-4 text-red-500" />
                              )}
                            </span>
                          </li>
                          <li className="flex items-center justify-between">
                            <span className="text-sm font-medium">Demo Mode:</span>
                            <span className="flex items-center">
                              {diagnostics.environment.demoMode ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <X className="h-4 w-4 text-red-500" />
                              )}
                            </span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="py-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Table className="h-4 w-4" />
                          Database Tables
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="py-2">
                        <ul className="space-y-2">
                          {Object.entries(diagnostics.tables).map(([table, info]: [string, any]) => (
                            <li key={table} className="flex items-center justify-between">
                              <span className="text-sm font-medium">{table}:</span>
                              <span className="flex items-center">
                                {info.exists ? (
                                  <Check className="h-4 w-4 text-green-500" />
                                ) : (
                                  <X className="h-4 w-4 text-red-500" />
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  {!isDemoMode && diagnostics.connection.status !== "success" && (
                    <div className="mt-4">
                      <h3 className="text-lg font-medium mb-2">Recommended Actions:</h3>
                      <ul className="list-disc list-inside space-y-1">
                        {!diagnostics.environment.supabaseUrl.exists && (
                          <li>Add the NEXT_PUBLIC_SUPABASE_URL environment variable</li>
                        )}
                        {!diagnostics.environment.supabaseAnonKey.exists && (
                          <li>Add the NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable</li>
                        )}
                        {!diagnostics.environment.supabaseServiceKey.exists && (
                          <li>Add the SUPABASE_SERVICE_ROLE_KEY environment variable</li>
                        )}
                        {diagnostics.connection.status === "service_key_only" && (
                          <li>Check your Row Level Security (RLS) policies</li>
                        )}
                        {diagnostics.connection.error?.includes("network") && (
                          <li>Check your network connection and firewall settings</li>
                        )}
                        {diagnostics.connection.error?.includes("auth") && (
                          <li>Verify your API keys are correct and not expired</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="environment" className="py-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Environment Variables</CardTitle>
                    <CardDescription>Details about your environment configuration</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-medium mb-2">Supabase URL:</h3>
                        <div className="bg-muted p-2 rounded-md">
                          <code>{diagnostics.environment.supabaseUrl.value}</code>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium mb-2">Supabase Anon Key:</h3>
                        <div className="bg-muted p-2 rounded-md">
                          <code>{diagnostics.environment.supabaseAnonKey.value}</code>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium mb-2">Supabase Service Key:</h3>
                        <div className="bg-muted p-2 rounded-md">
                          <code>{diagnostics.environment.supabaseServiceKey.value}</code>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium mb-2">Node Environment:</h3>
                        <div className="bg-muted p-2 rounded-md">
                          <code>{diagnostics.environment.nodeEnv}</code>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium mb-2">Vercel Environment:</h3>
                        <div className="bg-muted p-2 rounded-md">
                          <code>{diagnostics.environment.vercelEnv || "Not set"}</code>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium mb-2">Demo Mode:</h3>
                        <div className="bg-muted p-2 rounded-md">
                          <code>{diagnostics.environment.demoMode ? "Enabled" : "Disabled"}</code>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tables" className="py-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Database Tables</CardTitle>
                    <CardDescription>Status of required database tables</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {Object.entries(diagnostics.tables).map(([table, info]: [string, any]) => (
                        <AccordionItem key={table} value={table}>
                          <AccordionTrigger className="flex items-center">
                            <div className="flex items-center gap-2">
                              <span>{table}</span>
                              {info.exists ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <X className="h-4 w-4 text-red-500" />
                              )}
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            {info.error ? (
                              <Alert variant="destructive" className="mt-2">
                                <AlertCircle className="h-4 w-4" />
                                <AlertTitle>Error</AlertTitle>
                                <AlertDescription>{info.error}</AlertDescription>
                              </Alert>
                            ) : (
                              <p className="text-sm text-muted-foreground">Table exists and is accessible.</p>
                            )}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          ) : null}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" asChild>
            <a href="/" className="flex items-center gap-2">
              Back to Home
            </a>
          </Button>
          <Button asChild>
            <a
              href="https://supabase.com/docs/guides/database/connecting-to-postgres"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              Supabase Docs
            </a>
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
