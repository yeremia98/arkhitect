"use client"

import { useState } from "react"
import {
  User, Settings, LogOut, HelpCircle, Mail, Bell, Shield, CreditCard, FileText, ChevronDown, Info, Sun, Moon, Monitor, Palette, Globe
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuGroup, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"

export default function DropdownsPage() {
  const [hoverOpen, setHoverOpen] = useState(false)
  const [hoverPopoverOpen, setHoverPopoverOpen] = useState(false)
  const [clickPopoverOpen, setClickPopoverOpen] = useState(false)
  const [theme, setTheme] = useState("system")
  const [notifications, setNotifications] = useState(["email", "push"])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dropdowns & Popovers</h1>
        <p className="text-sm text-muted-foreground mt-1">Dropdown menus with icons, checkboxes, radio groups, nested submenus, and interactive popovers.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Profile Menu</CardTitle>
          </CardHeader>
          <CardContent>
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-lg border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted cursor-pointer">
                <User className="mr-2 size-4" /> My Account <ChevronDown className="ml-2 size-4 opacity-50" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <div className="flex items-center gap-2">
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">JD</div>
                      <div>
                        <p className="text-sm font-medium">John Doe</p>
                        <p className="text-xs font-normal text-muted-foreground">john@example.com</p>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem><User className="size-4" /> Profile</DropdownMenuItem>
                  <DropdownMenuItem><Settings className="size-4" /> Settings</DropdownMenuItem>
                  <DropdownMenuItem><Mail className="size-4" /> Messages <Badge variant="secondary" className="ml-auto text-[10px]">3</Badge></DropdownMenuItem>
                  <DropdownMenuItem><Bell className="size-4" /> Notifications</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive"><LogOut className="size-4" /> Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hover Dropdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative inline-block" onMouseEnter={() => setHoverOpen(true)} onMouseLeave={() => setHoverOpen(false)}>
              <Button variant="outline">Hover me <ChevronDown className="ml-1.5 size-4" /></Button>
              {hoverOpen && (
                <div className="absolute top-full left-0 z-50 mt-1 w-52 rounded-lg border bg-popover p-1 shadow-lg">
                  <div className="px-1.5 py-1 text-xs font-medium text-muted-foreground">Quick Actions</div>
                  <div className="flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1.5 text-sm hover:bg-accent">
                    <FileText className="size-4" /> View Details
                  </div>
                  <div className="flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1.5 text-sm hover:bg-accent">
                    <CreditCard className="size-4" /> Billing
                  </div>
                  <div className="flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1.5 text-sm hover:bg-accent">
                    <Shield className="size-4" /> Security
                  </div>
                  <div className="mt-1 border-t pt-1">
                    <div className="flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1.5 text-sm text-destructive hover:bg-destructive/10">
                      <LogOut className="size-4" /> Sign Out
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Right-aligned</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-lg border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted cursor-pointer">
                <Settings className="mr-1.5 size-4" /> Options
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem><User className="size-4" /> Profile</DropdownMenuItem>
                <DropdownMenuItem><Settings className="size-4" /> Settings</DropdownMenuItem>
                <DropdownMenuItem><HelpCircle className="size-4" /> Help Center</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive"><LogOut className="size-4" /> Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Checkbox & Radio Menu</CardTitle>
          </CardHeader>
          <CardContent>
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-lg border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted cursor-pointer">
                <Palette className="mr-2 size-4" /> Appearance <ChevronDown className="ml-2 size-4 opacity-50" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                  <DropdownMenuLabel>Theme</DropdownMenuLabel>
                  <DropdownMenuRadioItem value="light"><Sun className="size-4" /> Light</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="dark"><Moon className="size-4" /> Dark</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="system"><Monitor className="size-4" /> System</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                  <DropdownMenuCheckboxItem checked={notifications.includes("email")} onCheckedChange={(checked) => setNotifications(checked ? [...notifications, "email"] : notifications.filter((n) => n !== "email"))}>
                    Email
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem checked={notifications.includes("push")} onCheckedChange={(checked) => setNotifications(checked ? [...notifications, "push"] : notifications.filter((n) => n !== "push"))}>
                    Push
                  </DropdownMenuCheckboxItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Nested Submenu</CardTitle>
          </CardHeader>
          <CardContent>
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-lg border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted cursor-pointer">
                <Globe className="mr-2 size-4" /> More Options <ChevronDown className="ml-2 size-4 opacity-50" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem><User className="size-4" /> Profile</DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger><Settings className="size-4" /> Preferences</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem><Sun className="size-4" /> Light Mode</DropdownMenuItem>
                    <DropdownMenuItem><Moon className="size-4" /> Dark Mode</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem><Monitor className="size-4" /> Auto</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger><Globe className="size-4" /> Language</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>English</DropdownMenuItem>
                    <DropdownMenuItem>Spanish</DropdownMenuItem>
                    <DropdownMenuItem>French</DropdownMenuItem>
                    <DropdownMenuItem>German</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive"><LogOut className="size-4" /> Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Popover (Click)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative inline-block">
              <Button variant="outline" onClick={() => setClickPopoverOpen(!clickPopoverOpen)}>
                Open Form Popover
              </Button>
              {clickPopoverOpen && (
                <div className="absolute top-full left-0 z-50 mt-2 w-72 rounded-lg border bg-popover p-4 shadow-lg">
                  <h4 className="mb-3 text-sm font-medium">Quick Contact</h4>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <Label htmlFor="pop-name" className="text-xs">Name</Label>
                      <Input id="pop-name" placeholder="Your name" className="h-8" />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="pop-email" className="text-xs">Email</Label>
                      <Input id="pop-email" type="email" placeholder="your@email.com" className="h-8" />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">Send</Button>
                      <Button size="sm" variant="outline" onClick={() => setClickPopoverOpen(false)}>Cancel</Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Popover (Hover)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative inline-block" onMouseEnter={() => setHoverPopoverOpen(true)} onMouseLeave={() => setHoverPopoverOpen(false)}>
              <Button variant="ghost"><Info className="mr-1.5 size-4" /> Hover for info</Button>
              {hoverPopoverOpen && (
                <div className="absolute top-full left-0 z-50 mt-2 w-64 rounded-lg border bg-popover p-4 shadow-lg">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div>
                      <h4 className="text-sm font-medium">Quick Tip</h4>
                      <p className="mt-1 text-xs text-muted-foreground">You can customize this panel by navigating to Settings &gt; Appearance and selecting your preferred layout options.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
