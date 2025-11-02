import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function POST(request: Request) {
  try {
    // Get environment variables
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    // Check if environment variables are set
    if (!supabaseUrl) {
      return NextResponse.json({ success: false, error: "NEXT_PUBLIC_SUPABASE_URL is not set" }, { status: 400 })
    }

    if (!supabaseServiceKey) {
      return NextResponse.json({ success: false, error: "SUPABASE_SERVICE_ROLE_KEY is not set" }, { status: 400 })
    }

    // Create admin client
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false },
    })

    // Get request body
    const body = await request.json()
    const { action } = body

    if (action === "create_tables") {
      // Create profiles table
      const { error: profilesError } = await supabase.rpc("create_profiles_table")

      if (profilesError) {
        return NextResponse.json(
          {
            success: false,
            error: `Failed to create profiles table: ${profilesError.message}`,
          },
          { status: 500 },
        )
      }

      // Create quizzes table
      const { error: quizzesError } = await supabase.rpc("create_quizzes_table")

      if (quizzesError) {
        return NextResponse.json(
          {
            success: false,
            error: `Failed to create quizzes table: ${quizzesError.message}`,
          },
          { status: 500 },
        )
      }

      return NextResponse.json({
        success: true,
        message: "Database tables created successfully",
      })
    }

    if (action === "fix_rls") {
      // Add RLS policies to profiles table
      const profilesRLS = `
        ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
        
        DROP POLICY IF EXISTS "Users can read their own profile" ON profiles;
        CREATE POLICY "Users can read their own profile" ON profiles
          FOR SELECT USING (auth.uid() = id);
          
        DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
        CREATE POLICY "Users can update their own profile" ON profiles
          FOR UPDATE USING (auth.uid() = id);
      `

      const { error: profilesRLSError } = await supabase.rpc("exec_sql", { sql_query: profilesRLS })

      if (profilesRLSError) {
        return NextResponse.json(
          {
            success: false,
            error: `Failed to add RLS policies to profiles table: ${profilesRLSError.message}`,
          },
          { status: 500 },
        )
      }

      // Add RLS policies to quizzes table
      const quizzesRLS = `
        ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
        
        DROP POLICY IF EXISTS "Anyone can read quizzes" ON quizzes;
        CREATE POLICY "Anyone can read quizzes" ON quizzes
          FOR SELECT USING (true);
          
        DROP POLICY IF EXISTS "Users can create their own quizzes" ON quizzes;
        CREATE POLICY "Users can create their own quizzes" ON quizzes
          FOR INSERT WITH CHECK (auth.uid() = created_by);
          
        DROP POLICY IF EXISTS "Users can update their own quizzes" ON quizzes;
        CREATE POLICY "Users can update their own quizzes" ON quizzes
          FOR UPDATE USING (auth.uid() = created_by);
          
        DROP POLICY IF EXISTS "Users can delete their own quizzes" ON quizzes;
        CREATE POLICY "Users can delete their own quizzes" ON quizzes
          FOR DELETE USING (auth.uid() = created_by);
      `

      const { error: quizzesRLSError } = await supabase.rpc("exec_sql", { sql_query: quizzesRLS })

      if (quizzesRLSError) {
        return NextResponse.json(
          {
            success: false,
            error: `Failed to add RLS policies to quizzes table: ${quizzesRLSError.message}`,
          },
          { status: 500 },
        )
      }

      return NextResponse.json({
        success: true,
        message: "RLS policies added successfully",
      })
    }

    if (action === "test_connection") {
      // Test connection with provided credentials
      const { url, key } = body

      if (!url || !key) {
        return NextResponse.json(
          {
            success: false,
            error: "URL and key are required",
          },
          { status: 400 },
        )
      }

      const testClient = createClient(url, key, {
        auth: { persistSession: false },
      })

      const { error } = await testClient.from("profiles").select("count").limit(1)

      return NextResponse.json({
        success: !error,
        error: error ? error.message : null,
      })
    }

    return NextResponse.json(
      {
        success: false,
        error: "Invalid action",
      },
      { status: 400 },
    )
  } catch (error) {
    console.error("Error fixing database:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 },
    )
  }
}
