"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useConfirm } from "@/components/ui/confirm-dialog"
import { useToast } from "@/contexts/toast-context"
import { Trash2, Save, LogOut, Ban, ShoppingCart, UserX } from "lucide-react"

export default function ConfirmDialogPage() {
  const { confirm } = useConfirm()
  const { toast } = useToast()

  async function handleAction(variant: "danger" | "warning" | "info" | "success", label: string) {
    const confirmed = await confirm({
      title: label,
      description: getDescription(variant),
      confirmLabel: getConfirmLabel(variant),
      variant,
    })
    if (confirmed) {
      toast({ type: "success", title: `${label} berhasil!` })
    } else {
      toast({ type: "info", title: `${label} dibatalkan` })
    }
  }

  async function handleAsyncDelete() {
    const confirmed = await confirm({
      title: "Delete User Account",
      description: "This will permanently remove the account and all associated data. This action cannot be undone.",
      confirmLabel: "Delete Account",
      variant: "danger",
      onConfirm: async () => {
        await new Promise((r) => setTimeout(r, 2000))
      },
    })
    if (confirmed) {
      toast({ type: "success", title: "Account deleted" })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Confirm Dialog</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Modern confirmation popup with promise-based API. 4 variants, async support.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-5">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-red-50 dark:bg-red-950/30">
                <Trash2 className="size-6 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Delete Data</p>
                <p className="text-xs text-muted-foreground mt-0.5">Permanent deletion</p>
              </div>
              <Button variant="destructive" size="sm" className="w-full" onClick={() => handleAction("danger", "Delete Data")}>
                <Trash2 className="size-3.5 mr-1.5" /> Delete
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-5">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/30">
                <Save className="size-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Save Changes</p>
                <p className="text-xs text-muted-foreground mt-0.5">Unsaved data warning</p>
              </div>
              <Button variant="outline" size="sm" className="w-full" onClick={() => handleAction("warning", "Save Changes")}>
                <Save className="size-3.5 mr-1.5" /> Save
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-5">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-950/30">
                <LogOut className="size-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Sign Out</p>
                <p className="text-xs text-muted-foreground mt-0.5">End current session</p>
              </div>
              <Button variant="outline" size="sm" className="w-full" onClick={() => handleAction("info", "Sign Out")}>
                <LogOut className="size-3.5 mr-1.5" /> Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-5">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/30">
                <ShoppingCart className="size-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Checkout</p>
                <p className="text-xs text-muted-foreground mt-0.5">Confirm purchase</p>
              </div>
              <Button variant="default" size="sm" className="w-full" onClick={() => handleAction("success", "Checkout")}>
                <ShoppingCart className="size-3.5 mr-1.5" /> Checkout
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Async Action with Loading</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <Button variant="destructive" onClick={handleAsyncDelete}>
              <UserX className="size-3.5 mr-1.5" /> Delete User (Async)
            </Button>
            <p className="text-xs text-muted-foreground">Simulates 2s server delay</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Usage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <pre className="rounded-lg bg-muted p-3 text-xs font-mono overflow-x-auto">
{`const { confirm } = useConfirm()

const result = await confirm({
  title: "Delete this item?",
  description: "This action cannot be undone.",
  confirmLabel: "Delete",
  cancelLabel: "Cancel",
  variant: "danger", // "danger" | "warning" | "info" | "success"
})

if (result) { /* confirmed */ }`}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}

function getDescription(variant: string) {
  switch (variant) {
    case "danger": return "This action cannot be undone. All associated data will be permanently removed."
    case "warning": return "You have unsaved changes. Are you sure you want to proceed?"
    case "info": return "Are you sure you want to sign out? You can log back in anytime."
    case "success": return "Proceed with this transaction? Review your items before confirming."
    default: return ""
  }
}

function getConfirmLabel(variant: string) {
  switch (variant) {
    case "danger": return "Yes, Delete"
    case "warning": return "Yes, Save"
    case "info": return "Yes, Sign Out"
    case "success": return "Yes, Checkout"
    default: return "Confirm"
  }
}
