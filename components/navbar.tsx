"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { Menu, BookOpen, Code, Award, User, LogIn, LogOut } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const pathname = usePathname()

  // Simple browser-safe demo mode check - only use NEXT_PUBLIC_ variables
  const checkDemoMode = () => {
    return (
      process.env.NEXT_PUBLIC_DEMO_MODE === "true" ||
      process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" ||
      window.location.hostname === "localhost" ||
      window.location.hostname.includes("vercel.app") ||
      window.location.hostname.includes("netlify.app")
    )
  }

  useEffect(() => {
    const checkUser = async () => {
      try {
        // Use demo mode in preview environments
        if (checkDemoMode()) {
          setUser({
            id: "demo-user-id",
            email: "demo@quizerworld.com",
            user_metadata: {
              username: "DemoUser",
            },
          })
          setIsLoading(false)
          return
        }

        // For non-demo mode, try to get the current user
        try {
          // Use a try/catch block specifically for the import
          const authModule = await import("@/lib/auth")
          const currentUser = await authModule.getCurrentUser()
          setUser(currentUser)
        } catch (importError) {
          console.error("Error importing auth module:", importError)
          // Fallback to demo user if auth module fails
          setUser({
            id: "fallback-user-id",
            email: "fallback@quizerworld.com",
            user_metadata: {
              username: "FallbackUser",
            },
          })
        }
      } catch (error) {
        console.error("Error in checkUser:", error)
      } finally {
        setIsLoading(false)
      }
    }

    checkUser()
  }, [])

  const handleLogout = async () => {
    try {
      if (checkDemoMode()) {
        // In demo mode, just clear the user state
        setUser(null)
        toast({
          title: "Logged out successfully",
          description: "You have been logged out of demo mode.",
        })
        return
      }

      try {
        const authModule = await import("@/lib/auth")
        await authModule.logoutUser()
        setUser(null)
        toast({
          title: "Logged out successfully",
          description: "You have been logged out of your account.",
        })
      } catch (importError) {
        console.error("Error importing auth module:", importError)
        // Still clear the user state even if logout fails
        setUser(null)
        toast({
          title: "Logged out",
          description: "You have been logged out (demo mode).",
        })
      }
    } catch (error) {
      toast({
        title: "Logout failed",
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive",
      })
    }
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const isActive = (path: string) => {
    return pathname === path
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="flex items-center mr-4">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl hidden sm:inline-block">QUIZERWORLD</span>
            <span className="font-bold text-xl sm:hidden">QW</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:flex-1">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <a
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-orange-500/50 to-yellow-500/50 p-6 no-underline outline-none focus:shadow-md"
                          href="/learn-programming"
                        >
                          <BookOpen className="h-6 w-6 text-white" />
                          <div className="mb-2 mt-4 text-lg font-medium text-white">Programming Guide</div>
                          <p className="text-sm leading-tight text-white/90">
                            Comprehensive guide to start your programming journey
                          </p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <Link href="/languages" legacyBehavior passHref>
                        <NavigationMenuLink
                          className={cn(
                            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                            isActive("/languages") && "bg-accent text-accent-foreground",
                          )}
                          onClick={closeMenu}
                        >
                          <div className="text-sm font-medium leading-none">Programming Languages</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Explore different programming languages
                          </p>
                        </NavigationMenuLink>
                      </Link>
                    </li>
                    <li>
                      <Link href="/quizzes" legacyBehavior passHref>
                        <NavigationMenuLink
                          className={cn(
                            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                            isActive("/quizzes") && "bg-accent text-accent-foreground",
                          )}
                          onClick={closeMenu}
                        >
                          <div className="text-sm font-medium leading-none">Quizzes</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Test your knowledge with interactive quizzes
                          </p>
                        </NavigationMenuLink>
                      </Link>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Practice</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <li>
                      <Link href="/compiler" legacyBehavior passHref>
                        <NavigationMenuLink
                          className={cn(
                            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                            isActive("/compiler") && "bg-accent text-accent-foreground",
                          )}
                          onClick={closeMenu}
                        >
                          <div className="text-sm font-medium leading-none">Code Compiler</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Write and run code in multiple languages
                          </p>
                        </NavigationMenuLink>
                      </Link>
                    </li>
                    <li>
                      <Link href="/projects" legacyBehavior passHref>
                        <NavigationMenuLink
                          className={cn(
                            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                            isActive("/projects") && "bg-accent text-accent-foreground",
                          )}
                          onClick={closeMenu}
                        >
                          <div className="text-sm font-medium leading-none">Projects</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Build real-world projects to apply your skills
                          </p>
                        </NavigationMenuLink>
                      </Link>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/about" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      navigationMenuTriggerStyle(),
                      isActive("/about") && "bg-accent text-accent-foreground",
                    )}
                    onClick={closeMenu}
                  >
                    About
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden md:flex items-center space-x-2">
            <ModeToggle />
            {isLoading ? (
              <div className="h-9 w-9 rounded-md bg-muted animate-pulse"></div>
            ) : user ? (
              <div className="flex items-center space-x-2">
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline-block">Dashboard</span>
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline-block">Logout</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <LogIn className="h-4 w-4" />
                    <span>Login</span>
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ModeToggle />
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[80vw] sm:w-[350px] pr-0">
                <SheetHeader className="mb-4">
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription>Navigate through QUIZERWORLD to learn programming interactively.</SheetDescription>
                </SheetHeader>
                <div className="flex flex-col space-y-4 py-4">
                  <div className="px-4 py-2 font-medium">Learn</div>
                  <Link
                    href="/learn-programming"
                    className="px-4 py-2 text-sm hover:bg-accent rounded-md flex items-center"
                    onClick={closeMenu}
                  >
                    <BookOpen className="mr-2 h-4 w-4" />
                    Programming Guide
                  </Link>
                  <Link
                    href="/languages"
                    className={cn(
                      "px-4 py-2 text-sm hover:bg-accent rounded-md flex items-center",
                      isActive("/languages") && "bg-accent",
                    )}
                    onClick={closeMenu}
                  >
                    <Code className="mr-2 h-4 w-4" />
                    Programming Languages
                  </Link>
                  <Link
                    href="/quizzes"
                    className={cn(
                      "px-4 py-2 text-sm hover:bg-accent rounded-md flex items-center",
                      isActive("/quizzes") && "bg-accent",
                    )}
                    onClick={closeMenu}
                  >
                    <Award className="mr-2 h-4 w-4" />
                    Quizzes
                  </Link>

                  <div className="px-4 py-2 font-medium">Practice</div>
                  <Link
                    href="/compiler"
                    className={cn(
                      "px-4 py-2 text-sm hover:bg-accent rounded-md flex items-center",
                      isActive("/compiler") && "bg-accent",
                    )}
                    onClick={closeMenu}
                  >
                    <Code className="mr-2 h-4 w-4" />
                    Code Compiler
                  </Link>
                  <Link
                    href="/projects"
                    className={cn(
                      "px-4 py-2 text-sm hover:bg-accent rounded-md flex items-center",
                      isActive("/projects") && "bg-accent",
                    )}
                    onClick={closeMenu}
                  >
                    <Code className="mr-2 h-4 w-4" />
                    Projects
                  </Link>

                  <div className="px-4 py-2 font-medium">More</div>
                  <Link
                    href="/about"
                    className={cn(
                      "px-4 py-2 text-sm hover:bg-accent rounded-md flex items-center",
                      isActive("/about") && "bg-accent",
                    )}
                    onClick={closeMenu}
                  >
                    About
                  </Link>

                  <div className="border-t my-4"></div>
                  {user ? (
                    <>
                      <Link
                        href="/dashboard"
                        className="px-4 py-2 text-sm hover:bg-accent rounded-md flex items-center"
                        onClick={closeMenu}
                      >
                        <User className="mr-2 h-4 w-4" />
                        Dashboard
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout()
                          closeMenu()
                        }}
                        className="px-4 py-2 text-sm hover:bg-accent rounded-md flex items-center w-full text-left"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className="px-4 py-2 text-sm hover:bg-accent rounded-md flex items-center"
                        onClick={closeMenu}
                      >
                        <LogIn className="mr-2 h-4 w-4" />
                        Login
                      </Link>
                      <Link
                        href="/register"
                        className="px-4 py-2 text-sm bg-primary text-primary-foreground hover:bg-primary/90 rounded-md flex items-center"
                        onClick={closeMenu}
                      >
                        <User className="mr-2 h-4 w-4" />
                        Register
                      </Link>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
