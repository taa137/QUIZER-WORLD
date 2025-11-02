"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { resetPassword } from "@/lib/auth"
import { toast } from "@/components/ui/use-toast"
import Link from "next/link"
import { ArrowLeft, Mail } from 'lucide-react'

export default function ForgotPasswordPage() {
 const [email, setEmail] = useState("")
 const [isLoading, setIsLoading] = useState(false)
 const [isSubmitted, setIsSubmitted] = useState(false)

 const handleSubmit = async (e: React.FormEvent) => {
   e.preventDefault()
   setIsLoading(true)

   try {
     await resetPassword(email)
     setIsSubmitted(true)
     toast({
       title: "Reset link sent",
       description: "Check your email for a link to reset your password.",
     })
   } catch (error) {
     toast({
       title: "Error",
       description: error instanceof Error ? error.message : "Failed to send reset link",
       variant: "destructive",
     })
   } finally {
     setIsLoading(false)
   }
 }

 return (
   <div className="container flex items-center justify-center py-12 md:py-24">
     <Card className="w-full max-w-md">
       <CardHeader>
         <CardTitle className="text-2xl">Reset Password</CardTitle>
         <CardDescription>Enter your email address and we'll send you a link to reset your password.</CardDescription>
       </CardHeader>
       {!isSubmitted ? (
         <form onSubmit={handleSubmit}>
           <CardContent className="space-y-4">
             <div className="space-y-2">
               <Label htmlFor="email">Email</Label>
               <Input
                 id="email"
                 type="email"
                 placeholder="john@example.com"
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 required
               />
             </div>
           </CardContent>
           <CardFooter className="flex flex-col space-y-4">
             <Button
               type="submit"
               className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600"
               disabled={isLoading}
             >
               {isLoading ? "Sending..." : "Send Reset Link"}
             </Button>
             <div className="text-center text-sm">
               <Link href="/login" className="text-primary hover:underline flex items-center justify-center gap-1">
                 <ArrowLeft className="h-4 w-4" />
                 Back to Login
               </Link>
             </div>
           </CardFooter>
         </form>
       ) : (
         <CardContent className="space-y-4">
           <div className="flex flex-col items-center justify-center py-6 text-center">
             <div className="mb-4 rounded-full bg-green-100 p-3 text-green-600 dark:bg-green-900/30 dark:text-green-400">
               <Mail className="h-6 w-6" />
             </div>
             <h3 className="text-xl font-medium">Check your email</h3>
             <p className="mt-2 text-muted-foreground">
               We've sent a password reset link to <strong>{email}</strong>
             </p>
             <p className="mt-4 text-sm text-muted-foreground">If you don't see the email, check your spam folder.</p>
           </div>
           <div className="flex justify-center">
             <Link href="/login">
               <Button variant="outline">Back to Login</Button>
             </Link>
           </div>
         </CardContent>
       )}
     </Card>
   </div>
 )
}
