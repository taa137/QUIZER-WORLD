"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, Check, Copy, ExternalLink } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export default function EnvSetupGuide() {
  const [supabaseUrl, setSupabaseUrl] = useState("")
  const [supabaseAnonKey, setSupabaseAnonKey] = useState(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0eWR4cHZlaWlwZmZuamVodXRhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDMxMzIxNzMsImV4cCI6MjA1ODcwODE3M30.iaNtME4pK55qpWzlNl_T02wSCqV9zTg98LQGIPyvgPc",
  )
  const [isConfigured, setIsConfigured] = useState(false)

  const extractProjectRef = (anonKey: string) => {
    try {
      // Decode the JWT token to extract the project reference
      const payload = JSON.parse(atob(anonKey.split(".")[1]))
      return payload.ref || ""
    } catch (error) {
      console.error("Error extracting project ref:", error)
      return ""
    }
  }

  const generateSupabaseUrl = () => {
    const projectRef = extractProjectRef(supabaseAnonKey)
    if (projectRef) {
      const url = `https://${projectRef}.supabase.co`
      setSupabaseUrl(url)
      return url
    }
    return ""
  }

  const saveEnvironmentVariables = async () => {
    try {
      // In a real app, this would save to .env.local or similar
      // For this demo, we'll just simulate it
      const url = supabaseUrl || generateSupabaseUrl()

      if (!url) {
        toast({
          title: "Error",
          description: "Could not generate Supabase URL. Please enter it manually.",
          variant: "destructive",
        })
        return
      }

      // In a real implementation, this would update the .env.local file
      // For now, we'll just show a success message
      toast({
        title: "Environment variables saved",
        description: "Please restart your application for changes to take effect.",
      })

      setIsConfigured(true)
    } catch (error) {
      toast({
        title: "Error saving environment variables",
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive",
      })
    }
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied to clipboard",
      description: `${label} has been copied to your clipboard.`,
    })
  }

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="text-xl">Supabase Environment Setup</CardTitle>
        <CardDescription>Configure your Supabase environment variables</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isConfigured ? (
          <Alert className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
            <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
            <AlertTitle>Environment Variables Configured</AlertTitle>
            <AlertDescription>
              Your Supabase environment variables have been configured. Please restart your application for changes to
              take effect.
            </AlertDescription>
          </Alert>
        ) : (
          <>
            <Alert className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
              <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <AlertTitle>Environment Variables Required</AlertTitle>
              <AlertDescription>
                Your application needs Supabase environment variables to connect to your database.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="supabase-url">NEXT_PUBLIC_SUPABASE_URL</Label>
                <div className="flex gap-2">
                  <Input
                    id="supabase-url"
                    value={supabaseUrl}
                    onChange={(e) => setSupabaseUrl(e.target.value)}
                    placeholder="https://your-project-ref.supabase.co"
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(supabaseUrl, "Supabase URL")}
                    disabled={!supabaseUrl}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your Supabase project URL. If you don't know it, click "Generate URL" below.
                </p>
                <Button variant="outline" size="sm" onClick={generateSupabaseUrl}>
                  Generate URL from Anon Key
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="supabase-anon-key">NEXT_PUBLIC_SUPABASE_ANON_KEY</Label>
                <div className="flex gap-2">
                  <Input
                    id="supabase-anon-key"
                    value={supabaseAnonKey}
                    onChange={(e) => setSupabaseAnonKey(e.target.value)}
                    placeholder="your-anon-key"
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(supabaseAnonKey, "Supabase Anon Key")}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your Supabase anonymous key (JWT token). This is already filled in based on your provided information.
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <h3 className="text-lg font-medium">How to set environment variables:</h3>
              <div className="space-y-2">
                <p className="text-sm">Option 1: Create a .env.local file in your project root with:</p>
                <div className="bg-muted p-2 rounded-md text-sm font-mono">
                  <div>NEXT_PUBLIC_SUPABASE_URL={supabaseUrl || "https://your-project-ref.supabase.co"}</div>
                  <div>
                    NEXT_PUBLIC_SUPABASE_ANON_KEY=
                    {supabaseAnonKey || "your-anon-key"}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    copyToClipboard(
                      `NEXT_PUBLIC_SUPABASE_URL=${supabaseUrl || "https://your-project-ref.supabase.co"}
NEXT_PUBLIC_SUPABASE_ANON_KEY=${supabaseAnonKey || "your-anon-key"}`,
                      "Environment variables",
                    )
                  }
                >
                  Copy to Clipboard
                </Button>
              </div>

              <div className="space-y-2 mt-4">
                <p className="text-sm">Option 2: Add to your Vercel project environment variables:</p>
                <Button variant="outline" size="sm" asChild>
                  <a
                    href="https://vercel.com/dashboard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1"
                  >
                    Go to Vercel Dashboard <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" asChild>
          <a href="/" className="flex items-center gap-1">
            Back to Home
          </a>
        </Button>
        {!isConfigured && <Button onClick={saveEnvironmentVariables}>Save Environment Variables</Button>}
      </CardFooter>
    </Card>
  )
}
