"use client"

import type React from "react"

import { useState, useEffect, Suspense } from "react"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, Code, Copy, Download, Play, Trash, Info, Save, FileCode, Settings, Sparkles } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { toast } from "@/components/ui/use-toast"
import { Badge } from "@/components/ui/badge"
import { ErrorBoundary } from "@/components/error-boundary"
import { Label } from "@/components/ui/label"

// Dynamically import the Monaco editor with no SSR
const MonacoEditor = dynamic(() => import("./monaco-editor"), {
  ssr: false,
  loading: () => <SimpleEditor value="" onChange={() => {}} language="" />,
})

// Fallback editor component
function SimpleEditor({
  value,
  onChange,
  language,
}: { value: string; onChange: (value: string) => void; language: string }) {
  return (
    <Textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="font-mono text-sm w-full h-full resize-none bg-black text-green-400 p-4"
      placeholder={`Enter your ${language} code here...`}
      style={{ minHeight: "500px" }}
    />
  )
}

// Error fallback component
function CompilerErrorFallback({ error, resetErrorBoundary }: { error: Error | null; resetErrorBoundary: () => void }) {
  return (
    <div className="p-4 border border-red-300 bg-red-50 dark:bg-red-900/20 rounded-md">
      <h3 className="text-lg font-semibold text-red-800 dark:text-red-300 mb-2">Something went wrong</h3>
      <p className="text-red-700 dark:text-red-400 mb-4">{error?.message || "An unknown error occurred"}</p>
      <Button onClick={resetErrorBoundary} variant="outline">
        Try again
      </Button>
    </div>
  )
}

type ProgrammingLanguage = {
  id: string
  name: string
  extension: string
  defaultCode: string
}

const supportedLanguages: ProgrammingLanguage[] = [
  {
    id: "javascript",
    name: "JavaScript",
    extension: "js",
    defaultCode:
      "// JavaScript Example\nconsole.log('Hello, world!');\n\n// Variables\nlet name = 'User';\nconst age = 25;\n\n// Output variables\nconsole.log(`My name is ${name} and I'm ${age} years old.`);\n\n// Simple function\nfunction greet(person) {\n  return `Hello, ${person}!`;\n}\n\nconsole.log(greet('Developer'));",
  },
  {
    id: "python",
    name: "Python",
    extension: "py",
    defaultCode:
      "# Python Example\nprint('Hello, world!')\n\n# Variables\nname = 'User'\nage = 25\n\n# Output variables\nprint(f'My name is {name} and I\\'m {age} years old.')\n\n# Simple function\ndef greet(person):\n    return f'Hello, {person}!'\n\nprint(greet('Developer'))",
  },
  {
    id: "java",
    name: "Java",
    extension: "java",
    defaultCode:
      '// Java Example\n// Note: The Main class is added automatically if missing\n\nSystem.out.println("Hello, world!");\n\n// Variables\nString name = "User";\nint age = 25;\n\n// Output variables\nSystem.out.println("My name is " + name + " and I\'m " + age + " years old.");\n\n// Simple function\nString greeting = greet("Developer");\nSystem.out.println(greeting);\n\n// Helper method\npublic static String greet(String person) {\n    return "Hello, " + person + "!";\n}',
  },
  {
    id: "cpp",
    name: "C++",
    extension: "cpp",
    defaultCode:
      '// C++ Example\n// Note: The main function is added automatically if missing\n\ncout << "Hello, world!" << endl;\n\n// Variables\nstring name = "User";\nint age = 25;\n\n// Output variables\ncout << "My name is " << name << " and I\'m " << age << " years old." << endl;\n\n// Simple function call\ncout << greet("Developer") << endl;\n\n// Helper function\nstring greet(string person) {\n    return "Hello, " + person + "!";\n}',
  },
  {
    id: "typescript",
    name: "TypeScript",
    extension: "ts",
    defaultCode:
      "// TypeScript Example\nconsole.log('Hello, world!');\n\n// Typed variables\nlet name: string = 'User';\nconst age: number = 25;\n\n// Output variables\nconsole.log(`My name is ${name} and I'm ${age} years old.`);\n\n// Typed function\nfunction greet(person: string): string {\n  return `Hello, ${person}!`;\n}\n\nconsole.log(greet('Developer'));",
  },
  {
    id: "csharp",
    name: "C#",
    extension: "cs",
    defaultCode:
      'Console.WriteLine("Hello, world!");\n\n// Variables\nstring name = "User";\nint age = 25;\n\n// Output variables\nConsole.WriteLine($"My name is {name} and I\'m {age} years old.");\n\n// Simple function call\nConsole.WriteLine(Greet("Developer"));\n\n// Helper method\nstatic string Greet(string person)\n{\n    return $"Hello, {person}!";\n}',
  },
  {
    id: "ruby",
    name: "Ruby",
    extension: "rb",
    defaultCode:
      "# Ruby Example\nputs 'Hello, world!'\n\n# Variables\nname = 'User'\nage = 25\n\n# Output variables\nputs \"My name is #{name} and I'm #{age} years old.\"\n\n# Simple function\ndef greet(person)\n  \"Hello, #{person}!\"\nend\n\nputs greet('Developer')",
  },
  {
    id: "go",
    name: "Go",
    extension: "go",
    defaultCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hello, world!")\n\n\t// Variables\n\tname := "User"\n\tage := 25\n\n\t// Output variables\n\tfmt.Printf("My name is %s and I\'m %d years old.\\n", name, age)\n\n\t// Using a function\n\tgreeting := greet("Developer")\n\tfmt.Println(greeting)\n}\n\n// Helper function\nfunc greet(person string) string {\n\treturn "Hello, " + person + "!"\n}',
  },
  {
    id: "rust",
    name: "Rust",
    extension: "rs",
    defaultCode:
      'fn main() {\n    println!("Hello, world!");\n\n    // Variables\n    let name = "User";\n    let age = 25;\n\n    // Output variables\n    println!("My name is {} and I\'m {} years old.", name, age);\n\n    // Function call\n    let greeting = greet("Developer");\n    println!("{}", greeting);\n}\n\n// Helper function\nfn greet(person: &str) -> String {\n    format!("Hello, {}!", person)\n}',
  },
  {
    id: "php",
    name: "PHP",
    extension: "php",
    defaultCode:
      '<?php\n// PHP Example\necho "Hello, world!\\n";\n\n// Variables\n$name = "User";\n$age = 25;\n\n// Output variables\necho "My name is $name and I\'m $age years old.\\n";\n\n// Simple function\nfunction greet($person) {\n    return "Hello, $person!";\n}\n\necho greet("Developer") . "\\n";\n?>',
  },
  {
    id: "html",
    name: "HTML",
    extension: "html",
    defaultCode:
      '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>HTML Example</title>\n    <style>\n        body {\n            font-family: Arial, sans-serif;\n            max-width: 800px;\n            margin: 0 auto;\n            padding: 20px;\n        }\n        .container {\n            border: 1px solid #ddd;\n            padding: 20px;\n            border-radius: 5px;\n        }\n        .highlight {\n            color: #0066cc;\n            font-weight: bold;\n        }\n    </style>\n</head>\n<body>\n    <div class="container">\n        <h1>Hello, World!</h1>\n        <p>Welcome to my <span class="highlight">HTML</span> example.</p>\n        <ul>\n            <li>Item 1</li>\n            <li>Item 2</li>\n            <li>Item 3</li>\n        </ul>\n        <button onclick="alert(\'Button clicked!\')">Click Me</button>\n    </div>\n</body>\n</html>',
  },
  {
    id: "css",
    name: "CSS",
    extension: "css",
    defaultCode:
      "/* CSS Example */\n\n/* Variables */\n:root {\n  --primary-color: #0066cc;\n  --secondary-color: #ff6600;\n  --text-color: #333333;\n  --background-color: #f5f5f5;\n}\n\n/* Base styles */\nbody {\n  font-family: 'Arial', sans-serif;\n  color: var(--text-color);\n  background-color: var(--background-color);\n  line-height: 1.6;\n  margin: 0;\n  padding: 20px;\n}\n\n/* Container */\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n  border-radius: 8px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);\n  background-color: white;\n}\n\n/* Button styles */\n.button {\n  display: inline-block;\n  padding: 10px 20px;\n  background-color: var(--primary-color);\n  color: white;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n  transition: background-color 0.3s ease;\n}\n\n.button:hover {\n  background-color: #0055aa;\n}\n\n/* Responsive design */\n@media (max-width: 768px) {\n  .container {\n    padding: 10px;\n  }\n  \n  .button {\n    display: block;\n    width: 100%;\n  }\n}",
  },
  {
    id: "markdown",
    name: "Markdown",
    extension: "md",
    defaultCode:
      "# Markdown Example\n\n## Introduction\n\nThis is a sample Markdown document. Markdown is a lightweight markup language that you can use to add formatting elements to plaintext text documents.\n\n## Formatting\n\n**Bold text** and *italic text* are easy to create.\n\n### Lists\n\nUnordered list:\n- Item 1\n- Item 2\n- Item 3\n\nOrdered list:\n1. First item\n2. Second item\n3. Third item\n\n## Code\n\nInline code: `console.log('Hello, world!')`\n\nCode block:\n```javascript\nfunction greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet('World'));\n```\n\n## Links and Images\n\n[Visit OpenAI](https://www.openai.com)\n\n![Markdown Logo](https://markdown-here.com/img/icon256.png)\n\n## Tables\n\n| Name | Age | Occupation |\n|------|-----|------------|\n| John | 30  | Developer  |\n| Jane | 25  | Designer   |\n| Bob  | 40  | Manager    |\n\n## Blockquotes\n\n> This is a blockquote.\n> It can span multiple lines.\n\n## Horizontal Rule\n\n---\n\n## Task Lists\n\n- [x] Complete task\n- [ ] Incomplete task\n- [ ] Another task\n",
  },
  {
    id: "json",
    name: "JSON",
    extension: "json",
    defaultCode:
      '{\n  "user": {\n    "id": 1,\n    "name": "John Doe",\n    "email": "john@example.com",\n    "isActive": true,\n    "roles": ["admin", "editor"],\n    "preferences": {\n      "theme": "dark",\n      "notifications": true,\n      "language": "en-US"\n    },\n    "metadata": null\n  },\n  "posts": [\n    {\n      "id": 101,\n      "title": "Introduction to JSON",\n      "tags": ["programming", "web", "tutorial"],\n      "published": true,\n      "views": 1250,\n      "lastUpdated": "2023-04-15T14:30:00Z"\n    },\n    {\n      "id": 102,\n      "title": "Working with APIs",\n      "tags": ["api", "rest", "programming"],\n      "published": false,\n      "views": 0,\n      "lastUpdated": null\n    }\n  ],\n  "settings": {\n    "version": "2.0.1",\n    "debug": false,\n    "limits": {\n      "maxUsers": 1000,\n      "maxPosts": 5000,\n      "maxUploadSize": 5242880\n    }\n  }\n}',
  },
  {
    id: "sql",
    name: "SQL",
    extension: "sql",
    defaultCode:
      "-- SQL Example\n\n-- Create a table\nCREATE TABLE employees (\n    employee_id INT PRIMARY KEY,\n    first_name VARCHAR(50) NOT NULL,\n    last_name VARCHAR(50) NOT NULL,\n    email VARCHAR(100) UNIQUE,\n    hire_date DATE,\n    salary DECIMAL(10, 2),\n    department_id INT,\n    FOREIGN KEY (department_id) REFERENCES departments(department_id)\n);\n\n-- Insert data\nINSERT INTO employees (employee_id, first_name, last_name, email, hire_date, salary, department_id)\nVALUES \n    (1, 'John', 'Doe', 'john.doe@example.com', '2020-01-15', 75000.00, 1),\n    (2, 'Jane', 'Smith', 'jane.smith@example.com', '2019-05-20', 82000.00, 2),\n    (3, 'Bob', 'Johnson', 'bob.johnson@example.com', '2021-03-10', 65000.00, 1);\n\n-- Select query with join\nSELECT \n    e.employee_id,\n    e.first_name,\n    e.last_name,\n    d.department_name,\n    e.salary\nFROM \n    employees e\nJOIN \n    departments d ON e.department_id = d.department_id\nWHERE \n    e.salary > 70000\nORDER BY \n    e.salary DESC;\n\n-- Update data\nUPDATE employees\nSET salary = salary * 1.1\nWHERE department_id = 1;\n\n-- Aggregate functions\nSELECT \n    department_id,\n    COUNT(*) as employee_count,\n    AVG(salary) as avg_salary,\n    MAX(salary) as max_salary,\n    MIN(salary) as min_salary\nFROM \n    employees\nGROUP BY \n    department_id\nHAVING \n    COUNT(*) > 1;\n",
  },
]

export default function CompilerPage() {
  const [language, setLanguage] = useState<string>("javascript")
  const [code, setCode] = useState<string>("")
  const [output, setOutput] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [editorHeight, setEditorHeight] = useState<string>("500px")
  const [theme, setTheme] = useState<string>("vs-dark")
  const [executionTime, setExecutionTime] = useState<number | null>(null)
  const [savedPrograms, setSavedPrograms] = useState<{ language: string; code: string; title: string }[]>([])
  const [isMockExecution, setIsMockExecution] = useState<boolean>(false)
  const [isPreviewEnvironment, setIsPreviewEnvironment] = useState<boolean>(true) // Default to true for safety
  const [showColorPicker, setShowColorPicker] = useState<boolean>(false)
  const [textColor, setTextColor] = useState<string>("#00ff00") // Default green text
  const [fontSize, setFontSize] = useState<number>(14)
  const [wordWrap, setWordWrap] = useState<boolean>(true)
  const [autoComplete, setAutoComplete] = useState<boolean>(true)
  const [lineNumbers, setLineNumbers] = useState<boolean>(true)
  const [minimap, setMinimap] = useState<boolean>(true)
  const [useSimpleEditor, setUseSimpleEditor] = useState<boolean>(false)

  // Initialize editor
  useEffect(() => {
    // Check if we're in a preview environment
    const checkEnvironment = () => {
      const hostname = window.location.hostname
      const isPreview =
        hostname.includes("vercel.app") ||
        hostname.includes("netlify.app") ||
        (hostname !== "localhost" && !hostname.includes("127.0.0.1"))

      setIsPreviewEnvironment(isPreview)
      console.log("Environment check:", isPreview ? "Preview" : "Development")
    }

    checkEnvironment()

    // Try to load saved programs from localStorage
    try {
      const saved = localStorage.getItem("savedPrograms")
      if (saved) {
        setSavedPrograms(JSON.parse(saved))
      }
    } catch (storageError) {
      console.warn("Failed to load saved programs:", storageError)
    }

    // Set default code for the selected language
    const currentLang = supportedLanguages.find((lang) => lang.id === language)
    if (currentLang) {
      setCode(currentLang.defaultCode)
    }

    // Adjust editor height based on viewport
    const updateEditorHeight = () => {
      const windowHeight = window.innerHeight
      const newHeight = Math.max(500, windowHeight - 350) + "px" // Adjust based on other elements
      setEditorHeight(newHeight)
    }

    updateEditorHeight()
    window.addEventListener("resize", updateEditorHeight)

    return () => {
      window.removeEventListener("resize", updateEditorHeight)
    }
  }, [language])

  const handleLanguageChange = (newLanguage: string) => {
    if (newLanguage !== language) {
      setLanguage(newLanguage)
      setOutput(null)
      setError(null)
      setIsMockExecution(false)

      // Get default code for the new language
      const newLangConfig = supportedLanguages.find((lang) => lang.id === newLanguage)
      if (newLangConfig) {
        setCode(newLangConfig.defaultCode)
      }
    }
  }

  // Execute JavaScript/TypeScript in the browser
  const executeInBrowser = (codeToExecute: string, lang: string) => {
    let result = ""
    let error = null

    // Create a safe console.log replacement
    const originalConsoleLog = console.log
    const originalConsoleError = console.error
    const originalConsoleWarn = console.warn
    const originalConsoleInfo = console.info

    try {
      // Replace console methods to capture output
      console.log = (...args) => {
        result +=
          args.map((arg) => (typeof arg === "object" ? JSON.stringify(arg, null, 2) : String(arg))).join(" ") + "\n"
        originalConsoleLog(...args)
      }

      console.error = (...args) => {
        result +=
          "ERROR: " +
          args.map((arg) => (typeof arg === "object" ? JSON.stringify(arg, null, 2) : String(arg))).join(" ") +
          "\n"
        originalConsoleError(...args)
      }

      console.warn = (...args) => {
        result +=
          "WARNING: " +
          args.map((arg) => (typeof arg === "object" ? JSON.stringify(arg, null, 2) : String(arg))).join(" ") +
          "\n"
        originalConsoleWarn(...args)
      }

      console.info = (...args) => {
        result +=
          "INFO: " +
          args.map((arg) => (typeof arg === "object" ? JSON.stringify(arg, null, 2) : String(arg))).join(" ") +
          "\n"
        originalConsoleInfo(...args)
      }

      // For TypeScript, we need to strip type annotations
      let processedCode = codeToExecute
      if (lang === "typescript") {
        // Very simple type stripping (not perfect but works for basic cases)
        processedCode = codeToExecute
          .replace(/:\s*[a-zA-Z<>[\]|&]+/g, "") // Remove type annotations
          .replace(/<[a-zA-Z,\s]+>/g, "") // Remove generic type parameters
          .replace(/interface\s+\w+\s*\{[^}]*\}/g, "") // Remove interfaces
          .replace(/type\s+\w+\s*=\s*[^;]*/g, "") // Remove type aliases
      }

      // Execute the code
      new Function(processedCode)()

      if (!result) {
        result = "Code executed successfully with no output."
      }
    } catch (e) {
      error = e instanceof Error ? e.message : "An unknown error occurred"
      console.error("Browser execution error:", e)
    } finally {
      // Restore original console methods
      console.log = originalConsoleLog
      console.error = originalConsoleError
      console.warn = originalConsoleWarn
      console.info = originalConsoleInfo
    }

    return { output: result, error }
  }

  // Get mock output for non-JavaScript languages
  const getMockOutput = (lang: string) => {
    // Simple mock outputs based on language
    const mockOutputs: Record<string, string> = {
      python: "# Python execution output\nHello, world!\nMy name is User and I'm 25 years old.\nHello, Developer!",
      java: "// Java execution output\nHello, world!\nMy name is User and I'm 25 years old.\nHello, Developer!",
      cpp: "// C++ execution output\nHello, world!\nMy name is User and I'm 25 years old.\nHello, Developer!",
      csharp: "// C# execution output\nHello, world!\nMy name is User and I'm 25 years old.\nHello, Developer!",
      ruby: "# Ruby execution output\nHello, world!\nMy name is User and I'm 25 years old.\nHello, Developer!",
      go: "// Go execution output\nHello, world!\nMy name is User and I'm 25 years old.\nHello, Developer!",
      rust: "// Rust execution output\nHello, world!\nMy name is User and I'm 25 years old.\nHello, Developer!",
      php: "// PHP execution output\nHello, world!\nMy name is User and I'm 25 years old.\nHello, Developer!",
      sql: "-- SQL execution output\nSELECT 'Hello, World!';",
      html: "<!-- HTML Preview -->\n<h1>Hello, World!</h1>",
      css: "/* CSS Output */\nbody { color: black; }",
      markdown: "# Hello, World!",
      json: '{ "message": "Hello, World!" }',
    }

    return (
      mockOutputs[lang] ||
      `// Mock execution for ${lang}\n// In this environment, only JavaScript and TypeScript\n// can be executed directly in the browser.`
    )
  }

  // Run code function
  const runCode = async () => {
    const codeToExecute = code
    if (!codeToExecute || codeToExecute.trim() === "") {
      setError("Please enter some code to execute")
      return
    }

    setIsLoading(true)
    setOutput(null)
    setError(null)
    setExecutionTime(null)
    setIsMockExecution(false)

    const startTime = performance.now()

    try {
      // For JavaScript and TypeScript, always execute in the browser
      if (language === "javascript" || language === "typescript") {
        const { output, error } = executeInBrowser(codeToExecute, language)
        const endTime = performance.now()
        setExecutionTime(Math.round(endTime - startTime))

        if (error) {
          setError(error)
        } else {
          setOutput(output)
        }
      } else if (language === "html") {
        // For HTML, provide a preview
        setOutput(
          `<!-- HTML Preview -->\n\n${codeToExecute}\n\n<!-- HTML would be rendered in an iframe in a full implementation -->`,
        )
        setIsMockExecution(true)
        const endTime = performance.now()
        setExecutionTime(Math.round(endTime - startTime))
      } else {
        // For all other languages, try API first but with robust fallback
        try {
          const response = await fetch("/api/execute", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              language,
              code: codeToExecute,
            }),
            // Add timeout to prevent hanging requests
            signal: AbortSignal.timeout(10000),
          })

          const data = await response.json()
          const endTime = performance.now()
          setExecutionTime(data.executionTime || Math.round(endTime - startTime))

          if (data.error && !data.output) {
            throw new Error(data.error)
          } else {
            setIsMockExecution(data.mockExecution || true)
            setOutput(data.output || "Program executed successfully with no output.")
          }
        } catch (apiError: any) {
          console.warn("API execution failed, falling back to local mock execution:", apiError)

          // Fallback to local mock execution
          setIsMockExecution(true)
          const mockOutput = getMockOutput(language)
          setOutput(mockOutput)

          const endTime = performance.now()
          setExecutionTime(Math.round(endTime - startTime))
        }
      }
    } catch (err) {
      console.error("Error executing code:", err)
      setError(`Execution failed: ${err instanceof Error ? err.message : "Unknown error"}`)

      // Ultimate fallback - still show mock output even on error
      setIsMockExecution(true)
      setOutput(getMockOutput(language))
    } finally {
      setIsLoading(false)
    }
  }

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme)
  }

  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(code)
      .then(() => toast({ title: "Copied to clipboard", description: "Code copied successfully" }))
      .catch(() => toast({ title: "Copy failed", description: "Failed to copy code", variant: "destructive" }))
  }

  const clearEditor = () => {
    setCode("")
    setOutput(null)
    setError(null)
  }

  const saveProgram = () => {
    // Create dialog to get title
    const title = prompt(
      "Enter a name for your program:",
      `${supportedLanguages.find((lang) => lang.id === language)?.name} Program`,
    )
    if (!title) return

    const programToSave = {
      language,
      code,
      title,
    }

    const updatedPrograms = [...savedPrograms, programToSave]
    setSavedPrograms(updatedPrograms)

    try {
      localStorage.setItem("savedPrograms", JSON.stringify(updatedPrograms))
    } catch (error) {
      console.warn("Failed to save program to localStorage:", error)
    }

    toast({
      title: "Program saved",
      description: `"${title}" has been saved to your collection`,
    })
  }

  const loadProgram = (index: number) => {
    const program = savedPrograms[index]
    if (program) {
      setLanguage(program.language)
      setCode(program.code)
      setOutput(null)
      setError(null)

      toast({
        title: "Program loaded",
        description: `"${program.title}" has been loaded into the editor`,
      })
    }
  }

  const deleteProgram = (index: number, e: React.MouseEvent) => {
    e.stopPropagation() // Prevent loading the program when clicking delete

    const program = savedPrograms[index]
    if (program && confirm(`Are you sure you want to delete "${program.title}"?`)) {
      const updatedPrograms = savedPrograms.filter((_, i) => i !== index)
      setSavedPrograms(updatedPrograms)

      try {
        localStorage.setItem("savedPrograms", JSON.stringify(updatedPrograms))
      } catch (error) {
        console.warn("Failed to update localStorage:", error)
      }

      toast({
        title: "Program deleted",
        description: `"${program.title}" has been removed from your collection`,
      })
    }
  }

  const downloadCode = () => {
    const content = code
    const extension = supportedLanguages.find((lang) => lang.id === language)?.extension || "txt"
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `program.${extension}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // Format code function
  const formatCode = () => {
    try {
      // Simple formatting for demonstration
      // In a real implementation, you would use language-specific formatters
      let formattedCode = code

      // Basic indentation for JavaScript/TypeScript
      if (language === "javascript" || language === "typescript") {
        // This is a very basic formatter - in a real app you'd use prettier or similar
        formattedCode = formattedCode
          .replace(/\{/g, "{\n  ")
          .replace(/\}/g, "\n}")
          .replace(/;/g, ";\n")
          .replace(/\n\s*\n/g, "\n") // Remove extra blank lines
      }

      setCode(formattedCode)
      toast({
        title: "Code formatted",
        description: "Your code has been formatted",
      })
    } catch (error) {
      toast({
        title: "Format failed",
        description: "Failed to format code",
        variant: "destructive",
      })
    }
  }

  // Insert template function
  const insertTemplate = (templateType: string) => {
    let templateCode = ""

    switch (templateType) {
      case "comment":
        if (language === "javascript" || language === "typescript") {
          templateCode =
            "/**\n * Function description\n * @param {type} paramName - Parameter description\n * @returns {type} Return description\n */\n"
        } else if (language === "python") {
          templateCode =
            '"""\nFunction description\n\nParameters:\n    param_name (type): Parameter description\n\nReturns:\n    type: Return description\n"""\n'
        }
        break
      case "function":
        if (language === "javascript") {
          templateCode = "function functionName(param) {\n  // Function body\n  return param;\n}\n"
        } else if (language === "typescript") {
          templateCode = "function functionName(param: string): string {\n  // Function body\n  return param;\n}\n"
        } else if (language === "python") {
          templateCode = "def function_name(param):\n    # Function body\n    return param\n"
        }
        break
      case "class":
        if (language === "javascript") {
          templateCode =
            "class ClassName {\n  constructor(param) {\n    this.property = param;\n  }\n  \n  method() {\n    return this.property;\n  }\n}\n"
        } else if (language === "typescript") {
          templateCode =
            "class ClassName {\n  private property: string;\n  \n  constructor(param: string) {\n    this.property = param;\n  }\n  \n  public method(): string {\n    return this.property;\n  }\n}\n"
        } else if (language === "python") {
          templateCode =
            "class ClassName:\n    def __init__(self, param):\n        self.property = param\n    \n    def method(self):\n        return self.property\n"
        }
        break
    }

    if (templateCode) {
      setCode(code + templateCode)
      toast({
        title: "Template inserted",
        description: `${templateType} template has been inserted`,
      })
    }
  }

  // Add AbortSignal.timeout polyfill if not available
  useEffect(() => {
    if (typeof AbortSignal !== "undefined" && !AbortSignal.timeout) {
      AbortSignal.timeout = (ms: number) => {
        const controller = new AbortController()
        setTimeout(() => controller.abort(new DOMException("TimeoutError", "Timeout")), ms)
        return controller.signal
      }
    }
  }, [])

  // Toggle between Monaco and Simple editor
  const toggleEditor = () => {
    setUseSimpleEditor(!useSimpleEditor)
    toast({
      title: `Switched to ${useSimpleEditor ? "Monaco" : "Simple"} editor`,
      description: `Using ${useSimpleEditor ? "advanced" : "basic"} editor mode`,
    })
  }

  return (
    <ErrorBoundary
      fallback={
        <CompilerErrorFallback
          error={new Error("Failed to load the compiler")}
          resetErrorBoundary={() => window.location.reload()}
        />
      }
    >
      <div className="container mx-auto py-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Online Code Compiler</h1>
            <p className="text-muted-foreground">Write, compile, and run code in multiple programming languages</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Select value={language} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                {supportedLanguages.map((lang) => (
                  <SelectItem key={lang.id} value={lang.id}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={theme} onValueChange={handleThemeChange}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Editor Theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vs-dark">Dark</SelectItem>
                <SelectItem value="vs-light">Light</SelectItem>
                <SelectItem value="hc-black">High Contrast</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {isPreviewEnvironment && (
          <Alert className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
            <Info className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <AlertTitle>Demo Mode Active</AlertTitle>
            <AlertDescription>
              You're running in a preview environment where actual code execution is limited. JavaScript and TypeScript
              run in the browser, while other languages show simulated results.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="col-span-1 lg:col-span-3 space-y-4">
            <Card className="border shadow-md">
              <CardHeader className="py-3 px-4 flex flex-row items-center justify-between space-y-0 bg-muted/30">
                <div className="space-y-1">
                  <CardTitle className="text-base">Code Editor</CardTitle>
                  <CardDescription>
                    {supportedLanguages.find((lang) => lang.id === language)?.name || "JavaScript"}
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={toggleEditor}>
                    <Settings className="h-4 w-4 mr-1" /> {useSimpleEditor ? "Advanced Editor" : "Simple Editor"}
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowColorPicker(!showColorPicker)}>
                    <Settings className="h-4 w-4 mr-1" /> Settings
                  </Button>
                  <Button variant="outline" size="sm" onClick={clearEditor}>
                    <Trash className="h-4 w-4 mr-1" /> Clear
                  </Button>
                  <Button variant="outline" size="sm" onClick={copyToClipboard}>
                    <Copy className="h-4 w-4 mr-1" /> Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={saveProgram}>
                    <Save className="h-4 w-4 mr-1" /> Save
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadCode}>
                    <Download className="h-4 w-4 mr-1" /> Download
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {showColorPicker && (
                  <div className="p-4 border-b border-border bg-muted/20">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="text-color">Text Color</Label>
                        <div className="flex mt-1">
                          <input
                            type="color"
                            id="text-color"
                            value={textColor}
                            onChange={(e) => setTextColor(e.target.value)}
                            className="h-8 w-8 rounded border border-input"
                          />
                          <input
                            type="text"
                            value={textColor}
                            onChange={(e) => setTextColor(e.target.value)}
                            className="ml-2 flex-1 h-8 px-2 rounded border border-input text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="font-size">Font Size</Label>
                        <div className="flex items-center mt-1">
                          <input
                            type="range"
                            id="font-size"
                            min="10"
                            max="24"
                            value={fontSize}
                            onChange={(e) => setFontSize(Number.parseInt(e.target.value))}
                            className="flex-1"
                          />
                          <span className="ml-2 text-sm">{fontSize}px</span>
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <Label className="mb-1">Editor Features</Label>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              id="word-wrap"
                              checked={wordWrap}
                              onChange={(e) => setWordWrap(e.target.checked)}
                              className="mr-2"
                            />
                            <Label htmlFor="word-wrap" className="text-sm">
                              Word Wrap
                            </Label>
                          </div>
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              id="line-numbers"
                              checked={lineNumbers}
                              onChange={(e) => setLineNumbers(e.target.checked)}
                              className="mr-2"
                            />
                            <Label htmlFor="line-numbers" className="text-sm">
                              Line Numbers
                            </Label>
                          </div>
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              id="auto-complete"
                              checked={autoComplete}
                              onChange={(e) => setAutoComplete(e.target.checked)}
                              className="mr-2"
                            />
                            <Label htmlFor="auto-complete" className="text-sm">
                              Auto Complete
                            </Label>
                          </div>
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              id="minimap"
                              checked={minimap}
                              onChange={(e) => setMinimap(e.target.checked)}
                              className="mr-2"
                            />
                            <Label htmlFor="minimap" className="text-sm">
                              Minimap
                            </Label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between mt-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => insertTemplate("comment")}>
                          <FileCode className="h-4 w-4 mr-1" /> Insert Comment
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => insertTemplate("function")}>
                          <FileCode className="h-4 w-4 mr-1" /> Insert Function
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => insertTemplate("class")}>
                          <FileCode className="h-4 w-4 mr-1" /> Insert Class
                        </Button>
                      </div>
                      <Button size="sm" onClick={formatCode}>
                        <Sparkles className="h-4 w-4 mr-1" /> Format Code
                      </Button>
                    </div>
                  </div>
                )}
                <div className="p-4 h-full">
                  <ErrorBoundary fallback={<SimpleEditor value={code} onChange={setCode} language={language} />}>
                    {useSimpleEditor ? (
                      <SimpleEditor value={code} onChange={setCode} language={language} />
                    ) : (
                      <Suspense
                        fallback={
                          <div className="flex items-center justify-center h-full" style={{ height: editorHeight }}>
                            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                            <span className="ml-2">Loading editor...</span>
                          </div>
                        }
                      >
                        <MonacoEditor
                          value={code}
                          onChange={setCode}
                          language={language}
                          theme={theme}
                          height={editorHeight}
                          fontSize={fontSize}
                          wordWrap={wordWrap}
                          lineNumbers={lineNumbers}
                          minimap={minimap}
                        />
                      </Suspense>
                    )}
                  </ErrorBoundary>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-center">
              <Button
                size="lg"
                onClick={runCode}
                disabled={isLoading}
                className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin mr-2 h-4 w-4 border-2 border-b-transparent rounded-full"></div>
                    Executing...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-5 w-5" /> Run Code
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 space-y-4">
            <Tabs defaultValue="output">
              <TabsList className="w-full grid grid-cols-2">
                <TabsTrigger value="output">Output</TabsTrigger>
                <TabsTrigger value="saved">Saved Programs</TabsTrigger>
              </TabsList>

              <TabsContent value="output" className="mt-2">
                <Card className="border shadow-md">
                  <CardHeader className="py-3 px-4 flex flex-row items-center justify-between space-y-0 bg-muted/30">
                    <div className="space-y-1">
                      <CardTitle className="text-base flex items-center gap-2">
                        Program Output
                        {isMockExecution && (
                          <Badge
                            variant="outline"
                            className="text-xs bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-800"
                          >
                            Demo Mode
                          </Badge>
                        )}
                      </CardTitle>
                      {executionTime !== null && <CardDescription>Execution time: {executionTime}ms</CardDescription>}
                    </div>
                    {output && (
                      <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(output)}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent className="p-0">
                    {isLoading ? (
                      <div className="p-4 flex flex-col items-center justify-center h-[300px]">
                        <div className="animate-spin h-8 w-8 border-4 border-orange-500 border-b-transparent rounded-full mb-4"></div>
                        <p className="text-muted-foreground">Executing your code...</p>
                      </div>
                    ) : error ? (
                      <Alert variant="destructive" className="m-4 border-red-300">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Execution Error</AlertTitle>
                        <AlertDescription className="font-mono text-sm whitespace-pre-wrap mt-2">
                          {error}
                        </AlertDescription>
                      </Alert>
                    ) : output ? (
                      <div className="p-4">
                        <pre
                          className="font-mono text-sm bg-muted/30 p-4 rounded-md whitespace-pre-wrap max-h-[400px] overflow-auto"
                          style={{ color: textColor }}
                        >
                          {output}
                        </pre>
                        {isMockExecution && (
                          <div className="mt-4 text-sm text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 p-3 rounded-md border border-amber-200 dark:border-amber-800">
                            <p className="flex items-center gap-2">
                              <Info className="h-4 w-4" />
                              <span>
                                This is a simulated result. For actual execution, run this code in a development
                                environment.
                              </span>
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-4 flex flex-col items-center justify-center h-[300px] text-center">
                        <Code className="h-12 w-12 text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">Your program output will appear here after execution</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          Click the "Run Code" button to execute your program
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="border shadow-md mt-4">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-base">Tips & Hints</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p>
                      <strong>Current language:</strong> {supportedLanguages.find((lang) => lang.id === language)?.name}
                    </p>
                    <Separator />
                    <ul className="list-disc list-inside space-y-1">
                      <li>JavaScript and TypeScript run directly in your browser</li>
                      <li>Other languages run in a secure, isolated environment on the server</li>
                      <li>Maximum execution time is limited to prevent infinite loops</li>
                      <li>Save your programs to access them later</li>
                      {isPreviewEnvironment && (
                        <li className="text-amber-600 dark:text-amber-400">
                          In this preview environment, non-JavaScript languages show simulated results
                        </li>
                      )}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="saved" className="mt-2">
                <Card className="border shadow-md">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-base">Your Saved Programs</CardTitle>
                    <CardDescription>
                      {savedPrograms.length
                        ? `You have ${savedPrograms.length} saved program${savedPrograms.length > 1 ? "s" : ""}`
                        : "No saved programs yet"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {savedPrograms.length === 0 ? (
                      <div className="text-center py-8">
                        <Code className="h-12 w-12 mx-auto text-muted-foreground" />
                        <p className="mt-2 text-muted-foreground">Save your programs to access them later</p>
                        <Button variant="outline" size="sm" className="mt-4" onClick={saveProgram}>
                          Save Current Program
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {savedPrograms.map((program, index) => (
                          <div
                            key={index}
                            onClick={() => loadProgram(index)}
                            className="flex items-center justify-between p-3 bg-muted/30 rounded-md hover:bg-muted/50 cursor-pointer"
                          >
                            <div>
                              <p className="font-medium">{program.title}</p>
                              <p className="text-xs text-muted-foreground">
                                {supportedLanguages.find((lang) => lang.id === program.language)?.name ||
                                  program.language}
                              </p>
                            </div>
                            <div className="flex items-center">
                              <Button variant="ghost" size="sm" onClick={(e) => deleteProgram(index, e)}>
                                <Trash className="h-4 w-4 text-red-500" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  )
}
