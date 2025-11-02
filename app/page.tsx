"use client"

import Link from "next/link"
import {
  ArrowRight,
  Code,
  Brain,
  Lock,
  Sparkles,
  ChevronRight,
  CheckCircle,
  Terminal,
  Lightbulb,
  Zap,
  Globe,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import FloatingIcons from "@/components/floating-icons"
import HeroAnimation from "@/components/hero-animation"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import FAQSection from "@/components/faq-section"
import DemoModeIndicator from "@/components/demo-mode-indicator"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Demo Mode Indicator */}
      <div className="container px-4 md:px-6 mt-4">
        <DemoModeIndicator />
      </div>

      {/* Updated Hero section with animated elements and particles */}
      <section className="w-full py-12 md:py-24 lg:py-32 relative overflow-hidden">
        {/* Add the new hero animation for interactive background */}
        <HeroAnimation />

        {/* Add animated code particles in the background */}
        <FloatingIcons />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background pointer-events-none"></div>

        {/* Main content */}
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full animate-pulse">
                    INTERACTIVE LEARNING
                  </div>
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-yellow-500">
                    Master Programming
                  </span>{" "}
                  with Interactive Challenges
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Build real skills through quizzes, live coding, and guided projects. Track your progress and join a
                  community of passionate learners.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/register" passHref>
                    <Button className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white">
                      Start Learning <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/login" passHref>
                    <Button variant="outline" className="w-full sm:w-auto">
                      Sign In <Lock className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </motion.div>
              </div>

              {/* Added statistics */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border mt-8">
                <div className="text-center">
                  <p className="text-3xl font-bold">15+</p>
                  <p className="text-sm text-muted-foreground">Languages</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">300+</p>
                  <p className="text-sm text-muted-foreground">Projects</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">1000+</p>
                  <p className="text-sm text-muted-foreground">Quizzes</p>
                </div>
              </div>
            </div>

            <div className="mx-auto lg:mx-0 relative">
              <div className="w-full h-[390px] lg:h-[450px] relative">
                {/* Animated code editor */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg overflow-hidden border border-gray-700 shadow-2xl"
                >
                  {/* Code editor header */}
                  <div className="h-8 bg-gray-800 flex items-center px-4 border-b border-gray-700">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="flex-1 text-center text-xs text-gray-400">main.js</div>
                  </div>

                  {/* Code content */}
                  <div className="p-4 font-mono text-sm overflow-hidden relative">
                    <pre className="text-green-400">
                      <TypewriterEffect
                        text={`// Welcome to QUIZERWORLD
function learnProgramming() {
  const skills = ["JavaScript", "Python", "React"];
  const projects = [];
  
  // Start with interactive quizzes
  const knowledge = skills.map(skill => {
    return completeQuizzes(skill);
  });
  
  // Apply knowledge in real projects
  knowledge.forEach(skill => {
    const project = buildProject(skill);
    projects.push(project);
  });
  
  // Track your progress
  const certificate = earnCertificate(projects);
  
  return {
    skills,
    projects,
    certificate,
    confidence: 100,
    jobReadiness: true
  };
}

// Start your learning journey today!
learnProgramming();`}
                      />
                    </pre>

                    {/* Cursor animation */}
                    <div className="absolute bottom-4 left-[273px] w-2 h-5 bg-white animate-pulse"></div>
                  </div>
                </motion.div>

                {/* Decorative elements */}
                <div className="absolute bottom-4 -right-4 w-40 h-40 rounded-full bg-orange-500/20 blur-3xl z-0"></div>
                <div className="absolute top-10 -left-6 w-24 h-24 rounded-full bg-yellow-500/20 blur-2xl z-0"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="w-full py-12 md:py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Features</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Why Choose QUIZERWORLD?</h2>
              <p className="text-muted-foreground md:text-xl">
                Our platform offers a comprehensive learning experience with features designed to help you master
                programming concepts effectively.
              </p>
            </div>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3 mt-12">
            {/* Feature 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-none shadow-md h-full overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-orange-500 to-yellow-500"></div>
                <CardHeader className="pb-2">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Interactive Quizzes</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Test your knowledge with our interactive quizzes covering multiple programming languages and
                    concepts. Get instant feedback and detailed explanations.
                  </CardDescription>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Instant feedback</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Detailed explanations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Progress tracking</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <Card className="border-none shadow-md h-full overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                <CardHeader className="pb-2">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-2">
                    <Terminal className="h-6 w-6 text-blue-500" />
                  </div>
                  <CardTitle>Live Code Editor</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Practice coding in real-time with our multi-language compiler and get instant feedback on your code
                    execution and syntax.
                  </CardDescription>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>15+ programming languages</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Real-time execution</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Save & share your code</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="border-none shadow-md h-full overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-violet-500 to-purple-500"></div>
                <CardHeader className="pb-2">
                  <div className="w-12 h-12 rounded-lg bg-violet-500/10 flex items-center justify-center mb-2">
                    <Lightbulb className="h-6 w-6 text-violet-500" />
                  </div>
                  <CardTitle>Personalized Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Follow structured learning paths customized to your goals and skill level. Track your progress and
                    earn certificates.
                  </CardDescription>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Custom learning paths</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Progress dashboards</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Achievement certificates</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Languages section */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-10">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-4">Languages</div>
            <h2 className="text-3xl font-bold">Learn Multiple Languages</h2>
            <p className="mt-2 text-muted-foreground md:text-lg">
              Master the programming languages that power modern technology
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-8">
            {/* Language 1 */}
            <LanguageBadge name="JavaScript" icon="🟨" color="from-yellow-400 to-yellow-500" delay={0} />

            {/* Language 2 */}
            <LanguageBadge name="Python" icon="🐍" color="from-blue-400 to-blue-500" delay={0.1} />

            {/* Language 3 */}
            <LanguageBadge name="Java" icon="☕" color="from-red-400 to-red-500" delay={0.2} />

            {/* Language 4 */}
            <LanguageBadge name="C++" icon="🔵" color="from-blue-500 to-purple-500" delay={0.3} />

            {/* Language 5 */}
            <LanguageBadge name="TypeScript" icon="🔷" color="from-blue-400 to-blue-600" delay={0.4} />

            {/* Language 6 */}
            <LanguageBadge name="PHP" icon="🐘" color="from-indigo-400 to-indigo-600" delay={0.1} />

            {/* Language 7 */}
            <LanguageBadge name="C#" icon="🟣" color="from-purple-400 to-purple-600" delay={0.2} />

            {/* Language 8 */}
            <LanguageBadge name="Ruby" icon="🔴" color="from-red-400 to-red-600" delay={0.3} />

            {/* Language 9 */}
            <LanguageBadge name="Go" icon="🔹" color="from-cyan-400 to-cyan-600" delay={0.4} />

            {/* Language 10 */}
            <LanguageBadge name="Swift" icon="🧡" color="from-orange-400 to-orange-600" delay={0.5} />
          </div>

          <div className="text-center mt-12">
            <Link href="/languages">
              <Button>
                Explore All Languages <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Learning path section - NEW */}
      <section className="w-full py-12 md:py-24 bg-gradient-to-br from-orange-500/5 via-yellow-500/5 to-transparent">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-4">Learning Paths</div>
              <h2 className="text-3xl font-bold mb-4">Your Personalized Learning Journey</h2>
              <p className="text-muted-foreground mb-6">
                Our adaptive learning paths guide you from beginner to expert with structured progression tailored to
                your goals and pace.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-orange-500/10 flex items-center justify-center mt-0.5">
                    <Zap className="h-4 w-4 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-medium">Track Your Progress</h3>
                    <p className="text-sm text-muted-foreground">
                      Monitor your skills growth and completion with detailed analytics
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-green-500/10 flex items-center justify-center mt-0.5">
                    <Zap className="h-4 w-4 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-medium">Personalized Goals</h3>
                    <p className="text-sm text-muted-foreground">
                      Set and achieve specific learning goals matched to your aspirations
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-blue-500/10 flex items-center justify-center mt-0.5">
                    <Globe className="h-4 w-4 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-medium">Community Challenges</h3>
                    <p className="text-sm text-muted-foreground">
                      Join global coding challenges and competitive programming events
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/learning-path">
                  <Button className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                    Explore Learning Paths
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-card p-6 rounded-lg shadow-lg border border-border relative z-10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-medium">Beginner to Pro Path</h3>
                    <p className="text-sm text-muted-foreground">JavaScript Developer</p>
                  </div>
                  <div className="ml-auto">
                    <Badge>Popular</Badge>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">JavaScript Fundamentals</span>
                      <span className="text-sm">85%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"
                        style={{ width: "85%" }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">DOM Manipulation</span>
                      <span className="text-sm">65%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"
                        style={{ width: "65%" }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">ES6+ Features</span>
                      <span className="text-sm">40%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"
                        style={{ width: "40%" }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-background flex items-center justify-center text-[10px] text-white">
                        JS
                      </div>
                      <div className="w-6 h-6 rounded-full bg-yellow-500 border-2 border-background flex items-center justify-center text-[10px] text-white">
                        TS
                      </div>
                      <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-background flex items-center justify-center text-[10px] text-white">
                        R
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">435 learners</span>
                  </div>
                  <Button size="sm">Continue</Button>
                </div>
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute -z-10 -top-6 -right-6 w-32 h-32 rounded-full bg-orange-500/10 blur-2xl"></div>
              <div className="absolute -z-10 -bottom-6 -left-6 w-32 h-32 rounded-full bg-yellow-500/10 blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA section - Enhanced */}
      <section className="w-full py-12 md:py-24 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center max-w-3xl mx-auto">
            <div className="rounded-full bg-orange-500/10 px-3 py-1 text-sm text-orange-500 mb-2">Start Today</div>
            <motion.h2
              className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Ready to Begin Your Coding Journey?
            </motion.h2>
            <motion.p
              className="max-w-[700px] text-muted-foreground md:text-xl/relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Join thousands of learners worldwide who are transforming their careers through interactive coding
              education.
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Link href="/register" passHref>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600"
                  >
                    Create Free Account
                  </Button>
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Link href="/compiler" passHref>
                  <Button size="lg" variant="outline">
                    Try Compiler <Code className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            </div>

            <div className="mt-8 pt-8 border-t border-border w-full">
              <p className="text-sm text-muted-foreground">Trusted by developers from</p>
              <div className="flex flex-wrap justify-center gap-6 mt-4 opacity-70">
                <div className="h-8">Google</div>
                <div className="h-8">Microsoft</div>
                <div className="h-8">Amazon</div>
                <div className="h-8">Meta</div>
                <div className="h-8">Apple</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// TypewriterEffect component
function TypewriterEffect({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("")

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      setDisplayedText(text.substring(0, index))
      index++

      if (index > text.length) {
        clearInterval(timer)
      }
    }, 50)

    return () => clearInterval(timer)
  }, [text])

  return <>{displayedText}</>
}

// LanguageBadge component
function LanguageBadge({
  name,
  icon,
  color,
  delay = 0,
}: { name: string; icon: string; color: string; delay?: number }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.05 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Link href={`/languages/${name.toLowerCase()}`}>
        <div className="flex flex-col items-center gap-2 p-4 bg-card rounded-lg shadow-sm border border-border hover:shadow-md transition-all">
          <div
            className={`w-12 h-12 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-2xl`}
          >
            {icon}
          </div>
          <span className="font-medium">{name}</span>
        </div>
      </Link>
    </motion.div>
  )
}
