"use client"

import { useState } from "react"
import { ImageIcon, Send, Download, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function AIImagePage() {
  const [prompt, setPrompt] = useState("")
  const [images, setImages] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const handleGenerate = () => {
    if (!prompt.trim()) return
    setLoading(true)
    setTimeout(() => {
      setImages(["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"])
      setLoading(false)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Image Generator</h1>
        <p className="text-sm text-muted-foreground mt-1">Create stunning images from text descriptions using AI.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Generate Image</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input placeholder="Describe the image you want to create..." value={prompt} onChange={(e) => setPrompt(e.target.value)} className="flex-1" />
            <Button onClick={handleGenerate} disabled={loading || !prompt.trim()}>
              <Send className="mr-1.5 size-4" /> {loading ? "Generating..." : "Generate"}
            </Button>
          </div>
        </CardContent>
      </Card>
      {images.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {images.map((_, i) => (
            <Card key={i}>
              <CardContent className="flex aspect-square items-center justify-center p-4">
                <div className="flex size-full items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-primary/5">
                  <ImageIcon className="size-12 text-primary/40" />
                </div>
              </CardContent>
              <div className="flex items-center justify-between border-t px-4 py-2">
                <span className="text-xs text-muted-foreground">Image {i + 1}</span>
                <Button variant="ghost" size="icon-xs"><Download className="size-3.5" /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      {!loading && images.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Sparkles className="mb-4 size-12 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">Enter a prompt above to generate images</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
