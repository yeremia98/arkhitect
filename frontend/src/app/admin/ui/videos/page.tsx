"use client"

import { useState } from "react"
import { Play, Pause, Volume2, VolumeX, Maximize, SkipForward, SkipBack, Film } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function VideosPage() {
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [progress, setProgress] = useState(35)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Videos</h1>
        <p className="text-sm text-muted-foreground mt-1">Video player components with custom controls, embeds, and gallery layouts.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Video Player</CardTitle>
            <Badge variant="outline" className="gap-1">
              <Film className="size-3" /> HD
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="group relative overflow-hidden rounded-lg bg-gradient-to-br from-gray-900 to-gray-800">
              <div className="flex aspect-video cursor-pointer items-center justify-center" onClick={() => setPlaying(!playing)}>
                {!playing ? (
                  <div className="flex size-16 items-center justify-center rounded-full bg-white/20 backdrop-blur transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 size-8 text-white" />
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <div
                          key={bar}
                          className="w-1 animate-pulse rounded-full bg-white/60"
                          style={{
                            height: `${12 + bar * 6}px`,
                            animationDelay: `${bar * 0.15}s`,
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-white/60">Now Playing — Intro Video</span>
                  </div>
                )}
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="mb-2">
                  <div className="h-1 cursor-pointer rounded-full bg-white/20" onClick={() => setProgress(Math.min(100, progress + 10))}>
                    <div className="h-full w-[35%] rounded-full bg-white transition-all" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setPlaying(!playing)} className="text-white hover:text-white/80">
                      {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
                    </button>
                    <button onClick={() => setMuted(!muted)} className="text-white/70 hover:text-white">
                      {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                    </button>
                    <span className="text-xs text-white/60">1:23 / 4:56</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="text-white/70 hover:text-white"><SkipBack className="size-4" /></button>
                    <button className="text-white/70 hover:text-white"><SkipForward className="size-4" /></button>
                    <button className="text-white/70 hover:text-white"><Maximize className="size-4" /></button>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-1">
              <p className="text-sm font-medium">Product Tour — Getting Started</p>
              <p className="text-xs text-muted-foreground">A comprehensive walkthrough of the dashboard features and functionality.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Video Embed</CardTitle>
            <Badge className="gap-1"><Film className="size-3" /> YouTube</Badge>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-muted to-muted/50">
              <div className="flex size-full flex-col items-center justify-center">
                <Play className="mb-3 size-12 text-red-500 dark:text-red-400" />
                <p className="text-sm text-muted-foreground">Embedded YouTube Video</p>
                <p className="text-xs text-muted-foreground/60 mt-1">Replace with iframe from YouTube, Vimeo, etc.</p>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded bg-black/40 px-3 py-1.5 backdrop-blur">
                <Play className="size-4 text-white/80" />
                <div className="h-1 flex-1 rounded-full bg-white/20">
                  <div className="h-full w-1/4 rounded-full bg-red-500" />
                </div>
                <span className="text-xs text-white/60">2:15 / 12:30</span>
                <Volume2 className="size-3.5 text-white/60" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Video Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Dashboard Overview", duration: "4:56", views: "12K" },
              { title: "Analytics Deep Dive", duration: "8:12", views: "8.5K" },
              { title: "User Management", duration: "6:30", views: "5.2K" },
              { title: "API Integration Guide", duration: "10:15", views: "3.8K" },
            ].map((video) => (
              <div key={video.title} className="group cursor-pointer">
                <div className="relative aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-muted to-muted/50">
                  <div className="flex size-full items-center justify-center">
                    <Film className="size-8 text-muted-foreground/40" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
                    <div className="flex size-10 items-center justify-center rounded-full bg-white/90 opacity-0 transition-all group-hover:opacity-100">
                      <Play className="ml-0.5 size-5 text-gray-900 dark:text-gray-100" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
                    {video.duration}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium">{video.title}</p>
                <p className="text-xs text-muted-foreground">{video.views} views</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Video Controls Demo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-4 rounded-lg border bg-muted/20 p-4">
            <Button variant="ghost" size="icon" onClick={() => setPlaying(!playing)}>
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setMuted(!muted)}>
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </Button>
            <div className="flex-1">
              <div className="h-1.5 cursor-pointer rounded-full bg-muted" onClick={() => setProgress(Math.min(100, progress + 5))}>
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <span className="text-xs text-muted-foreground tabular-nums">{progress}%</span>
            <Badge variant="outline" className="text-[10px]">{playing ? "Playing" : "Paused"}</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
