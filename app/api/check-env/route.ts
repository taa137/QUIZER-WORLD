import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Check if environment variables are set
    const hasUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL)
    const hasAnonKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    const hasServiceKey = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY)

    return NextResponse.json({
      success: true,
      hasUrl,
      hasAnonKey,
      hasServiceKey,
    })
  } catch (error) {
    console.error("Error checking environment variables:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 },
    )
  }
}
