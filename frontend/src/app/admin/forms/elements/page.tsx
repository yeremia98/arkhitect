"use client"

import { useState } from "react"
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Link,
  Phone,
  ChevronDown,
  Minus,
} from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

const colorPrimary = "#3758f9"

export default function FormElements() {
  const [showPassword, setShowPassword] = useState(false)
  const [indeterminate, setIndeterminate] = useState<"checked" | "unchecked" | "indeterminate">("indeterminate")
  const [switch1, setSwitch1] = useState(true)
  const [switch2, setSwitch2] = useState(false)
  const [switch3, setSwitch3] = useState(true)
  const [textVal, setTextVal] = useState("")
  const [emailVal, setEmailVal] = useState("")
  const [passwordVal, setPasswordVal] = useState("")
  const [numberVal, setNumberVal] = useState("")
  const [urlVal, setUrlVal] = useState("")
  const [selectVal, setSelectVal] = useState("option2")
  const [cbInlineA, setCbInlineA] = useState(true)
  const [cbInlineB, setCbInlineB] = useState(false)
  const [cbInlineC, setCbInlineC] = useState(false)
  const [cbRemember, setCbRemember] = useState(true)
  const [cbSubscribe, setCbSubscribe] = useState(false)
  const [cbTerms, setCbTerms] = useState(false)
  const [textareaStandard, setTextareaStandard] = useState("")
  const [textareaCount, setTextareaCount] = useState("")
  const [rangeVal, setRangeVal] = useState(50)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Form Elements</h1>
        <p className="text-sm text-muted-foreground mt-1">
          A comprehensive showcase of all form input types and controls.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Text Inputs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="text">Text</Label>
              <Input id="text" type="text" placeholder="Enter text..." value={textVal} onChange={(e) => setTextVal(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="email@example.com" value={emailVal} onChange={(e) => setEmailVal(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pr-9"
                  value={passwordVal}
                  onChange={(e) => setPasswordVal(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="number">Number</Label>
              <Input id="number" type="number" placeholder="42" value={numberVal} onChange={(e) => setNumberVal(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="url">URL</Label>
              <Input id="url" type="url" placeholder="https://example.com" value={urlVal} onChange={(e) => setUrlVal(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Select</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="single-select">Single Select</Label>
              <Select value={selectVal} onValueChange={(v: string | null) => v && setSelectVal(v)}>
                <SelectTrigger id="single-select" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="option1">Option One</SelectItem>
                  <SelectItem value="option2">Option Two</SelectItem>
                  <SelectItem value="option3">Option Three</SelectItem>
                  <SelectItem value="option4">Option Four</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Multi-Select (Placeholder)</Label>
              <div className="flex min-h-8 flex-wrap gap-1.5 rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm">
                <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  Option A
                  <button type="button" className="hover:text-destructive">&times;</button>
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  Option C
                  <button type="button" className="hover:text-destructive">&times;</button>
                </span>
                <button type="button" className="text-muted-foreground hover:text-foreground">
                  + Add more
                </button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Checkboxes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2 text-muted-foreground">Inline</p>
            <div className="flex flex-wrap gap-6">
              <Label className="flex items-center gap-2 font-normal">
                <Checkbox checked={cbInlineA} onCheckedChange={(v) => setCbInlineA(v === true)} /> Option A
              </Label>
              <Label className="flex items-center gap-2 font-normal">
                <Checkbox checked={cbInlineB} onCheckedChange={(v) => setCbInlineB(v === true)} /> Option B
              </Label>
              <Label className="flex items-center gap-2 font-normal">
                <Checkbox checked={cbInlineC} onCheckedChange={(v) => setCbInlineC(v === true)} /> Option C
              </Label>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium mb-2 text-muted-foreground">Stacked</p>
            <div className="space-y-2">
              <Label className="flex items-center gap-2 font-normal">
                <Checkbox checked={cbRemember} onCheckedChange={(v) => setCbRemember(v === true)} /> Remember me
              </Label>
              <Label className="flex items-center gap-2 font-normal">
                <Checkbox checked={cbSubscribe} onCheckedChange={(v) => setCbSubscribe(v === true)} /> Subscribe to newsletter
              </Label>
              <Label className="flex items-center gap-2 font-normal">
                <Checkbox checked={cbTerms} onCheckedChange={(v) => setCbTerms(v === true)} /> I agree to the terms
              </Label>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium mb-2 text-muted-foreground">Indeterminate State</p>
            <Label className="flex items-center gap-2 font-normal">
              <Checkbox
                checked={indeterminate === "checked"}
                data-indeterminate={indeterminate === "indeterminate" ? "" : undefined}
                onCheckedChange={(val) =>
                  setIndeterminate(val ? "checked" : "unchecked")
                }
              />
              Select all (indeterminate example)
            </Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Radio Buttons</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-6">
            {["Free", "Standard", "Premium"].map((opt) => (
              <Label key={opt} className="flex items-center gap-2 font-normal">
                <input
                  type="radio"
                  name="radio-group"
                  defaultChecked={opt === "Standard"}
                  className="size-4 accent-[var(--primary)]"
                />
                {opt}
              </Label>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Toggle Switches</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-6">
            <Label className="flex items-center gap-3 font-normal">
              <Switch checked={switch1} onCheckedChange={setSwitch1} />
              <span className={cn(switch1 ? "text-foreground" : "text-muted-foreground")}>
                Wi-Fi
              </span>
            </Label>
            <Label className="flex items-center gap-3 font-normal">
              <Switch checked={switch2} onCheckedChange={setSwitch2} />
              <span className={cn(switch2 ? "text-foreground" : "text-muted-foreground")}>
                Bluetooth
              </span>
            </Label>
            <Label className="flex items-center gap-3 font-normal">
              <Switch checked={switch3} onCheckedChange={setSwitch3} disabled />
              <span className="text-muted-foreground">Airplane Mode (disabled)</span>
            </Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Textarea</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="textarea-standard">Standard</Label>
            <Textarea id="textarea-standard" placeholder="Write your message here..." rows={4} value={textareaStandard} onChange={(e) => setTextareaStandard(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="textarea-count">With Character Count</Label>
            <Textarea
              id="textarea-count"
              placeholder="Type something..."
              rows={4}
              maxLength={200}
              value={textareaCount}
              onChange={(e) => setTextareaCount(e.target.value)}
            />
            <p className="text-xs text-muted-foreground text-right">
              {textareaCount.length} / 200 characters
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground w-8 text-right">0</span>
            <input
              type="range"
              min={0}
              max={100}
              value={rangeVal}
              onChange={(e) => setRangeVal(Number(e.target.value))}
              className="flex-1 h-2 appearance-none rounded-full bg-input accent-[var(--primary)] cursor-pointer"
              style={{ accentColor: colorPrimary }}
            />
            <span className="text-sm text-muted-foreground w-8">100</span>
          </div>
          <p className="text-center text-sm font-medium">Value: {rangeVal}</p>
        </CardContent>
      </Card>
    </div>
  )
}
