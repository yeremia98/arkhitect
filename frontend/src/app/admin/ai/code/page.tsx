"use client"

import { useState } from "react"
import { Code, Copy, Play, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export default function AICodePage() {
  const [prompt, setPrompt] = useState("")
  const [code, setCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = () => {
    if (!prompt.trim()) return
    setLoading(true)
    setTimeout(() => {
      setCode(`function helloWorld() {\n  console.log("Hello, World!");\n  return "Generated from: ${prompt}";\n}\n\n// Example usage\nconst result = helloWorld();\nconsole.log(result);`)
      setLoading(false)
    }, 1500)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Code Generator</h1>
        <p className="text-sm text-muted-foreground mt-1">Generate code snippets in any programming language.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Describe Your Code</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea placeholder="Describe what code you want to generate..." rows={8} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
            <Button onClick={handleGenerate} disabled={loading || !prompt.trim()}>
              <Code className="mr-1.5 size-4" /> {loading ? "Generating..." : "Generate Code"}
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Output</CardTitle>
            {code && (
              <div className="flex gap-1">
                <Button variant="ghost" size="icon-xs" onClick={handleCopy}>
                  {copied ? <Check className="size-3.5 text-green-500 dark:text-green-400" /> : <Copy className="size-3.5" />}
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            {code ? (
              <pre className="overflow-x-auto rounded-lg bg-[#1a1f2e] p-4 text-sm text-green-400">{code}</pre>
            ) : (
              <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">Generated code will appear here</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
