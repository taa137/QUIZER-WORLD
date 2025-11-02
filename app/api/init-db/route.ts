import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import fs from "fs"
import path from "path"

export async function GET() {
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

    // Create a direct client for this API route
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    })

    // Read the schema.sql file
    let schemaSQL = ""
    try {
      const schemaPath = path.join(process.cwd(), "schema.sql")
      schemaSQL = fs.readFileSync(schemaPath, "utf8")
    } catch (error) {
      console.error("Error reading schema.sql:", error)
      return NextResponse.json(
        {
          success: false,
          error: "Could not read schema.sql file",
        },
        { status: 500 },
      )
    }

    // Execute the SQL directly using the REST API
    const { data, error } = await supabase.rpc("exec_sql", { sql_query: schemaSQL }).catch(async (err) => {
      console.log("RPC function not found, creating tables manually...")

      // If the RPC function doesn't exist, create tables manually
      // First, create profiles table
      const { error: profilesError } = await supabase
        .from("profiles")
        .select("id")
        .limit(1)
        .catch(() => ({ error: { message: "Table doesn't exist" } }))

      if (profilesError) {
        // Create profiles table
        const { error: createProfilesError } = await supabase.rest.sql(`
          CREATE TABLE IF NOT EXISTS profiles (
            id UUID PRIMARY KEY REFERENCES auth.users(id),
            username TEXT UNIQUE,
            full_name TEXT,
            avatar_url TEXT,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
          );
          
          ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
          
          CREATE POLICY "Users can view their own profile" 
            ON profiles FOR SELECT 
            USING (auth.uid() = id);
            
          CREATE POLICY "Users can update their own profile" 
            ON profiles FOR UPDATE 
            USING (auth.uid() = id);
        `)

        if (createProfilesError) {
          return { data: null, error: createProfilesError }
        }
      }

      // Create quizzes table
      const { error: quizzesError } = await supabase
        .from("quizzes")
        .select("id")
        .limit(1)
        .catch(() => ({ error: { message: "Table doesn't exist" } }))

      if (quizzesError) {
        // Create quizzes table
        const { error: createQuizzesError } = await supabase.rest.sql(`
          CREATE TABLE IF NOT EXISTS quizzes (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            title TEXT NOT NULL,
            description TEXT,
            difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
            language TEXT,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
            created_by UUID REFERENCES profiles(id)
          );
          
          ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
          
          CREATE POLICY "Quizzes are viewable by everyone" 
            ON quizzes FOR SELECT 
            USING (true);
            
          CREATE POLICY "Users can create quizzes" 
            ON quizzes FOR INSERT 
            WITH CHECK (auth.uid() = created_by);
            
          CREATE POLICY "Users can update their own quizzes" 
            ON quizzes FOR UPDATE 
            USING (auth.uid() = created_by);
        `)

        if (createQuizzesError) {
          return { data: null, error: createQuizzesError }
        }
      }

      // Create questions table
      const { error: questionsError } = await supabase
        .from("questions")
        .select("id")
        .limit(1)
        .catch(() => ({ error: { message: "Table doesn't exist" } }))

      if (questionsError) {
        // Create questions table
        const { error: createQuestionsError } = await supabase.rest.sql(`
          CREATE TABLE IF NOT EXISTS questions (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
            question_text TEXT NOT NULL,
            options JSONB,
            correct_answer TEXT,
            explanation TEXT,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
          );
          
          ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
          
          CREATE POLICY "Questions are viewable by everyone" 
            ON questions FOR SELECT 
            USING (true);
            
          CREATE POLICY "Quiz creators can manage questions" 
            ON questions FOR ALL 
            USING (EXISTS (
              SELECT 1 FROM quizzes 
              WHERE quizzes.id = questions.quiz_id 
              AND quizzes.created_by = auth.uid()
            ));
        `)

        if (createQuestionsError) {
          return { data: null, error: createQuestionsError }
        }
      }

      // Create quiz_results table
      const { error: resultsError } = await supabase
        .from("quiz_results")
        .select("id")
        .limit(1)
        .catch(() => ({ error: { message: "Table doesn't exist" } }))

      if (resultsError) {
        // Create quiz_results table
        const { error: createResultsError } = await supabase.rest.sql(`
          CREATE TABLE IF NOT EXISTS quiz_results (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            user_id UUID REFERENCES profiles(id),
            quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
            score INTEGER,
            max_score INTEGER,
            completed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
          );
          
          ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;
          
          CREATE POLICY "Users can view their own results" 
            ON quiz_results FOR SELECT 
            USING (auth.uid() = user_id);
            
          CREATE POLICY "Users can insert their own results" 
            ON quiz_results FOR INSERT 
            WITH CHECK (auth.uid() = user_id);
        `)

        if (createResultsError) {
          return { data: null, error: createResultsError }
        }
      }

      // Try to create the exec_sql function for future use
      try {
        await supabase.rest.sql(`
          CREATE OR REPLACE FUNCTION exec_sql(sql_query text)
          RETURNS jsonb
          LANGUAGE plpgsql
          SECURITY DEFINER
          AS $$
          DECLARE
            result jsonb;
          BEGIN
            EXECUTE sql_query;
            result = jsonb_build_object('success', true);
            RETURN result;
          EXCEPTION WHEN OTHERS THEN
            result = jsonb_build_object(
              'success', false,
              'error', SQLERRM,
              'detail', SQLSTATE
            );
            RETURN result;
          END;
          $$;

          GRANT EXECUTE ON FUNCTION exec_sql TO authenticated;
          GRANT EXECUTE ON FUNCTION exec_sql TO anon;
        `)
      } catch (rpcError) {
        console.warn("Could not create exec_sql function:", rpcError)
        // Non-critical error, continue
      }

      return { data: { message: "Tables created manually" }, error: null }
    })

    if (error) {
      console.error("Error executing schema SQL:", error)
      return NextResponse.json(
        {
          success: false,
          error: `Failed to initialize database: ${error.message}`,
        },
        { status: 500 },
      )
    }

    return NextResponse.json({
      success: true,
      message: "Database initialized successfully",
    })
  } catch (error) {
    console.error("Error initializing database:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 },
    )
  }
}
