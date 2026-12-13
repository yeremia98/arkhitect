"use client"

import { createContext, useContext, useId, type ReactNode, type ComponentProps } from "react"
import { cn } from "@/lib/utils"
import { Label } from "./label"

interface FormFieldContextType {
  name: string
  error?: string
}

const FormFieldContext = createContext<FormFieldContextType | null>(null)

function useFormField() {
  const ctx = useContext(FormFieldContext)
  if (!ctx) throw new Error("FormField components must be used within a FormField")
  return ctx
}

interface FormProps extends ComponentProps<"form"> {
  onSubmit?: (e: React.FormEvent) => void
}

export function Form({ className, ...props }: FormProps) {
  return <form className={cn("space-y-5", className)} {...props} />
}

interface FormFieldProps {
  name: string
  error?: string
  children: ReactNode
}

export function FormField({ name, error, children }: FormFieldProps) {
  return (
    <FormFieldContext.Provider value={{ name, error }}>
      <div className="space-y-1.5">{children}</div>
    </FormFieldContext.Provider>
  )
}

interface FormLabelProps extends ComponentProps<typeof Label> {}

export function FormLabel({ className, children, ...props }: FormLabelProps) {
  const { error } = useFormField()
  return (
    <Label className={cn(error && "text-destructive", className)} {...props}>
      {children}
    </Label>
  )
}

interface FormControlProps {
  children: ReactNode
}

export function FormControl({ children }: FormControlProps) {
  const { error } = useFormField()
  return <div className={cn(error && "[&_input]:border-destructive [&_textarea]:border-destructive [&_select]:border-destructive")}>{children}</div>
}

interface FormMessageProps {
  children?: ReactNode
  className?: string
}

export function FormMessage({ children, className }: FormMessageProps) {
  const { error } = useFormField()
  if (!error && !children) return null
  return (
    <p className={cn("text-xs text-destructive mt-0.5", className)}>
      {children || error}
    </p>
  )
}

interface FormDescriptionProps {
  children: ReactNode
  className?: string
}

export function FormDescription({ children, className }: FormDescriptionProps) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)}>{children}</p>
  )
}
