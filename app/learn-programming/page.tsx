"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Code,
  Server,
  Database,
  Terminal,
  Smartphone,
  Globe,
  Cpu,
  Brain,
  Shield,
  ChevronRight,
  Play,
  Lightbulb,
  BarChart,
  ChevronDown,
} from "lucide-react"
import Link from "next/link"

// Import language data
import { programmingFields } from "./data"

export default function LearnProgrammingPage() {
  const [language, setLanguage] = useState<"english" | "arabic">("english")
  const [expanded, setExpanded] = useState<number | null>(null)

  // Helper for RTL direction when using Arabic
  const isRTL = language === "arabic"

  // Fields icons mapping
  const fieldIcons: Record<string, React.ReactNode> = {
    webDevelopment: <Globe className="h-8 w-8" />,
    mobileDevelopment: <Smartphone className="h-8 w-8" />,
    dataScience: <BarChart className="h-8 w-8" />,
    backendDevelopment: <Server className="h-8 w-8" />,
    databaseEngineering: <Database className="h-8 w-8" />,
    devOps: <Terminal className="h-8 w-8" />,
    machineLearning: <Brain className="h-8 w-8" />,
    embeddedSystems: <Cpu className="h-8 w-8" />,
    cybersecurity: <Shield className="h-8 w-8" />,
  }

  // Learning steps data
  const learningSteps = {
    english: [
      {
        title: "Start with the Fundamentals",
        description: "Begin with basic programming concepts like variables, data types, loops, and functions.",
      },
      {
        title: "Choose a Programming Language",
        description: "Pick a beginner-friendly language like Python or JavaScript to start your journey.",
      },
      {
        title: "Build Small Projects",
        description: "Apply what you've learned by creating simple applications and programs.",
      },
      {
        title: "Learn Version Control",
        description: "Understand Git and GitHub to manage your code and collaborate with others.",
      },
      {
        title: "Study Data Structures & Algorithms",
        description: "Develop problem-solving skills through data structures and algorithms.",
      },
      {
        title: "Join Programming Communities",
        description: "Connect with other learners and professionals to share knowledge and experiences.",
      },
      {
        title: "Specialize in a Field",
        description: "Choose a specific area of programming to become an expert in.",
      },
    ],
    arabic: [
      {
        title: "البدء بالأساسيات",
        description: "ابدأ بمفاهيم البرمجة الأساسية مثل المتغيرات وأنواع البيانات والحلقات والدوال.",
      },
      {
        title: "اختيار لغة برمجة",
        description: "اختر لغة برمجة سهلة للمبتدئين مثل بايثون أو جافاسكريبت لبدء رحلتك.",
      },
      {
        title: "بناء مشاريع صغيرة",
        description: "طبق ما تعلمته من خلال إنشاء تطبيقات وبرامج بسيطة.",
      },
      {
        title: "تعلم نظام إدارة النسخ",
        description: "افهم Git و GitHub لإدارة الكود الخاص بك والتعاون مع الآخرين.",
      },
      {
        title: "دراسة هياكل البيانات والخوارزميات",
        description: "طور مهارات حل المشكلات من خلال هياكل البيانات والخوارزميات.",
      },
      {
        title: "الانضمام إلى مجتمعات البرمجة",
        description: "تواصل مع متعلمين آخرين ومحترفين لتبادل المعرفة والخبرات.",
      },
      {
        title: "التخصص في مجال",
        description: "اختر مجالاً محدداً في البرمجة لتصبح خبيراً فيه.",
      },
    ],
  }

  // Study tips data
  const studyTips = {
    english: [
      {
        title: "Consistent Practice",
        description:
          "Code daily, even if just for 30 minutes. Consistency builds muscle memory and deepens understanding.",
      },
      {
        title: "Learn by Doing",
        description: "Reading is not enough; implement concepts in real code to truly understand them.",
      },
      {
        title: "Explain to Others",
        description: "Teaching or explaining concepts to others solidifies your own understanding.",
      },
      {
        title: "Break Down Problems",
        description: "When faced with complex problems, break them into smaller, manageable parts.",
      },
      {
        title: "Read Others' Code",
        description: "Study well-written open-source code to learn best practices and improve your skills.",
      },
      {
        title: "Embrace Debugging",
        description: "Don't fear errors; they're learning opportunities that deepen your understanding.",
      },
    ],
    arabic: [
      {
        title: "الممارسة المستمرة",
        description: "البرمجة يومياً، حتى لو لمدة 30 دقيقة فقط. الاستمرارية تبني الذاكرة العضلية وتعمق الفهم.",
      },
      {
        title: "التعلم بالممارسة",
        description: "القراءة ليست كافية؛ قم بتطبيق المفاهيم في الكود الحقيقي لفهمها حقاً.",
      },
      {
        title: "الشرح للآخرين",
        description: "تدريس أو شرح المفاهيم للآخرين يرسخ فهمك الخاص.",
      },
      {
        title: "تقسيم المشكلات",
        description: "عند مواجهة مشكلات معقدة، قسمها إلى أجزاء أصغر وأكثر قابلية للإدارة.",
      },
      {
        title: "قراءة كود الآخرين",
        description: "دراسة الكود مفتوح المصدر المكتوب بشكل جيد لتعلم أفضل الممارسات وتحسين مهاراتك.",
      },
      {
        title: "تبني تصحيح الأخطاء",
        description: "لا تخش الأخطاء؛ إنها فرص تعليمية تعمق فهمك.",
      },
    ],
  }

  // Resources data
  const resources = {
    english: [
      {
        title: "Free Online Courses",
        links: [
          { name: "freeCodeCamp", url: "https://www.freecodecamp.org/" },
          { name: "The Odin Project", url: "https://www.theodinproject.com/" },
          { name: "Codecademy", url: "https://www.codecademy.com/" },
          { name: "Khan Academy", url: "https://www.khanacademy.org/computing/computer-programming" },
        ],
      },
      {
        title: "Interactive Learning Platforms",
        links: [
          { name: "LeetCode", url: "https://leetcode.com/" },
          { name: "HackerRank", url: "https://www.hackerrank.com/" },
          { name: "Codewars", url: "https://www.codewars.com/" },
          { name: "Exercism", url: "https://exercism.io/" },
        ],
      },
      {
        title: "Documentation & Reference",
        links: [
          { name: "MDN Web Docs", url: "https://developer.mozilla.org/" },
          { name: "Python Documentation", url: "https://docs.python.org/" },
          { name: "W3Schools", url: "https://www.w3schools.com/" },
          { name: "DevDocs", url: "https://devdocs.io/" },
        ],
      },
      {
        title: "Communities",
        links: [
          { name: "Stack Overflow", url: "https://stackoverflow.com/" },
          { name: "GitHub", url: "https://github.com/" },
          { name: "Reddit Programming", url: "https://www.reddit.com/r/programming/" },
          { name: "DEV Community", url: "https://dev.to/" },
        ],
      },
    ],
    arabic: [
      {
        title: "دورات مجانية عبر الإنترنت",
        links: [
          { name: "freeCodeCamp", url: "https://www.freecodecamp.org/" },
          { name: "The Odin Project", url: "https://www.theodinproject.com/" },
          { name: "Codecademy", url: "https://www.codecademy.com/" },
          { name: "أكاديمية خان", url: "https://www.khanacademy.org/computing/computer-programming" },
        ],
      },
      {
        title: "منصات التعلم التفاعلية",
        links: [
          { name: "LeetCode", url: "https://leetcode.com/" },
          { name: "HackerRank", url: "https://www.hackerrank.com/" },
          { name: "Codewars", url: "https://www.codewars.com/" },
          { name: "Exercism", url: "https://exercism.io/" },
        ],
      },
      {
        title: "التوثيق والمراجع",
        links: [
          { name: "وثائق MDN", url: "https://developer.mozilla.org/" },
          { name: "توث��ق بايثون", url: "https://docs.python.org/" },
          { name: "W3Schools", url: "https://www.w3schools.com/" },
          { name: "DevDocs", url: "https://devdocs.io/" },
        ],
      },
      {
        title: "المجتمعات",
        links: [
          { name: "Stack Overflow", url: "https://stackoverflow.com/" },
          { name: "GitHub", url: "https://github.com/" },
          { name: "ريديت للبرمجة", url: "https://www.reddit.com/r/programming/" },
          { name: "مجتمع DEV", url: "https://dev.to/" },
        ],
      },
    ],
  }

  // FAQs data
  const faqs = {
    english: [
      {
        question: "How long does it take to learn programming?",
        answer:
          "Learning programming is a continuous journey. Basic proficiency can be achieved in 3-6 months of dedicated study, but becoming a professional developer usually takes 1-2 years. The key is consistent practice and building projects. Remember that even experienced developers are constantly learning new technologies and approaches.",
      },
      {
        question: "Do I need to be good at math to learn programming?",
        answer:
          "While some programming fields like data science and game development utilize mathematics, many areas of programming don't require advanced math skills. Basic logical thinking is more important than mathematical expertise for most programming tasks. If you can follow a logical sequence and break down problems, you have the foundation needed for programming.",
      },
      {
        question: "Which programming language should I learn first?",
        answer:
          "Python and JavaScript are excellent choices for beginners due to their readable syntax and wide application. Python is great for general-purpose programming, data science, and automation. JavaScript is essential for web development. The best first language depends on your goals: for web development, start with JavaScript; for data science or general programming, Python is ideal.",
      },
      {
        question: "Can I learn programming on my own or do I need a degree?",
        answer:
          "Many successful programmers are self-taught. While a computer science degree provides structured learning and theoretical foundations, it's not required to become a programmer. Numerous free and paid online resources can provide the knowledge and practice needed. What matters most is building projects, solving problems, and demonstrating your skills through a portfolio.",
      },
      {
        question: "How do I overcome challenges when learning to code?",
        answer:
          "Challenges are a normal part of learning to code. When stuck, try these strategies: break the problem into smaller parts, search for similar issues on Stack Overflow, take a short break to reset your thinking, explain the problem to someone else (or even to yourself), use debugging tools to understand what's happening, and don't be afraid to ask for help in coding communities. Persistence is key in programming.",
      },
    ],
    arabic: [
      {
        question: "كم من الوقت يستغرق تعلم البرمجة؟",
        answer:
          "تعلم البرمجة هو رحلة مستمرة. يمكن تحقيق الكفاءة الأساسية في 3-6 أشهر من الدراسة المكثفة، ولكن أن تصبح مطور محترف عادة ما يستغرق 1-2 سنوات. المفتاح هو الممارسة المستمرة وبناء المشاريع. تذكر أن حتى المطورين ذوي الخبرة يتعلمون باستمرار تقنيات ونهج جديدة.",
      },
      {
        question: "هل أحتاج أن أكون جيدًا في الرياضيات لتعلم البرمجة؟",
        answer:
          "بينما تستخدم بعض مجالات البرمجة مثل علوم البيانات وتطوير الألعاب الرياضيات، فإن العديد من مجالات البرمجة لا تتطلب مهارات رياضية متقدمة. التفكير المنطقي الأساسي أكثر أهمية من الخبرة الرياضية لمعظم مهام البرمجة. إذا كنت قادرًا على اتباع تسلسل منطقي وتقسيم المشكلات، فلديك الأساس اللازم للبرمجة.",
      },
      {
        question: "أي لغة برمجة يجب أن أتعلمها أولاً؟",
        answer:
          "بايثون وجافاسكريبت هما خياران ممتازان للمبتدئين بسبب صيغتهما القابلة للقراءة والتطبيق الواسع. بايثون رائعة للبرمجة لأغراض عامة وعلوم البيانات والأتمتة. جافاسكريبت ضرورية لتطوير الويب. أفضل لغة أولى تعتمد على أهدافك: لتطوير الويب، ابدأ بـجافاسكريبت؛ لعلوم البيانات أو البرمجة العامة، بايثون هي المثالية.",
      },
      {
        question: "هل يمكنني تعلم البرمجة بنفسي أم أحتاج إلى شهادة؟",
        answer:
          "العديد من المبرمجين الناجحين علموا أنفسهم بأنفسهم. بينما توفر شهادة علوم الكمبيوتر تعلمًا منظمًا وأسسًا نظرية، إلا أنها ليست مطلوبة لتصبح مبرمجًا. يمكن للعديد من الموارد المجانية والمدفوعة عبر الإنترنت توفير المعرفة والممارسة اللازمة. الأهم هو بناء المشاريع وحل المشكلات وإظهار مهاراتك من خلال محفظة أعمالك.",
      },
      {
        question: "كيف أتغلب على التحديات عند تعلم البرمجة؟",
        answer:
          "التحديات هي جزء طبيعي من تعلم البرمجة. عندما تواجه صعوبة، جرب هذه الاستراتيجيات: قسم المشكلة إلى أجزاء أصغر، ابحث عن مشكلات مماثلة على Stack Overflow، خذ استراحة قصيرة لإعادة ضبط تفكيرك، اشرح المشكلة لشخص آخر (أو حتى لنفسك)، استخدم أدوات التصحيح لفهم ما يحدث، ولا تخف من طلب المساعدة في مجتمعات البرمجة. المثابرة هي المفتاح في البرمجة.",
      },
    ],
  }

  return (
    <div className={`container py-8 md:py-12 ${isRTL ? "rtl" : "ltr"}`}>
      {/* Language selector and page title */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {language === "english" ? "Learn Programming: Beginner's Guide" : "تعلم البرمجة: دليل المبتدئين"}
          </h1>
          <p className="text-muted-foreground">
            {language === "english"
              ? "A comprehensive guide to start your programming journey"
              : "دليل شامل لبدء رحلتك في البرمجة"}
          </p>
        </div>

        {/* Make sure the Arabic translation for "Learn Programming" is included in the language selector */}

        {/* Verify the language selector includes both English and Arabic */}
        <Tabs
          defaultValue="english"
          value={language}
          onValueChange={(val) => setLanguage(val as "english" | "arabic")}
          className="w-full md:w-auto"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="english" className="flex gap-2 items-center">
              <Globe className="h-4 w-4" />
              English
            </TabsTrigger>
            <TabsTrigger value="arabic" className="flex gap-2 items-center">
              <Globe className="h-4 w-4" />
              العربية
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Introduction */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>{language === "english" ? "Why Learn Programming?" : "لماذا تتعلم البرمجة؟"}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none dark:prose-invert">
            {language === "english" ? (
              <p>
                Programming is the language of the digital age – a vital skill that empowers you to create software,
                automate tasks, analyze data, and solve complex problems. Whether you're looking to change careers,
                enhance your current role, or simply explore a new hobby, learning to code opens doors to innovation and
                creative expression in our increasingly digital world.
              </p>
            ) : (
              <p>
                البرمجة هي لغة العصر الرقمي - مهارة حيوية تمكنك من إنشاء البرمجيات وأتمتة المهام وتحليل البيانات وحل
                المشكلات المعقدة. سواء كنت تتطلع إلى تغيير مهنتك أو تعزيز دورك الحالي أو ببساطة استكشاف هواية جديدة، فإن
                تعلم البرمجة يفتح أبواب الابتكار والتعبير الإبداعي في عالمنا الرقمي المتزايد.
              </p>
            )}

            <div className="grid gap-4 grid-cols-1 md:grid-cols-3 mt-6">
              <Card className="bg-muted/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    {language === "english" ? "Problem Solving" : "حل المشكلات"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {language === "english"
                      ? "Develop logical thinking and problem-solving abilities that extend beyond code."
                      : "تطوير التفكير المنطقي وقدرات حل المشكلات التي تمتد إلى ما هو أبعد من الكود."}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-muted/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    {language === "english" ? "Career Opportunities" : "فرص المهنة"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {language === "english"
                      ? "Access high-demand jobs across various industries with competitive compensation."
                      : "الوصول إلى وظائف عالية الطلب عبر مختلف الصناعات مع تعويض تنافسي."}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-muted/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    {language === "english" ? "Creative Expression" : "التعبير الإبداعي"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {language === "english"
                      ? "Build and create solutions, turning your ideas into reality through code."
                      : "بناء وإنشاء الحلول، وتحويل أفكارك إلى واقع من خلال الكود."}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Programming Fields */}
      <h2 className="text-2xl font-bold mb-4">{language === "english" ? "Programming Fields" : "مجالات البرمجة"}</h2>
      <p className="text-muted-foreground mb-6">
        {language === "english"
          ? "Programming encompasses a variety of specialized fields. Explore different areas to find your interest:"
          : "تشمل البرمجة مجموعة متنوعة من المجالات المتخصصة. استكشف المجالات المختلفة للعثور على اهتمامك:"}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {programmingFields.map((field, index) => (
          <motion.div
            key={field.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="h-full"
          >
            <Card className="h-full flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-md bg-primary/10 mb-3">{fieldIcons[field.id]}</div>
                  <Badge variant="outline">{language === "english" ? field.difficulty : field.difficultyArabic}</Badge>
                </div>
                <CardTitle>{language === "english" ? field.name : field.nameArabic}</CardTitle>
                <CardDescription>
                  {language === "english" ? field.shortDescription : field.shortDescriptionArabic}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-grow">
                <h4 className="font-medium mb-2">
                  {language === "english" ? "Key Technologies:" : "التقنيات الرئيسية:"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {field.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className={`mt-4 ${expanded === index ? "block" : "hidden"}`}>
                  <p className="text-sm text-muted-foreground mb-3">
                    {language === "english" ? field.description : field.descriptionArabic}
                  </p>

                  <h4 className="font-medium mb-2">{language === "english" ? "Career Paths:" : "المسارات المهنية:"}</h4>
                  <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                    {(language === "english" ? field.careerPaths : field.careerPathsArabic).map((path) => (
                      <li key={path}>{path}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter>
                <Button
                  variant="ghost"
                  onClick={() => setExpanded(expanded === index ? null : index)}
                  className="w-full text-primary justify-between"
                >
                  <span>
                    {expanded === index
                      ? language === "english"
                        ? "Show Less"
                        : "عرض أقل"
                      : language === "english"
                        ? "Read More"
                        : "قراءة المزيد"}
                  </span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${expanded === index ? "rotate-180" : ""}`} />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Learning Path */}
      <h2 className="text-2xl font-bold mb-4">
        {language === "english" ? "How to Start Learning" : "كيفية البدء في التعلم"}
      </h2>
      <p className="text-muted-foreground mb-6">
        {language === "english"
          ? "Follow these steps to begin your programming journey effectively:"
          : "اتبع هذه الخطوات لبدء رحلة البرمجة الخاصة بك بشكل فعال:"}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div>
          <ol className="relative space-y-8 my-6 border-l border-muted-foreground/20 dark:border-muted-foreground/10 ml-3">
            {learningSteps[language].map((step, index) => (
              <li className="ml-6" key={index}>
                <span className="absolute flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full -left-4 text-primary">
                  {index + 1}
                </span>
                <h3 className="font-medium">{step.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="flex justify-center mt-6">
            <Link href="/compiler">
              <Button className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                <Code className="mr-2 h-4 w-4" />
                {language === "english" ? "Try Coding Now" : "جرب البرمجة الآن"}
              </Button>
            </Link>
          </div>
        </div>

        <Card className="bg-muted/30 border-none">
          <CardHeader>
            <CardTitle>{language === "english" ? "Effective Study Tips" : "نصائح دراسية فعالة"}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {studyTips[language].map((tip, index) => (
                <div key={index} className="flex gap-3">
                  <div className="mt-1 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">{tip.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Learning Resources */}
      <h2 className="text-2xl font-bold mb-4">{language === "english" ? "Learning Resources" : "موارد التعلم"}</h2>
      <p className="text-muted-foreground mb-6">
        {language === "english"
          ? "Explore these resources to enhance your programming knowledge:"
          : "استكشف هذه الموارد لتعزيز معرفتك البرمجية:"}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {resources[language].map((category, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="text-lg">{category.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {category.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center"
                    >
                      <ChevronRight className="h-4 w-4 mr-1" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQs */}
      <h2 className="text-2xl font-bold mb-4">
        {language === "english" ? "Frequently Asked Questions" : "الأسئلة الشائعة"}
      </h2>
      <Accordion type="single" collapsible className="mb-12">
        {faqs[language].map((faq, index) => (
          <AccordionItem key={index} value={`faq-${index}`}>
            <AccordionTrigger className="text-left font-medium">{faq.question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Call to action */}
      <Card className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border-none mb-8">
        <CardHeader>
          <CardTitle>
            {language === "english" ? "Start Your Programming Journey Today" : "ابدأ رحلة البرمجة الخاصة بك اليوم"}
          </CardTitle>
          <CardDescription>
            {language === "english"
              ? "The best time to begin learning is now. Take the first step towards mastering programming."
              : "أفضل وقت لبدء التعلم هو الآن. اتخذ الخطوة الأولى نحو إتقان البرمجة."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Link href="/quizzes">
              <Button>
                <BookOpen className="mr-2 h-4 w-4" />
                {language === "english" ? "Take a Quiz" : "اختبر معلوماتك"}
              </Button>
            </Link>
            <Link href="/compiler">
              <Button variant="outline">
                <Terminal className="mr-2 h-4 w-4" />
                {language === "english" ? "Try the Compiler" : "جرب المترجم"}
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline">
                <Play className="mr-2 h-4 w-4" />
                {language === "english" ? "Start a Project" : "ابدأ مشروعًا"}
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Community note */}
      <div className="text-center text-sm text-muted-foreground">
        {language === "english"
          ? "Remember, programming is best learned through a community. Don't hesitate to join forums and discussion groups to share knowledge and ask questions."
          : "تذكر، يتم تعلم البرمجة بشكل أفضل من خلال مجتمع. لا تتردد في الانضمام إلى المنتديات ومجموعات النقاش لمشاركة المعرفة وطرح الأسئلة."}
      </div>
    </div>
  )
}
