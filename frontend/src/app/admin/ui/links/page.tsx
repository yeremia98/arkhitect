"use client"

import { ExternalLink, ArrowRight, FileText, User, Settings, Mail, Globe, ChevronRight, BookOpen, Shield, Code2, MessageCircle } from "lucide-react"
import NextLink from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const linkColors = [
  { color: "text-primary", label: "Primary" },
  { color: "text-green-600 dark:text-green-400", label: "Success" },
  { color: "text-blue-600 dark:text-blue-400", label: "Info" },
  { color: "text-red-600 dark:text-red-400", label: "Danger" },
  { color: "text-purple-600 dark:text-purple-400", label: "Purple" },
  { color: "text-orange-600 dark:text-orange-400", label: "Warning" },
] as const

export default function LinksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Links</h1>
        <p className="text-sm text-muted-foreground mt-1">Link component styles for inline text, navigation, card-based links, and social integrations.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inline Text Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed">
            Browse our <NextLink href="/" className="font-medium text-primary underline underline-offset-4 decoration-primary/30 hover:decoration-primary transition-all">documentation</NextLink> for detailed guides, or visit our <NextLink href="/" className="font-medium text-primary underline underline-offset-4 decoration-primary/30 hover:decoration-primary">support center</NextLink> to get help from our team.
          </p>
          <p className="text-sm leading-relaxed">
            <NextLink href="/" className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline transition-colors">This muted link</NextLink> blends with secondary content, while <NextLink href="/" className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline">this link has an icon <ExternalLink className="size-3.5" /></NextLink> for external resources.
          </p>
          <p className="text-sm leading-relaxed">
            Color-coded links: <NextLink href="/" className="font-medium text-green-600 underline-offset-4 hover:underline dark:text-green-400">success</NextLink>, <NextLink href="/" className="font-medium text-blue-600 underline-offset-4 hover:underline dark:text-blue-400">info</NextLink>, <NextLink href="/" className="font-medium text-red-600 underline-offset-4 hover:underline dark:text-red-400">danger</NextLink>, <NextLink href="/" className="font-medium text-orange-600 underline-offset-4 hover:underline dark:text-orange-400">warning</NextLink>.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Link Colors</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-6">
          {linkColors.map((link) => (
            <NextLink key={link.label} href="/" className={`inline-flex items-center gap-1.5 text-sm underline-offset-4 hover:underline transition-colors ${link.color}`}>
              {link.label} <ArrowRight className="size-3.5" />
            </NextLink>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Navigation Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          {[
            { icon: BookOpen, label: "Dashboard", href: "/admin", active: true, badge: "6" },
            { icon: User, label: "Profile", href: "/admin/profile", active: false },
            { icon: Settings, label: "Settings", href: "/admin/settings", active: false },
            { icon: Mail, label: "Messages", href: "/admin/mail", active: false, badge: "12" },
            { icon: Globe, label: "Integrations", href: "/admin/integrations", active: false },
          ].map((link) => (
            <NextLink key={link.label} href={link.href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              link.active ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}>
              <link.icon className="size-4" />
              {link.label}
              {link.active && <Badge className="ml-auto text-[10px]">Active</Badge>}
              {link.badge && !link.active && <Badge variant="secondary" className="ml-auto text-[10px]">{link.badge}</Badge>}
              <ChevronRight className="size-3.5 text-muted-foreground/40" />
            </NextLink>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Card Links</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          {[
            { title: "Documentation", desc: "Explore guides, API references, and examples", icon: BookOpen, color: "from-blue-500 to-cyan-500" },
            { title: "Support Center", desc: "Get help from our support team and community", icon: User, color: "from-green-500 to-emerald-500" },
            { title: "API Status", desc: "Check real-time status of all services", icon: Shield, color: "from-purple-500 to-pink-500" },
          ].map((card) => (
            <NextLink key={card.title} href="/" className="group block">
              <div className="rounded-lg border p-4 transition-all hover:border-primary/50 hover:shadow-sm hover:bg-muted/30">
                <div className={`mb-3 flex size-10 items-center justify-center rounded-lg bg-gradient-to-br ${card.color}`}>
                  <card.icon className="size-5 text-white" />
                </div>
                <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">{card.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{card.desc}</p>
                <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowRight className="size-3" />
                </div>
              </div>
            </NextLink>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Social Links</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          {[
            { icon: Code2, label: "GitHub", href: "#", color: "hover:text-[#333]" },
            { icon: MessageCircle, label: "Twitter", href: "#", color: "hover:text-blue-400 dark:hover:text-blue-300" },
            { icon: Globe, label: "Website", href: "#", color: "hover:text-primary" },
          ].map((social) => (
            <NextLink key={social.label} href={social.href} className={`inline-flex items-center gap-2 rounded-lg border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:shadow-sm ${social.color}`}>
              <social.icon className="size-4" /> {social.label} <ExternalLink className="size-3 opacity-50" />
            </NextLink>
          ))}
          {["Terms", "Privacy", "Cookies"].map((link) => (
            <NextLink key={link} href="/" className="text-xs text-muted-foreground underline-offset-4 hover:underline hover:text-foreground transition-colors">
              {link}
            </NextLink>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
