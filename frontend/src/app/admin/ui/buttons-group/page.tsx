"use client"

import { useState } from "react"
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, ChevronDown, List, Grid3x3, Save, Share2, Download, Upload, FileText, Image, Video, Link2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export default function ButtonsGroupPage() {
  const [activeStyle, setActiveStyle] = useState<string | null>(null)
  const [align, setAlign] = useState("left")
  const [view, setView] = useState("list")
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [selectedPeriod, setSelectedPeriod] = useState("week")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Buttons Group</h1>
        <p className="text-sm text-muted-foreground mt-1">Grouped button components for toolbars, segmented controls, action sets, and toggle groups.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Text Formatting Toolbar</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="inline-flex items-center rounded-lg border bg-muted/20 p-0.5 shadow-sm">
            {[
              { icon: Bold, value: "bold", tooltip: "Bold" },
              { icon: Italic, value: "italic", tooltip: "Italic" },
              { icon: Underline, value: "underline", tooltip: "Underline" },
            ].map(({ icon: Icon, value }) => (
              <button
                key={value}
                onClick={() => setActiveStyle(activeStyle === value ? null : value)}
                className={`rounded-md p-2 transition-colors cursor-pointer ${activeStyle === value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}
                title={value}
              >
                <Icon className="size-4" />
              </button>
            ))}
            <span className="mx-0.5 h-5 w-px bg-border" />
            {[
              { icon: AlignLeft, value: "left" },
              { icon: AlignCenter, value: "center" },
              { icon: AlignRight, value: "right" },
            ].map(({ icon: Icon, value }) => (
              <button
                key={value}
                onClick={() => setAlign(value)}
                className={`rounded-md p-2 transition-colors cursor-pointer ${align === value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}
                title={value}
              >
                <Icon className="size-4" />
              </button>
            ))}
          </div>
          <div className="rounded-lg border bg-muted/30 p-4">
            <p className={cn("text-sm", activeStyle === "bold" && "font-bold", activeStyle === "italic" && "italic", activeStyle === "underline" && "underline", align === "center" && "text-center", align === "right" && "text-right")}>
              Select formatting options above to see the effect. The toolbar demonstrates button groups with toggle states and separators.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[{ icon: FileText, label: "Text" }, { icon: Image, label: "Image" }, { icon: Video, label: "Video" }, { icon: Link2, label: "Link" }].map(({ icon: Icon, label }) => (
              <Button key={label} variant="outline" size="sm" className="gap-1.5">
                <Icon className="size-3.5" /> {label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>View Switcher</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="inline-flex rounded-lg border overflow-hidden shadow-sm">
            <button
              onClick={() => setView("list")}
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}
            >
              <List className="size-4" /> List
            </button>
            <button
              onClick={() => setView("grid")}
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${view === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}
            >
              <Grid3x3 className="size-4" /> Grid
            </button>
          </div>
          <div className="rounded-lg border p-6 text-center">
            {view === "list" ? (
              <div className="space-y-2">
                {["Getting Started Guide", "API Documentation", "Integration Tutorial"].map((i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg border bg-muted/30 px-4 py-2.5 text-sm">
                    <FileText className="size-4 text-muted-foreground" />
                    <span>{i}</span>
                    <Badge variant="outline" className="ml-auto text-[10px]">PDF</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {["Docs", "Assets", "Code", "Design", "Tests", "Config"].map((i) => (
                  <div key={i} className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border bg-muted/30 text-sm font-medium">
                    <FolderIcon />
                    <span className="text-xs text-muted-foreground">{i}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Segmented Controls</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <p className="mb-3 text-xs font-medium text-muted-foreground">Muted variant</p>
            <div className="inline-flex rounded-lg bg-muted p-0.5">
              {["Day", "Week", "Month", "Year"].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period.toLowerCase())}
                  className={`rounded-md px-4 py-1.5 text-sm font-medium transition-all cursor-pointer ${selectedPeriod === period.toLowerCase() ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-medium text-muted-foreground">Primary variant</p>
            <div className="inline-flex rounded-lg border p-0.5 shadow-sm">
              {[
                { label: "All", value: "all", count: 128 },
                { label: "Active", value: "active", count: 84 },
                { label: "Draft", value: "draft", count: 23 },
                { label: "Archived", value: "archived", count: 21 },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setSelectedFilter(filter.value)}
                  className={`flex items-center gap-1.5 rounded-md px-4 py-1.5 text-sm font-medium transition-all cursor-pointer ${selectedFilter === filter.value ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {filter.label}
                  <span className={`text-[10px] ${selectedFilter === filter.value ? "text-primary-foreground/70" : "text-muted-foreground/60"}`}>({filter.count})</span>
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Button Group With Dropdown</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <div className="inline-flex rounded-lg border overflow-hidden shadow-sm">
            <Button variant="ghost" size="sm" className="rounded-none border-r">Save</Button>
            <Button variant="ghost" size="sm" className="rounded-none px-2"><ChevronDown className="size-4" /></Button>
          </div>
          <div className="inline-flex rounded-lg border overflow-hidden shadow-sm">
            <Button variant="outline" size="sm" className="rounded-none border-r">Export</Button>
            <Button variant="outline" size="sm" className="rounded-none px-2"><ChevronDown className="size-4" /></Button>
          </div>
          <div className="inline-flex rounded-lg border overflow-hidden shadow-sm">
            <Button size="sm" className="rounded-none border-r">Share</Button>
            <Button size="sm" className="rounded-none px-2"><ChevronDown className="size-4" /></Button>
          </div>
          <div className="inline-flex rounded-lg border overflow-hidden shadow-sm">
            <Button variant="secondary" size="sm" className="rounded-none border-r">Download</Button>
            <Button variant="secondary" size="sm" className="rounded-none px-2"><ChevronDown className="size-4" /></Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Action Button Groups</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <div className="inline-flex gap-px rounded-lg overflow-hidden shadow-sm">
            <Button size="sm" className="rounded-none"><Save className="mr-1.5 size-3.5" /> Save</Button>
            <Button size="sm" className="rounded-none"><Download className="mr-1.5 size-3.5" /> Download</Button>
            <Button size="sm" className="rounded-none"><Upload className="mr-1.5 size-3.5" /> Upload</Button>
          </div>
          <div className="inline-flex gap-px rounded-lg overflow-hidden shadow-sm">
            <Button variant="outline" size="icon-xs"><Bold className="size-3.5" /></Button>
            <Button variant="outline" size="icon-xs"><Italic className="size-3.5" /></Button>
            <Button variant="outline" size="icon-xs"><Underline className="size-3.5" /></Button>
          </div>
          <div className="inline-flex gap-px rounded-lg overflow-hidden shadow-sm">
            <Button variant="secondary" size="sm"><Share2 className="mr-1.5 size-3.5" /> Share</Button>
            <Button variant="secondary" size="sm" className="px-2"><ChevronDown className="size-4" /></Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function FolderIcon() {
  return (
    <svg className="size-6 text-muted-foreground/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
    </svg>
  )
}
