"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, ExternalLink, Search, Filter, Star, Clock, Code, BookOpen } from "lucide-react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

// Real projects data from GitHub trending repositories
const fetchTrendingRepos = async (language = "") => {
  try {
    // In a real implementation, you would fetch from GitHub API
    // For now, we'll use a mock response
    return [
      {
        id: "facebook/react",
        title: "React",
        description: "A declarative, efficient, and flexible JavaScript library for building user interfaces.",
        language: "JavaScript",
        stars: 178000,
        forks: 36500,
        issues: 800,
        lastUpdated: "2023-05-15",
        owner: "facebook",
        avatar: "https://avatars.githubusercontent.com/u/69631?v=4",
        url: "https://github.com/facebook/react",
        homepage: "https://reactjs.org",
        topics: ["javascript", "library", "ui", "frontend"],
        difficulty: "intermediate",
      },
      {
        id: "tensorflow/tensorflow",
        title: "TensorFlow",
        description: "An open source machine learning framework for everyone",
        language: "Python",
        stars: 167000,
        forks: 87000,
        issues: 2100,
        lastUpdated: "2023-05-14",
        owner: "tensorflow",
        avatar: "https://avatars.githubusercontent.com/u/15658638?v=4",
        url: "https://github.com/tensorflow/tensorflow",
        homepage: "https://tensorflow.org",
        topics: ["machine-learning", "deep-learning", "neural-networks", "ai"],
        difficulty: "advanced",
      },
      {
        id: "vuejs/vue",
        title: "Vue.js",
        description:
          "Vue.js is a progressive, incrementally-adoptable JavaScript framework for building UI on the web.",
        language: "JavaScript",
        stars: 198000,
        forks: 32000,
        issues: 530,
        lastUpdated: "2023-05-16",
        owner: "vuejs",
        avatar: "https://avatars.githubusercontent.com/u/6128107?v=4",
        url: "https://github.com/vuejs/vue",
        homepage: "https://vuejs.org",
        topics: ["javascript", "framework", "vue", "frontend"],
        difficulty: "intermediate",
      },
      {
        id: "django/django",
        title: "Django",
        description: "The Web framework for perfectionists with deadlines.",
        language: "Python",
        stars: 65000,
        forks: 27500,
        issues: 1200,
        lastUpdated: "2023-05-12",
        owner: "django",
        avatar: "https://avatars.githubusercontent.com/u/27804?v=4",
        url: "https://github.com/django/django",
        homepage: "https://www.djangoproject.com/",
        topics: ["python", "framework", "web", "backend"],
        difficulty: "intermediate",
      },
      {
        id: "flutter/flutter",
        title: "Flutter",
        description: "Flutter makes it easy and fast to build beautiful apps for mobile and beyond",
        language: "Dart",
        stars: 142000,
        forks: 23000,
        issues: 10300,
        lastUpdated: "2023-05-16",
        owner: "flutter",
        avatar: "https://avatars.githubusercontent.com/u/14101776?v=4",
        url: "https://github.com/flutter/flutter",
        homepage: "https://flutter.dev",
        topics: ["dart", "mobile", "framework", "ui"],
        difficulty: "intermediate",
      },
      {
        id: "microsoft/vscode",
        title: "Visual Studio Code",
        description: "Code editing. Redefined.",
        language: "TypeScript",
        stars: 137000,
        forks: 23500,
        issues: 7200,
        lastUpdated: "2023-05-16",
        owner: "microsoft",
        avatar: "https://avatars.githubusercontent.com/u/6154722?v=4",
        url: "https://github.com/microsoft/vscode",
        homepage: "https://code.visualstudio.com",
        topics: ["editor", "typescript", "developer-tools", "microsoft"],
        difficulty: "advanced",
      },
      {
        id: "laravel/laravel",
        title: "Laravel",
        description: "A PHP framework for web artisans.",
        language: "PHP",
        stars: 69000,
        forks: 22000,
        issues: 30,
        lastUpdated: "2023-05-15",
        owner: "laravel",
        avatar: "https://avatars.githubusercontent.com/u/958072?v=4",
        url: "https://github.com/laravel/laravel",
        homepage: "https://laravel.com",
        topics: ["php", "framework", "web", "backend"],
        difficulty: "intermediate",
      },
      {
        id: "golang/go",
        title: "Go",
        description: "The Go programming language",
        language: "Go",
        stars: 104000,
        forks: 15300,
        issues: 7800,
        lastUpdated: "2023-05-16",
        owner: "golang",
        avatar: "https://avatars.githubusercontent.com/u/4314092?v=4",
        url: "https://github.com/golang/go",
        homepage: "https://go.dev",
        topics: ["go", "programming-language", "compiler", "runtime"],
        difficulty: "intermediate",
      },
      {
        id: "rust-lang/rust",
        title: "Rust",
        description: "Empowering everyone to build reliable and efficient software.",
        language: "Rust",
        stars: 73000,
        forks: 10200,
        issues: 8700,
        lastUpdated: "2023-05-16",
        owner: "rust-lang",
        avatar: "https://avatars.githubusercontent.com/u/5430905?v=4",
        url: "https://github.com/rust-lang/rust",
        homepage: "https://www.rust-lang.org",
        topics: ["rust", "programming-language", "compiler", "systems"],
        difficulty: "advanced",
      },
    ].filter((repo) => !language || repo.language.toLowerCase() === language.toLowerCase())
  } catch (error) {
    console.error("Error fetching trending repos:", error)
    return []
  }
}

export default function RealProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [language, setLanguage] = useState("all")
  const [difficulty, setDifficulty] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [projectsPerPage] = useState(6)
  const [projects, setProjects] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [viewType, setViewType] = useState("grid")

  useEffect(() => {
    const loadProjects = async () => {
      setIsLoading(true)
      const languageFilter = language === "all" ? "" : language
      const repos = await fetchTrendingRepos(languageFilter)
      setProjects(repos)
      setIsLoading(false)
    }

    loadProjects()
  }, [language])

  // Filter projects based on search and difficulty
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDifficulty = difficulty === "all" || project.difficulty === difficulty

    return matchesSearch && matchesDifficulty
  })

  // Get current projects
  const indexOfLastProject = currentPage * projectsPerPage
  const indexOfFirstProject = indexOfLastProject - projectsPerPage
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject)

  // Change page
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber)

  // Calculate total pages
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage)

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, language, difficulty])

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold tracking-tight"
        >
          Real-World Open Source Projects
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-2 text-muted-foreground"
        >
          Explore trending GitHub repositories to learn from real-world code
        </motion.p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Languages</SelectItem>
              <SelectItem value="JavaScript">JavaScript</SelectItem>
              <SelectItem value="Python">Python</SelectItem>
              <SelectItem value="TypeScript">TypeScript</SelectItem>
              <SelectItem value="Go">Go</SelectItem>
              <SelectItem value="Rust">Rust</SelectItem>
              <SelectItem value="PHP">PHP</SelectItem>
              <SelectItem value="Dart">Dart</SelectItem>
            </SelectContent>
          </Select>

          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue={viewType} onValueChange={setViewType} className="mb-8">
        <TabsList>
          <TabsTrigger value="grid">Grid View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
        </TabsList>
      </Tabs>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={index} className="h-full flex flex-col">
              <div className="aspect-video bg-muted animate-pulse"></div>
              <CardHeader className="pb-3">
                <div className="h-6 bg-muted animate-pulse rounded mb-2"></div>
                <div className="h-4 bg-muted animate-pulse rounded w-3/4"></div>
              </CardHeader>
              <CardContent className="pb-3 flex-grow">
                <div className="h-4 bg-muted animate-pulse rounded mb-2"></div>
                <div className="h-4 bg-muted animate-pulse rounded w-2/3 mb-2"></div>
                <div className="h-4 bg-muted animate-pulse rounded w-1/2"></div>
              </CardContent>
              <CardFooter className="pt-3 flex gap-2">
                <div className="h-9 bg-muted animate-pulse rounded flex-1"></div>
                <div className="h-9 w-9 bg-muted animate-pulse rounded"></div>
                <div className="h-9 w-9 bg-muted animate-pulse rounded"></div>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
            <Filter className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-medium mb-2">No projects found</h3>
          <p className="text-muted-foreground mb-6">Try adjusting your search or filter criteria</p>
          <Button
            onClick={() => {
              setSearchQuery("")
              setLanguage("all")
              setDifficulty("all")
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : viewType === "grid" ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {currentProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col overflow-hidden transition-all hover:shadow-md">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3 mb-2">
                      <Image
                        src={project.avatar || "/placeholder.svg"}
                        alt={project.owner}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <div>
                        <CardTitle className="text-xl">{project.title}</CardTitle>
                        <CardDescription>{project.owner}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-blue-500">{project.language}</Badge>
                      <Badge
                        className={
                          project.difficulty === "beginner"
                            ? "bg-green-500"
                            : project.difficulty === "intermediate"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }
                      >
                        {project.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-3 flex-grow">
                    <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.topics.map((topic: string) => (
                        <Badge key={topic} variant="outline">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 mr-1" />
                        <span>{formatNumber(project.stars)}</span>
                      </div>
                      <div className="flex items-center">
                        <Code className="h-4 w-4 mr-1" />
                        <span>Forks: {formatNumber(project.forks)}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-3 flex gap-2">
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button variant="outline" className="w-full">
                        <Github className="mr-2 h-4 w-4" />
                        View on GitHub
                      </Button>
                    </a>
                    {project.homepage && (
                      <a href={project.homepage} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="icon">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </a>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      if (currentPage > 1) paginate(currentPage - 1)
                    }}
                    className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                  />
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    // Show first page, last page, current page, and pages around current page
                    return page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)
                  })
                  .map((page, index, array) => {
                    // Add ellipsis
                    if (index > 0 && array[index - 1] !== page - 1) {
                      return (
                        <PaginationItem key={`ellipsis-${page}`}>
                          <span className="px-4 py-2">...</span>
                        </PaginationItem>
                      )
                    }

                    return (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault()
                            paginate(page)
                          }}
                          isActive={page === currentPage}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    )
                  })}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      if (currentPage < totalPages) paginate(currentPage + 1)
                    }}
                    className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {currentProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden transition-all hover:shadow-md">
                  <div className="flex flex-col md:flex-row">
                    <div className="p-6 flex-grow">
                      <div className="flex items-center gap-3 mb-3">
                        <Image
                          src={project.avatar || "/placeholder.svg"}
                          alt={project.owner}
                          width={40}
                          height={40}
                          className="rounded-full"
                        />
                        <div>
                          <h3 className="font-bold text-lg">{project.title}</h3>
                          <p className="text-sm text-muted-foreground">{project.owner}</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge className="bg-blue-500">{project.language}</Badge>
                        {project.topics.slice(0, 3).map((topic: string) => (
                          <Badge key={topic} variant="outline">
                            {topic}
                          </Badge>
                        ))}
                        {project.topics.length > 3 && (
                          <Badge variant="outline">+{project.topics.length - 3} more</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 mr-1" />
                          <span>{formatNumber(project.stars)}</span>
                        </div>
                        <div className="flex items-center">
                          <Code className="h-4 w-4 mr-1" />
                          <span>Forks: {formatNumber(project.forks)}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>Updated: {project.lastUpdated}</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 flex flex-row md:flex-col justify-between md:justify-center items-center md:border-l border-border md:w-48">
                      <Badge
                        className={
                          project.difficulty === "beginner"
                            ? "bg-green-500 mb-4"
                            : project.difficulty === "intermediate"
                              ? "bg-yellow-500 mb-4"
                              : "bg-red-500 mb-4"
                        }
                      >
                        {project.difficulty}
                      </Badge>
                      <div className="flex flex-col gap-2">
                        <a href={project.url} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" className="w-full">
                            <Github className="mr-2 h-4 w-4" />
                            GitHub
                          </Button>
                        </a>
                        {project.homepage && (
                          <a href={project.homepage} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" className="w-full">
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Website
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      if (currentPage > 1) paginate(currentPage - 1)
                    }}
                    className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                  />
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    return page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)
                  })
                  .map((page, index, array) => {
                    if (index > 0 && array[index - 1] !== page - 1) {
                      return (
                        <PaginationItem key={`ellipsis-${page}`}>
                          <span className="px-4 py-2">...</span>
                        </PaginationItem>
                      )
                    }

                    return (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault()
                            paginate(page)
                          }}
                          isActive={page === currentPage}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    )
                  })}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      if (currentPage < totalPages) paginate(currentPage + 1)
                    }}
                    className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </>
      )}

      <div className="mt-12 bg-muted/30 p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Why Study Real-World Projects?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                Learn Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Studying real-world projects exposes you to industry best practices, coding standards, and architecture
                patterns used by experienced developers.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Practical Experience
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Reading and understanding production code gives you practical experience that goes beyond tutorials and
                helps bridge the gap between learning and real-world application.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Github className="h-5 w-5 text-primary" />
                Contribute to Open Source
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Familiarizing yourself with these projects is the first step toward contributing to open source, which
                can enhance your resume and connect you with the developer community.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
