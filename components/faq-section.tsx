"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  toggleOpen: () => void
  index: number
}

function FAQItem({ question, answer, isOpen, toggleOpen, index }: FAQItemProps) {
  return (
    <motion.div
      className="border-b border-border last:border-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <button
        onClick={toggleOpen}
        className="py-4 w-full text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-primary/20 rounded px-1"
      >
        <h3 className="text-lg font-medium">{question}</h3>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-muted-foreground">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQSection() {
  const [openItem, setOpenItem] = useState<number | null>(0)

  const faqs = [
    {
      question: "What programming languages does QUIZERWORLD support?",
      answer:
        "QUIZERWORLD supports a wide range of programming languages including JavaScript, Python, Java, C++, TypeScript, Ruby, Go, PHP, SQL, Swift, and many more. Our platform is constantly being updated to include the latest languages and technologies.",
    },
    {
      question: "Is QUIZERWORLD suitable for beginners?",
      answer:
        "QUIZERWORLD is designed to accommodate learners at all levels. We offer beginner-friendly quizzes, step-by-step tutorials, and guided learning paths that make programming concepts accessible to newcomers. You can progress at your own pace, building skills gradually.",
    },
    {
      question: "How does the compiler work?",
      answer:
        "Our online compiler provides a secure environment to write and execute code in multiple programming languages. It includes syntax highlighting, error checking, and real-time execution. Your code runs in an isolated environment, and you can save and share your solutions with others.",
    },
    {
      question: "Can I track my learning progress?",
      answer:
        "Yes, QUIZERWORLD provides comprehensive progress tracking. Your personal dashboard shows completed quizzes, project progress, skill development, and achievements. You can set learning goals and track your journey from beginner to advanced levels in various programming domains.",
    },
    {
      question: "Are there any certificates available upon completion?",
      answer:
        "Yes, QUIZERWORLD offers certificates for completed learning paths, quizzes with high scores, and finished projects. These certificates verify your skills and can be shared on platforms like LinkedIn. They showcase your programming proficiency and commitment to continuous learning.",
    },
    {
      question: "Is QUIZERWORLD free to use?",
      answer:
        "QUIZERWORLD offers both free and premium features. The free tier gives you access to basic quizzes, compiler functionality, and learning resources. Premium subscriptions unlock advanced content, unlimited project storage, personalized learning paths, and priority support.",
    },
  ]

  return (
    <div className="py-12 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-10">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-4">FAQ</div>
          <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
          <p className="mt-2 text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Find answers to common questions about QUIZERWORLD and how it can help you master programming concepts
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openItem === index}
              toggleOpen={() => setOpenItem(openItem === index ? null : index)}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
