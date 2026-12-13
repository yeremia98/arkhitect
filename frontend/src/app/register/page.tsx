"use client"

import { useState } from "react"
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import Link from "next/link"

function getPasswordStrength(password: string): { label: string; width: string; color: string } {
  const len = password.length
  if (len === 0) return { label: "", width: "0%", color: "bg-muted" }
  if (len < 4) return { label: "Weak", width: "25%", color: "bg-destructive" }
  if (len < 8) return { label: "Fair", width: "50%", color: "bg-orange-500" }
  if (len < 12) return { label: "Good", width: "75%", color: "bg-yellow-500" }
  return { label: "Strong", width: "100%", color: "bg-green-500" }
}

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPass, setConfirmPass] = useState("")
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [success, setSuccess] = useState(false)

  const strength = getPasswordStrength(password)

  function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = "Name is required"
    if (!email.trim()) errs.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Invalid email"
    if (!password) errs.password = "Password is required"
    else if (password.length < 6) errs.password = "Password must be at least 6 characters"
    if (password !== confirmPass) errs.confirmPass = "Passwords do not match"
    if (!terms) errs.terms = "You must agree to the terms"
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSuccess(true)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardContent className="py-8">
          <div className="flex flex-col items-center text-center">
            <Avatar size="lg" className="mb-3">
              <AvatarFallback>AK</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-semibold">Create Account</h1>
            <p className="text-sm text-muted-foreground mt-1">Get started with your free account.</p>
          </div>

          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input id="name" placeholder="John Doe" className="pl-9" value={name} onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })) }} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="john@example.com" className="pl-9" value={email} onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })) }} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-9 pr-9"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {password && (
                <div className="space-y-1">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn("h-full rounded-full transition-all", strength.color)}
                      style={{ width: strength.width }}
                    />
                  </div>
                  <p className={cn("text-xs", strength.color.replace("bg-", "text-"))}>{strength.label}</p>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-9 pr-9"
                  value={confirmPass}
                  onChange={(e) => { setConfirmPass(e.target.value); setErrors((p) => ({ ...p, confirmPass: "" })) }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms" className="mt-0.5 rounded border-border" checked={terms} onChange={(e) => { setTerms(e.target.checked); setErrors((p) => ({ ...p, terms: "" })) }} />
              <Label htmlFor="terms" className="text-sm font-normal">
                I agree to the{" "}
                <Link href="/admin/terms" className="text-primary hover:underline">Terms and Conditions</Link>
              </Label>
            </div>
            {success && (
              <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-400">
                Account created successfully!
              </div>
            )}
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
            {errors.confirmPass && <p className="text-xs text-destructive">{errors.confirmPass}</p>}
            {errors.terms && <p className="text-xs text-destructive">{errors.terms}</p>}
            <Button className="w-full" onClick={handleRegister}>Create Account</Button>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline">Sign In</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
