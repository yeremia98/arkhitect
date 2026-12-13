"use client"

import { useState } from "react"
import { Check } from "lucide-react"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

const steps = ["Personal Info", "Address", "Confirm"]

export default function FormWizard() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: "",
  })
  const [agreed, setAgreed] = useState(false)
  const [completed, setCompleted] = useState(false)

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function next() {
    if (step < 2) setStep(step + 1)
  }

  function prev() {
    if (step > 0) setStep(step - 1)
  }

  function finish() {
    setCompleted(true)
  }

  if (completed) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Form Wizard</h1>
          <p className="text-sm text-muted-foreground mt-1">Multi-step form completed.</p>
        </div>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="flex size-14 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">
              <Check className="size-7" />
            </div>
            <h2 className="mt-4 text-lg font-semibold">Registration Complete!</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your information has been submitted successfully.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Form Wizard</h1>
        <p className="text-sm text-muted-foreground mt-1">Multi-step form with step progress indicator.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Step {step + 1} of 3</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-center gap-0">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "flex size-9 items-center justify-center rounded-full text-sm font-medium transition-colors",
                      i < step && "bg-primary text-primary-foreground",
                      i === step && "bg-primary text-primary-foreground ring-4 ring-primary/20",
                      i > step && "bg-muted text-muted-foreground"
                    )}
                  >
                    {i < step ? <Check className="size-4" /> : i + 1}
                  </div>
                  <span
                    className={cn(
                      "mt-1.5 text-xs whitespace-nowrap",
                      i <= step ? "text-foreground font-medium" : "text-muted-foreground"
                    )}
                  >
                    {s}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={cn(
                      "mx-2 mt-[-1.25rem] h-0.5 w-12 sm:w-20 md:w-28",
                      i < step ? "bg-primary" : "bg-muted"
                    )}
                  />
                )}
              </div>
            ))}
          </div>

          {step === 0 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="w-name">Full Name</Label>
                <Input id="w-name" placeholder="John Doe" value={form.name} onChange={(e) => update("name", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="w-email">Email</Label>
                <Input id="w-email" type="email" placeholder="john@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="w-phone">Phone</Label>
                <Input id="w-phone" type="tel" placeholder="+1 (555) 123-4567" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="w-street">Street Address</Label>
                <Input id="w-street" placeholder="123 Main St" value={form.street} onChange={(e) => update("street", e.target.value)} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="w-city">City</Label>
                  <Input id="w-city" placeholder="New York" value={form.city} onChange={(e) => update("city", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="w-state">State</Label>
                  <Input id="w-state" placeholder="NY" value={form.state} onChange={(e) => update("state", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="w-zip">ZIP Code</Label>
                <Input id="w-zip" placeholder="10001" value={form.zip} onChange={(e) => update("zip", e.target.value)} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="rounded-lg border bg-muted/30 p-4 space-y-2">
                <h3 className="text-sm font-semibold">Personal Info</h3>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="col-span-2 font-medium">{form.name || "—"}</span>
                  <span className="text-muted-foreground">Email:</span>
                  <span className="col-span-2 font-medium">{form.email || "—"}</span>
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="col-span-2 font-medium">{form.phone || "—"}</span>
                </div>
              </div>
              <div className="rounded-lg border bg-muted/30 p-4 space-y-2">
                <h3 className="text-sm font-semibold">Address</h3>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <span className="text-muted-foreground">Street:</span>
                  <span className="col-span-2 font-medium">{form.street || "—"}</span>
                  <span className="text-muted-foreground">City:</span>
                  <span className="col-span-2 font-medium">{form.city || "—"}</span>
                  <span className="text-muted-foreground">State:</span>
                  <span className="col-span-2 font-medium">{form.state || "—"}</span>
                  <span className="text-muted-foreground">ZIP:</span>
                  <span className="col-span-2 font-medium">{form.zip || "—"}</span>
                </div>
              </div>
              <Label className="flex items-center gap-2 font-normal">
                <Checkbox checked={agreed} onCheckedChange={(val) => setAgreed(val === true)} />
                I confirm that the information above is correct
              </Label>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-between">
          <Button variant="outline" onClick={prev} disabled={step === 0}>
            Previous
          </Button>
          {step < 2 ? (
            <Button onClick={next}>Next</Button>
          ) : (
            <Button onClick={finish} disabled={!agreed}>
              Complete
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
