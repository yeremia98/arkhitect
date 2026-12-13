"use client"

import { useState, useEffect } from "react"
import { Rocket, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

function useCountdown(target: Date) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(target))

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(target))
    }, 1000)
    return () => clearInterval(timer)
  }, [target])

  return timeLeft
}

function getTimeLeft(target: Date) {
  const diff = target.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function getTargetDate(): Date {
  return new Date(Date.now() + 15 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000 + 34 * 60 * 1000 + 12 * 1000)
}

export default function ComingSoonPage() {
  const [targetDate] = useState(getTargetDate)
  const countdown = useCountdown(targetDate)
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  function handleNotify() {
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center py-12 text-center">
          <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-primary/10">
            <Rocket className="size-10 text-primary" />
          </div>
          <h1 className="text-2xl font-semibold">Coming Soon</h1>
          <p className="mt-2 text-sm text-muted-foreground">Something amazing is in the works</p>

          <div className="mt-6 grid grid-cols-4 gap-3">
            {[
              { label: "Days", value: countdown.days },
              { label: "Hours", value: countdown.hours },
              { label: "Minutes", value: countdown.minutes },
              { label: "Seconds", value: countdown.seconds },
            ].map((unit) => (
              <div key={unit.label} className="flex flex-col items-center rounded-lg bg-muted px-3 py-2">
                <span className="text-2xl font-bold">{String(unit.value).padStart(2, "0")}</span>
                <span className="text-xs text-muted-foreground">{unit.label}</span>
              </div>
            ))}
          </div>

          {subscribed && (
            <div className="mt-4 w-full rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-400">
              You&#39;ve been subscribed!
            </div>
          )}
          <div className="mt-6 flex w-full gap-2">
            <Input placeholder="Enter your email" type="email" className="flex-1" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Button onClick={handleNotify}>
              <Send className="mr-1.5 size-4" /> Notify Me
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
