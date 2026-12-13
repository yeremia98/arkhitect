"use client"

import { useState, useRef, useEffect } from "react"
import { Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function TwoStepPage() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [resendTimer, setResendTimer] = useState(30)
  const [canResend, setCanResend] = useState(false)
  const [message, setMessage] = useState("")
  const [messageError, setMessageError] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (resendTimer > 0 && !canResend) {
      const t = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(t)
    }
  }, [resendTimer, canResend])

  function handleChange(index: number, value: string) {
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  function handleResend() {
    setResendTimer(30)
    setCanResend(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardContent className="py-8">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
              <Shield className="size-8 text-primary" />
            </div>
            <h1 className="text-2xl font-semibold">Two-Step Verification</h1>
            <p className="text-sm text-muted-foreground mt-2">
              Enter the code sent to your email
            </p>
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {otp.map((digit, i) => (
              <Input
                key={i}
                ref={(el) => { inputRefs.current[i] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="h-12 w-12 text-center text-lg font-semibold"
              />
            ))}
          </div>

          {message && (
            <div className={"mt-4 text-center text-sm " + (messageError ? "text-destructive" : "text-green-600 dark:text-green-400")}>
              {message}
            </div>
          )}
          <Button className="mt-6 w-full" onClick={() => {
            if (otp.every((d) => d !== "")) {
              setMessage("Verification successful!")
              setMessageError(false)
            } else {
              setMessage("Please enter complete code")
              setMessageError(true)
            }
          }}>Verify</Button>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            {canResend ? (
              <button onClick={handleResend} className="text-primary hover:underline">
                Resend Code
              </button>
            ) : (
              <>Resend code in {resendTimer}s</>
            )}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
