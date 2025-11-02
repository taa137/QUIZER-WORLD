"use client"

import { Moon, Sun } from 'lucide-react'
import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function ModeToggle() {
 const { setTheme, theme } = useTheme()
 const [mounted, setMounted] = useState(false)

 // Ensure component is mounted before accessing theme
 useEffect(() => {
   setMounted(true)
 }, [])

 // Force theme application
 useEffect(() => {
   if (mounted && theme) {
     // Force apply the theme by directly manipulating the DOM
     document.documentElement.classList.remove("light", "dark")
     document.documentElement.classList.add(theme === "dark" ? "dark" : "light")
   }
 }, [theme, mounted])

 if (!mounted) {
   return (
     <Button variant="ghost" size="icon" disabled>
       <Sun className="h-[1.2rem] w-[1.2rem]" />
       <span className="sr-only">Toggle theme</span>
     </Button>
   )
 }

 return (
   <DropdownMenu>
     <DropdownMenuTrigger asChild>
       <Button variant="ghost" size="icon">
         <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
         <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
         <span className="sr-only">Toggle theme</span>
       </Button>
     </DropdownMenuTrigger>
     <DropdownMenuContent align="end">
       <DropdownMenuItem onClick={() => setTheme("light")}>Light</DropdownMenuItem>
       <DropdownMenuItem onClick={() => setTheme("dark")}>Dark</DropdownMenuItem>
       <DropdownMenuItem onClick={() => setTheme("system")}>System</DropdownMenuItem>
     </DropdownMenuContent>
   </DropdownMenu>
 )
}
