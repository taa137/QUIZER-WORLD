import { createClient } from "@supabase/supabase-js"

// Environment variables for Supabase - server-side only
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Get the Supabase admin client (server-side only)
export const getSupabaseAdmin = () => {
  // Strict server-side check - but allow for API routes and server components
  if (typeof window !== "undefined") {
    throw new Error("getSupabaseAdmin must only be used in server components or server actions")
  }

  // Ensure we have the required values
  if (!supabaseUrl) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL is required")
  }

  if (!serviceRoleKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is required")
  }

  // Create a new admin client with service role key
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
    },
  })
}

// Create a direct Supabase client for API routes
// This is a safer alternative to getSupabaseAdmin for API routes
export const createDirectAdminClient = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL is required")
  }

  if (!key) {
    throw new Error("Either SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY is required")
  }

  return createClient(url, key, {
    auth: { persistSession: false },
  })
}
