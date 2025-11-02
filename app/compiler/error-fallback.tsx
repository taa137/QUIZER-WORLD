"use client"

import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

interface CompilerErrorFallbackProps {
  error: Error | null
  resetErrorBoundary: () => void
}

export default function CompilerErrorFallback({ error, resetErrorBoundary }: CompilerErrorFallbackProps) {
  return (
    <div className="container mx-auto py-8">
      <div className="max-w-2xl mx-auto bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
          <h2 className="text-xl font-bold text-red-800 dark:text-red-300">Code Editor Error</h2>
        </div>

        <div className="mb-6">
          <p className="text-red-700 dark:text-red-400 mb-2">
            There was a problem loading the code editor. This might be due to:
          </p>
          <ul className="list-disc list-inside text-red-700 dark:text-red-400 space-y-1 ml-4">
            <li>Network connectivity issues</li>
            <li>Browser compatibility problems</li>
            <li>Resource loading failures</li>
          </ul>

          <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/40 rounded border border-red-200 dark:border-red-800 font-mono text-sm">
            {error?.message || "Unknown error occurred while loading the editor"}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={resetErrorBoundary} className="bg-red-600 hover:bg-red-700">
            Try Again
          </Button>
          <Button
            variant="outline"
            onClick={() => (window.location.href = "/")}
            className="border-red-300 dark:border-red-700 text-red-700 dark:text-red-400"
          >
            Return to Home
          </Button>
        </div>
      </div>
    </div>
  )
}
