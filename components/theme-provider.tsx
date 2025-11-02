"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light" | "system"

type ThemeProviderProps = {
 children: React.ReactNode
 defaultTheme?: Theme
 storageKey?: string
 attribute?: string
 enableSystem?: boolean
 disableTransitionOnChange?: boolean
}

type ThemeProviderState = {
 theme: Theme
 setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
 theme: "system",
 setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
 children,
 defaultTheme = "system",
 storageKey = "theme",
 attribute = "class",
 enableSystem = true,
 disableTransitionOnChange = false,
 ...props
}: ThemeProviderProps) {
 const [theme, setTheme] = useState<Theme>(defaultTheme)

 useEffect(() => {
   const root = window.document.documentElement
   const storedTheme = localStorage.getItem(storageKey) as Theme | null

   // Initialize theme from localStorage or system preference
   if (storedTheme) {
     setTheme(storedTheme)
   } else if (enableSystem) {
     const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
     setTheme(systemTheme)
   }
 }, [enableSystem, storageKey])

 useEffect(() => {
   const root = window.document.documentElement

   if (disableTransitionOnChange) {
     root.classList.add("no-transitions")
   }

   // Remove both classes first
   root.classList.remove("light", "dark")

   // Add the appropriate class
   if (theme === "dark") {
     root.classList.add("dark")
     document.documentElement.style.colorScheme = "dark"
   } else if (theme === "light") {
     root.classList.add("light")
     document.documentElement.style.colorScheme = "light"
   } else if (theme === "system") {
     const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
     root.classList.add(systemTheme)
     document.documentElement.style.colorScheme = systemTheme
   }

   if (disableTransitionOnChange) {
     // Force a reflow
     window.getComputedStyle(root).getPropertyValue("opacity")
     root.classList.remove("no-transitions")
   }
 }, [theme, disableTransitionOnChange])

 const value = {
   theme,
   setTheme: (theme: Theme) => {
     localStorage.setItem(storageKey, theme)
     setTheme(theme)
   },
 }

 return (
   <ThemeProviderContext.Provider {...props} value={value}>
     {children}
   </ThemeProviderContext.Provider>
 )
}

export const useTheme = () => {
 const context = useContext(ThemeProviderContext)

 if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider")

 return context
}
