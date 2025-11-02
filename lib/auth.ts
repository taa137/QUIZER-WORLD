import { validatePasswordStrength } from "./security"
import { getSupabaseClient, isSupabaseConfigured } from "./supabase-singleton"

// Browser-safe demo mode check - only use NEXT_PUBLIC_ variables
export const isDemoMode = (): boolean => {
  // Only check NEXT_PUBLIC_ prefixed environment variables
  const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true"
  const vercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV

  // In browser, also check for preview domains
  if (typeof window !== "undefined") {
    return (
      demoMode ||
      vercelEnv === "preview" ||
      window.location.hostname === "localhost" ||
      window.location.hostname.includes("vercel.app") ||
      window.location.hostname.includes("netlify.app") ||
      !isSupabaseConfigured()
    )
  }

  return demoMode || !isSupabaseConfigured()
}

// Helper function to determine if demo mode should be used
export const shouldUseDemoMode = (): boolean => {
  return isDemoMode()
}

// Get the Supabase client (using singleton)
export const getSupabase = getSupabaseClient

export async function createUser(formData: any) {
  try {
    if (!formData || !formData.email || !formData.password || !formData.username) {
      throw new Error("Email, password and username are required")
    }

    if (isDemoMode()) {
      console.log("Demo mode: Simulating user registration")
      return {
        user: {
          id: "demo-user-id",
          email: formData.email,
          user_metadata: {
            username: formData.username,
          },
        },
      }
    }

    const supabase = getSupabase()

    const { data, error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          username: formData.username,
        },
      },
    })

    if (error) {
      throw new Error(error.message)
    }

    return data
  } catch (error) {
    console.error("Registration error:", error)
    throw error
  }
}

export const loginUser = async (credentials: { email: string; password: string }) => {
  if (isDemoMode()) {
    console.log("Demo mode: Simulating login for", credentials.email)
    return {
      user: {
        id: "demo-user-id",
        email: credentials.email,
        user_metadata: {
          username: credentials.email.split("@")[0],
        },
      },
    }
  }

  const supabase = getSupabase()
  const { data, error } = await supabase.auth.signInWithPassword(credentials)

  if (error) throw error
  return data
}

export const logoutUser = async () => {
  if (isDemoMode()) {
    console.log("Demo mode: Simulating logout")
    return
  }

  const supabase = getSupabase()
  await supabase.auth.signOut()
}

export const getCurrentUser = async () => {
  // Browser-safe check for demo mode
  if (isDemoMode()) {
    console.log("Demo mode: Returning mock current user")
    return {
      id: "demo-user-id",
      email: "demo@quizerworld.com",
      user_metadata: {
        username: "DemoUser",
      },
    }
  }

  try {
    const supabase = getSupabase()
    const { data } = await supabase.auth.getUser()
    return data.user
  } catch (error) {
    console.error("Error getting current user:", error)
    return null
  }
}

export const updateUserProfile = async (userId: string, updates: any) => {
  if (isDemoMode()) {
    console.log("Demo mode: Simulating profile update", updates)
    return true
  }

  const supabase = getSupabase()
  const { error } = await supabase.from("profiles").update(updates).eq("id", userId)
  if (error) throw error
  return true
}

export const getUserProfile = async (userId: string) => {
  if (isDemoMode()) {
    console.log("Demo mode: Returning mock user profile")
    return {
      id: userId,
      username: "DemoUser",
      email: "demo@quizerworld.com",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      quizzes_completed: 5,
      projects_started: 3,
      achievements: 2,
      time_spent: 120,
    }
  }

  const supabase = getSupabase()
  const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).single()
  if (error) return null
  return data
}

export const resetPassword = async (email: string) => {
  if (isDemoMode()) {
    console.log("Demo mode: Simulating password reset for", email)
    return
  }

  const supabase = getSupabase()
  const { error } = await supabase.auth.resetPasswordForEmail(email)
  if (error) throw error
}

export const updatePassword = async (password: string) => {
  if (isDemoMode()) {
    console.log("Demo mode: Simulating password update")
    return
  }

  const supabase = getSupabase()
  const { error } = await supabase.auth.updateUser({ password })
  if (error) throw error
}

export const isUserAdmin = async () => {
  if (isDemoMode()) {
    console.log("Demo mode: Simulating admin check")
    return true
  }

  const supabase = getSupabase()
  const { data } = await supabase.auth.getUser()
  if (!data.user) return false

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).single()

  return profile?.role === "admin"
}

export const verifySupabaseConnection = async () => {
  try {
    if (isDemoMode()) {
      console.log("Demo mode: Simulating Supabase connection")
      return { connected: true }
    }

    const supabase = getSupabase()
    const { error } = await supabase.from("profiles").select("id").limit(1)

    return {
      connected: !error,
      error: error?.message,
    }
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Unknown error",
    }
  }
}

export const validatePassword = (
  password: string,
): {
  isValid: boolean
  score: number
  feedback: string
  checks: Record<string, boolean>
} => {
  const result = validatePasswordStrength(password)
  return {
    isValid: result.isStrong,
    score: result.score,
    feedback: result.feedback,
    checks: {
      length: password.length >= 10,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password),
      noCommon: !["password", "123456", "qwerty", "admin", "welcome", "letmein"].includes(password.toLowerCase()),
    },
  }
}
