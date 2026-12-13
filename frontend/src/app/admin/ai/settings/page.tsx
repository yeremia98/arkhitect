"use client"

import { useState } from "react"
import { Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AISettingsPage() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">AI Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure API keys, models, and generation preferences.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>API Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>OpenAI API Key</Label>
            <Input type="password" placeholder="sk-..." />
          </div>
          <div className="space-y-2">
            <Label>Default Model</Label>
            <select className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm">
              <option>GPT-4</option>
              <option>GPT-3.5 Turbo</option>
              <option>Claude 3 Opus</option>
              <option>Claude 3 Sonnet</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Max Tokens</Label>
            <Input type="number" defaultValue={4096} />
          </div>
          <div className="space-y-2">
            <Label>Temperature</Label>
            <Input type="number" defaultValue={0.7} step={0.1} min={0} max={2} />
          </div>
          <Button onClick={handleSave}>{saved ? "Saved!" : "Save Settings"} <Save className="ml-1.5 size-4" /></Button>
        </CardContent>
      </Card>
    </div>
  )
}
