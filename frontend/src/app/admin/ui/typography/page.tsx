"use client"

import { Check, X, ArrowRight, Quote, BookOpen } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export default function TypographyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Typography</h1>
        <p className="text-sm text-muted-foreground mt-1">Headings, text styles, blockquotes, code, and list group components.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Heading Hierarchy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">h1. Display Heading</h1>
          <h2 className="text-3xl font-bold tracking-tight">h2. Section Heading</h2>
          <h3 className="text-2xl font-semibold tracking-tight">h3. Sub-Section Heading</h3>
          <h4 className="text-xl font-semibold">h4. Card Title</h4>
          <h5 className="text-lg font-medium">h5. Widget Heading</h5>
          <h6 className="text-base font-medium text-muted-foreground">h6. Small Heading</h6>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Body Text</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Lead paragraph. This text stands out from regular paragraphs with a larger size, designed for introductory content or key messages that need emphasis.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Regular body text. This is the standard paragraph style used throughout the application for most content. It provides a comfortable reading experience at the default font size with optimized line height for readability.
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground/60">
              Small muted text. This is typically used for secondary information, footnotes, metadata, timestamps, or any content that should be visually de-emphasized compared to surrounding text.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inline Styles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 text-sm leading-relaxed">
            <p><strong className="font-semibold">Bold text</strong> for strong emphasis using the strong element.</p>
            <p><em className="italic">Italicized text</em> for emphasis or foreign words using the em element.</p>
            <p><u className="underline underline-offset-2">Underlined text</u> for highlighted content using the u element.</p>
            <p><s className="line-through">Strikethrough text</s> for completed or removed content using the s element.</p>
            <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono text-primary">const x = 42;</code> inline code snippet.</p>
            <p><mark className="rounded bg-yellow-200 px-1 dark:bg-yellow-800">Marked text</mark> for highlighted passages using the mark element.</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Blockquote</CardTitle>
        </CardHeader>
        <CardContent>
          <blockquote className="relative rounded-lg border-l-4 border-primary bg-muted/20 p-4 pl-6">
            <Quote className="absolute top-3 left-3 size-5 text-primary/30" />
            <p className="text-sm italic text-muted-foreground pl-4">
              The best way to predict the future is to create it. Design is not just what it looks like and feels like. Design is how it works.
            </p>
            <footer className="mt-2 pl-4 text-xs font-medium text-foreground">— Steve Jobs, Co-founder of Apple Inc.</footer>
          </blockquote>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lists & List Groups</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="mb-2.5 text-sm font-medium">List Group with Icons</h4>
            <div className="divide-y rounded-lg border overflow-hidden">
              {[
                { icon: Check, text: "Complete onboarding process", color: "text-green-500 dark:text-green-400", badge: "Done" },
                { icon: X, text: "Pending review items to address", color: "text-red-500 dark:text-red-400", badge: "3 pending" },
                { icon: ArrowRight, text: "Next steps and follow-up guide", color: "text-blue-500 dark:text-blue-400", badge: "View" },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-muted/20 transition-colors">
                    <Icon className={cn("size-4 shrink-0", item.color)} />
                    <span className="flex-1">{item.text}</span>
                    <Badge variant="outline" className="text-[10px]">{item.badge}</Badge>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <h4 className="mb-2 text-sm font-medium flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-muted-foreground" /> Ordered
              </h4>
              <ol className="list-inside list-decimal space-y-1.5 text-sm text-muted-foreground">
                <li className="hover:text-foreground transition-colors">Create a new project</li>
                <li className="hover:text-foreground transition-colors">Configure your settings</li>
                <li className="hover:text-foreground transition-colors">Add team members</li>
                <li className="hover:text-foreground transition-colors">Deploy to production</li>
              </ol>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-medium flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-muted-foreground" /> Unordered
              </h4>
              <ul className="list-inside list-disc space-y-1.5 text-sm text-muted-foreground">
                <li className="hover:text-foreground transition-colors">Dashboard overview</li>
                <li className="hover:text-foreground transition-colors">User management</li>
                <li className="hover:text-foreground transition-colors">Analytics reports</li>
                <li className="hover:text-foreground transition-colors">System settings</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-medium flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-muted-foreground" /> Description
              </h4>
              <dl className="space-y-2.5 text-sm">
                <div className="rounded-lg border bg-muted/20 p-2.5">
                  <dt className="font-medium text-foreground">Status</dt>
                  <dd className="text-muted-foreground mt-0.5">Active — Online</dd>
                </div>
                <div className="rounded-lg border bg-muted/20 p-2.5">
                  <dt className="font-medium text-foreground">Role</dt>
                  <dd className="text-muted-foreground mt-0.5">Administrator</dd>
                </div>
                <div className="rounded-lg border bg-muted/20 p-2.5">
                  <dt className="font-medium text-foreground">Last Login</dt>
                  <dd className="text-muted-foreground mt-0.5">2 hours ago</dd>
                </div>
              </dl>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Text Utilities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-left text-sm text-muted-foreground">Left-aligned text — Lorem ipsum dolor sit amet.</p>
          <p className="text-center text-sm text-muted-foreground">Center-aligned text — Lorem ipsum dolor sit amet.</p>
          <p className="text-right text-sm text-muted-foreground">Right-aligned text — Lorem ipsum dolor sit amet.</p>
          <p className="text-sm font-bold text-foreground">Font weight: bold (700)</p>
          <p className="text-sm font-semibold text-foreground">Font weight: semibold (600)</p>
          <p className="text-sm font-medium text-foreground">Font weight: medium (500)</p>
          <p className="text-sm font-normal text-foreground">Font weight: normal (400)</p>
          <p className="text-sm font-light text-muted-foreground">Font weight: light (300)</p>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <span className="uppercase tracking-wider">Uppercase</span>
            <span className="lowercase">LOWERCASE</span>
            <span className="capitalize">capitalize text</span>
            <span className="tracking-wide">Wide spacing</span>
            <span className="tracking-tight">Tight spacing</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
