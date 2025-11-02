import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ""
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function GET() {
  try {
    // Seed achievements
    const achievements = [
      {
        name: "First Quiz",
        description: "Complete your first quiz",
        icon: "🎯",
        criteria: { quizzes_completed: 1 },
      },
      {
        name: "Quiz Master",
        description: "Complete 10 quizzes",
        icon: "🏆",
        criteria: { quizzes_completed: 10 },
      },
      {
        name: "Perfect Score",
        description: "Get a perfect score on a quiz",
        icon: "⭐",
        criteria: { perfect_score: true },
      },
      {
        name: "Code Saver",
        description: "Save your first code snippet",
        icon: "💾",
        criteria: { code_saved: 1 },
      },
      {
        name: "Polyglot",
        description: "Complete quizzes in 3 different languages",
        icon: "🌐",
        criteria: { languages: 3 },
      },
    ]

    const { error: achievementsError } = await supabase
      .from("achievements")
      .upsert(achievements, { onConflict: "name" })

    if (achievementsError) {
      throw achievementsError
    }

    // Seed JavaScript quiz
    const jsQuiz = {
      title: "JavaScript Fundamentals",
      description: "Test your knowledge of JavaScript basics",
      language: "javascript",
      difficulty: "beginner",
      time_per_question: 30,
    }

    const { data: jsQuizData, error: jsQuizError } = await supabase
      .from("quizzes")
      .upsert(jsQuiz, { onConflict: "title" })
      .select()
      .single()

    if (jsQuizError) {
      throw jsQuizError
    }

    // Seed JavaScript questions
    const jsQuestions = [
      {
        quiz_id: jsQuizData.id,
        text: "What is the correct way to declare a variable in JavaScript?",
        options: ["var x = 5;", "variable x = 5;", "x = 5;", "int x = 5;"],
        correct_answer: 0,
        explanation:
          "In JavaScript, variables can be declared using var, let, or const. The var keyword was used in older versions of JavaScript.",
        difficulty: "beginner",
        type: "multiple-choice",
      },
      {
        quiz_id: jsQuizData.id,
        text: "JavaScript is a case-sensitive language.",
        options: ["True", "False"],
        correct_answer: 0,
        explanation:
          "JavaScript is indeed case-sensitive. For example, 'myVariable' and 'myvariable' would be treated as different variables.",
        difficulty: "beginner",
        type: "true-false",
      },
      {
        quiz_id: jsQuizData.id,
        text: "What will be the output of the following code?",
        code_snippet: "console.log(typeof([]));",
        options: ["'array'", "'object'", "'undefined'", "'null'"],
        correct_answer: 1,
        explanation: "In JavaScript, arrays are actually objects, so typeof([]) returns 'object'.",
        difficulty: "intermediate",
        type: "code-completion",
      },
      {
        quiz_id: jsQuizData.id,
        text: "Which method is used to add an element to the end of an array?",
        options: ["push()", "append()", "add()", "insert()"],
        correct_answer: 0,
        explanation:
          "The push() method adds one or more elements to the end of an array and returns the new length of the array.",
        difficulty: "beginner",
        type: "multiple-choice",
      },
      {
        quiz_id: jsQuizData.id,
        text: "What is the output of: console.log(2 + '2');",
        options: ["4", "'22'", "Error", "'4'"],
        correct_answer: 1,
        explanation:
          "When adding a number and a string, JavaScript will convert the number to a string and concatenate them.",
        difficulty: "intermediate",
        type: "multiple-choice",
      },
    ]

    const { error: jsQuestionsError } = await supabase.from("questions").upsert(jsQuestions, { onConflict: "text" })

    if (jsQuestionsError) {
      throw jsQuestionsError
    }

    // Seed Python quiz
    const pyQuiz = {
      title: "Python Fundamentals",
      description: "Test your knowledge of Python basics",
      language: "python",
      difficulty: "beginner",
      time_per_question: 30,
    }

    const { data: pyQuizData, error: pyQuizError } = await supabase
      .from("quizzes")
      .upsert(pyQuiz, { onConflict: "title" })
      .select()
      .single()

    if (pyQuizError) {
      throw pyQuizError
    }

    // Seed Python questions
    const pyQuestions = [
      {
        quiz_id: pyQuizData.id,
        text: "What is the correct way to declare a variable in Python?",
        options: ["var x = 5", "x = 5", "dim x as integer = 5", "int x = 5"],
        correct_answer: 1,
        explanation: "In Python, variables are declared by simply assigning a value to a name.",
        difficulty: "beginner",
        type: "multiple-choice",
      },
      {
        quiz_id: pyQuizData.id,
        text: "Python is an interpreted language.",
        options: ["True", "False"],
        correct_answer: 0,
        explanation: "Python is an interpreted language, which means the code is executed line by line at runtime.",
        difficulty: "beginner",
        type: "true-false",
      },
      {
        quiz_id: pyQuizData.id,
        text: "What will be the output of the following code?",
        code_snippet: "print(type([]))",
        options: ["<class 'array'>", "<class 'list'>", "<class 'tuple'>", "<class 'dict'>"],
        correct_answer: 1,
        explanation: "In Python, [] creates a list, so type([]) returns <class 'list'>.",
        difficulty: "intermediate",
        type: "code-completion",
      },
      {
        quiz_id: pyQuizData.id,
        text: "Which method is used to add an element to the end of a list?",
        options: ["append()", "push()", "add()", "insert()"],
        correct_answer: 0,
        explanation: "The append() method adds an element to the end of a list.",
        difficulty: "beginner",
        type: "multiple-choice",
      },
      {
        quiz_id: pyQuizData.id,
        text: "What is the output of: print(2 + '2')",
        options: ["4", "'22'", "Error", "22"],
        correct_answer: 2,
        explanation: "In Python, you cannot add an integer and a string directly. This would raise a TypeError.",
        difficulty: "intermediate",
        type: "multiple-choice",
      },
    ]

    const { error: pyQuestionsError } = await supabase.from("questions").upsert(pyQuestions, { onConflict: "text" })

    if (pyQuestionsError) {
      throw pyQuestionsError
    }

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
    })
  } catch (error) {
    console.error("Error seeding database:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
