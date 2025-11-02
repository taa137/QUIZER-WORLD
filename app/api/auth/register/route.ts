import { NextResponse } from "next/server"
import { getSupabase } from "@/lib/supabase-client"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 })
    }

    // Use the client
    const supabase = getSupabase()

    // Create user
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json({ message: error.message }, { status: 400 })
    }

    // Try to create user profile, but don't fail if it doesn't work
    // (the profiles table might not exist yet)
    if (data.user) {
      try {
        const { error: profileError } = await supabase.from("profiles").insert([
          {
            id: data.user.id,
            email: email,
            username: email.split("@")[0],
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            quizzes_completed: 0,
            projects_started: 0,
            achievements: 0,
            time_spent: 0,
          },
        ])

        if (profileError) {
          console.log("Note: Could not create profile. This is expected if the profiles table doesn't exist yet.")
          console.log("Profile creation error:", profileError.message)
          // Continue anyway - the user was created
        }
      } catch (profileErr) {
        console.log("Profile creation error (caught):", profileErr)
        // Continue anyway - the user was created
      }
    }

    return NextResponse.json({ message: "User registered successfully" }, { status: 201 })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ message: "An error occurred during registration" }, { status: 500 })
  }
}
