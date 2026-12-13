"use client"

import { useState, useEffect } from "react"
import { Check, AlertCircle, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ProgressPage() {
  const [progress, setProgress] = useState(0)
  const [activeStep, setActiveStep] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1))
    }, 80)
    return () => clearInterval(timer)
  }, [])

  const steps = ["Cart", "Shipping", "Payment", "Confirmation"]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Progress</h1>
        <p className="text-sm text-muted-foreground mt-1">Progress indicators showing completion status, loading states, and step progress.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Progress Bar Variants</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {[
            { label: "Primary", value: 75, color: "bg-primary", desc: "System initialization" },
            { label: "Success", value: 90, color: "bg-green-500 dark:bg-green-600", desc: "Data synchronization" },
            { label: "Warning", value: 50, color: "bg-yellow-500 dark:bg-yellow-600", desc: "Storage capacity" },
            { label: "Error", value: 30, color: "bg-red-500 dark:bg-red-600", desc: "Error rate threshold" },
            { label: "Info", value: 60, color: "bg-blue-500 dark:bg-blue-600", desc: "API rate limit usage" },
          ].map((bar) => (
            <div key={bar.label}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{bar.label}</span>
                  <Badge variant="outline" className="text-[10px] font-normal text-muted-foreground">{bar.desc}</Badge>
                </div>
                <span className="text-sm text-muted-foreground">{bar.value}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div className={`h-full rounded-full transition-all duration-700 ${bar.color}`} style={{ width: `${bar.value}%` }} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Animated Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Downloading assets...</span>
              <span className="text-sm text-muted-foreground">{progress}%</span>
            </div>
            <div className="h-4 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Loader2 className="size-3.5 animate-spin text-primary" />
              <span className="text-xs text-muted-foreground">Processing {progress} of 100 items...</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Upload", value: 65, color: "bg-blue-500 dark:bg-blue-600" },
              { label: "Process", value: 40, color: "bg-purple-500 dark:bg-purple-600" },
              { label: "Complete", value: 90, color: "bg-green-500 dark:bg-green-600" },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{item.label}</span>
                  <span className="text-xs text-muted-foreground">{item.value}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full transition-all duration-500 ${item.color}`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Step Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            {steps.map((step, idx) => (
              <div key={step} className="flex flex-col items-center">
                <button
                  onClick={() => setActiveStep(idx + 1)}
                  className={`flex size-10 items-center justify-center rounded-full text-sm font-medium transition-all ${
                    idx + 1 <= activeStep - 1 ? "bg-green-500 text-white dark:bg-green-600"
                    : idx + 1 === activeStep ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                    : "bg-muted text-muted-foreground"
                  }`}
                >
                  {idx + 1 <= activeStep - 1 ? <Check className="size-5" /> : idx + 1}
                </button>
                <span className={`mt-2 text-xs ${idx + 1 <= activeStep ? "font-medium text-foreground" : "text-muted-foreground"}`}>{step}</span>
              </div>
            ))}
          </div>
          <div className="relative">
            <div className="absolute top-0 h-0.5 w-full bg-muted">
              <div className="h-full bg-primary transition-all" style={{ width: `${((activeStep - 1) / (steps.length - 1)) * 100}%` }} />
            </div>
          </div>
          <div className="rounded-lg border bg-muted/30 p-4 text-center text-sm text-muted-foreground">
            {activeStep === 1 && "Review items in your cart before proceeding to checkout."}
            {activeStep === 2 && "Enter your shipping address and delivery preferences."}
            {activeStep === 3 && "Select payment method and complete the transaction."}
            {activeStep === 4 && "Order confirmed! Check your email for the receipt."}
          </div>
          <div className="flex gap-2">
            <button
              disabled={activeStep === 1}
              onClick={() => setActiveStep((p) => p - 1)}
              className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted disabled:opacity-50"
            >
              Previous
            </button>
            <button
              disabled={activeStep === steps.length}
              onClick={() => setActiveStep((p) => p + 1)}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80 disabled:opacity-50"
            >
              {activeStep === steps.length ? "Completed" : "Next"}
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Thin Progress Bars</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { value: 80, color: "bg-primary" },
            { value: 60, color: "bg-green-500 dark:bg-green-600" },
            { value: 40, color: "bg-yellow-500 dark:bg-yellow-600" },
            { value: 25, color: "bg-red-500 dark:bg-red-600" },
            { value: 95, color: "bg-blue-500 dark:bg-blue-600" },
          ].map((bar, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="w-12 text-xs text-muted-foreground">{bar.value}%</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div className={`h-full rounded-full transition-all ${bar.color}`} style={{ width: `${bar.value}%` }} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
