import { createClient } from "@supabase/supabase-js"
import type { SupabaseClient } from "@supabase/supabase-js"

// Track if we've already initialized Supabase
let supabaseInstance: SupabaseClient | null = null
let isInitialized = false

// Check if Supabase is configured
export function isSupabaseConfigured(): boolean {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  return !!supabaseUrl && !!supabaseAnonKey
}

// Create a mock client for demo mode
function createMockClient() {
  console.log("Creating mock Supabase client for demo mode")

  // Return a minimal mock implementation
  return {
    auth: {
      getUser: async () => ({ data: { user: null }, error: null }),
      signOut: async () => ({ error: null }),
      signInWithPassword: async () => ({ data: null, error: new Error("Demo mode") }),
      signUp: async () => ({ data: null, error: new Error("Demo mode") }),
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          single: async () => ({ data: null, error: null }),
        }),
        limit: async () => ({ data: [], error: null }),
      }),
      update: () => ({
        eq: async () => ({ error: null }),
      }),
      insert: () => ({
        select: async () => ({ data: null, error: null }),
      }),
    }),
  } as unknown as SupabaseClient
}

// Get or create the Supabase client
export function getSupabaseClient(): SupabaseClient {
  // If we already have an instance, return it
  if (supabaseInstance) {
    return supabaseInstance
  }

  // Check if we're in a browser environment
  const isBrowser = typeof window !== "undefined"

  // Check if we've already initialized
  if (isBrowser && isInitialized) {
    console.warn("Attempted to initialize Supabase client multiple times")
    return createMockClient()
  }

  // Get environment variables
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // Check if Supabase is configured
  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn("Supabase environment variables are not configured")
    return createMockClient()
  }

  try {
    // Create a unique storage key to prevent conflicts
    const storageKey = `quizerworld_auth_${Date.now()}`

    // Create the client
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        storageKey,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false, // Disable URL detection to prevent conflicts
      },
    })

    // Mark as initialized
    isInitialized = true

    return supabaseInstance
  } catch (error) {
    console.error("Error creating Supabase client:", error)
    return createMockClient()
  }
}

// For server-side admin operations
export function getSupabaseAdmin() {
  // This should only be used on the server
  if (typeof window !== "undefined") {
    console.error("getSupabaseAdmin must only be used in server components or server actions")
    throw new Error("getSupabaseAdmin must only be used in server components or server actions")
  }

  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error("Supabase admin environment variables are not configured")
  }

  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}
