"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { AlertCircle, Check, Database, RefreshCw, Shield } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export default function DatabaseSetupPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [setupStatus, setSetupStatus] = useState<{
    success?: boolean
    message?: string
    error?: string
  } | null>(null)
  const [diagnostics, setDiagnostics] = useState<any>(null)
  const [isDiagnosticsLoading, setIsDiagnosticsLoading] = useState(false)

  const setupDatabase = async () => {
    setIsLoading(true)
    setSetupStatus(null)

    try {
      const response = await fetch("/api/setup-database", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })

      const data = await response.json()

      if (response.ok) {
        setSetupStatus({
          success: true,
          message: data.message || "Database setup completed successfully",
        })
        toast({
          title: "Success",
          description: "Database setup completed successfully",
        })
      } else {
        setSetupStatus({
          success: false,
          error: data.error || "Failed to set up database",
        })
        toast({
          title: "Error",
          description: data.error || "Failed to set up database",
          variant: "destructive",
        })
      }
    } catch (error) {
      setSetupStatus({
        success: false,
        error: error instanceof Error ? error.message : "An unknown error occurred",
      })
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const runDiagnostics = async () => {
    setIsDiagnosticsLoading(true)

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
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to run diagnostics",
        variant: "destructive",
      })
    } finally {
      setIsDiagnosticsLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Database Management</h1>
      <p className="text-muted-foreground mb-8">Set up and manage your QuizerWorld database</p>

      <Tabs defaultValue="setup">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="setup">Database Setup</TabsTrigger>
          <TabsTrigger value="diagnostics">Diagnostics</TabsTrigger>
        </TabsList>

        <TabsContent value="setup" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Database Setup
              </CardTitle>
              <CardDescription>Initialize your database with the required tables and security policies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Important</AlertTitle>
                <AlertDescription>
                  This will create all necessary tables for QuizerWorld if they don't exist. Existing tables will not be
                  modified.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <h3 className="text-lg font-medium">Tables to be created:</h3>
                <ul className="list-disc list-inside space-y-1 pl-4">
                  <li>profiles - User profiles and information</li>
                  <li>quizzes - Quiz metadata and information</li>
                  <li>questions - Questions for each quiz</li>
                  <li>quiz_results - User quiz results and scores</li>
                  <li>user_achievements - User achievements and badges</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-medium">Security:</h3>
                <p className="text-sm text-muted-foreground">
                  Row Level Security (RLS) policies will be set up to ensure data security.
                </p>
              </div>

              {setupStatus && (
                <Alert variant={setupStatus.success ? "default" : "destructive"}>
                  {setupStatus.success ? <Check className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                  <AlertTitle>{setupStatus.success ? "Success" : "Error"}</AlertTitle>
                  <AlertDescription>{setupStatus.success ? setupStatus.message : setupStatus.error}</AlertDescription>
                </Alert>
              )}
            </CardContent>
            <CardFooter>
              <Button onClick={setupDatabase} disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Setting up database...
                  </>
                ) : (
                  "Set Up Database"
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="diagnostics" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Database Diagnostics
              </CardTitle>
              <CardDescription>Check the status of your database connection and tables</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button onClick={runDiagnostics} disabled={isDiagnosticsLoading} variant="outline" className="w-full">
                {isDiagnosticsLoading ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Running diagnostics...
                  </>
                ) : (
                  "Run Diagnostics"
                )}
              </Button>

              {diagnostics && (
                <div className="space-y-6 mt-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Environment</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-muted p-2 rounded-md">
                        <p className="text-sm font-medium">Supabase URL:</p>
                        <p className="text-xs">
                          {diagnostics.environment.supabaseUrl.exists ? (
                            <span className="text-green-500 flex items-center gap-1">
                              <Check className="h-3 w-3" /> Set
                            </span>
                          ) : (
                            <span className="text-red-500">Missing</span>
                          )}
                        </p>
                      </div>
                      <div className="bg-muted p-2 rounded-md">
                        <p className="text-sm font-medium">Anon Key:</p>
                        <p className="text-xs">
                          {diagnostics.environment.supabaseAnonKey.exists ? (
                            <span className="text-green-500 flex items-center gap-1">
                              <Check className="h-3 w-3" /> Set
                            </span>
                          ) : (
                            <span className="text-red-500">Missing</span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-medium mb-2">Connection</h3>
                    <Alert
                      variant={
                        diagnostics.connection.status === "success"
                          ? "default"
                          : diagnostics.connection.status === "permission_denied"
                            ? "warning"
                            : "destructive"
                      }
                    >
                      {diagnostics.connection.status === "success" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <AlertCircle className="h-4 w-4" />
                      )}
                      <AlertTitle>
                        {diagnostics.connection.status === "success"
                          ? "Connected"
                          : diagnostics.connection.status === "permission_denied"
                            ? "Permission Denied"
                            : "Connection Failed"}
                      </AlertTitle>
                      <AlertDescription>
                        {diagnostics.connection.status === "success"
                          ? "Successfully connected to Supabase"
                          : diagnostics.connection.error}
                      </AlertDescription>
                    </Alert>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-medium mb-2">Tables</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {Object.entries(diagnostics.tables).map(([tableName, tableInfo]: [string, any]) => (
                        <div key={tableName} className="bg-muted p-2 rounded-md">
                          <p className="text-sm font-medium flex items-center justify-between">
                            {tableName}
                            {tableInfo.exists ? (
                              <span className="text-green-500 flex items-center gap-1">
                                <Check className="h-3 w-3" /> Exists
                              </span>
                            ) : (
                              <span className="text-red-500 flex items-center gap-1">
                                <AlertCircle className="h-3 w-3" /> Missing
                              </span>
                            )}
                          </p>
                          {tableInfo.error && <p className="text-xs text-red-500 mt-1">{tableInfo.error}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" asChild>
                <a href="/admin">Back to Admin</a>
              </Button>
              <Button asChild>
                <a href="/admin/database-setup">Refresh</a>
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
