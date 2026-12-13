"use client"

import { useState } from "react"
import { Info, HelpCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const tooltips = [
  { label: "Top", position: "bottom-full left-1/2 -translate-x-1/2 mb-2" },
  { label: "Right", position: "top-1/2 left-full -translate-y-1/2 ml-2" },
  { label: "Bottom", position: "top-full left-1/2 -translate-x-1/2 mt-2" },
  { label: "Left", position: "top-1/2 right-full -translate-y-1/2 mr-2" },
]

export default function TooltipsPage() {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null)

  const progressBars = [
    { label: "25%", value: 25, color: "bg-red-500 dark:bg-red-600" },
    { label: "50%", value: 50, color: "bg-yellow-500 dark:bg-yellow-600" },
    { label: "75%", value: 75, color: "bg-blue-500 dark:bg-blue-600" },
    { label: "100%", value: 100, color: "bg-green-500 dark:bg-green-600" },
  ]

  const circularValues = [25, 50, 75, 100]
  const size = 100
  const strokeWidth = 8
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  const colors = [
    { value: 65, color: "#ef4444", label: "Skills" },
    { value: 80, color: "#f59e0b", label: "Performance" },
    { value: 45, color: "#3758f9", label: "Satisfaction" },
    { value: 90, color: "#10b981", label: "Growth" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Tooltips & Progress</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Tooltip examples and progress indicators.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tooltip Positions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center justify-center gap-16 py-8">
            {tooltips.map((tt) => (
              <div
                key={tt.label}
                className="relative"
                onMouseEnter={() => setActiveTooltip(tt.label)}
                onMouseLeave={() => setActiveTooltip(null)}
              >
                <Button variant="outline" size="sm">
                  <HelpCircle className="mr-1.5 size-4" />
                  {tt.label}
                </Button>
                {activeTooltip === tt.label && (
                  <div
                    className={cn(
                      "absolute z-50 whitespace-nowrap rounded-md bg-foreground px-2.5 py-1.5 text-xs text-background shadow",
                      tt.position
                    )}
                  >
                    {tt.label} positioned tooltip
                    <div
                      className={cn(
                        "absolute size-1.5 rotate-45 bg-foreground",
                        tt.label === "Top" && "top-full left-1/2 -translate-x-1/2 -mt-0.5",
                        tt.label === "Right" && "right-full top-1/2 -translate-y-1/2 -mr-0.5",
                        tt.label === "Bottom" && "bottom-full left-1/2 -translate-x-1/2 -mb-0.5",
                        tt.label === "Left" && "left-full top-1/2 -translate-y-1/2 -ml-0.5"
                      )}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Linear Progress Bars</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {progressBars.map((pb) => (
            <div key={pb.label}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{pb.label}</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn("h-full rounded-full transition-all duration-500", pb.color)}
                  style={{ width: `${pb.value}%` }}
                />
              </div>
            </div>
          ))}

          <div className="pt-4">
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Multi-colored Segments</span>
              <span className="font-medium">100%</span>
            </div>
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-red-500 dark:bg-red-600" style={{ width: "30%" }} />
              <div className="h-full bg-yellow-500 dark:bg-yellow-600" style={{ width: "25%" }} />
              <div className="h-full bg-blue-500 dark:bg-blue-600" style={{ width: "20%" }} />
              <div className="h-full bg-green-500 dark:bg-green-600" style={{ width: "25%" }} />
            </div>
            <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-red-500 dark:bg-red-600" /> Red</span>
              <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-yellow-500 dark:bg-yellow-600" /> Yellow</span>
              <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-blue-500 dark:bg-blue-600" /> Blue</span>
              <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-green-500 dark:bg-green-600" /> Green</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Circular Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap justify-center gap-8">
            {circularValues.map((val) => {
              const offset = circumference - (val / 100) * circumference
              const strokeColor =
                val <= 25 ? "stroke-red-500" : val <= 50 ? "stroke-yellow-500" : val <= 75 ? "stroke-blue-500" : "stroke-green-500"
              return (
                <div key={val} className="flex flex-col items-center gap-2">
                  <svg width={size} height={size} className="-rotate-90">
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="var(--muted)"
                      strokeWidth={strokeWidth}
                    />
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={strokeWidth}
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      strokeLinecap="round"
                      className={strokeColor}
                    />
                  </svg>
                  <span className="absolute mt-8 text-sm font-semibold">{val}%</span>
                  <span className="mt-6 text-xs text-muted-foreground">{val}% Complete</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Radial Progress Bars</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap justify-center gap-10">
            {colors.map((c) => {
              const offset = circumference - (c.value / 100) * circumference
              return (
                <div key={c.label} className="flex flex-col items-center gap-2">
                  <div className="relative flex items-center justify-center">
                    <svg width={110} height={110} className="-rotate-90">
                      <circle
                        cx={55}
                        cy={55}
                        r={radius}
                        fill="none"
                        stroke="var(--muted)"
                        strokeWidth={strokeWidth}
                      />
                      <circle
                        cx={55}
                        cy={55}
                        r={radius}
                        fill="none"
                        stroke={c.color}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-lg font-bold">{c.value}%</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{c.label}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
