"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ColorPicker } from "@/components/ui/color-picker"

export default function ColorPickerPage() {
  const [color, setColor] = useState("#3b82f6")
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Color Picker</h1>
        <p className="text-sm text-muted-foreground mt-1">Color swatches with custom color input and native picker.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Color Picker</CardTitle>
            <CardDescription>27 preset swatches + custom color picker</CardDescription>
          </CardHeader>
          <CardContent>
            <ColorPicker value={color} onChange={setColor} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Preview</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <div className="size-16 rounded-xl border-2 border-border" style={{ backgroundColor: color }} />
            <div>
              <p className="text-sm font-medium">Selected Color</p>
              <p className="text-xs font-mono text-muted-foreground">{color}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
