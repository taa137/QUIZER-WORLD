"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, ArrowRight, Check, X, Clock, AlertCircle, Trophy } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { toast } from "@/components/ui/use-toast"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { getCurrentUser } from "@/lib/auth"
import { saveQuizResult } from "@/lib/db"

// Mock quiz data - in a real app, this would come from your database
const quizzes = {
  javascript: {
    id: "javascript",
    title: "JavaScript Fundamentals",
    description: "Test your knowledge of JavaScript basics",
    language: "JavaScript",
    difficulty: "Beginner",
    timePerQuestion: 60, // seconds
    questions: [
      {
        id: "js-q1",
        text: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Number", "Boolean", "Float"],
        correctAnswer: 3,
        explanation:
          "Float is not a distinct data type in JavaScript. Floating-point numbers are represented by the Number type.",
        type: "multiple-choice",
      },
      {
        id: "js-q2",
        text: "What will the following code output? console.log(typeof [])",
        options: ["array", "object", "undefined", "null"],
        correctAnswer: 1,
        explanation:
          "In JavaScript, arrays are actually objects, so typeof [] returns 'object'. To check if something is an array, you can use Array.isArray().",
        type: "multiple-choice",
      },
      {
        id: "js-q3",
        text: "Which method is used to add elements to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correctAnswer: 0,
        explanation:
          "The push() method adds one or more elements to the end of an array and returns the new length of the array.",
        type: "multiple-choice",
      },
      {
        id: "js-q4",
        text: "What is the correct way to create a function in JavaScript?",
        options: [
          "function myFunction() {}",
          "function = myFunction() {}",
          "function:myFunction() {}",
          "create myFunction() {}",
        ],
        correctAnswer: 0,
        explanation: "The correct syntax for creating a function in JavaScript is 'function functionName() {}'.",
        type: "multiple-choice",
      },
      {
        id: "js-q5",
        text: "What does the '===' operator do?",
        options: ["Assigns a value", "Compares values and types", "Compares only values", "Checks if a value exists"],
        correctAnswer: 1,
        explanation:
          "The strict equality operator (===) checks whether its two operands are equal, returning a Boolean result. Unlike the equality operator (==), it doesn't perform type conversion.",
        type: "multiple-choice",
      },
      {
        id: "js-q6",
        text: "Which statement is used to exit a loop in JavaScript?",
        options: ["exit", "return", "break", "stop"],
        correctAnswer: 2,
        explanation:
          "The break statement terminates the current loop, switch, or label statement and transfers program control to the statement following the terminated statement.",
        type: "multiple-choice",
      },
      {
        id: "js-q7",
        text: "How do you declare a variable in JavaScript that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        correctAnswer: 2,
        explanation:
          "The const declaration creates a read-only reference to a value. It does not mean the value it holds is immutable, just that the variable identifier cannot be reassigned.",
        type: "multiple-choice",
      },
      {
        id: "js-q8",
        text: "What is the output of: console.log(2 + '2')?",
        options: ["4", "22", "TypeError", "NaN"],
        correctAnswer: 1,
        explanation:
          "When you add a number and a string, JavaScript converts the number to a string and performs string concatenation, resulting in '22'.",
        type: "multiple-choice",
      },
      {
        id: "js-q9",
        text: "Which method is used to remove the last element from an array?",
        options: ["pop()", "push()", "shift()", "unshift()"],
        correctAnswer: 0,
        explanation:
          "The pop() method removes the last element from an array and returns that element. This method changes the length of the array.",
        type: "multiple-choice",
      },
      {
        id: "js-q10",
        text: "What is the correct way to write a comment in JavaScript?",
        options: ["<!-- comment -->", "/* comment */", "// comment", "Both B and C"],
        correctAnswer: 3,
        explanation: "JavaScript supports both single-line comments using // and multi-line comments using /* */.",
        type: "multiple-choice",
      },
    ],
  },
  python: {
    id: "python",
    title: "Python Basics",
    description: "Test your knowledge of Python fundamentals",
    language: "Python",
    difficulty: "Beginner",
    timePerQuestion: 60, // seconds
    questions: [
      {
        id: "py-q1",
        text: "What is the correct way to create a function in Python?",
        options: ["function myFunction():", "def myFunction():", "create myFunction():", "func myFunction():"],
        correctAnswer: 1,
        explanation:
          "In Python, functions are defined using the 'def' keyword followed by the function name and parentheses.",
        type: "multiple-choice",
      },
      {
        id: "py-q2",
        text: "Which of the following is NOT a valid data type in Python?",
        options: ["int", "float", "complex", "char"],
        correctAnswer: 3,
        explanation:
          "Python doesn't have a 'char' data type. Single characters in Python are represented as strings of length 1.",
        type: "multiple-choice",
      },
      {
        id: "py-q3",
        text: "What will the following code output? print(type([]))",
        options: ["<class 'array'>", "<class 'list'>", "<class 'tuple'>", "<class 'dict'>"],
        correctAnswer: 1,
        explanation: "In Python, [] creates an empty list, so type([]) returns <class 'list'>.",
        type: "multiple-choice",
      },
      {
        id: "py-q4",
        text: "Which method is used to add an element to the end of a list?",
        options: ["append()", "add()", "insert()", "extend()"],
        correctAnswer: 0,
        explanation: "The append() method adds a single element to the end of a list.",
        type: "multiple-choice",
      },
      {
        id: "py-q5",
        text: "What is the output of: print(3 * '7')?",
        options: ["21", "777", "Error", "None"],
        correctAnswer: 1,
        explanation:
          "In Python, multiplying a string by an integer repeats the string that many times. So 3 * '7' results in '777'.",
        type: "multiple-choice",
      },
    ],
  },
}

export default function QuizPage() {
  const params = useParams()
  const router = useRouter()
  const [quiz, setQuiz] = useState<any>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false)
  const [userAnswers, setUserAnswers] = useState<number[]>([])
  const [timeLeft, setTimeLeft] = useState(0)
  const [isQuizCompleted, setIsQuizCompleted] = useState(false)
  const [score, setScore] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [isSavingResult, setIsSavingResult] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)
      } catch (error) {
        console.error("Error fetching user:", error)
      }
    }

    checkUser()
  }, [])

  useEffect(() => {
    if (params.id) {
      const quizId = Array.isArray(params.id) ? params.id[0] : params.id
      const foundQuiz = quizzes[quizId as keyof typeof quizzes]

      if (foundQuiz) {
        setQuiz(foundQuiz)
        setTimeLeft(foundQuiz.timePerQuestion)
        setUserAnswers(new Array(foundQuiz.questions.length).fill(-1))
      }

      setIsLoading(false)
    }
  }, [params])

  useEffect(() => {
    if (!quiz || isQuizCompleted || !isAnswerSubmitted) return

    let timer: NodeJS.Timeout

    if (currentQuestionIndex < quiz.questions.length - 1) {
      timer = setTimeout(() => {
        goToNextQuestion()
      }, 3000)
    } else {
      timer = setTimeout(() => {
        completeQuiz()
      }, 3000)
    }

    return () => clearTimeout(timer)
  }, [isAnswerSubmitted, currentQuestionIndex, quiz, isQuizCompleted])

  useEffect(() => {
    if (!quiz || isAnswerSubmitted || isQuizCompleted) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          handleTimeUp()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [quiz, currentQuestionIndex, isAnswerSubmitted, isQuizCompleted])

  const handleTimeUp = () => {
    if (!isAnswerSubmitted) {
      const newAnswers = [...userAnswers]
      newAnswers[currentQuestionIndex] = -1 // -1 indicates no answer
      setUserAnswers(newAnswers)
      setIsAnswerSubmitted(true)

      toast({
        title: "Time's up!",
        description: "You didn't answer in time.",
        variant: "destructive",
      })
    }
  }

  const handleAnswerSelect = (answerIndex: number) => {
    if (!isAnswerSubmitted) {
      setSelectedAnswer(answerIndex)
    }
  }

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) {
      toast({
        title: "Please select an answer",
        description: "You need to select an option before submitting.",
        variant: "destructive",
      })
      return
    }

    const currentQuestion = quiz.questions[currentQuestionIndex]
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer

    const newAnswers = [...userAnswers]
    newAnswers[currentQuestionIndex] = selectedAnswer
    setUserAnswers(newAnswers)

    setIsAnswerSubmitted(true)

    if (isCorrect) {
      toast({
        title: "Correct!",
        description: currentQuestion.explanation,
      })
    } else {
      toast({
        title: "Incorrect",
        description: currentQuestion.explanation,
        variant: "destructive",
      })
    }
  }

  const goToNextQuestion = () => {
    setCurrentQuestionIndex((prev) => prev + 1)
    setSelectedAnswer(null)
    setIsAnswerSubmitted(false)
    setTimeLeft(quiz.timePerQuestion)
  }

  const completeQuiz = () => {
    const correctAnswers = userAnswers.filter((answer, index) => answer === quiz.questions[index].correctAnswer).length

    setScore(correctAnswers)
    setIsQuizCompleted(true)
  }

  const handleSaveResult = async () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to save your quiz results.",
        variant: "destructive",
      })
      return
    }

    setIsSavingResult(true)

    try {
      await saveQuizResult(user.id, quiz.id, score, quiz.questions.length, userAnswers)

      toast({
        title: "Result Saved",
        description: "Your quiz result has been saved successfully.",
      })
    } catch (error) {
      console.error("Error saving quiz result:", error)
      toast({
        title: "Error",
        description: "Failed to save quiz result. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSavingResult(false)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setIsAnswerSubmitted(false)
    setUserAnswers(new Array(quiz.questions.length).fill(-1))
    setTimeLeft(quiz.timePerQuestion)
    setIsQuizCompleted(false)
    setScore(0)
  }

  if (isLoading) {
    return (
      <div className="container py-8 flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="container py-8">
        <Card>
          <CardHeader>
            <CardTitle>Quiz Not Found</CardTitle>
            <CardDescription>The quiz you're looking for doesn't exist.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Please check the URL or go back to the quizzes page to select a valid quiz.</p>
          </CardContent>
          <CardFooter>
            <Link href="/quizzes">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Quizzes
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    )
  }

  if (isQuizCompleted) {
    const percentage = Math.round((score / quiz.questions.length) * 100)

    return (
      <div className="container py-8 max-w-3xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Quiz Completed!</CardTitle>
            <CardDescription>You've completed the {quiz.title} quiz</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center justify-center py-6">
              <Trophy className="h-16 w-16 text-yellow-500 mb-4" />
              <h2 className="text-3xl font-bold mb-2">
                Your Score: {score}/{quiz.questions.length}
              </h2>
              <Progress value={percentage} className="w-full h-3 mt-2" />
              <p className="text-muted-foreground mt-2">{percentage}% Correct</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Performance Breakdown</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-green-500 mr-2" />
                      <span>Correct Answers</span>
                    </div>
                    <Badge>{score}</Badge>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center">
                      <X className="h-5 w-5 text-red-500 mr-2" />
                      <span>Incorrect Answers</span>
                    </div>
                    <Badge variant="outline">{quiz.questions.length - score}</Badge>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Question Review</h3>
              <div className="space-y-4">
                {quiz.questions.map((question: any, index: number) => {
                  const userAnswer = userAnswers[index]
                  const isCorrect = userAnswer === question.correctAnswer

                  return (
                    <Card key={question.id} className={isCorrect ? "border-green-500" : "border-red-500"}>
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-base">Question {index + 1}</CardTitle>
                          {isCorrect ? (
                            <Badge className="bg-green-500">Correct</Badge>
                          ) : (
                            <Badge className="bg-red-500">Incorrect</Badge>
                          )}
                        </div>
                        <CardDescription>{question.text}</CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="space-y-2">
                          {question.options.map((option: string, optionIndex: number) => (
                            <div
                              key={optionIndex}
                              className={`p-2 rounded-md ${
                                optionIndex === question.correctAnswer
                                  ? "bg-green-100 dark:bg-green-900/20 border border-green-500"
                                  : userAnswer === optionIndex && userAnswer !== question.correctAnswer
                                    ? "bg-red-100 dark:bg-red-900/20 border border-red-500"
                                    : "bg-muted"
                              }`}
                            >
                              {option}
                            </div>
                          ))}
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{question.explanation}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row gap-4">
            <Button onClick={restartQuiz} variant="outline" className="w-full sm:w-auto">
              Restart Quiz
            </Button>
            <Button onClick={handleSaveResult} disabled={isSavingResult || !user} className="w-full sm:w-auto">
              {isSavingResult ? "Saving..." : "Save Results"}
            </Button>
            <Link href="/quizzes" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full">
                Back to Quizzes
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    )
  }

  const currentQuestion = quiz.questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100

  return (
    <div className="container py-8 max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center mb-2">
            <Badge variant="outline">{quiz.language}</Badge>
            <Badge>{quiz.difficulty}</Badge>
          </div>
          <CardTitle>{quiz.title}</CardTitle>
          <CardDescription>{quiz.description}</CardDescription>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>
                Question {currentQuestionIndex + 1} of {quiz.questions.length}
              </span>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{timeLeft}s</span>
              </div>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">{currentQuestion.text}</h3>
                  {currentQuestion.codeSnippet && (
                    <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto font-mono text-sm mb-4">
                      {currentQuestion.codeSnippet}
                    </pre>
                  )}
                  <RadioGroup value={selectedAnswer?.toString()} className="space-y-3">
                    {currentQuestion.options.map((option: string, index: number) => (
                      <div
                        key={index}
                        className={`flex items-center space-x-2 rounded-md border p-3 ${
                          isAnswerSubmitted
                            ? index === currentQuestion.correctAnswer
                              ? "bg-green-100 dark:bg-green-900/20 border-green-500"
                              : selectedAnswer === index && selectedAnswer !== currentQuestion.correctAnswer
                                ? "bg-red-100 dark:bg-red-900/20 border-red-500"
                                : ""
                            : "hover:bg-muted cursor-pointer"
                        }`}
                        onClick={() => handleAnswerSelect(index)}
                      >
                        <RadioGroupItem value={index.toString()} id={`option-${index}`} disabled={isAnswerSubmitted} />
                        <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-base">
                          {option}
                        </Label>
                        {isAnswerSubmitted && index === currentQuestion.correctAnswer && (
                          <Check className="h-5 w-5 text-green-500" />
                        )}
                        {isAnswerSubmitted &&
                          selectedAnswer === index &&
                          selectedAnswer !== currentQuestion.correctAnswer && <X className="h-5 w-5 text-red-500" />}
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {isAnswerSubmitted && (
                  <Alert
                    className={
                      selectedAnswer === currentQuestion.correctAnswer
                        ? "bg-green-100 dark:bg-green-900/20 border-green-500"
                        : "bg-red-100 dark:bg-red-900/20 border-red-500"
                    }
                  >
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>
                      {selectedAnswer === currentQuestion.correctAnswer ? "Correct!" : "Incorrect"}
                    </AlertTitle>
                    <AlertDescription>{currentQuestion.explanation}</AlertDescription>
                  </Alert>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={() => router.push("/quizzes")} className="w-[100px]">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Exit
          </Button>

          {!isAnswerSubmitted ? (
            <Button onClick={handleAnswerSubmit} disabled={selectedAnswer === null} className="w-[100px]">
              Submit
            </Button>
          ) : currentQuestionIndex < quiz.questions.length - 1 ? (
            <Button onClick={goToNextQuestion} className="w-[100px]">
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={completeQuiz} className="w-[100px]">
              Finish
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
