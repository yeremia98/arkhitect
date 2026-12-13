"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const RichTextEditor = dynamic(() => import("@/components/ui/rich-text").then(m => m.RichTextEditor))

export default function RichTextPage() {
  const [content, setContent] = useState("")
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Rich Text Editor</h1>
        <p className="text-sm text-muted-foreground mt-1">WYSIWYG editor with formatting toolbar, powered by TipTap.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Editor</CardTitle>
          <CardDescription>Bold, italic, headings, lists, blockquote, code, undo/redo</CardDescription>
        </CardHeader>
        <CardContent>
          <RichTextEditor value={content} onChange={setContent} />
        </CardContent>
      </Card>

      {content && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">HTML Output</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="overflow-auto rounded-lg bg-muted p-4 text-xs font-mono text-muted-foreground">{content}</pre>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
