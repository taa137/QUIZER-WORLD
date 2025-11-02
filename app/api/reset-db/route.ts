import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import fs from "fs"
import path from "path"

export async function POST() {
  try {
    // Create a direct Supabase client for this API route
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl) {
      return NextResponse.json({ success: false, error: "Supabase URL is not configured" }, { status: 500 })
    }

    if (!supabaseKey) {
      return NextResponse.json({ success: false, error: "Supabase key is not configured" }, { status: 500 })
    }

    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    })

    // Drop existing tables
    const dropTablesSQL = `
      DROP TABLE IF EXISTS quiz_results;
      DROP TABLE IF EXISTS user_achievements;
      DROP TABLE IF EXISTS achievements;
      DROP TABLE IF EXISTS saved_code;
      DROP TABLE IF EXISTS questions;
      DROP TABLE IF EXISTS quizzes;
      DROP TABLE IF EXISTS profiles;
    `

    const { error: dropError } = await supabase.rpc("exec_sql", { sql_query: dropTablesSQL })

    if (dropError) {
      console.error("Error dropping tables:", dropError)
      return NextResponse.json(
        { success: false, error: `Failed to drop tables: ${dropError.message}` },
        { status: 500 },
      )
    }

    // Read the schema.sql file to recreate tables
    let schemaSQL = ""
    try {
      const schemaPath = path.join(process.cwd(), "schema.sql")
      schemaSQL = fs.readFileSync(schemaPath, "utf8")
    } catch (error) {
      console.error("Error reading schema.sql:", error)
      return NextResponse.json({ success: false, error: "Could not read schema.sql file" }, { status: 500 })
    }

    // Execute the schema SQL to recreate tables
    const { error: createError } = await supabase.rpc("exec_sql", { sql_query: schemaSQL })

    if (createError) {
      console.error("Error recreating tables:", createError)
      return NextResponse.json(
        { success: false, error: `Failed to recreate tables: ${createError.message}` },
        { status: 500 },
      )
    }

    return NextResponse.json({
      success: true,
      message: "Database reset successfully",
    })
  } catch (error) {
    console.error("Error resetting database:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 },
    )
  }
}
