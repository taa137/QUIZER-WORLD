"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { createClient } from "@supabase/supabase-js"

// Import the AnimatedText and AnimatedTitle components
import { AnimatedText, AnimatedTitle } from "@/components/animated-text"

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Quiz categories with their respective programming languages
const quizCategories = [
  {
    id: "javascript",
    name: "JavaScript",
    description: "Test your knowledge of JavaScript fundamentals, ES6 features, and more.",
    icon: "🟨",
    difficulty: ["Beginner", "Intermediate", "Advanced"],
    quizCount: 25,
  },
  {
    id: "python",
    name: "Python",
    description: "Challenge yourself with Python syntax, data structures, and libraries.",
    icon: "🐍",
    difficulty: ["Beginner", "Intermediate", "Advanced"],
    quizCount: 30,
  },
  {
    id: "cpp",
    name: "C++",
    description: "Master C++ with quizzes on pointers, memory management, and OOP concepts.",
    icon: "🔵",
    difficulty: ["Beginner", "Intermediate", "Advanced"],
    quizCount: 20,
  },
  {
    id: "java",
    name: "Java",
    description: "Explore Java programming with quizzes on classes, inheritance, and more.",
    icon: "☕",
    difficulty: ["Beginner", "Intermediate", "Advanced"],
    quizCount: 22,
  },
  {
    id: "php",
    name: "PHP",
    description: "Test your PHP knowledge with quizzes on web development and server-side scripting.",
    icon: "🐘",
    difficulty: ["Beginner", "Intermediate", "Advanced"],
    quizCount: 18,
  },
  {
    id: "typescript",
    name: "TypeScript",
    description: "Learn TypeScript with quizzes on types, interfaces, and advanced features.",
    icon: "🔷",
    difficulty: ["Beginner", "Intermediate", "Advanced"],
    quizCount: 15,
  },
  {
    id: "html-css",
    name: "HTML & CSS",
    description: "Test your knowledge of web markup and styling fundamentals.",
    icon: "🌐",
    difficulty: ["Beginner", "Intermediate", "Advanced"],
    quizCount: 20,
  },
  {
    id: "sql",
    name: "SQL",
    description: "Challenge yourself with database queries, joins, and optimization techniques.",
    icon: "🗄️",
    difficulty: ["Beginner", "Intermediate", "Advanced"],
    quizCount: 15,
  },
]

export default function QuizzesPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [quizzes, setQuizzes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchQuizzes = async () => {
      setLoading(true)
      try {
        // In a real app, fetch from Supabase
        // const { data } = await supabase
        //   .from('quizzes')
        //   .select('*')

        // For now, use sample data
        setQuizzes(quizCategories)
      } catch (error) {
        console.error("Error fetching quizzes:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchQuizzes()
  }, [])

  const filteredQuizzes =
    activeTab === "all"
      ? quizzes
      : quizzes.filter((quiz) => {
          if (activeTab === "web") {
            return ["javascript", "typescript", "html-css"].includes(quiz.id)
          } else if (activeTab === "general") {
            return ["python", "java", "cpp"].includes(quiz.id)
          } else if (activeTab === "server") {
            return ["php", "sql"].includes(quiz.id)
          }
          return false
        })

  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8 text-center">
        <AnimatedTitle className="text-3xl font-bold tracking-tight">Programming Quizzes</AnimatedTitle>
        <AnimatedText type="slideUp" delay={0.2} className="mt-2 text-muted-foreground">
          Test your knowledge and improve your programming skills with our interactive quizzes
        </AnimatedText>
      </div>

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="mb-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="web">Web Development</TabsTrigger>
          <TabsTrigger value="general">General Purpose</TabsTrigger>
          <TabsTrigger value="server">Server-side</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQuizzes.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="overflow-hidden transition-all hover:shadow-md h-full flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">
                    <span className="mr-2">{category.icon}</span> {category.name}
                  </CardTitle>
                  <Badge variant="outline">{category.quizCount} Quizzes</Badge>
                </div>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {category.difficulty.map((level) => (
                    <Badge
                      key={level}
                      variant={
                        level === "Beginner" ? "secondary" : level === "Intermediate" ? "default" : "destructive"
                      }
                    >
                      {level}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="pt-3">
                <Link href={`/quizzes/${category.id}`} className="w-full">
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                    Start Quizzes
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
