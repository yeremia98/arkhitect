"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Basic",
    monthly: 9,
    yearly: 86,
    description: "Perfect for getting started",
    features: ["5 projects", "10GB storage", "Basic analytics", "Email support"],
  },
  {
    name: "Professional",
    monthly: 29,
    yearly: 278,
    description: "Best for growing teams",
    features: ["Unlimited projects", "100GB storage", "Advanced analytics", "Priority support", "Custom domains", "Team collaboration"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    monthly: 99,
    yearly: 950,
    description: "For large organizations",
    features: ["Everything in Professional", "Unlimited storage", "Dedicated support", "SLA guarantee", "Custom integrations", "SSO & Audit logs", "API access"],
  },
]

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)
  const [selected, setSelected] = useState("")
  const [confirmed, setConfirmed] = useState(false)

  function handleGetStarted(planName: string) {
    setSelected(planName)
    setConfirmed(true)
    setTimeout(() => setConfirmed(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Pricing Plans</h1>
        <p className="text-sm text-muted-foreground mt-1">Choose the plan that fits your needs.</p>
      </div>

      <div className="flex justify-center">
        <div className="inline-flex items-center rounded-full bg-muted p-1">
          <button
            onClick={() => setAnnual(false)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              !annual ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              annual ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
            )}
          >
            Annual
          </button>
        </div>
      </div>

      {confirmed && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-400 text-center">
          You selected the {selected} plan
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "relative flex flex-col",
              plan.highlighted && "border-primary shadow-md"
            )}
          >
            {plan.highlighted && annual && (
              <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2">Save 20%</Badge>
            )}
            {plan.highlighted && !annual && (
              <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2">Popular</Badge>
            )}
            <CardHeader className="text-center pb-2">
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <div className="text-center py-4">
                <span className="text-4xl font-bold">${annual ? plan.yearly : plan.monthly}</span>
                <span className="text-sm text-muted-foreground">/{annual ? "yr" : "mo"}</span>
                {annual && (
                  <p className="text-xs text-muted-foreground mt-1">billed annually</p>
                )}
              </div>
              <div className="space-y-2 flex-1">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 text-green-500 shrink-0 dark:text-green-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button
                  variant={plan.highlighted ? "default" : "outline"}
                  className="w-full"
                  onClick={() => handleGetStarted(plan.name)}
                >
                  Get Started
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
