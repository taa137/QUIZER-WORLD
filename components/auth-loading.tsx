"use client"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

interface AuthLoadingProps {
  message?: string
}

export function AuthLoading({ message = "Authenticating..." }: AuthLoadingProps) {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center py-12">
      <Card className="max-w-md w-full">
        <CardContent className="py-12 flex flex-col items-center">
          <div className="relative w-16 h-16">
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
              animate={{ rotate: 360 }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
          </div>

          <motion.div
            className="text-center mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-xl font-semibold mb-1">{message}</p>
            <p className="text-muted-foreground text-sm">Please wait while we verify your credentials</p>
          </motion.div>

          <motion.div
            className="mt-8 w-full max-w-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-primary/50"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </div>
  )
}
