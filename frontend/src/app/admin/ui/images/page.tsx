"use client"

import { useState } from "react"
import { Image as ImageIcon, Camera, Layers, ZoomIn, Download } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const galleries = [
  { label: "Product Photography", count: 24, color: "from-blue-400 to-purple-500", gradient: true },
  { label: "Marketing Assets", count: 18, color: "from-green-400 to-teal-500", gradient: true },
  { label: "Team Photos", count: 12, color: "from-orange-400 to-pink-500", gradient: true },
  { label: "Screenshots", count: 36, color: "from-purple-400 to-indigo-500", gradient: true },
]

export default function ImagesPage() {
  const [selectedShape, setSelectedShape] = useState("rounded")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Images</h1>
        <p className="text-sm text-muted-foreground mt-1">Image display styles including shapes, borders, shadows, overlays, and responsive galleries.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Image Shapes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap items-end gap-8">
            {[
              { value: "rounded", class: "rounded-lg", desc: "Rounded corners" },
              { value: "circle", class: "rounded-full", desc: "Perfect circle" },
              { value: "bordered", class: "rounded-lg border-2 border-primary/30", desc: "With border" },
              { value: "shadowed", class: "rounded-lg shadow-lg", desc: "With shadow" },
              { value: "soft", class: "rounded-xl shadow-sm", desc: "Soft rounded" },
            ].map((shape) => (
              <button key={shape.value} onClick={() => setSelectedShape(shape.value)} className={`flex cursor-pointer flex-col items-center gap-2 transition-all hover:scale-105 ${selectedShape === shape.value ? "opacity-100" : "opacity-60"}`}>
                <div className={`size-20 bg-gradient-to-br from-primary/30 to-primary/10 ${shape.class}`}>
                  <div className="flex size-full items-center justify-center text-2xl">
                    {shape.value === "circle" ? "🌟" : shape.value === "bordered" ? "🎯" : shape.value === "shadowed" ? "✨" : shape.value === "soft" ? "🎨" : "🏔️"}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{shape.desc}</span>
                {selectedShape === shape.value && <Badge variant="outline" className="text-[10px]">Selected</Badge>}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Image Gallery Grid</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {galleries.map((g) => (
              <div key={g.label} className="group relative overflow-hidden rounded-lg">
                <div className={`flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${g.color}`}>
                  <ImageIcon className="size-10 text-white/60 transition-transform group-hover:scale-110" />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <p className="text-sm font-medium text-white">{g.label}</p>
                  <p className="text-xs text-white/80">{g.count} items</p>
                </div>
                <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <Button variant="secondary" size="icon-xs" className="size-7"><ZoomIn className="size-3.5" /></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Responsive Images</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-muted to-muted/50">
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Camera className="mb-3 size-10 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">Responsive placeholder — 16:9 aspect ratio</p>
              <p className="text-xs text-muted-foreground/60 mt-1">Replace with img or next/image</p>
            </div>
            <div className="absolute bottom-3 right-3">
              <Badge variant="secondary" className="text-[10px]">1920 × 1080</Badge>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30">
              <div className="flex size-full items-center justify-center"><Camera className="size-8 text-muted-foreground/40" /></div>
            </div>
            <div className="aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30">
              <div className="flex size-full items-center justify-center"><Camera className="size-8 text-muted-foreground/40" /></div>
            </div>
            <div className="aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30">
              <div className="flex size-full items-center justify-center"><Camera className="size-8 text-muted-foreground/40" /></div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Image Overlays</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          {[
            { badge: "Featured", color: "from-blue-500 to-cyan-500", icon: "🏆" },
            { badge: "New Release", color: "from-green-500 to-emerald-500", icon: "🚀" },
            { badge: "Trending", color: "from-orange-500 to-red-500", icon: "🔥" },
          ].map((item) => (
            <div key={item.badge} className="group relative overflow-hidden rounded-lg">
              <div className={`flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${item.color}`}>
                <span className="text-5xl opacity-50">{item.icon}</span>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
                <Badge className="mb-2">{item.badge}</Badge>
                <Button variant="secondary" size="sm"><Download className="mr-1.5 size-3.5" /> Download</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Image Grid Layouts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[3/2] rounded-lg bg-gradient-to-br from-muted to-muted/50" />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2 row-span-2 rounded-lg bg-gradient-to-br from-muted to-muted/50 aspect-[4/3]" />
            <div className="rounded-lg bg-gradient-to-br from-muted to-muted/50 aspect-square" />
            <div className="rounded-lg bg-gradient-to-br from-muted to-muted/50 aspect-square" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
