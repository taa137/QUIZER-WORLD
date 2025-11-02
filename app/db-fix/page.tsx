"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, Check, Database, RefreshCw, Shield, Wrench } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export default function DatabaseFix() {
  const [loading, setLoading] = useState<Record<string, boolean>>({})
  const [testUrl, setTestUrl] = useState("")
  const [testKey, setTestKey] = useState("")
  const [testResult, setTestResult] = useState<{ success: boolean; error: string | null } | null>(null)

  const runAction = async (action: string) => {
    setLoading({ ...loading, [action]: true })

    try {
      const response = await fetch("/api/fix-database", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action }),
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Success",
          description: data.message || `Action "${action}" completed successfully`,
        })
      } else {
        toast({
          title: "Error",
          description: data.error || "An unknown error occurred",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive",
      })
    } finally {
      setLoading({ ...loading, [action]: false })
    }
  }

  const testConnection = async () => {
    if (!testUrl || !testKey) {
      toast({
        title: "Error",
        description: "URL and key are required",
        variant: "destructive",
      })
      return
    }

    setLoading({ ...loading, test: true })
    setTestResult(null)

    try {
      const response = await fetch("/api/fix-database", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "test_connection",
          url: testUrl,
          key: testKey,
        }),
      })

      const data = await response.json()
      setTestResult(data)

      if (data.success) {
        toast({
          title: "Connection Successful",
          description: "Successfully connected to Supabase with the provided credentials",
        })
      } else {
        toast({
          title: "Connection Failed",
          description: data.error || "Failed to connect to Supabase",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive",
      })
    } finally {
      setLoading({ ...loading, test: false })
    }
  }

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Wrench className="h-6 w-6" />
            Database Fix Tools
          </CardTitle>
          <CardDescription>Tools to fix common database issues</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="tables">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="tables">Create Tables</TabsTrigger>
              <TabsTrigger value="rls">Fix RLS Policies</TabsTrigger>
              <TabsTrigger value="test">Test Connection</TabsTrigger>
            </TabsList>

            <TabsContent value="tables" className="py-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Database className="h-5 w-5" />
                    Create Database Tables
                  </CardTitle>
                  <CardDescription>Create the required database tables if they don't exist</CardDescription>
                </CardHeader>
                <CardContent>
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Important</AlertTitle>
                    <AlertDescription>
                      This action will create the following tables if they don't exist:
                      <ul className="list-disc list-inside mt-2">
                        <li>profiles</li>
                        <li>quizzes</li>
                      </ul>
                      Existing tables will not be modified.
                    </AlertDescription>
                  </Alert>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => runAction("create_tables")}
                    disabled={loading.create_tables}
                    className="w-full"
                  >
                    {loading.create_tables ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Creating Tables...
                      </>
                    ) : (
                      "Create Tables"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="rls" className="py-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Fix RLS Policies
                  </CardTitle>
                  <CardDescription>Add or fix Row Level Security policies for your tables</CardDescription>
                </CardHeader>
                <CardContent>
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Important</AlertTitle>
                    <AlertDescription>
                      This action will add or update RLS policies for your tables. This is useful if you're experiencing
                      permission issues when accessing your data.
                      <ul className="list-disc list-inside mt-2">
                        <li>Enables RLS on tables</li>
                        <li>Adds appropriate read/write policies</li>
                        <li>Fixes common permission issues</li>
                      </ul>
                    </AlertDescription>
                  </Alert>
                </CardContent>
                <CardFooter>
                  <Button onClick={() => runAction("fix_rls")} disabled={loading.fix_rls} className="w-full">
                    {loading.fix_rls ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Fixing RLS Policies...
                      </>
                    ) : (
                      "Fix RLS Policies"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="test" className="py-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <RefreshCw className="h-5 w-5" />
                    Test Connection
                  </CardTitle>
                  <CardDescription>Test your Supabase connection with custom credentials</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="supabase-url">Supabase URL</Label>
                      <Input
                        id="supabase-url"
                        placeholder="https://your-project.supabase.co"
                        value={testUrl}
                        onChange={(e) => setTestUrl(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supabase-key">Supabase Key</Label>
                      <Input
                        id="supabase-key"
                        placeholder="your-supabase-key"
                        value={testKey}
                        onChange={(e) => setTestKey(e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">
                        You can use either the anon key or service role key
                      </p>
                    </div>

                    {testResult && (
                      <Alert variant={testResult.success ? "default" : "destructive"}>
                        {testResult.success ? <Check className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                        <AlertTitle>{testResult.success ? "Connection Successful" : "Connection Failed"}</AlertTitle>
                        {!testResult.success && testResult.error && (
                          <AlertDescription>{testResult.error}</AlertDescription>
                        )}
                      </Alert>
                    )}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={testConnection} disabled={loading.test} className="w-full">
                    {loading.test ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Testing Connection...
                      </>
                    ) : (
                      "Test Connection"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" asChild>
            <a href="/db-diagnostics">Run Diagnostics</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/">Back to Home</a>
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
