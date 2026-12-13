"use client"

import { useState } from "react"
import { Lock, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

export default function LockScreenPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardContent className="py-8">
          <div className="flex flex-col items-center text-center">
            <Avatar size="lg" className="mb-3 size-20">
              <AvatarFallback className="text-2xl">AU</AvatarFallback>
            </Avatar>
            <h1 className="text-xl font-semibold">Admin User</h1>
            <p className="text-sm text-muted-foreground mt-1">Enter password to unlock</p>
          </div>

          <div className="mt-6 space-y-4">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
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
            {message && (
              <p className="text-center text-sm text-green-600 dark:text-green-400">{message}</p>
            )}
            <Button className="w-full" onClick={() => {
              if (password) setMessage("Unlocking...")
              else setMessage("Please enter your password")
            }}>Unlock</Button>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Link href="/login" className="text-primary hover:underline">Sign in as a different user?</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
