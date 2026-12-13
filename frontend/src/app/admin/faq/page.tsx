"use client"

import { useState } from "react"
import { Search, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const categories = ["General", "Account", "Billing", "Support"]

const faqItems = [
  { category: "General", question: "How to get started?", answer: "Getting started is easy! Simply create an account, choose a plan that fits your needs, and you'll be up and running in minutes. Our onboarding wizard will guide you through the initial setup process step by step." },
  { category: "Account", question: "How to reset password?", answer: "To reset your password, go to the login page and click 'Forgot Password'. Enter your registered email address, and we'll send you a password reset link. Follow the instructions in the email to create a new password." },
  { category: "Billing", question: "What payment methods are accepted?", answer: "We accept all major credit cards including Visa, Mastercard, American Express, and Discover. We also support PayPal and bank transfers for annual plans. All payments are processed securely through encrypted connections." },
  { category: "Billing", question: "How to cancel my subscription?", answer: "You can cancel your subscription at any time from your account settings under the Billing section. Your data will remain accessible until the end of your current billing period. We offer prorated refunds for annual plans." },
  { category: "General", question: "Is there a mobile app available?", answer: "Yes! We have mobile apps available for both iOS and Android devices. You can download them from the App Store or Google Play Store. The mobile app provides full access to all features including real-time notifications." },
  { category: "Support", question: "How does billing work?", answer: "Billing is processed at the beginning of each billing cycle. Monthly plans are billed every 30 days, while annual plans are billed once per year. You'll receive an invoice via email for each payment. Usage-based features are calculated and billed at the end of each cycle." },
]

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState("General")
  const [search, setSearch] = useState("")
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const filtered = faqItems.filter(
    (item) =>
      (activeCategory === "General" || item.category === activeCategory) &&
      item.question.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Frequently Asked Questions</h1>
        <p className="text-sm text-muted-foreground mt-1">Find answers to common questions.</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search questions..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-1 border-b">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors",
              activeCategory === cat
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((item, i) => (
          <Card key={i} className="overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="flex w-full items-center justify-between p-4 text-left"
            >
              <span className="text-sm font-medium">{item.question}</span>
              <ChevronDown
                className={cn(
                  "size-4 text-muted-foreground transition-transform",
                  openIndex === i && "rotate-180"
                )}
              />
            </button>
            {openIndex === i && (
              <div className="px-4 pb-4">
                <p className="text-sm text-muted-foreground">{item.answer}</p>
              </div>
            )}
          </Card>
        ))}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">No matching questions found.</p>
        )}
      </div>
    </div>
  )
}
