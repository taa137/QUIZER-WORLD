import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function GET() {
  try {
    // Check if we're in demo mode
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      return NextResponse.json({
        environment: {
          supabaseUrl: {
            exists: true,
            value: "Demo Mode",
          },
          supabaseAnonKey: {
            exists: true,
            value: "Demo Mode",
          },
          supabaseServiceKey: {
            exists: true,
            value: "Demo Mode",
          },
          nodeEnv: process.env.NODE_ENV,
          vercelEnv: process.env.NEXT_PUBLIC_VERCEL_ENV,
          demoMode: true,
        },
        connection: {
          status: "success",
          error: null,
        },
        tables: {
          profiles: { exists: true, error: null },
          quizzes: { exists: true, error: null },
          questions: { exists: true, error: null },
          quiz_results: { exists: true, error: null },
          user_achievements: { exists: true, error: null },
        },
        rls: {},
      })
    }

    // Get environment variables
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    // Check environment variables
    const diagnostics = {
      environment: {
        supabaseUrl: {
          exists: Boolean(supabaseUrl),
          value: supabaseUrl ? `${supabaseUrl.substring(0, 8)}...` : "Not set",
        },
        supabaseAnonKey: {
          exists: Boolean(supabaseAnonKey),
          value: supabaseAnonKey ? `${supabaseAnonKey.substring(0, 5)}...` : "Not set",
        },
        supabaseServiceKey: {
          exists: Boolean(supabaseServiceKey),
          value: supabaseServiceKey ? `${supabaseServiceKey.substring(0, 5)}...` : "Not set",
        },
        nodeEnv: process.env.NODE_ENV,
        vercelEnv: process.env.NEXT_PUBLIC_VERCEL_ENV,
        demoMode: false,
      },
      connection: {
        status: "unknown",
        error: null,
      },
      tables: {},
      rls: {},
    }

    // Test connection if URL and key exist
    if (supabaseUrl && supabaseAnonKey) {
      try {
        // Try with anon key first
        const supabase = createClient(supabaseUrl, supabaseAnonKey, {
          auth: { persistSession: false },
        })

        const { error: connectionError } = await supabase.from("profiles").select("count").limit(1)

        if (connectionError) {
          diagnostics.connection.status = "failed"
          diagnostics.connection.error = connectionError.message

          // If service key exists, try with that
          if (supabaseServiceKey) {
            const adminClient = createClient(supabaseUrl, supabaseServiceKey, {
              auth: { persistSession: false },
            })

            const { error: adminError } = await adminClient.from("profiles").select("count").limit(1)

            if (!adminError) {
              diagnostics.connection.status = "service_key_only"
              diagnostics.connection.error = "Connected with service key but not with anon key. Check RLS policies."
            }
          }
        } else {
          diagnostics.connection.status = "success"

          // Check tables
          const tables = ["profiles", "quizzes", "questions", "quiz_results", "user_achievements"]
          for (const table of tables) {
            const { error } = await supabase.from(table).select("count").limit(1)
            diagnostics.tables[table] = {
              exists: !error || !error.message.includes("does not exist"),
              error: error ? error.message : null,
            }
          }
        }
      } catch (error) {
        diagnostics.connection.status = "error"
        diagnostics.connection.error = error instanceof Error ? error.message : "Unknown error"
      }
    }

    return NextResponse.json(diagnostics)
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 },
    )
  }
}
