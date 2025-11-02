import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function POST() {
  try {
    // Get environment variables
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json(
        {
          success: false,
          error: "Supabase URL or Service Role Key is missing",
        },
        { status: 400 },
      )
    }

    // Create Supabase admin client
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // Create profiles table if it doesn't exist
    const { error: profilesError } = await supabase.rpc("create_profiles_table_if_not_exists")

    if (profilesError) {
      // If RPC doesn't exist, create the table directly
      const { error: createProfilesError } = await supabase.query(`
        CREATE TABLE IF NOT EXISTS profiles (
          id UUID PRIMARY KEY REFERENCES auth.users(id),
          username TEXT UNIQUE,
          email TEXT,
          avatar_url TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
          quizzes_completed INTEGER DEFAULT 0,
          projects_started INTEGER DEFAULT 0,
          achievements INTEGER DEFAULT 0,
          time_spent INTEGER DEFAULT 0,
          role TEXT DEFAULT 'user'
        );
      `)

      if (createProfilesError) {
        console.error("Error creating profiles table:", createProfilesError)
        return NextResponse.json(
          {
            success: false,
            error: `Error creating profiles table: ${createProfilesError.message}`,
          },
          { status: 500 },
        )
      }
    }

    // Create quizzes table if it doesn't exist
    const { error: quizzesError } = await supabase.query(`
      CREATE TABLE IF NOT EXISTS quizzes (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title TEXT NOT NULL,
        description TEXT,
        difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
        category TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
        created_by UUID REFERENCES profiles(id)
      );
    `)

    if (quizzesError) {
      console.error("Error creating quizzes table:", quizzesError)
      return NextResponse.json(
        {
          success: false,
          error: `Error creating quizzes table: ${quizzesError.message}`,
        },
        { status: 500 },
      )
    }

    // Create questions table if it doesn't exist
    const { error: questionsError } = await supabase.query(`
      CREATE TABLE IF NOT EXISTS questions (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
        question_text TEXT NOT NULL,
        options JSONB,
        correct_answer TEXT,
        explanation TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
        difficulty INTEGER DEFAULT 1
      );
    `)

    if (questionsError) {
      console.error("Error creating questions table:", questionsError)
      return NextResponse.json(
        {
          success: false,
          error: `Error creating questions table: ${questionsError.message}`,
        },
        { status: 500 },
      )
    }

    // Create quiz_results table if it doesn't exist
    const { error: resultsError } = await supabase.query(`
      CREATE TABLE IF NOT EXISTS quiz_results (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id UUID REFERENCES profiles(id),
        quiz_id UUID REFERENCES quizzes(id),
        score INTEGER,
        max_score INTEGER,
        completed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
        time_taken INTEGER
      );
    `)

    if (resultsError) {
      console.error("Error creating quiz_results table:", resultsError)
      return NextResponse.json(
        {
          success: false,
          error: `Error creating quiz_results table: ${resultsError.message}`,
        },
        { status: 500 },
      )
    }

    // Create user_achievements table if it doesn't exist
    const { error: achievementsError } = await supabase.query(`
      CREATE TABLE IF NOT EXISTS user_achievements (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id UUID REFERENCES profiles(id),
        achievement_name TEXT NOT NULL,
        achieved_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
        description TEXT
      );
    `)

    if (achievementsError) {
      console.error("Error creating user_achievements table:", achievementsError)
      return NextResponse.json(
        {
          success: false,
          error: `Error creating user_achievements table: ${achievementsError.message}`,
        },
        { status: 500 },
      )
    }

    // Set up RLS policies
    const { error: rlsError } = await supabase.query(`
      -- Enable RLS on all tables
      ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
      ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
      ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
      ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;
      ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

      -- Create policies for profiles
      CREATE POLICY IF NOT EXISTS "Users can view their own profile" 
        ON profiles FOR SELECT 
        USING (auth.uid() = id);

      CREATE POLICY IF NOT EXISTS "Users can update their own profile" 
        ON profiles FOR UPDATE 
        USING (auth.uid() = id);

      -- Create policies for quizzes
      CREATE POLICY IF NOT EXISTS "Quizzes are viewable by everyone" 
        ON quizzes FOR SELECT 
        USING (true);

      CREATE POLICY IF NOT EXISTS "Users can create quizzes" 
        ON quizzes FOR INSERT 
        WITH CHECK (auth.uid() = created_by);

      CREATE POLICY IF NOT EXISTS "Users can update their own quizzes" 
        ON quizzes FOR UPDATE 
        USING (auth.uid() = created_by);

      -- Create policies for questions
      CREATE POLICY IF NOT EXISTS "Questions are viewable by everyone" 
        ON questions FOR SELECT 
        USING (true);

      -- Create policies for quiz_results
      CREATE POLICY IF NOT EXISTS "Users can view their own results" 
        ON quiz_results FOR SELECT 
        USING (auth.uid() = user_id);

      CREATE POLICY IF NOT EXISTS "Users can insert their own results" 
        ON quiz_results FOR INSERT 
        WITH CHECK (auth.uid() = user_id);

      -- Create policies for user_achievements
      CREATE POLICY IF NOT EXISTS "Users can view their own achievements" 
        ON user_achievements FOR SELECT 
        USING (auth.uid() = user_id);
    `)

    if (rlsError) {
      console.error("Error setting up RLS policies:", rlsError)
      return NextResponse.json(
        {
          success: false,
          error: `Error setting up RLS policies: ${rlsError.message}`,
        },
        { status: 500 },
      )
    }

    // Create extension for UUID generation if it doesn't exist
    const { error: extensionError } = await supabase.query(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
    `)

    if (extensionError) {
      console.error("Error creating UUID extension:", extensionError)
      // This is not critical, so we'll just log it and continue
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
