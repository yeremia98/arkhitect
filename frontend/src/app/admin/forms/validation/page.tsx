"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Form, FormField, FormLabel, FormControl, FormMessage, FormDescription } from "@/components/ui/form"
import { Mail, Lock, User, Phone, MapPin } from "lucide-react"
import { useToast } from "@/contexts/toast-context"

const schema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(10, "Phone must be at least 10 digits").regex(/^\+?[\d\s-]+$/, "Invalid phone number"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
})

type FormData = z.infer<typeof schema>

export default function FormValidationPage() {
  const { toast } = useToast()
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  function onSubmit(data: FormData) {
    toast({ type: "success", title: "Form submitted!", description: `Welcome, ${data.name}!` })
    reset()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Form Validation</h1>
        <p className="text-sm text-muted-foreground mt-1">React Hook Form + Zod validation with error states.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Registration Form</CardTitle>
            <CardDescription>All fields validated with Zod schema</CardDescription>
          </CardHeader>
          <CardContent>
            <Form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <FormField name="name" error={errors.name?.message}>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input {...register("name")} placeholder="John Doe" className="pl-9" />
                  </div>
                </FormControl>
                <FormDescription>Enter your full name as per ID</FormDescription>
                <FormMessage />
              </FormField>

              <FormField name="email" error={errors.email?.message}>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input {...register("email")} type="email" placeholder="john@example.com" className="pl-9" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormField>

              <FormField name="phone" error={errors.phone?.message}>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input {...register("phone")} placeholder="+1 555-0123" className="pl-9" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormField>

              <FormField name="address" error={errors.address?.message}>
                <FormLabel>Address</FormLabel>
                <FormControl>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input {...register("address")} placeholder="123 Main Street" className="pl-9" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormField>

              <FormField name="password" error={errors.password?.message}>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input {...register("password")} type="password" placeholder="••••••••" className="pl-9" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormField>

              <FormField name="confirmPassword" error={errors.confirmPassword?.message}>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input {...register("confirmPassword")} type="password" placeholder="••••••••" className="pl-9" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormField>

              <Button type="submit" className="w-full" loading={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Schema Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-muted-foreground">
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">name</code> — min 3 characters</p>
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">email</code> — valid email format</p>
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">phone</code> — min 10 digits, digits/dashes/spaces</p>
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">address</code> — min 5 characters</p>
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">password</code> — min 6 characters</p>
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">confirmPassword</code> — must match password</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Libraries Used</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-muted-foreground">
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">react-hook-form</code> — Performant form state management</p>
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">@hookform/resolvers/zod</code> — Zod resolver integration</p>
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">zod</code> — Schema-based validation</p>
              <p><code className="rounded bg-muted px-1.5 py-0.5 font-mono">Form / FormField</code> — Custom form wrapper components</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
