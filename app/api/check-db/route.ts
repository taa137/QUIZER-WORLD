import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function GET() {
  try {
    // Check if we're in demo mode
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      return NextResponse.json({
        success: true,
        status: {
          profiles: true,
          quizzes: true,
          isReady: true,
        },
        details: {
          demoMode: true,
        },
      })
    }

    // Create a direct Supabase client for this API route
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl) {
      return NextResponse.json({ success: false, error: "Supabase URL is not configured" }, { status: 500 })
    }

    if (!supabaseKey) {
      return NextResponse.json({ success: false, error: "Supabase key is not configured" }, { status: 500 })
    }

    // Create a direct client for this API route
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    })

    // Check if profiles table exists
    const { error: profilesError } = await supabase.from("profiles").select("id").limit(1)

    // Check if quizzes table exists
    const { error: quizzesError } = await supabase.from("quizzes").select("id").limit(1)

    // Determine if tables exist based on error messages
    // If the error message contains "relation" and "does not exist", the table doesn't exist
    const profilesExists = !profilesError || !profilesError.message.includes("does not exist")
    const quizzesExists = !quizzesError || !quizzesError.message.includes("does not exist")

    return NextResponse.json({
      success: true,
      status: {
        profiles: profilesExists,
        quizzes: quizzesExists,
        isReady: profilesExists && quizzesExists,
      },
      details: {
        profilesError: profilesError ? profilesError.message : null,
        quizzesError: quizzesError ? quizzesError.message : null,
      },
    })
  } catch (error) {
    console.error("Error checking database:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 },
    )
  }
}
