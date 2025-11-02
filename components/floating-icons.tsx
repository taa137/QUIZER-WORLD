"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { BookOpen, Code, Database, Server, Cpu, Globe, BrainCircuit } from "lucide-react"

interface FloatingIcon {
  id: number
  Icon: React.ElementType
  x: number
  y: number
  size: number
  duration: number
  rotate: number
  delay: number
}

export default function FloatingIcons() {
  const [icons, setIcons] = useState<FloatingIcon[]>([])

  useEffect(() => {
    // Generate random icons
    const iconTypes = [BookOpen, Code, Database, Server, Cpu, Globe, BrainCircuit]
    const newIcons: FloatingIcon[] = []

    for (let i = 0; i < 15; i++) {
      newIcons.push({
        id: i,
        Icon: iconTypes[Math.floor(Math.random() * iconTypes.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 16 + Math.floor(Math.random() * 24),
        duration: 15 + Math.random() * 25,
        rotate: Math.random() * 360,
        delay: Math.random() * -30,
      })
    }

    setIcons(newIcons)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {icons.map((icon) => (
        <motion.div
          key={icon.id}
          className="absolute text-muted-foreground/10 dark:text-muted-foreground/5"
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
          }}
          animate={{
            x: [0, 50, -50, 20, -20, 0],
            y: [0, 30, -30, 50, -20, 0],
            rotate: [0, icon.rotate, -icon.rotate, icon.rotate / 2, 0],
          }}
          transition={{
            duration: icon.duration,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: icon.delay,
          }}
        >
          <icon.Icon size={icon.size} />
        </motion.div>
      ))}
    </div>
  )
}
