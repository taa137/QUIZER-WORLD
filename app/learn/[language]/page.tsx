"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { ArrowLeft, BookOpen, Code, FileCode, Lightbulb, CheckCircle, ArrowRight } from "lucide-react"

interface LanguageContent {
  title: string
  description: string
  icon: string
  sections: {
    basics: {
      title: string
      description: string
      content: string[]
      examples: { title: string; code: string }[]
    }
    features: {
      title: string
      description: string
      list: { title: string; description: string }[]
    }
    resources: {
      title: string
      description: string
      links: { title: string; url: string; description: string }[]
    }
  }
}

// Sample language content (in a real app, this would come from the database)
const languageContents: Record<string, LanguageContent> = {
  javascript: {
    title: "JavaScript",
    description: "A high-level, interpreted programming language that conforms to the ECMAScript specification.",
    icon: "🟨",
    sections: {
      basics: {
        title: "JavaScript Basics",
        description: "Learn the fundamental concepts of JavaScript programming.",
        content: [
          "JavaScript is a high-level, interpreted programming language that conforms to the ECMAScript specification.",
          "It is a language that is also characterized as dynamic, weakly typed, prototype-based and multi-paradigm.",
          "JavaScript was initially created to make web pages alive. The programs in this language are called scripts. They can be written right in the HTML and executed automatically as the page loads.",
          "JavaScript is executed on the client side, which means that the code is executed on the user's processor instead of the web server.",
          "Modern JavaScript is a 'safe' programming language. It does not provide low-level access to memory or the CPU because it was initially created for browsers which do not require it.",
        ],
        examples: [
          {
            title: "Variables and Data Types",
            code: "// Variables\nlet message = 'Hello';\nconst PI = 3.14159;\nvar oldWay = 'Not recommended';\n\n// Data Types\nlet string = 'Text';\nlet number = 42;\nlet boolean = true;\nlet array = [1, 2, 3];\nlet object = { name: 'John', age: 30 };\nlet nullValue = null;\nlet undefinedValue;\n\nconsole.log(typeof number); // 'number'",
          },
          {
            title: "Functions",
            code: "// Function Declaration\nfunction greet(name) {\n  return `Hello, ${name}!`;\n}\n\n// Function Expression\nconst add = function(a, b) {\n  return a + b;\n};\n\n// Arrow Function\nconst multiply = (a, b) => a * b;\n\nconsole.log(greet('World')); // 'Hello, World!'\nconsole.log(add(5, 3));      // 8\nconsole.log(multiply(4, 2)); // 8",
          },
        ],
      },
      features: {
        title: "Key Features",
        description: "Explore the powerful features that make JavaScript a versatile language.",
        list: [
          {
            title: "First-class Functions",
            description:
              "Functions are treated as first-class citizens, meaning they can be passed as arguments, returned from other functions, and assigned to variables.",
          },
          {
            title: "Closures",
            description:
              "JavaScript supports closures, which are functions that have access to variables from their outer (enclosing) scope, even after the outer function has returned.",
          },
          {
            title: "Prototypal Inheritance",
            description:
              "JavaScript uses prototypal inheritance instead of classical inheritance. Objects can inherit properties directly from other objects.",
          },
          {
            title: "Event-driven Programming",
            description:
              "JavaScript is designed around an event-driven programming model, making it ideal for user interfaces and server applications.",
          },
          {
            title: "Asynchronous Programming",
            description:
              "With features like Promises, async/await, and callbacks, JavaScript excels at handling asynchronous operations.",
          },
        ],
      },
      resources: {
        title: "Learning Resources",
        description: "Discover helpful resources to deepen your JavaScript knowledge.",
        links: [
          {
            title: "MDN Web Docs",
            url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
            description: "Comprehensive documentation and tutorials from Mozilla.",
          },
          {
            title: "JavaScript.info",
            url: "https://javascript.info/",
            description: "Modern JavaScript tutorial with simple explanations.",
          },
          {
            title: "Eloquent JavaScript",
            url: "https://eloquentjavascript.net/",
            description: "A book about JavaScript, programming, and the wonders of the digital.",
          },
          {
            title: "You Don't Know JS",
            url: "https://github.com/getify/You-Dont-Know-JS",
            description: "Series of books diving deep into the core mechanisms of JavaScript.",
          },
        ],
      },
    },
  },
  python: {
    title: "Python",
    description: "A high-level, interpreted programming language known for its readability and versatility.",
    icon: "🐍",
    sections: {
      basics: {
        title: "Python Basics",
        description: "Learn the fundamental concepts of Python programming.",
        content: [
          "Python is a high-level, interpreted programming language known for its readability and versatility.",
          "It was created by Guido van Rossum and first released in 1991.",
          "Python's design philosophy emphasizes code readability with its notable use of significant whitespace.",
          "It supports multiple programming paradigms, including procedural, object-oriented, and functional programming.",
          "Python is dynamically typed and garbage-collected, making it beginner-friendly yet powerful enough for professional use.",
        ],
        examples: [
          {
            title: "Variables and Data Types",
            code: "# Variables\nmessage = 'Hello'\nPI = 3.14159\n\n# Data Types\nstring_var = 'Text'\nnumber_var = 42\nfloat_var = 3.14\nboolean_var = True\nlist_var = [1, 2, 3]\ndict_var = {'name': 'John', 'age': 30}\ntuple_var = (1, 2, 3)\nset_var = {1, 2, 3}\nnone_var = None\n\nprint(type(number_var)) # <class 'int'>",
          },
          {
            title: "Functions",
            code: "# Function Definition\ndef greet(name):\n    return f'Hello, {name}!'\n\n# Function with Default Parameter\ndef add(a, b=0):\n    return a + b\n\n# Lambda Function\nmultiply = lambda a, b: a * b\n\nprint(greet('World'))  # 'Hello, World!'\nprint(add(5, 3))       # 8\nprint(add(5))          # 5\nprint(multiply(4, 2))  # 8",
          },
        ],
      },
      features: {
        title: "Key Features",
        description: "Explore the powerful features that make Python a versatile language.",
        list: [
          {
            title: "Readability",
            description:
              "Python's syntax is designed to be readable and straightforward, using indentation to define code blocks.",
          },
          {
            title: "Extensive Standard Library",
            description: "Python comes with a large standard library that provides tools suited to many tasks.",
          },
          {
            title: "Dynamic Typing",
            description:
              "Variables in Python do not need explicit declaration to reserve memory space, and the type of a variable is determined at runtime.",
          },
          {
            title: "Interpreted Language",
            description: "Python code is executed line by line, which makes debugging easier.",
          },
          {
            title: "Object-Oriented",
            description:
              "Python supports object-oriented programming with classes and objects, inheritance, and encapsulation.",
          },
        ],
      },
      resources: {
        title: "Learning Resources",
        description: "Discover helpful resources to deepen your Python knowledge.",
        links: [
          {
            title: "Python.org",
            url: "https://www.python.org/doc/",
            description: "Official Python documentation.",
          },
          {
            title: "Real Python",
            url: "https://realpython.com/",
            description: "Tutorials, articles, and news about Python programming.",
          },
          {
            title: "Automate the Boring Stuff with Python",
            url: "https://automatetheboringstuff.com/",
            description: "Practical programming for total beginners.",
          },
          {
            title: "Python Crash Course",
            url: "https://nostarch.com/pythoncrashcourse2e",
            description: "A hands-on, project-based introduction to programming.",
          },
        ],
      },
    },
  },
  // Add more languages...
}

export default function LearnPage() {
  const params = useParams()
  const router = useRouter()
  const language = params.language as string

  const [content, setContent] = useState<LanguageContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("basics")

  useEffect(() => {
    // Fetch language content
    const fetchContent = async () => {
      setLoading(true)

      try {
        // In a real app, fetch from database
        // For now, use sample data
        const languageContent = languageContents[language]

        if (!languageContent) {
          router.push("/compiler")
          return
        }

        setContent(languageContent)
      } catch (error) {
        console.error("Error fetching language content:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchContent()
  }, [language, router])

  if (loading) {
    return (
      <div className="container py-12 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Loading Content...</h2>
          <div className="animate-pulse h-4 bg-muted rounded w-48 mx-auto"></div>
        </div>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="container py-12 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Content Not Found</h2>
          <p className="text-muted-foreground mb-6">The requested language content could not be found.</p>
          <Link href="/compiler">
            <Button>Back to Compiler</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12">
      <div className="mb-8">
        <Link href="/compiler" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Compiler
        </Link>
        <div className="flex items-center mt-2">
          <span className="text-4xl mr-3">{content.icon}</span>
          <div>
            <h1 className="text-3xl font-bold">{content.title}</h1>
            <p className="text-muted-foreground">{content.description}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Learning Path</CardTitle>
            <CardDescription>Explore {content.title} concepts</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs
              defaultValue="basics"
              orientation="vertical"
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="flex flex-col h-auto w-full">
                <TabsTrigger value="basics" className="justify-start">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Basics
                </TabsTrigger>
                <TabsTrigger value="features" className="justify-start">
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Key Features
                </TabsTrigger>
                <TabsTrigger value="resources" className="justify-start">
                  <FileCode className="mr-2 h-4 w-4" />
                  Resources
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
          <CardFooter>
            <div className="w-full">
              <Link href={`/quizzes/${language}`}>
                <Button className="w-full">
                  Take a Quiz
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-3">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsContent value="basics" className="m-0">
              <CardHeader>
                <CardTitle>{content.sections.basics.title}</CardTitle>
                <CardDescription>{content.sections.basics.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {content.sections.basics.content.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-muted-foreground"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <div className="space-y-6">
                  <h3 className="text-lg font-medium">Code Examples</h3>
                  {content.sections.basics.examples.map((example, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="space-y-2"
                    >
                      <h4 className="font-medium">{example.title}</h4>
                      <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto font-mono text-sm">
                        {example.code}
                      </pre>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </TabsContent>

            <TabsContent value="features" className="m-0">
              <CardHeader>
                <CardTitle>{content.sections.features.title}</CardTitle>
                <CardDescription>{content.sections.features.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {content.sections.features.list.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex"
                    >
                      <div className="mr-4 mt-1">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </TabsContent>

            <TabsContent value="resources" className="m-0">
              <CardHeader>
                <CardTitle>{content.sections.resources.title}</CardTitle>
                <CardDescription>{content.sections.resources.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {content.sections.resources.links.map((resource, index) => (
                    <motion.a
                      key={index}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="block p-4 border rounded-lg hover:bg-muted transition-colors"
                    >
                      <h3 className="text-lg font-medium">{resource.title}</h3>
                      <p className="text-sm text-muted-foreground">{resource.description}</p>
                    </motion.a>
                  ))}
                </div>
              </CardContent>
            </TabsContent>
          </Tabs>
        </Card>
      </div>

      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Ready to Practice?</CardTitle>
            <CardDescription>Apply what you've learned by writing some {content.title} code.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4">
            <Link href={`/compiler?language=${language}`} className="flex-1">
              <Button className="w-full">
                <Code className="mr-2 h-4 w-4" />
                Open in Compiler
              </Button>
            </Link>
            <Link href={`/quizzes/${language}`} className="flex-1">
              <Button variant="outline" className="w-full">
                <BookOpen className="mr-2 h-4 w-4" />
                Take a Quiz
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
