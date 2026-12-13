"use client"

import { useState } from "react"
import { Maximize2, PanelRight, FileText, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"

export default function ModalsPage() {
  const [fullscreenOpen, setFullscreenOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Modals & Drawers</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Modal dialogs, fullscreen overlays, form modals, and slide-out drawers.
        </p>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">MODAL SIZES</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Dialog>
            <DialogTrigger>
              <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                  <Maximize2 className="mb-3 size-8 text-primary" />
                  <CardTitle className="text-sm font-medium">Small (SM)</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">Compact modal at sm:max-w-sm</p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
              <DialogHeader>
                <DialogTitle>Small Modal</DialogTitle>
                <DialogDescription>Compact dialog for quick confirmations or short forms.</DialogDescription>
              </DialogHeader>
              <div className="py-2 text-sm text-muted-foreground">This modal uses <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">sm:max-w-sm</code> for a compact size.</div>
              <DialogFooter showCloseButton className="gap-1">
                <Button variant="outline">Batal</Button>
                <Button className="bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600">Simpan</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger>
              <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                  <Maximize2 className="mb-3 size-8 text-primary" />
                  <CardTitle className="text-sm font-medium">Large (LG)</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">Wider modal at sm:max-w-lg</p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Large Modal</DialogTitle>
                <DialogDescription>More spacious dialog for detailed content or forms.</DialogDescription>
              </DialogHeader>
              <div className="py-2 text-sm text-muted-foreground">This modal uses <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">sm:max-w-lg</code> for extra width.</div>
              <DialogFooter showCloseButton className="gap-1">
                <Button variant="outline">Batal</Button>
                <Button className="bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600">Simpan</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger>
              <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                  <Maximize2 className="mb-3 size-8 text-primary" />
                  <CardTitle className="text-sm font-medium">XL</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">Extra large at sm:max-w-xl</p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <DialogTitle>XL Modal</DialogTitle>
                <DialogDescription>Extra large dialog for complex forms or data tables.</DialogDescription>
              </DialogHeader>
              <div className="py-2 text-sm text-muted-foreground">This modal uses <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">sm:max-w-xl</code> for a spacious layout.</div>
              <DialogFooter showCloseButton className="gap-1">
                <Button variant="outline">Batal</Button>
                <Button className="bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600">Simpan</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger>
              <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                  <Maximize2 className="mb-3 size-8 text-primary" />
                  <CardTitle className="text-sm font-medium">2XL</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">Maximum width at sm:max-w-2xl</p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>2XL Modal</DialogTitle>
                <DialogDescription>Maximum width dialog for large data tables or multi-column forms.</DialogDescription>
              </DialogHeader>
              <div className="py-2 text-sm text-muted-foreground">This modal uses <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">sm:max-w-2xl</code> for maximum width.</div>
              <DialogFooter showCloseButton className="gap-1">
                <Button variant="outline">Batal</Button>
                <Button className="bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600">Simpan</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">USE CASES</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Dialog>
          <DialogTrigger>
            <Card className="cursor-pointer transition-colors hover:bg-muted/50">
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <FileText className="mb-3 size-8 text-primary" />
                <CardTitle className="text-sm font-medium">Standard Modal</CardTitle>
                <p className="mt-1 text-xs text-muted-foreground">
                  Basic dialog with title and actions
                </p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Action</DialogTitle>
              <DialogDescription>
                Are you sure you want to proceed with this action? This cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <div className="py-2 text-sm">
              This is a standard modal dialog with a title, description, and footer actions.
            </div>
            <DialogFooter showCloseButton className="gap-1">
                <Button variant="outline">Batal</Button>
                <Button className="bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600">Konfirmasi</Button>
              </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={fullscreenOpen} onOpenChange={setFullscreenOpen}>
          <DialogTrigger>
            <Card className="cursor-pointer transition-colors hover:bg-muted/50">
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <Maximize2 className="mb-3 size-8 text-primary" />
                <CardTitle className="text-sm font-medium">Fullscreen Modal</CardTitle>
                <p className="mt-1 text-xs text-muted-foreground">
                  Maximized overlay dialog
                </p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent
            className="max-w-[90vw] sm:max-w-[90vw] h-[85vh] flex flex-col"
            showCloseButton={false}
          >
            <DialogHeader className="flex-row items-center justify-between">
              <DialogTitle>Fullscreen View</DialogTitle>
              <DialogClose render={<Button variant="ghost" size="icon-sm" />}>
                <X className="size-4" />
              </DialogClose>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto py-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex aspect-video items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground"
                  >
                    Content Panel {i + 1}
                  </div>
                ))}
              </div>
            </div>
            <DialogFooter showCloseButton className="gap-1">
                <Button variant="outline">Batal</Button>
                <Button className="bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600">Simpan</Button>
              </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger>
            <Card className="cursor-pointer transition-colors hover:bg-muted/50">
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <FileText className="mb-3 size-8 text-primary" />
                <CardTitle className="text-sm font-medium">Form Modal</CardTitle>
                <p className="mt-1 text-xs text-muted-foreground">
                  Modal with form inputs
                </p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add User</DialogTitle>
              <DialogDescription>
                Fill in the details to create a new user account.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 py-2">
              <div className="space-y-1">
                <Label htmlFor="modal-name">Full Name</Label>
                <Input id="modal-name" placeholder="John Doe" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="modal-email">Email</Label>
                <Input id="modal-email" type="email" placeholder="john@example.com" />
              </div>
            </div>
            <DialogFooter showCloseButton className="gap-1">
                <Button variant="outline">Batal</Button>
                <Button className="bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600">Simpan</Button>
              </DialogFooter>
          </DialogContent>
        </Dialog>

        <Sheet>
          <SheetTrigger>
            <Card className="cursor-pointer transition-colors hover:bg-muted/50">
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <PanelRight className="mb-3 size-8 text-primary" />
                <CardTitle className="text-sm font-medium">Slide Drawer</CardTitle>
                <p className="mt-1 text-xs text-muted-foreground">
                  Panel slides from the right
                </p>
              </CardContent>
            </Card>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Notification Settings</SheetTitle>
              <SheetDescription>
                Configure how you receive notifications.
              </SheetDescription>
            </SheetHeader>
            <div className="flex-1 space-y-4 p-4">
              <div className="space-y-1">
                <Label htmlFor="drawer-email">Email Notifications</Label>
                <Input id="drawer-email" placeholder="email@example.com" />
              </div>
              <div className="rounded-lg border p-3 text-sm">
                <p className="font-medium">Push Notifications</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Receive push notifications for important updates and mentions.
                </p>
              </div>
              <div className="rounded-lg border p-3 text-sm">
                <p className="font-medium">Weekly Digest</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Get a weekly summary of activity in your workspace.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-1 border-t bg-muted/30 px-6 py-4">
              <Button variant="outline">Batal</Button>
              <Button className="bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600">Simpan</Button>
            </div>
          </SheetContent>
        </Sheet>
        </div>
      </div>
    </div>
  )
}
