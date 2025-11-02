// Map of language to file extension
export const extensionMap: Record<string, string> = {
  javascript: "js",
  python: "py",
  cpp: "cpp",
  java: "java",
  php: "php",
  typescript: "ts",
  html: "html",
  css: "css",
  sql: "sql",
  csharp: "cs",
  ruby: "rb",
  go: "go",
  rust: "rs",
  swift: "swift",
  kotlin: "kt",
  dart: "dart",
  scala: "scala",
  r: "r",
  perl: "pl",
  haskell: "hs",
}

// Get Monaco editor language ID from our language ID
export const getMonacoLanguage = (lang: string) => {
  switch (lang) {
    case "javascript":
      return "javascript"
    case "python":
      return "python"
    case "cpp":
      return "cpp"
    case "java":
      return "java"
    case "php":
      return "php"
    case "typescript":
      return "typescript"
    case "html":
      return "html"
    case "css":
      return "css"
    case "sql":
      return "sql"
    case "csharp":
      return "csharp"
    case "ruby":
      return "ruby"
    case "go":
      return "go"
    case "rust":
      return "rust"
    case "swift":
      return "swift"
    case "kotlin":
      return "kotlin"
    case "dart":
      return "javascript" // Use JavaScript highlighting for Dart
    case "scala":
      return "scala"
    case "r":
      return "r"
    case "perl":
      return "perl"
    case "haskell":
      return "haskell"
    default:
      return "javascript"
  }
}
