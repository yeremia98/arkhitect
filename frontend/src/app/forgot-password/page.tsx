"use client"

import { useState } from "react"
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"email" | "sent">("email")

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardContent className="py-8">
          {step === "email" ? (
            <>
              <div className="flex flex-col items-center text-center">
                <Avatar size="lg" className="mb-3">
                  <AvatarFallback>AK</AvatarFallback>
                </Avatar>
                <h1 className="text-2xl font-semibold">Forgot Password?</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Enter your email and we&apos;ll send you a reset link.
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="admin@adminkit.dev" className="pl-9" />
                  </div>
                </div>
                <Button className="w-full" onClick={() => setStep("sent")}>
                  Send Reset Link
                </Button>
              </div>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                <Link href="/login" className="text-primary hover:underline inline-flex items-center gap-1">
                  <ArrowLeft className="size-3" /> Back to Sign In
                </Link>
              </p>
            </>
          ) : (
            <>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-green-500/10">
                  <CheckCircle2 className="size-8 text-green-500" />
                </div>
                <h1 className="text-2xl font-semibold">Check Your Email</h1>
                <p className="text-sm text-muted-foreground mt-2">
                  We&apos;ve sent a password reset link to your email address. Please check your inbox and follow the instructions.
                </p>
              </div>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                <Link href="/login" className="text-primary hover:underline inline-flex items-center gap-1">
                  <ArrowLeft className="size-3" /> Back to Sign In
                </Link>
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
