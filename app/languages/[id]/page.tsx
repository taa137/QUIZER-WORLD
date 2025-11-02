"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, Globe, BookOpen, Code, ExternalLink, Star, Clock } from "lucide-react"
import { programmingLanguages } from "@/data/programming-languages"

export default function LanguageDetailPage() {
  const params = useParams()
  const [language, setLanguage] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [currentLanguage, setCurrentLanguage] = useState("english")

  useEffect(() => {
    if (params.id) {
      const languageId = Array.isArray(params.id) ? params.id[0] : params.id
      const foundLanguage = programmingLanguages.find((lang) => lang.id === languageId)

      if (foundLanguage) {
        setLanguage(foundLanguage)
      }

      setIsLoading(false)
    }
  }, [params])

  if (isLoading) {
    return (
      <div className="container py-8 flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!language) {
    return (
      <div className="container py-8">
        <Card>
          <CardHeader>
            <CardTitle>Language Not Found</CardTitle>
            <CardDescription>
              The programming language you're looking for doesn't exist in our database.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Please check the URL or go back to the languages page to select a valid language.</p>
          </CardContent>
          <CardFooter>
            <Link href="/languages">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Languages
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="mb-6">
        <Link href="/languages">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Languages
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-4xl mr-3">{language.logo}</span>
                  <div>
                    <CardTitle className="text-3xl">{language.name}</CardTitle>
                    <CardDescription>
                      Created in {language.yearCreated} by {language.creator}
                    </CardDescription>
                  </div>
                </div>
                {language.trending && <Badge className="ml-2 bg-yellow-500 text-white">Trending</Badge>}
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview">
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

                <TabsList className="mb-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="syntax">Syntax</TabsTrigger>
                  <TabsTrigger value="ecosystem">Ecosystem</TabsTrigger>
                  <TabsTrigger value="resources">Resources</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className={currentLanguage === "arabic" ? "rtl" : ""}>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "Description" : "الوصف"}
                      </h3>
                      <p className="text-muted-foreground">
                        {currentLanguage === "english" ? language.english.description : language.arabic.description}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "History" : "التاريخ"}
                      </h3>
                      <p className="text-muted-foreground">
                        {currentLanguage === "english" ? language.english.history : language.arabic.history}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "Use Cases" : "حالات الاستخدام"}
                      </h3>
                      <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                        {(currentLanguage === "english" ? language.english.useCases : language.arabic.useCases).map(
                          (useCase: string, index: number) => (
                            <li key={index}>{useCase}</li>
                          ),
                        )}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "Companies Using It" : "الشركات التي تستخدمه"}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {language.companiesUsingIt.map((company: string, index: number) => (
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
                        {(currentLanguage === "english" ? language.english.features : language.arabic.features).map(
                          (feature: string, index: number) => (
                            <li key={index}>{feature}</li>
                          ),
                        )}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "Paradigms" : "النماذج البرمجية"}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {language.paradigms.map((paradigm: string, index: number) => (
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
                        {(currentLanguage === "english" ? language.english.strengths : language.arabic.strengths).map(
                          (strength: string, index: number) => (
                            <li key={index}>{strength}</li>
                          ),
                        )}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "Weaknesses" : "نقاط الضعف"}
                      </h3>
                      <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                        {(currentLanguage === "english" ? language.english.weaknesses : language.arabic.weaknesses).map(
                          (weakness: string, index: number) => (
                            <li key={index}>{weakness}</li>
                          ),
                        )}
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
                        {language.syntaxExamples.basic}
                      </pre>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "Functions" : "الدوال"}
                      </h3>
                      <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto font-mono text-sm">
                        {language.syntaxExamples.functions}
                      </pre>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "Classes/Objects" : "الفئات/الكائنات"}
                      </h3>
                      <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto font-mono text-sm">
                        {language.syntaxExamples.classesObjects}
                      </pre>
                    </div>

                    {language.syntaxExamples.advanced && (
                      <div>
                        <h3 className="text-lg font-medium mb-2">
                          {currentLanguage === "english" ? "Advanced Example" : "مثال متقدم"}
                        </h3>
                        <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto font-mono text-sm">
                          {language.syntaxExamples.advanced}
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
                        {language.ecosystem.frameworks.map((framework: any, index: number) => (
                          <Card key={index}>
                            <CardHeader className="py-3">
                              <CardTitle className="text-base">{framework.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="py-2">
                              <p className="text-sm text-muted-foreground">
                                {currentLanguage === "english" ? framework.description : framework.arabicDescription}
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
                        {language.ecosystem.libraries.map((library: any, index: number) => (
                          <Card key={index}>
                            <CardHeader className="py-3">
                              <CardTitle className="text-base">{library.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="py-2">
                              <p className="text-sm text-muted-foreground">
                                {currentLanguage === "english" ? library.description : library.arabicDescription}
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
                        {language.ecosystem.tools.map((tool: any, index: number) => (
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
                            href={language.officialDocumentation}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline flex items-center"
                          >
                            <BookOpen className="mr-2 h-4 w-4" />
                            {language.officialDocumentation}
                          </a>
                        </CardContent>
                      </Card>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "Learning Resources" : "موارد التعلم"}
                      </h3>
                      <div className="space-y-4">
                        {language.learningResources.map((resource: any, index: number) => (
                          <Card key={index}>
                            <CardHeader className="py-3">
                              <CardTitle className="text-base">{resource.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="py-2">
                              <p className="text-sm text-muted-foreground mb-2">
                                {currentLanguage === "english" ? resource.description : resource.arabicDescription}
                              </p>
                              <a
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline flex items-center"
                              >
                                <ExternalLink className="mr-2 h-4 w-4" />
                                {currentLanguage === "english" ? "Visit Resource" : "زيارة المورد"}
                              </a>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        {currentLanguage === "english" ? "Community" : "المجتمع"}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {language.community.map((community: any, index: number) => (
                          <Card key={index}>
                            <CardHeader className="py-3">
                              <CardTitle className="text-base">{community.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="py-2">
                              <p className="text-sm text-muted-foreground mb-2">
                                {currentLanguage === "english" ? community.description : community.arabicDescription}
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
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Difficulty</span>
                  <Badge>{language.difficulty}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Popularity Rank</span>
                  <span>#{language.popularityRank}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Year Created</span>
                  <span>{language.yearCreated}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Creator</span>
                  <span>{language.creator}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Paradigms</span>
                  <div className="text-right">
                    {language.paradigms.slice(0, 2).join(", ")}
                    {language.paradigms.length > 2 && "..."}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <a href={language.officialWebsite} target="_blank" rel="noopener noreferrer" className="w-full">
                  <Button variant="outline" className="w-full">
                    <Globe className="mr-2 h-4 w-4" />
                    Official Website
                  </Button>
                </a>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Try It Out</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Practice coding in {language.name} with our interactive compiler.
                </p>
              </CardContent>
              <CardFooter>
                <Link href={`/compiler?language=${language.id}`} className="w-full">
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                    <Code className="mr-2 h-4 w-4" />
                    Open in Compiler
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Related Projects</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  {language.id === "javascript" && (
                    <>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
                          <Code className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Todo App</h4>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>4-8 hours</span>
                            <Star className="h-3 w-3 ml-2 mr-1" />
                            <span>4.5/5</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
                          <Code className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Weather App</h4>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>6-10 hours</span>
                            <Star className="h-3 w-3 ml-2 mr-1" />
                            <span>4.3/5</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {language.id === "python" && (
                    <>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
                          <Code className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Data Analysis</h4>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>8-12 hours</span>
                            <Star className="h-3 w-3 ml-2 mr-1" />
                            <span>4.7/5</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
                          <Code className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Web Scraper</h4>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>6-10 hours</span>
                            <Star className="h-3 w-3 ml-2 mr-1" />
                            <span>4.2/5</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/projects?language=${language.id}`} className="w-full">
                  <Button variant="outline" className="w-full">
                    View All Projects
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
