"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Form, FormField, FormLabel, FormControl, FormMessage, FormDescription } from "@/components/ui/form"
import { Mail, Lock, User } from "lucide-react"

export default function FormValidationPage() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  function validateField(field: string, value: string) {
    switch (field) {
      case "name":
        return !value.trim() ? "Name is required" : value.length < 3 ? "Name must be at least 3 characters" : ""
      case "email":
        return !value.trim() ? "Email is required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Invalid email format" : ""
      case "password":
        return value.length < 6 ? "Password must be at least 6 characters" : ""
      default:
        return ""
    }
  }

  function handleChange(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
    }
  }

  function handleBlur(field: string) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, formData[field as keyof typeof formData]) }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const newErrors: Record<string, string> = {}
    Object.entries(formData).forEach(([key, value]) => {
      newErrors[key] = validateField(key, value)
    })
    setErrors(newErrors)
    setTouched({ name: true, email: true, password: true })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Form with Validation</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Reusable Form components with label, control, message, description, and error styling.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Registration Form</CardTitle>
          </CardHeader>
          <CardContent>
            <Form onSubmit={handleSubmit} className="space-y-4">
              <FormField name="name" error={touched.name ? errors.name : ""}>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      placeholder="John Doe"
                      className="pl-9"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                    />
                  </div>
                </FormControl>
                <FormDescription>Enter your full name as per ID</FormDescription>
                <FormMessage />
              </FormField>

              <FormField name="email" error={touched.email ? errors.email : ""}>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      className="pl-9"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormField>

              <FormField name="password" error={touched.password ? errors.password : ""}>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      type="password"
                      placeholder="••••••••"
                      className="pl-9"
                      value={formData.password}
                      onChange={(e) => handleChange("password", e.target.value)}
                      onBlur={() => handleBlur("password")}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormField>

              <Button type="submit" className="w-full">Submit</Button>
            </Form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Usage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">Form</code> — Wrapper, adds spacing between fields</p>
            <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">FormField</code> — Provides context (name, error) to children</p>
            <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">FormLabel</code> — Label with error state (turns red)</p>
            <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">FormControl</code> — Wraps input, applies error border</p>
            <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">FormMessage</code> — Shows error text or children</p>
            <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">FormDescription</code> — Helper text below field</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
