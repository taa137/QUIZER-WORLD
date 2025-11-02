"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface AnimatedTextProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  type?: "fadeIn" | "slideUp" | "slideIn" | "typewriter" | "bounce"
  once?: boolean
}

export function AnimatedText({
  children,
  className = "",
  delay = 0,
  duration = 0.5,
  type = "fadeIn",
  once = true,
}: AnimatedTextProps) {
  const getAnimationVariants = () => {
    switch (type) {
      case "slideUp":
        return {
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }
      case "slideIn":
        return {
          hidden: { opacity: 0, x: -20 },
          visible: { opacity: 1, x: 0 },
        }
      case "typewriter":
        return {
          hidden: { opacity: 0, width: 0 },
          visible: { opacity: 1, width: "100%" },
        }
      case "bounce":
        return {
          hidden: { opacity: 0, scale: 0.8 },
          visible: {
            opacity: 1,
            scale: 1,
            transition: {
              type: "spring",
              damping: 8,
              stiffness: 100,
            },
          },
        }
      case "fadeIn":
      default:
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        }
    }
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
      variants={getAnimationVariants()}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedTitle({ children, className = "", delay = 0 }: AnimatedTextProps) {
  const words = Array.isArray(children) ? children.join(" ").split(" ") : String(children).split(" ")

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: delay * i },
    }),
  }

  const child = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  }

  return (
    <motion.h2
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {words.map((word, index) => (
        <motion.span key={index} className="inline-block mr-1" variants={child}>
          {word}
        </motion.span>
      ))}
    </motion.h2>
  )
}
