"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { updatePassword } from "@/lib/auth"
import { toast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Check, X, Eye, EyeOff } from 'lucide-react'

export default function ResetPasswordPage() {
 const router = useRouter()
 const [password, setPassword] = useState("")
 const [confirmPassword, setConfirmPassword] = useState("")
 const [isLoading, setIsLoading] = useState(false)
 const [showPassword, setShowPassword] = useState(false)
 const [passwordStrength, setPasswordStrength] = useState(0)
 const [passwordChecks, setPasswordChecks] = useState({
   length: false,
   uppercase: false,
   lowercase: false,
   number: false,
   special: false,
 })

 useEffect(() => {
   // Check password strength
   let strength = 0
   const checks = {
     length: password.length >= 8,
     uppercase: /[A-Z]/.test(password),
     lowercase: /[a-z]/.test(password),
     number: /[0-9]/.test(password),
     special: /[^A-Za-z0-9]/.test(password),
   }

   if (checks.length) strength += 20
   if (checks.uppercase) strength += 20
   if (checks.lowercase) strength += 20
   if (checks.number) strength += 20
   if (checks.special) strength += 20

   setPasswordStrength(strength)
   setPasswordChecks(checks)
 }, [password])

 const handleSubmit = async (e: React.FormEvent) => {
   e.preventDefault()

   if (password !== confirmPassword) {
     toast({
       title: "Passwords don't match",
       description: "Please make sure your passwords match.",
       variant: "destructive",
     })
     return
   }

   if (passwordStrength < 60) {
     toast({
       title: "Weak password",
       description: "Please choose a stronger password.",
       variant: "destructive",
     })
     return
   }

   setIsLoading(true)

   try {
     await updatePassword(password)
     toast({
       title: "Password updated",
       description: "Your password has been successfully updated.",
     })
     router.push("/login")
   } catch (error) {
     toast({
       title: "Error",
       description: error instanceof Error ? error.message : "Failed to update password",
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
         <CardDescription>Create a new password for your account</CardDescription>
       </CardHeader>
       <form onSubmit={handleSubmit}>
         <CardContent className="space-y-4">
           <div className="space-y-2">
             <Label htmlFor="password">New Password</Label>
             <div className="relative">
               <Input
                 id="password"
                 type={showPassword ? "text" : "password"}
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 required
               />
               <Button
                 type="button"
                 variant="ghost"
                 size="sm"
                 className="absolute right-0 top-0 h-full px-3"
                 onClick={() => setShowPassword(!showPassword)}
               >
                 {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
               </Button>
             </div>

             <div className="mt-2 space-y-2">
               <div className="h-2 w-full rounded-full bg-gray-200">
                 <div
                   className={`h-full rounded-full ${
                     passwordStrength < 40 ? "bg-red-500" : passwordStrength < 80 ? "bg-yellow-500" : "bg-green-500"
                   }`}
                   style={{ width: `${passwordStrength}%` }}
                 ></div>
               </div>

               <div className="grid grid-cols-2 gap-2 text-xs">
                 <div className="flex items-center gap-1">
                   {passwordChecks.length ? (
                     <Check className="h-3 w-3 text-green-500" />
                   ) : (
                     <X className="h-3 w-3 text-red-500" />
                   )}
                   <span>At least 8 characters</span>
                 </div>
                 <div className="flex items-center gap-1">
                   {passwordChecks.uppercase ? (
                     <Check className="h-3 w-3 text-green-500" />
                   ) : (
                     <X className="h-3 w-3 text-red-500" />
                   )}
                   <span>Uppercase letter</span>
                 </div>
                 <div className="flex items-center gap-1">
                   {passwordChecks.lowercase ? (
                     <Check className="h-3 w-3 text-green-500" />
                   ) : (
                     <X className="h-3 w-3 text-red-500" />
                   )}
                   <span>Lowercase letter</span>
                 </div>
                 <div className="flex items-center gap-1">
                   {passwordChecks.number ? (
                     <Check className="h-3 w-3 text-green-500" />
                   ) : (
                     <X className="h-3 w-3 text-red-500" />
                   )}
                   <span>Number</span>
                 </div>
                 <div className="flex items-center gap-1">
                   {passwordChecks.special ? (
                     <Check className="h-3 w-3 text-green-500" />
                   ) : (
                     <X className="h-3 w-3 text-red-500" />
                   )}
                   <span>Special character</span>
                 </div>
               </div>
             </div>
           </div>

           <div className="space-y-2">
             <Label htmlFor="confirmPassword">Confirm Password</Label>
             <Input
               id="confirmPassword"
               type="password"
               value={confirmPassword}
               onChange={(e) => setConfirmPassword(e.target.value)}
               required
             />
             {password && confirmPassword && password !== confirmPassword && (
               <p className="text-xs text-red-500 mt-1">Passwords don't match</p>
             )}
           </div>
         </CardContent>
         <CardFooter className="flex flex-col space-y-4">
           <Button
             type="submit"
             className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600"
             disabled={isLoading || password !== confirmPassword || passwordStrength < 60}
           >
             {isLoading ? "Updating..." : "Reset Password"}
           </Button>
           <div className="text-center text-sm">
             <Link href="/login" className="text-primary hover:underline flex items-center justify-center gap-1">
               <ArrowLeft className="h-4 w-4" />
               Back to Login
             </Link>
           </div>
         </CardFooter>
       </form>
     </Card>
   </div>
 )
}
