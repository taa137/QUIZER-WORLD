"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Code, Award, Clock, Save } from "lucide-react"
import { getCurrentUser, logoutUser } from "@/lib/auth"
import { toast } from "@/components/ui/use-toast"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkUser = async () => {
      try {
        setIsLoading(true)
        const currentUser = await getCurrentUser()
        if (!currentUser) {
          router.push("/login")
          return
        }
        setUser(currentUser)
      } catch (error) {
        console.error("Error fetching user:", error)
        router.push("/login")
      } finally {
        setIsLoading(false)
      }
    }

    checkUser()
  }, [router])

  const handleLogout = async () => {
    try {
      await logoutUser()
      toast({
        title: "Logged out successfully",
        description: "You have been logged out of your account.",
      })
      router.push("/")
    } catch (error) {
      toast({
        title: "Logout failed",
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive",
      })
    }
  }

  if (isLoading) {
    return (
      <div className="container flex items-center justify-center py-12 md:py-24">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Loading dashboard...</h2>
          <p className="text-muted-foreground">Please wait while we load your data.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.user_metadata?.username || user?.email}</p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Quizzes Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">12</div>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </div>
            <Progress value={40} className="h-1 mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Projects Started</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">5</div>
              <Code className="h-4 w-4 text-muted-foreground" />
            </div>
            <Progress value={25} className="h-1 mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">3</div>
              <Award className="h-4 w-4 text-muted-foreground" />
            </div>
            <Progress value={30} className="h-1 mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Time Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">8h 24m</div>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </div>
            <Progress value={70} className="h-1 mt-2" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="recent">
        <TabsList className="mb-6">
          <TabsTrigger value="recent">Recent Activity</TabsTrigger>
          <TabsTrigger value="saved">Saved Code</TabsTrigger>
          <TabsTrigger value="progress">Learning Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="recent">
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Recent Activity</h2>
            <div className="grid gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-medium">Completed JavaScript Quiz</CardTitle>
                    <Badge>2 days ago</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">You scored 85% on the JavaScript Fundamentals quiz.</p>
                </CardContent>
                <CardFooter className="pt-2">
                  <Link href="/quizzes/javascript">
                    <Button variant="outline" size="sm">
                      View Quiz
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-medium">Saved Python Code</CardTitle>
                    <Badge>3 days ago</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">You saved a Python script for data analysis.</p>
                </CardContent>
                <CardFooter className="pt-2">
                  <Link href="/compiler">
                    <Button variant="outline" size="sm">
                      Open in Compiler
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-medium">Started Todo App Project</CardTitle>
                    <Badge>1 week ago</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">You started the JavaScript Todo App project.</p>
                </CardContent>
                <CardFooter className="pt-2">
                  <Link href="/projects/javascript/todo-app">
                    <Button variant="outline" size="sm">
                      Continue Project
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="saved">
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Saved Code</h2>
            <div className="grid gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-medium">JavaScript - Todo App</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">JavaScript</Badge>
                      <Save className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    A simple todo application with local storage functionality.
                  </p>
                </CardContent>
                <CardFooter className="pt-2">
                  <Link href="/compiler">
                    <Button variant="outline" size="sm">
                      Open in Compiler
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-medium">Python - Data Analysis</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Python</Badge>
                      <Save className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Data analysis script using pandas and matplotlib.</p>
                </CardContent>
                <CardFooter className="pt-2">
                  <Link href="/compiler">
                    <Button variant="outline" size="sm">
                      Open in Compiler
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-medium">C++ - Sorting Algorithm</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">C++</Badge>
                      <Save className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Implementation of various sorting algorithms in C++.</p>
                </CardContent>
                <CardFooter className="pt-2">
                  <Link href="/compiler">
                    <Button variant="outline" size="sm">
                      Open in Compiler
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="progress">
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Learning Progress</h2>
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">JavaScript</CardTitle>
                  <CardDescription>Your progress in JavaScript learning path</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">Fundamentals</div>
                        <div className="text-sm text-muted-foreground">85%</div>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">DOM Manipulation</div>
                        <div className="text-sm text-muted-foreground">70%</div>
                      </div>
                      <Progress value={70} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">Async JavaScript</div>
                        <div className="text-sm text-muted-foreground">40%</div>
                      </div>
                      <Progress value={40} className="h-2" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href="/quizzes/javascript">
                    <Button variant="outline" size="sm">
                      Continue Learning
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Python</CardTitle>
                  <CardDescription>Your progress in Python learning path</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">Basics</div>
                        <div className="text-sm text-muted-foreground">90%</div>
                      </div>
                      <Progress value={90} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">Data Structures</div>
                        <div className="text-sm text-muted-foreground">65%</div>
                      </div>
                      <Progress value={65} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">Web Frameworks</div>
                        <div className="text-sm text-muted-foreground">30%</div>
                      </div>
                      <Progress value={30} className="h-2" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href="/quizzes/python">
                    <Button variant="outline" size="sm">
                      Continue Learning
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
