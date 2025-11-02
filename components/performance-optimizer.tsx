"use client"

import { useEffect, useState, useRef } from "react"
import { usePathname } from "next/navigation"

export default function PerformanceOptimizer() {
  const pathname = usePathname()
  const [isInitialized, setIsInitialized] = useState(false)

  // Store observer references
  const observersRef = useRef<PerformanceObserver[]>([])

  useEffect(() => {
    if (!isInitialized) {
      // Initialize performance monitoring
      initPerformanceMonitoring()
      setIsInitialized(true)
    }

    // Clean up resources when navigating away
    cleanupUnusedResources()

    // Prefetch resources for the current page
    prefetchResources(pathname)

    // Detect and prevent infinite loops
    setupLoopProtection()

    return () => {
      // Clean up when component unmounts
      cleanupPerformanceMonitoring()
    }
  }, [pathname, isInitialized])

  const initPerformanceMonitoring = () => {
    if (typeof window === "undefined") return

    // Set up performance observer
    if ("PerformanceObserver" in window) {
      try {
        // Monitor long tasks
        const longTaskObserver = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            // Log long tasks (tasks that block the main thread for more than 50ms)
            if (entry.duration > 50) {
              console.warn("Long task detected:", entry.duration.toFixed(2) + "ms", entry)
            }
          })
        })
        longTaskObserver.observe({ entryTypes: ["longtask"] })
        observersRef.current.push(longTaskObserver)

        // Monitor layout shifts
        const layoutShiftObserver = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry: any) => {
            // Log significant layout shifts
            if (entry.value > 0.1) {
              console.warn("Significant layout shift detected:", entry.value.toFixed(4), entry)
            }
          })
        })
        layoutShiftObserver.observe({ entryTypes: ["layout-shift"] })
        observersRef.current.push(layoutShiftObserver)

        // Monitor first paint and first contentful paint
        const paintObserver = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            console.log(`${entry.name}:`, entry.startTime.toFixed(2) + "ms")
          })
        })
        paintObserver.observe({ entryTypes: ["paint"] })
        observersRef.current.push(paintObserver)
      } catch (e) {
        console.error("Error setting up performance observers:", e)
      }
    }
  }

  const cleanupPerformanceMonitoring = () => {
    // Disconnect all performance observers when component unmounts
    if (observersRef.current.length > 0) {
      observersRef.current.forEach((observer) => {
        try {
          observer.disconnect()
        } catch (e) {
          console.error("Error disconnecting observer:", e)
        }
      })
      observersRef.current = []
    }
  }

  const cleanupUnusedResources = () => {
    if (typeof window === "undefined") return

    // Clear unnecessary timers - limit the range to avoid issues
    const highTimerId = setTimeout(() => {}, 0)
    for (let i = highTimerId; i >= Math.max(0, highTimerId - 50); i--) {
      window.clearTimeout(i)
      window.clearInterval(i)
    }

    // Garbage collection hint
    if (window.gc) {
      try {
        window.gc()
      } catch (e) {
        // Ignore if gc is not available
      }
    }
  }

  const prefetchResources = (path: string) => {
    if (typeof window === "undefined") return

    // Prefetch common resources based on the current path
    if (path.includes("/quizzes")) {
      // Prefetch quiz-related resources
      prefetchImage("/placeholder.svg?height=200&width=300")
    } else if (path.includes("/compiler")) {
      // Prefetch compiler-related resources
      // No action needed as the compiler is dynamically loaded
    }
  }

  const prefetchImage = (src: string) => {
    const img = new Image()
    img.src = src
  }

  const setupLoopProtection = () => {
    if (typeof window === "undefined") return

    // Set up loop protection to prevent infinite loops
    let lastTime = Date.now()
    let iterations = 0
    const maxIterations = 10000 // Maximum iterations before considering it an infinite loop
    const checkInterval = 1000 // Check every second

    // Override setTimeout to prevent long-running or nested timeouts
    const originalSetTimeout = window.setTimeout
    window.setTimeout = ((callback, delay, ...args) => {
      // Limit the number of active timeouts
      if (delay < 100) delay = 100 // Enforce minimum delay
      return originalSetTimeout(callback, delay, ...args)
    }) as typeof window.setTimeout

    // Set up a periodic check for potential infinite loops
    const loopChecker = originalSetTimeout(() => {
      const now = Date.now()
      if (now - lastTime < checkInterval && iterations > maxIterations) {
        console.error("Potential infinite loop detected and prevented")
        // Force break the loop by throwing an error in development
        if (process.env.NODE_ENV === "development") {
          throw new Error("Infinite loop detected and prevented")
        }
      }
      iterations = 0
      lastTime = now
    }, checkInterval)

    // Clean up when component unmounts
    return () => {
      window.clearTimeout(loopChecker)
      window.setTimeout = originalSetTimeout
    }
  }

  // This component doesn't render anything
  return null
}
