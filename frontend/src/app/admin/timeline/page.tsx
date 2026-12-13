"use client"

import {
  UserPlus,
  ShoppingCart,
  ArrowUp,
  Lightbulb,
  Bug,
  Award,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const events = [
  {
    date: "Jan 15, 2026",
    title: "Account Created",
    description: "User account was successfully created and verified.",
    icon: UserPlus,
    color: "bg-blue-500",
  },
  {
    date: "Feb 20, 2026",
    title: "First Purchase",
    description: "Completed first transaction purchasing the Basic plan.",
    icon: ShoppingCart,
    color: "bg-green-500",
  },
  {
    date: "Mar 10, 2026",
    title: "Subscription Upgraded",
    description: "Upgraded from Basic to Professional plan with annual billing.",
    icon: ArrowUp,
    color: "bg-purple-500",
  },
  {
    date: "Apr 5, 2026",
    title: "Feature Request Submitted",
    description: "Submitted a request for dark mode and custom themes.",
    icon: Lightbulb,
    color: "bg-amber-500",
  },
  {
    date: "May 12, 2026",
    title: "Bug Report Resolved",
    description: "Reported login issue was confirmed and patched in v2.4.1.",
    icon: Bug,
    color: "bg-red-500",
  },
  {
    date: "Jun 1, 2026",
    title: "Award Received",
    description: "Named 'Top Contributor' for Q2 2026 community engagement.",
    icon: Award,
    color: "bg-rose-500",
  },
]

export default function TimelinePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Activity Timeline</h1>
        <p className="text-sm text-muted-foreground mt-1">Track the chronological history of account activity.</p>
      </div>

      <div className="relative">
        <div className="absolute left-[19px] top-0 h-full w-px bg-border hidden md:block" />
        <div className="space-y-6">
          {events.map((event, i) => (
            <div
              key={i}
              className={cn(
                "relative flex flex-col gap-3 md:flex-row",
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              )}
            >
              <div className="hidden md:block md:w-1/2" />
              <div className="relative z-10 flex items-start gap-3 md:absolute md:left-1/2 md:-translate-x-1/2">
                <div className={cn("rounded-full p-2 ring-4 ring-background", event.color)}>
                  <event.icon className="size-4 text-white" />
                </div>
              </div>
              <div className={cn("md:w-1/2", i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12")}>
                <Card>
                  <CardContent className="py-3">
                    <p className="text-xs text-muted-foreground">{event.date}</p>
                    <p className="text-sm font-medium mt-0.5">{event.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{event.description}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
