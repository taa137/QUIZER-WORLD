"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Globe, BookOpen, Search, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

// Import the comprehensive language data
import { programmingLanguages } from "@/data/programming-languages"

export default function LanguagesPage() {
  // Initialize state with default values to prevent undefined during prerendering
  const [language, setLanguage] = useState<string>("javascript")
  const [languageData, setLanguageData] = useState(programmingLanguages[0])
  const [searchQuery, setSearchQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [difficulty, setDifficulty] = useState("all")
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState("english")
  const [isClient, setIsClient] = useState(false)

  // Set isClient to true when component mounts
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Filter languages based on search, category, and difficulty
  const filteredLanguages = isClient
    ? programmingLanguages.filter((lang) => {
        const matchesSearch =
          lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lang.english.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lang.arabic.description.toLowerCase().includes(searchQuery.toLowerCase())

        const matchesCategory = category === "all" || lang.categories.includes(category)
        const matchesDifficulty = difficulty === "all" || lang.difficulty === difficulty

        return matchesSearch && matchesCategory && matchesDifficulty
      })
    : []

  const handleLanguageChange = (id: string) => {
    if (!isClient) return

    setIsAnimating(true)
    const selected = programmingLanguages.find((lang) => lang.id === id) || programmingLanguages[0]
    setLanguage(id)
    setLanguageData(selected)

    // Reset animation state after animation completes
    setTimeout(() => {
      setIsAnimating(false)
    }, 500)
  }

  // If not client-side yet, show a loading state
  if (!isClient) {
    return (
      <div className="container py-8 md:py-12">
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    )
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
          Programming Languages Encyclopedia
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-2 text-muted-foreground"
        >
          Comprehensive guide to programming languages with explanations in both English and Arabic
        </motion.p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search languages..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="web">Web Development</SelectItem>
              <SelectItem value="mobile">Mobile Development</SelectItem>
              <SelectItem value="desktop">Desktop Development</SelectItem>
              <SelectItem value="data-science">Data Science</SelectItem>
              <SelectItem value="systems">Systems Programming</SelectItem>
              <SelectItem value="functional">Functional Programming</SelectItem>
            </SelectContent>
          </Select>

          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger className="w-[180px]">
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

      <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
        <div className="md:col-span-2">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Languages</CardTitle>
              <CardDescription>Select a language to explore</CardDescription>
            </CardHeader>
            <CardContent className="max-h-[600px] overflow-y-auto pr-1">
              <div className="space-y-2">
                {filteredLanguages.length === 0 ? (
                  <p className="text-center text-muted-foreground py-4">No languages found matching your criteria</p>
                ) : (
                  filteredLanguages.map((lang) => (
                    <Button
                      key={lang.id}
                      variant={language === lang.id ? "default" : "outline"}
                      className="w-full justify-start gap-2 h-auto py-3"
                      onClick={() => handleLanguageChange(lang.id)}
                    >
                      <span className="text-xl">{lang.logo}</span>
                      <div className="flex flex-col items-start">
                        <span>{lang.name}</span>
                        <span className="text-xs text-muted-foreground">{lang.yearCreated}</span>
                      </div>
                      {lang.trending && (
                        <Badge variant="secondary" className="ml-auto">
                          Trending
                        </Badge>
                      )}
                    </Button>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={language}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <span className="text-3xl">{languageData.logo}</span>
                      {languageData.name}
                      {languageData.trending && (
                        <Badge variant="secondary" className="ml-2">
                          Trending
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription>
                      Created in {languageData.yearCreated} by {languageData.creator}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/compiler?language=${languageData.id}`}>
                      <Button>
                        Try in Compiler
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon">
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/projects?language=${languageData.id}`}>View Projects</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/quizzes?language=${languageData.id}`}>Take a Quiz</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <a href={languageData.officialWebsite} target="_blank" rel="noopener noreferrer">
                            Official Website
                          </a>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="overview">
                    <TabsList className="mb-4 w-full justify-start">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="features">Features</TabsTrigger>
                      <TabsTrigger value="syntax">Syntax</TabsTrigger>
                      <TabsTrigger value="ecosystem">Ecosystem</TabsTrigger>
                      <TabsTrigger value="resources">Resources</TabsTrigger>
                    </TabsList>

                    <div className="mb-6">
                      <Tabs defaultValue="english" className="w-full">
                        <TabsList className="w-full">
                          <TabsTrigger value="english" className="flex-1" onClick={() => setCurrentLanguage("english")}>
                            <Globe className="mr-2 h-4 w-4" />
                            English
                          </TabsTrigger>
                          <TabsTrigger value="arabic" className="flex-1" onClick={() => setCurrentLanguage("arabic")}>
                            <Globe className="mr-2 h-4 w-4" />
                            العربية
                          </TabsTrigger>
                        </TabsList>
                      </Tabs>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${language}-${currentLanguage}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <TabsContent value="overview" className={currentLanguage === "arabic" ? "rtl" : ""}>
                          <div className="space-y-6">
                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Description" : "الوصف"}
                              </h3>
                              <p className="text-muted-foreground">
                                {currentLanguage === "english"
                                  ? languageData.english.description
                                  : languageData.arabic.description}
                              </p>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "History" : "التاريخ"}
                              </h3>
                              <p className="text-muted-foreground">
                                {currentLanguage === "english"
                                  ? languageData.english.history
                                  : languageData.arabic.history}
                              </p>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Use Cases" : "حالات الاستخدام"}
                              </h3>
                              <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                {(currentLanguage === "english"
                                  ? languageData.english.useCases
                                  : languageData.arabic.useCases
                                ).map((useCase, index) => (
                                  <li key={index}>{useCase}</li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Companies Using It" : "الشركات التي تستخدمه"}
                              </h3>
                              <div className="flex flex-wrap gap-2">
                                {languageData.companiesUsingIt.map((company, index) => (
                                  <Badge key={index} variant="outline">
                                    {company}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="features" className={currentLanguage === "arabic" ? "rtl" : ""}>
                          <div className="space-y-6">
                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Key Features" : "الميزات الرئيسية"}
                              </h3>
                              <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                {(currentLanguage === "english"
                                  ? languageData.english.features
                                  : languageData.arabic.features
                                ).map((feature, index) => (
                                  <li key={index}>{feature}</li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Paradigms" : "النماذج البرمجية"}
                              </h3>
                              <div className="flex flex-wrap gap-2">
                                {languageData.paradigms.map((paradigm, index) => (
                                  <Badge key={index} variant="secondary">
                                    {paradigm}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Strengths" : "نقاط القوة"}
                              </h3>
                              <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                {(currentLanguage === "english"
                                  ? languageData.english.strengths
                                  : languageData.arabic.strengths
                                ).map((strength, index) => (
                                  <li key={index}>{strength}</li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Weaknesses" : "نقاط الضعف"}
                              </h3>
                              <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                {(currentLanguage === "english"
                                  ? languageData.english.weaknesses
                                  : languageData.arabic.weaknesses
                                ).map((weakness, index) => (
                                  <li key={index}>{weakness}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="syntax" className={currentLanguage === "arabic" ? "rtl" : ""}>
                          <div className="space-y-6">
                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Basic Syntax" : "بناء الجملة الأساسي"}
                              </h3>
                              <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto font-mono text-sm">
                                {languageData.syntaxExamples.basic}
                              </pre>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Functions" : "الدوال"}
                              </h3>
                              <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto font-mono text-sm">
                                {languageData.syntaxExamples.functions}
                              </pre>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Classes/Objects" : "الفئات/الكائنات"}
                              </h3>
                              <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto font-mono text-sm">
                                {languageData.syntaxExamples.classesObjects}
                              </pre>
                            </div>

                            {languageData.syntaxExamples.advanced && (
                              <div>
                                <h3 className="text-lg font-medium mb-2">
                                  {currentLanguage === "english" ? "Advanced Example" : "مثال متقدم"}
                                </h3>
                                <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto font-mono text-sm">
                                  {languageData.syntaxExamples.advanced}
                                </pre>
                              </div>
                            )}
                          </div>
                        </TabsContent>

                        <TabsContent value="ecosystem" className={currentLanguage === "arabic" ? "rtl" : ""}>
                          <div className="space-y-6">
                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Popular Frameworks" : "أطر العمل الشائعة"}
                              </h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {languageData.ecosystem.frameworks.map((framework, index) => (
                                  <Card key={index}>
                                    <CardHeader className="py-3">
                                      <CardTitle className="text-base">{framework.name}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="py-2">
                                      <p className="text-sm text-muted-foreground">
                                        {currentLanguage === "english"
                                          ? framework.description
                                          : framework.arabicDescription}
                                      </p>
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Libraries" : "المكتبات"}
                              </h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {languageData.ecosystem.libraries.map((library, index) => (
                                  <Card key={index}>
                                    <CardHeader className="py-3">
                                      <CardTitle className="text-base">{library.name}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="py-2">
                                      <p className="text-sm text-muted-foreground">
                                        {currentLanguage === "english"
                                          ? library.description
                                          : library.arabicDescription}
                                      </p>
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Tools" : "الأدوات"}
                              </h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {languageData.ecosystem.tools.map((tool, index) => (
                                  <Card key={index}>
                                    <CardHeader className="py-3">
                                      <CardTitle className="text-base">{tool.name}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="py-2">
                                      <p className="text-sm text-muted-foreground">
                                        {currentLanguage === "english" ? tool.description : tool.arabicDescription}
                                      </p>
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="resources" className={currentLanguage === "arabic" ? "rtl" : ""}>
                          <div className="space-y-6">
                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Official Documentation" : "التوثيق الرسمي"}
                              </h3>
                              <Card>
                                <CardContent className="py-4">
                                  <a
                                    href={languageData.officialDocumentation}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline flex items-center"
                                  >
                                    <BookOpen className="mr-2 h-4 w-4" />
                                    {languageData.officialDocumentation}
                                  </a>
                                </CardContent>
                              </Card>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Learning Resources" : "موارد التعلم"}
                              </h3>
                              <Accordion type="single" collapsible className="w-full">
                                {languageData.learningResources.map((resource, index) => (
                                  <AccordionItem key={index} value={`resource-${index}`}>
                                    <AccordionTrigger>{resource.title}</AccordionTrigger>
                                    <AccordionContent>
                                      <p className="text-muted-foreground mb-2">
                                        {currentLanguage === "english"
                                          ? resource.description
                                          : resource.arabicDescription}
                                      </p>
                                      <a
                                        href={resource.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary hover:underline flex items-center"
                                      >
                                        <ArrowRight className="mr-2 h-4 w-4" />
                                        {currentLanguage === "english" ? "Visit Resource" : "زيارة المورد"}
                                      </a>
                                    </AccordionContent>
                                  </AccordionItem>
                                ))}
                              </Accordion>
                            </div>

                            <div>
                              <h3 className="text-lg font-medium mb-2">
                                {currentLanguage === "english" ? "Community" : "المجتمع"}
                              </h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {languageData.community.map((community, index) => (
                                  <Card key={index}>
                                    <CardHeader className="py-3">
                                      <CardTitle className="text-base">{community.name}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="py-2">
                                      <p className="text-sm text-muted-foreground mb-2">
                                        {currentLanguage === "english"
                                          ? community.description
                                          : community.arabicDescription}
                                      </p>
                                      <a
                                        href={community.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary hover:underline text-sm"
                                      >
                                        {currentLanguage === "english" ? "Join Community" : "انضم إلى المجتمع"}
                                      </a>
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </div>
                          </div>
                        </TabsContent>
                      </motion.div>
                    </AnimatePresence>
                  </Tabs>
                </CardContent>
                <CardFooter className="flex justify-between border-t pt-6">
                  <div className="flex items-center">
                    <Badge variant="outline" className="mr-2">
                      {languageData.difficulty}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {currentLanguage === "english"
                        ? `Popularity Rank: ${languageData.popularityRank}`
                        : `ترتيب الشعبية: ${languageData.popularityRank}`}
                    </span>
                  </div>
                  <Link href={`/learn/${languageData.id}`}>
                    <Button variant="outline">{currentLanguage === "english" ? "Learn More" : "تعلم المزيد"}</Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
