"use client"

import { useState } from "react"
import { Info, Settings, User, ChevronDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const tabContent = [
  {
    id: "tab1",
    label: "Tab 1",
    title: "Account Settings",
    content:
      "Manage your account preferences, security settings, and notification preferences. You can update your profile information, change your password, and configure two-factor authentication.",
  },
  {
    id: "tab2",
    label: "Tab 2",
    title: "Privacy & Security",
    content:
      "Control your privacy settings and security preferences. This includes data sharing options, session management, and connected applications.",
  },
  {
    id: "tab3",
    label: "Tab 3",
    title: "Billing & Plans",
    content:
      "View your current subscription plan, billing history, and payment methods. Upgrade or downgrade your plan at any time.",
  },
]

const accordionItems = [
  {
    title: "What is this template?",
    content:
      "This is a comprehensive admin dashboard template built with Next.js, Tailwind CSS, and shadcn/ui components.",
  },
  {
    title: "How do I customize the theme?",
    content:
      "You can customize the theme by modifying the CSS variables in globals.css. The template supports both light and dark modes.",
  },
  {
    title: "Is it responsive?",
    content:
      "Yes, all components are fully responsive and work seamlessly across desktop, tablet, and mobile devices.",
  },
  {
    title: "Can I add more pages?",
    content:
      "Absolutely! You can create new pages in the app directory following the existing route structure and component patterns.",
  },
]

export default function TabsPage() {
  const [activeTab, setActiveTab] = useState("tab1")
  const [activeVTab, setActiveVTab] = useState("tab1")
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Tabs & Accordions</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Tab navigation and accordion components.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Horizontal Tabs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex border-b">
            {tabContent.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative px-4 py-2.5 text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>
          <div className="mt-4">
            {tabContent
              .filter((t) => t.id === activeTab)
              .map((t) => (
                <div key={t.id}>
                  <h3 className="text-sm font-medium">{t.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {t.content}
                  </p>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vertical Tabs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="flex shrink-0 flex-col gap-1 border-r pr-4">
              {tabContent.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveVTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
                    activeVTab === tab.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {tab.id === "tab1" && <User className="size-4" />}
                  {tab.id === "tab2" && <Info className="size-4" />}
                  {tab.id === "tab3" && <Settings className="size-4" />}
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex-1">
              {tabContent
                .filter((t) => t.id === activeVTab)
                .map((t) => (
                  <div key={t.id}>
                    <h3 className="text-sm font-medium">{t.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {t.content}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Accordion</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y rounded-lg border">
            {accordionItems.map((item) => {
              const isOpen = openAccordion === item.title
              return (
                <div key={item.title}>
                  <button
                    onClick={() => setOpenAccordion(isOpen ? null : item.title)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-muted/50"
                  >
                    {item.title}
                    <ChevronDown
                      className={cn(
                        "size-4 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-200",
                      isOpen ? "max-h-40" : "max-h-0"
                    )}
                  >
                    <p className="px-4 pb-3 text-sm text-muted-foreground">
                      {item.content}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
