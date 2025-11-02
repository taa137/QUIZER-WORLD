import { getSupabaseClient } from "./supabase-singleton"
import { isDemoMode } from "./auth"

// Mock data for demo mode
const mockQuizzes = [
  {
    id: "1",
    title: "JavaScript Basics",
    description: "Test your knowledge of JavaScript fundamentals",
    language: "javascript",
    difficulty: "beginner",
    time_per_question: 60,
    questions: [
      {
        id: "q1",
        quiz_id: "1",
        text: "What is the correct way to declare a variable in JavaScript?",
        options: ["var x = 5;", "variable x = 5;", "x := 5;", "int x = 5;"],
        correct_answer: 0,
        explanation: "In JavaScript, variables can be declared using var, let, or const keywords.",
        difficulty: "beginner",
        type: "multiple-choice",
      },
      {
        id: "q2",
        quiz_id: "1",
        text: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Integer", "Object"],
        correct_answer: 2,
        explanation: "JavaScript has no Integer type. Numbers are represented as Number type.",
        difficulty: "beginner",
        type: "multiple-choice",
      },
    ],
  },
  {
    id: "2",
    title: "Python Fundamentals",
    description: "Learn the basics of Python programming",
    language: "python",
    difficulty: "beginner",
    time_per_question: 60,
    questions: [],
  },
]

const mockSavedCode = [
  {
    id: "code1",
    user_id: "demo-user-id",
    language: "javascript",
    title: "Hello World",
    code: "console.log('Hello, World!');",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const mockQuizResults = [
  {
    id: "result1",
    user_id: "demo-user-id",
    quiz_id: "1",
    score: 8,
    total_questions: 10,
    answers: [0, 1, 2, 0, 1, 3, 2, 1, 0, 3],
    completed_at: new Date().toISOString(),
  },
]

const mockAchievements = [
  {
    id: "ach1",
    name: "First Quiz",
    description: "Completed your first quiz",
    icon: "🏆",
    criteria: { quizzes_completed: 1 },
  },
  {
    id: "ach2",
    name: "Perfect Score",
    description: "Got a perfect score on a quiz",
    icon: "🌟",
    criteria: { perfect_score: true },
  },
]

const mockUserAchievements = [
  {
    id: "ua1",
    user_id: "demo-user-id",
    achievement_id: "ach1",
    unlocked_at: new Date().toISOString(),
    achievement: {
      id: "ach1",
      name: "First Quiz",
      description: "Completed your first quiz",
      icon: "🏆",
      criteria: { quizzes_completed: 1 },
    },
  },
]

export interface Quiz {
  id: string
  title: string
  description: string
  language: string
  difficulty: string
  time_per_question: number
  questions: Question[]
}

export interface Question {
  id: string
  quiz_id: string
  text: string
  options: string[]
  correct_answer: number
  explanation: string
  difficulty: string
  type: "multiple-choice" | "true-false" | "code-completion"
  code_snippet?: string
}

export interface UserProfile {
  id: string
  username: string
  email: string
  created_at: string
  updated_at: string
  quizzes_completed: number
  projects_started: number
  achievements: number
  time_spent: number
}

export interface SavedCode {
  id: string
  user_id: string
  language: string
  title: string
  code: string
  created_at: string
  updated_at: string
}

export interface QuizResult {
  id: string
  user_id: string
  quiz_id: string
  score: number
  total_questions: number
  answers: number[]
  completed_at: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  criteria: Record<string, any>
}

export interface UserAchievement {
  id: string
  user_id: string
  achievement_id: string
  unlocked_at: string
  achievement?: Achievement
}

// User profile functions
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    if (isDemoMode()) {
      return {
        id: userId,
        username: "DemoUser",
        email: "demo@quizerworld.com",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        quizzes_completed: 5,
        projects_started: 3,
        achievements: 2,
        time_spent: 120,
      }
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).single()

    if (error) {
      console.error("Error fetching user profile:", error)
      return null
    }

    return data
  } catch (error) {
    console.error("Error in getUserProfile:", error)
    return null
  }
}

export async function updateUserProfile(userId: string, updates: Partial<UserProfile>) {
  try {
    if (isDemoMode()) {
      console.log("Demo mode: Simulating profile update", updates)
      return true
    }

    const supabase = getSupabaseClient()

    const { error } = await supabase.from("profiles").update(updates).eq("id", userId)

    if (error) {
      throw new Error(error.message)
    }

    return true
  } catch (error) {
    console.error("Error in updateUserProfile:", error)
    throw error
  }
}

// Quiz functions
export async function getQuizzes(language?: string): Promise<Quiz[]> {
  try {
    if (isDemoMode()) {
      if (language) {
        return mockQuizzes.filter((quiz) => quiz.language === language)
      }
      return mockQuizzes
    }

    const supabase = getSupabaseClient()

    let query = supabase.from("quizzes").select("*")

    if (language) {
      query = query.eq("language", language)
    }

    const { data, error } = await query

    if (error) {
      console.error("Error fetching quizzes:", error)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error in getQuizzes:", error)
    return []
  }
}

export async function getQuiz(quizId: string): Promise<Quiz | null> {
  try {
    if (isDemoMode()) {
      const quiz = mockQuizzes.find((q) => q.id === quizId)
      return quiz || null
    }

    const supabase = getSupabaseClient()

    const { data: quizData, error: quizError } = await supabase.from("quizzes").select("*").eq("id", quizId).single()

    if (quizError) {
      console.error("Error fetching quiz:", quizError)
      return null
    }

    const { data: questionsData, error: questionsError } = await supabase
      .from("questions")
      .select("*")
      .eq("quiz_id", quizId)

    if (questionsError) {
      console.error("Error fetching questions:", questionsError)
      return null
    }

    return {
      ...quizData,
      questions: questionsData || [],
    }
  } catch (error) {
    console.error("Error in getQuiz:", error)
    return null
  }
}

// Saved code functions
export async function getSavedCode(userId: string): Promise<SavedCode[]> {
  try {
    if (isDemoMode()) {
      return mockSavedCode
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from("saved_code")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching saved code:", error)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error in getSavedCode:", error)
    return []
  }
}

export async function saveCode(
  userId: string,
  language: string,
  title: string,
  code: string,
): Promise<SavedCode | null> {
  try {
    if (isDemoMode()) {
      const newCode = {
        id: `code${Date.now()}`,
        user_id: userId,
        language,
        title,
        code,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      mockSavedCode.push(newCode)
      return newCode
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from("saved_code")
      .insert([
        {
          user_id: userId,
          language,
          title,
          code,
        },
      ])
      .select()
      .single()

    if (error) {
      console.error("Error saving code:", error)
      return null
    }

    return data
  } catch (error) {
    console.error("Error in saveCode:", error)
    return null
  }
}

export async function deleteSavedCode(codeId: string, userId: string) {
  try {
    if (isDemoMode()) {
      const index = mockSavedCode.findIndex((code) => code.id === codeId)
      if (index !== -1) {
        mockSavedCode.splice(index, 1)
      }
      return true
    }

    const supabase = getSupabaseClient()

    const { error } = await supabase.from("saved_code").delete().eq("id", codeId).eq("user_id", userId)

    if (error) {
      throw new Error(error.message)
    }

    return true
  } catch (error) {
    console.error("Error in deleteSavedCode:", error)
    throw error
  }
}

// Quiz results functions
export async function saveQuizResult(
  userId: string,
  quizId: string,
  score: number,
  totalQuestions: number,
  answers: number[],
): Promise<QuizResult | null> {
  try {
    if (isDemoMode()) {
      const newResult = {
        id: `result${Date.now()}`,
        user_id: userId,
        quiz_id: quizId,
        score,
        total_questions: totalQuestions,
        answers,
        completed_at: new Date().toISOString(),
      }
      mockQuizResults.push(newResult)
      return newResult
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from("quiz_results")
      .insert([
        {
          user_id: userId,
          quiz_id: quizId,
          score: score,
          total_questions: totalQuestions,
          answers: answers,
        },
      ])
      .select()
      .single()

    if (error) {
      console.error("Error saving quiz result:", error)
      return null
    }

    // Update user profile with completed quiz
    try {
      const { data: profile } = await supabase.from("profiles").select("quizzes_completed").eq("id", userId).single()

      if (profile) {
        await supabase
          .from("profiles")
          .update({
            quizzes_completed: profile.quizzes_completed + 1,
          })
          .eq("id", userId)
      }

      // Check for achievements
      await checkQuizAchievements(userId, score, totalQuestions)
    } catch (err) {
      console.error("Error updating profile:", err)
    }

    return data
  } catch (error) {
    console.error("Error in saveQuizResult:", error)
    return null
  }
}

export async function getQuizResults(userId: string): Promise<QuizResult[]> {
  try {
    if (isDemoMode()) {
      return mockQuizResults.map((result) => {
        const quiz = mockQuizzes.find((q) => q.id === result.quiz_id)
        return {
          ...result,
          quizzes: {
            title: quiz?.title || "Unknown Quiz",
            language: quiz?.language || "unknown",
          },
        }
      })
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from("quiz_results")
      .select("*, quizzes(title, language)")
      .eq("user_id", userId)
      .order("completed_at", { ascending: false })

    if (error) {
      console.error("Error fetching quiz results:", error)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error in getQuizResults:", error)
    return []
  }
}

// Achievement functions
async function checkQuizAchievements(userId: string, score: number, totalQuestions: number) {
  try {
    if (isDemoMode()) {
      if (score === totalQuestions) {
        // Perfect score achievement
        const perfectScoreAchievement = mockAchievements.find((a) => a.name === "Perfect Score")
        if (perfectScoreAchievement) {
          const hasAchievement = mockUserAchievements.some(
            (ua) => ua.user_id === userId && ua.achievement_id === perfectScoreAchievement.id,
          )
          if (!hasAchievement) {
            mockUserAchievements.push({
              id: `ua${Date.now()}`,
              user_id: userId,
              achievement_id: perfectScoreAchievement.id,
              unlocked_at: new Date().toISOString(),
              achievement: perfectScoreAchievement,
            })
          }
        }
      }
      return
    }

    const supabase = getSupabaseClient()

    // Check if perfect score
    if (score === totalQuestions) {
      // Get perfect score achievement
      const { data: achievement } = await supabase
        .from("achievements")
        .select("id")
        .eq("name", "Perfect Score")
        .single()

      if (achievement) {
        // Check if user already has this achievement
        const { data: existingAchievement } = await supabase
          .from("user_achievements")
          .select("id")
          .eq("user_id", userId)
          .eq("achievement_id", achievement.id)
          .single()

        if (!existingAchievement) {
          // Award achievement
          await supabase.from("user_achievements").insert([
            {
              user_id: userId,
              achievement_id: achievement.id,
            },
          ])

          // Update achievement count
          const { data: profile } = await supabase.from("profiles").select("achievements").eq("id", userId).single()

          if (profile) {
            await supabase
              .from("profiles")
              .update({
                achievements: profile.achievements + 1,
              })
              .eq("id", userId)
          }
        }
      }
    }
  } catch (error) {
    console.error("Error in checkQuizAchievements:", error)
  }
}

export async function getUserAchievements(userId: string): Promise<UserAchievement[]> {
  try {
    if (isDemoMode()) {
      return mockUserAchievements
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from("user_achievements")
      .select("*, achievement:achievements(*)")
      .eq("user_id", userId)
      .order("unlocked_at", { ascending: false })

    if (error) {
      console.error("Error fetching user achievements:", error)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error in getUserAchievements:", error)
    return []
  }
}
