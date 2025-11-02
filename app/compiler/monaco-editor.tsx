"use client"

import { useEffect, useRef, useState } from "react"
import { Loader2 } from "lucide-react"

interface EditorProps {
  value: string
  onChange: (value: string) => void
  language: string
  theme?: string
  height?: string
  fontSize?: number
  wordWrap?: boolean
  lineNumbers?: boolean
  minimap?: boolean
}

function mapLanguage(language: string): string {
  const languageMap: Record<string, string> = {
    javascript: "javascript",
    typescript: "typescript",
    python: "python",
    java: "java",
    c: "c",
    cpp: "cpp",
    csharp: "csharp",
    go: "go",
    rust: "rust",
    php: "php",
    ruby: "ruby",
    swift: "swift",
    kotlin: "kotlin",
    objectivec: "objectivec",
    sql: "sql",
    json: "json",
    html: "html",
    css: "css",
    markdown: "markdown",
  }

  return languageMap[language] || "plaintext"
}

export default function MonacoEditor({
  value,
  onChange,
  language,
  theme = "vs-dark",
  height = "500px",
  fontSize = 14,
  wordWrap = true,
  lineNumbers = true,
  minimap = true,
}: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [editor, setEditor] = useState<any>(null)
  const [monaco, setMonaco] = useState<any>(null)
  const [loadError, setLoadError] = useState<boolean>(false)

  // Load Monaco editor
  useEffect(() => {
    if (typeof window === "undefined") return

    let isMounted = true

    const loadMonacoScript = () => {
      return new Promise<void>((resolve, reject) => {
        // Check if Monaco is already loaded
        if (window.monaco) {
          resolve()
          return
        }

        // Create a script element to load Monaco
        const script = document.createElement("script")
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/loader.min.js"
        script.async = true
        script.onload = () => resolve()
        script.onerror = () => reject(new Error("Failed to load Monaco editor script"))

        document.head.appendChild(script)
      })
    }

    const setupMonaco = () => {
      return new Promise<void>((resolve, reject) => {
        try {
          if (!window.require) {
            reject(new Error("Monaco loader not available"))
            return
          }

          // Configure Monaco loader
          window.require.config({
            paths: {
              vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs",
            },
          })

          // Define Monaco environment
          window.MonacoEnvironment = {
            getWorkerUrl: (_moduleId: string, label: string) => {
              const workerMap: Record<string, string> = {
                json: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/language/json/json.worker.js",
                css: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/language/css/css.worker.js",
                html: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/language/html/html.worker.js",
                typescript:
                  "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/language/typescript/ts.worker.js",
                javascript:
                  "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/language/typescript/ts.worker.js",
                default: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/editor/editor.worker.js",
              }

              if (label === "css" || label === "scss" || label === "less") {
                return workerMap.css
              }
              if (label === "html" || label === "handlebars" || label === "razor") {
                return workerMap.html
              }
              if (label === "typescript" || label === "javascript") {
                return workerMap.typescript
              }
              if (label === "json") {
                return workerMap.json
              }

              return workerMap.default
            },
          }

          // Load Monaco editor
          window.require(["vs/editor/editor.main"], () => {
            if (isMounted) {
              resolve()
            }
          })
        } catch (error) {
          reject(error)
        }
      })
    }

    const initMonaco = async () => {
      try {
        await loadMonacoScript()
        await setupMonaco()

        if (isMounted) {
          setMonaco(window.monaco)
          setIsLoaded(true)
        }
      } catch (error) {
        console.error("Failed to load Monaco editor:", error)
        if (isMounted) {
          setLoadError(true)
        }
      }
    }

    initMonaco()

    return () => {
      isMounted = false
      if (editor) {
        editor.dispose()
      }
    }
  }, [])

  // Initialize editor once Monaco is loaded
  useEffect(() => {
    if (!isLoaded || !monaco || !editorRef.current) return

    try {
      // Create editor instance
      const newEditor = monaco.editor.create(editorRef.current, {
        value,
        language: mapLanguage(language),
        theme,
        automaticLayout: true,
        minimap: { enabled: minimap },
        scrollBeyondLastLine: false,
        fontSize,
        fontFamily: "JetBrains Mono, Menlo, Monaco, Consolas, monospace",
        tabSize: 2,
        wordWrap: wordWrap ? "on" : "off",
        lineNumbers: lineNumbers ? "on" : "off",
        glyphMargin: false,
        folding: true,
        lineDecorationsWidth: 10,
        bracketPairColorization: {
          enabled: true,
        },
      })

      setEditor(newEditor)

      // Handle content changes
      newEditor.onDidChangeModelContent(() => {
        onChange(newEditor.getValue())
      })

      return () => {
        newEditor.dispose()
      }
    } catch (error) {
      console.error("Failed to create Monaco editor:", error)
      setLoadError(true)
    }
  }, [isLoaded, monaco, value, onChange, language, theme, fontSize, wordWrap, lineNumbers, minimap])

  // Update editor when props change
  useEffect(() => {
    if (!editor || !monaco) return

    try {
      // Update value if it doesn't match
      if (editor.getValue() !== value) {
        editor.setValue(value)
      }

      // Update language model
      const model = editor.getModel()
      if (model) {
        monaco.editor.setModelLanguage(model, mapLanguage(language))
      }

      // Update theme
      monaco.editor.setTheme(theme)
    } catch (error) {
      console.error("Failed to update Monaco editor:", error)
    }
  }, [editor, monaco, value, language, theme])

  // Show fallback textarea if Monaco fails to load
  if (loadError) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="font-mono text-sm w-full h-full bg-black text-green-400 p-4 rounded-md"
        style={{ height }}
      />
    )
  }

  // Show loading indicator while Monaco is loading
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-full" style={{ height }}>
        <Loader2 className="animate-spin mr-2" />
        <span>Loading editor...</span>
      </div>
    )
  }

  // Render Monaco editor
  return <div ref={editorRef} style={{ height, width: "100%" }} />
}
