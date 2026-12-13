"use client"

import { useState } from "react"
import { Video, Send, Clock, Settings2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

export default function AIVideoPage() {
  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)

  const handleGenerate = () => {
    if (!prompt.trim()) return
    setLoading(true)
    setTimeout(() => setLoading(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Video Generator</h1>
        <p className="text-sm text-muted-foreground mt-1">Transform text descriptions into video content.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Create Video</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Textarea placeholder="Describe the video you want to generate..." rows={4} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <label className="text-sm font-medium">Style</label>
              <select className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm">
                <option>Cinematic</option>
                <option>Animated</option>
                <option>Realistic</option>
                <option>Cartoon</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Duration</label>
              <select className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm">
                <option>15 seconds</option>
                <option>30 seconds</option>
                <option>60 seconds</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Resolution</label>
              <select className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm">
                <option>720p</option>
                <option>1080p</option>
                <option>4K</option>
              </select>
            </div>
          </div>
          <Button onClick={handleGenerate} disabled={loading || !prompt.trim()}>
            {loading ? "Generating..." : "Generate Video"} <Send className="ml-1.5 size-4" />
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <Video className="mb-4 size-16 text-muted-foreground/20" />
          <p className="text-sm text-muted-foreground">Your generated videos will appear here</p>
        </CardContent>
      </Card>
    </div>
  )
}
