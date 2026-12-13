"use client"

import { useState } from "react"
import { Send, FileText, History, Copy, ThumbsUp, ThumbsDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function AITextPage() {
  const [prompt, setPrompt] = useState("")
  const [output, setOutput] = useState("")
  const [loading, setLoading] = useState(false)

  const handleGenerate = () => {
    if (!prompt.trim()) return
    setLoading(true)
    setTimeout(() => {
      setOutput(`Here is a generated text response based on your prompt:\n\n"${prompt}"\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`)
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Text Generator</h1>
        <p className="text-sm text-muted-foreground mt-1">Generate, edit, and refine text content using AI.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generate Text</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Prompt</label>
                <Textarea placeholder="Describe what you want to generate..." rows={4} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleGenerate} disabled={loading || !prompt.trim()}>
                  <Send className="mr-1.5 size-4" /> {loading ? "Generating..." : "Generate"}
                </Button>
              </div>
            </CardContent>
          </Card>
          {output && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Generated Output</CardTitle>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon-xs"><Copy className="size-3.5" /></Button>
                  <Button variant="ghost" size="icon-xs"><ThumbsUp className="size-3.5" /></Button>
                  <Button variant="ghost" size="icon-xs"><ThumbsDown className="size-3.5" /></Button>
                </div>
              </CardHeader>
              <CardContent>
                <pre className="whitespace-pre-wrap rounded-lg bg-muted p-4 text-sm">{output}</pre>
              </CardContent>
            </Card>
          )}
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {["Blog post outline", "Product description", "Email template", "Social media caption"].map((item) => (
                <div key={item} className="flex cursor-pointer items-center gap-2 rounded-lg p-2 text-sm hover:bg-muted">
                  <FileText className="size-4 text-muted-foreground" />
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
