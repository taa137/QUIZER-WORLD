import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function POST() {
  try {
    // Get environment variables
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

    // Create UUID extension
    try {
      await supabase.rpc("create_uuid_extension").catch(() => {
        // If RPC doesn't exist, use raw SQL
        return supabase.from("_exec_sql").select("*").eq("query", 'CREATE EXTENSION IF NOT EXISTS "uuid-ossp";')
      })
    } catch (error) {
      console.log("Error creating UUID extension, might already exist:", error)
      // Continue anyway, not critical
    }

    // Create profiles table
    const { error: profilesError } = await supabase.from("profiles").select("id").limit(1)

    if (profilesError && profilesError.message.includes("does not exist")) {
      const { error: createProfilesError } = await supabase
        .from("_exec_sql")
        .select("*")
        .eq(
          "query",
          `
        CREATE TABLE IF NOT EXISTS profiles (
          id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
          username TEXT UNIQUE,
          full_name TEXT,
          avatar_url TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );
        
        ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
        
        CREATE POLICY "Users can view their own profile" 
          ON profiles FOR SELECT 
          USING (auth.uid() = id);
          
        CREATE POLICY "Users can update their own profile" 
          ON profiles FOR UPDATE 
          USING (auth.uid() = id);
      `,
        )

      if (createProfilesError) {
        return NextResponse.json(
          {
            success: false,
            error: `Failed to create profiles table: ${createProfilesError.message}`,
          },
          { status: 500 },
        )
      }
    }

    // Create quizzes table
    const { error: quizzesError } = await supabase.from("quizzes").select("id").limit(1)

    if (quizzesError && quizzesError.message.includes("does not exist")) {
      const { error: createQuizzesError } = await supabase
        .from("_exec_sql")
        .select("*")
        .eq(
          "query",
          `
        CREATE TABLE IF NOT EXISTS quizzes (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          title TEXT NOT NULL,
          description TEXT,
          difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
          language TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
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
      `,
        )

      if (createQuizzesError) {
        return NextResponse.json(
          {
            success: false,
            error: `Failed to create quizzes table: ${createQuizzesError.message}`,
          },
          { status: 500 },
        )
      }
    }

    // Create questions table
    const { error: questionsError } = await supabase.from("questions").select("id").limit(1)

    if (questionsError && questionsError.message.includes("does not exist")) {
      const { error: createQuestionsError } = await supabase
        .from("_exec_sql")
        .select("*")
        .eq(
          "query",
          `
        CREATE TABLE IF NOT EXISTS questions (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
          question_text TEXT NOT NULL,
          options JSONB,
          correct_answer TEXT,
          explanation TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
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
      `,
        )

      if (createQuestionsError) {
        return NextResponse.json(
          {
            success: false,
            error: `Failed to create questions table: ${createQuestionsError.message}`,
          },
          { status: 500 },
        )
      }
    }

    // Create quiz_results table
    const { error: resultsError } = await supabase.from("quiz_results").select("id").limit(1)

    if (resultsError && resultsError.message.includes("does not exist")) {
      const { error: createResultsError } = await supabase
        .from("_exec_sql")
        .select("*")
        .eq(
          "query",
          `
        CREATE TABLE IF NOT EXISTS quiz_results (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          user_id UUID REFERENCES profiles(id),
          quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
          score INTEGER,
          max_score INTEGER,
          completed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );
        
        ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;
        
        CREATE POLICY "Users can view their own results" 
          ON quiz_results FOR SELECT 
          USING (auth.uid() = user_id);
          
        CREATE POLICY "Users can insert their own results" 
          ON quiz_results FOR INSERT 
          WITH CHECK (auth.uid() = user_id);
      `,
        )

      if (createResultsError) {
        return NextResponse.json(
          {
            success: false,
            error: `Failed to create quiz_results table: ${createResultsError.message}`,
          },
          { status: 500 },
        )
      }
    }

    // Create _exec_sql function if it doesn't exist
    try {
      const { error: execSqlError } = await supabase
        .from("_exec_sql")
        .select("*")
        .eq(
          "query",
          `
        CREATE OR REPLACE FUNCTION _exec_sql(query TEXT) RETURNS VOID AS $$
        BEGIN
          EXECUTE query;
        END;
        $$ LANGUAGE plpgsql SECURITY DEFINER;
      `,
        )

      if (execSqlError) {
        console.log("Error creating _exec_sql function:", execSqlError)
        // Not critical, continue
      }
    } catch (error) {
      console.log("Error creating _exec_sql function:", error)
      // Not critical, continue
    }

    return NextResponse.json({
      success: true,
      message: "Database setup completed successfully",
    })
  } catch (error) {
    console.error("Error setting up database:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 },
    )
  }
}
