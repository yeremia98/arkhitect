"use client"

import { useState } from "react"
import { Sun, Moon, Mail, Lock, Eye, EyeOff, Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useTheme } from "@/hooks/use-theme"
import { useToast } from "@/contexts/toast-context"
import { useAuthStore } from "@/lib/stores/auth-store"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginSplitPage() {
  const { theme, toggleTheme } = useTheme()
  const router = useRouter()
  const { toast } = useToast()
  const { login } = useAuthStore.getState()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  function validate() {
    const errs: typeof errors = {}
    if (!email.trim()) errs.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Invalid email format"
    if (!password) errs.password = "Password is required"
    else if (password.length < 6) errs.password = "Password must be at least 6 characters"
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      await login(email, password)
      toast({ type: "success", title: "Welcome back!", description: "Redirecting to dashboard..." })
      setTimeout(() => router.push("/admin"), 300)
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Invalid email or password"
      setErrors({ email: " ", password: msg })
      toast({ type: "error", title: "Login failed", description: msg })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 flex-col items-center justify-center bg-gradient-to-br from-[#3758f9] to-[#8b5cf6] p-12 text-white lg:flex">
        <div className="max-w-sm text-center">
          <h2 className="text-3xl font-bold">AdminKit</h2>
          <div className="mt-8 space-y-4">
            <p className="text-lg italic leading-relaxed text-white/90">
              &ldquo;This template has completely transformed how we build and manage our admin panels. Incredibly intuitive and powerful.&rdquo;
            </p>
            <div>
              <p className="font-semibold">Alex Morgan</p>
              <p className="text-sm text-white/70">CTO, TechStart Inc.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center justify-center p-8 lg:w-1/2">
        <button
          onClick={toggleTheme}
          className="absolute right-6 top-6 rounded-full p-2 text-muted-foreground hover:bg-muted"
        >
          {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
        </button>

        <div className="w-full max-w-sm space-y-6">
          <div className="flex flex-col items-center text-center">
            <Avatar size="lg" className="mb-3">
              <AvatarFallback>AK</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-semibold">Welcome Back!</h1>
            <p className="text-sm text-muted-foreground mt-1">Sign in to your account to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@adminkit.dev"
                  className={`pl-9 ${errors.email ? "border-red-500 focus-visible:ring-red-500/30" : ""}`}
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors((prev) => ({ ...prev, email: "" })) }}
                  disabled={loading}
                />
              </div>
              {errors.email && <p className="text-[11px] text-red-500">{errors.email}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className={`pl-9 pr-9 ${errors.password ? "border-red-500 focus-visible:ring-red-500/30" : ""}`}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors((prev) => ({ ...prev, password: "" })) }}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {errors.password && <p className="text-[11px] text-red-500">{errors.password}</p>}
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded border-border" />
              <Label htmlFor="remember" className="text-sm font-normal">Remember me</Label>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <><Loader2 className="mr-2 size-4 animate-spin" /> Signing in...</> : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-primary hover:underline">Sign Up</Link>
          </p>

          <div className="rounded-xl border border-border/60 bg-muted/30 p-3">
            <p className="text-[10px] text-muted-foreground text-center">
              Sign in with credentials from the database.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
