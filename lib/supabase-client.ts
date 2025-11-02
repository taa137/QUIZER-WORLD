import { getSupabaseClient } from "./supabase-singleton"

// Flag to force demo mode regardless of environment
export const FORCE_DEMO_MODE = false

// Check if we're in a development or preview environment
export const isDevOrPreview = () => {
  if (typeof window === "undefined") {
    // Server-side check
    return process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview" || FORCE_DEMO_MODE
  }

  // Client-side check
  const hostname = window.location.hostname
  return (
    hostname === "localhost" ||
    hostname.includes("127.0.0.1") ||
    hostname.includes("vercel.app") ||
    hostname.includes("netlify.app") ||
    FORCE_DEMO_MODE
  )
}

// Get the Supabase client (using singleton)
export const getSupabase = getSupabaseClient

// Alias for backward compatibility
// Shouldn't redeclare 'getSupabaseClient'. Consider to delete it or rename it. at loc [817, 834]
// export const getSupabaseClient = getSupabase // Removed to fix the redeclaration error

// Check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
}

// Helper function to handle Supabase errors consistently
export const handleSupabaseError = (error: any) => {
  console.error("Supabase error:", error)
  return {
    message: error?.message || "An unknown error occurred",
    status: error?.status || 500,
    code: error?.code || "unknown",
  }
}
