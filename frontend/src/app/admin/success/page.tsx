"use client"

import { CheckCircle2, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function SuccessPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center p-8 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
            <CheckCircle2 className="size-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="mt-6 text-2xl font-bold">Payment Successful!</h1>
          <p className="mt-2 text-sm text-muted-foreground">Thank you for your purchase. Your transaction has been completed successfully. You will receive a confirmation email shortly.</p>
          <div className="mt-6 space-y-2 w-full">
            <Link href="/admin" className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80">Continue to Dashboard <ArrowRight className="ml-1.5 size-4" /></Link>
            <Link href="/admin/invoices/list" className="inline-flex w-full items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted">View Invoice</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
