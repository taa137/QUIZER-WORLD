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

    // Sign in user
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      console.error("Supabase login error:", error)
      return NextResponse.json({ message: error.message }, { status: 400 })
    }

    return NextResponse.json(
      {
        message: "Login successful",
        user: data.user,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 })
  }
}
