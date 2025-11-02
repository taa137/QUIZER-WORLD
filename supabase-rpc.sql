-- Function to get RLS policies for all tables
CREATE OR REPLACE FUNCTION get_policies()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result jsonb = '{}'::jsonb;
  table_record record;
  policy_records jsonb;
BEGIN
  FOR table_record IN 
    SELECT tablename 
    FROM pg_tables 
    WHERE schemaname = 'public'
  LOOP
    SELECT jsonb_agg(
      jsonb_build_object(
        'name', polname,
        'table', tablename,
        'action', polcmd,
        'roles', polroles,
        'definition', pg_get_expr(polqual, polrelid)
      )
    ) INTO policy_records
    FROM pg_policy
    JOIN pg_class ON pg_class.oid = pg_policy.polrelid
    WHERE pg_class.relname = table_record.tablename;
    
    IF policy_records IS NOT NULL THEN
      result = jsonb_set(result, ARRAY[table_record.tablename], policy_records);
    END IF;
  END LOOP;
  
  RETURN result;
END;
$$;

-- Function to execute SQL safely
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

-- Function to create profiles table
CREATE OR REPLACE FUNCTION create_profiles_table()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result jsonb;
BEGIN
  CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE,
    username TEXT UNIQUE,
    full_name TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  );
  
  -- Add RLS policies
  ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
  
  -- Policy for users to read their own profile
  DROP POLICY IF EXISTS "Users can read their own profile" ON profiles;
  CREATE POLICY "Users can read their own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);
    
  -- Policy for users to update their own profile
  DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
  CREATE POLICY "Users can update their own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);
  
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

-- Function to create quizzes table
CREATE OR REPLACE FUNCTION create_quizzes_table()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result jsonb;
BEGIN
  CREATE TABLE IF NOT EXISTS quizzes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    created_by UUID REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  );
  
  -- Add RLS policies
  ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
  
  -- Policy for users to read any quiz
  DROP POLICY IF EXISTS "Anyone can read quizzes" ON quizzes;
  CREATE POLICY "Anyone can read quizzes" ON quizzes
    FOR SELECT USING (true);
    
  -- Policy for users to create their own quizzes
  DROP POLICY IF EXISTS "Users can create their own quizzes" ON quizzes;
  CREATE POLICY "Users can create their own quizzes" ON quizzes
    FOR INSERT WITH CHECK (auth.uid() = created_by);
    
  -- Policy for users to update their own quizzes
  DROP POLICY IF EXISTS "Users can update their own quizzes" ON quizzes;
  CREATE POLICY "Users can update their own quizzes" ON quizzes
    FOR UPDATE USING (auth.uid() = created_by);
    
  -- Policy for users to delete their own quizzes
  DROP POLICY IF EXISTS "Users can delete their own quizzes" ON quizzes;
  CREATE POLICY "Users can delete their own quizzes" ON quizzes
    FOR DELETE USING (auth.uid() = created_by);
  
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
