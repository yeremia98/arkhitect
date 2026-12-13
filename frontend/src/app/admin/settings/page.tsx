"use client"

import { useState } from "react"
import {
  Save,
  Lock,
  Bell,
  CreditCard,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export default function SettingsPage() {
  const [firstName, setFirstName] = useState("Admin")
  const [lastName, setLastName] = useState("User")
  const [email, setEmail] = useState("admin@adminkit.dev")
  const [username, setUsername] = useState("adminuser")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [profileMsg, setProfileMsg] = useState("")
  const [passwordMsg, setPasswordMsg] = useState("")
  const [passwordError, setPasswordError] = useState(false)
  const [billingPlan, setBillingPlan] = useState("Professional")
  const [paymentExpanded, setPaymentExpanded] = useState(false)
  const [emailNotif, setEmailNotif] = useState(true)
  const [pushNotif, setPushNotif] = useState(false)
  const [smsNotif, setSmsNotif] = useState(true)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account settings and preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Settings</CardTitle>
          <CardDescription>Update your personal details and account information.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
          </div>
          {profileMsg && (
            <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-400">
              {profileMsg}
            </div>
          )}
          <div className="mt-4 flex justify-end">
            <Button onClick={() => setProfileMsg("Profile updated successfully")}>
              <Save className="mr-1.5 size-4" /> Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security / Password</CardTitle>
          <CardDescription>Change your password to keep your account secure.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input id="currentPassword" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </div>
            </div>
            {passwordMsg && (
              <div className={"rounded-lg border px-4 py-2 text-sm " + (passwordError ? "border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400" : "border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-400")}>
                {passwordMsg}
              </div>
            )}
            <div className="flex justify-end">
              <Button variant="outline" onClick={() => {
                if (!newPassword) { setPasswordMsg("New password is required"); setPasswordError(true); return }
                if (newPassword !== confirmPassword) { setPasswordMsg("Passwords do not match"); setPasswordError(true); return }
                setPasswordMsg("Password updated successfully"); setPasswordError(false)
                setCurrentPassword(""); setNewPassword(""); setConfirmPassword("")
              }}>
                <Lock className="mr-1.5 size-4" /> Update Password
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose what notifications you&apos;d like to receive.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Email Notifications</p>
              <p className="text-xs text-muted-foreground">Receive updates via email</p>
            </div>
            <Switch checked={emailNotif} onCheckedChange={setEmailNotif} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Push Notifications</p>
              <p className="text-xs text-muted-foreground">Receive push notifications in browser</p>
            </div>
            <Switch checked={pushNotif} onCheckedChange={setPushNotif} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">SMS Notifications</p>
              <p className="text-xs text-muted-foreground">Receive updates via SMS</p>
            </div>
            <Switch checked={smsNotif} onCheckedChange={setSmsNotif} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Billing</CardTitle>
          <CardDescription>Manage your subscription and payment details.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <p className="text-sm font-medium">Current Plan</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-lg font-semibold">{billingPlan}</span>
                <Badge variant="secondary">{billingPlan === "Enterprise" ? "$99/mo" : billingPlan === "Professional" ? "$29/mo" : "$9/mo"}</Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => {
                if (confirm("Are you sure you want to cancel your subscription?")) setBillingPlan("Free")
              }}>Cancel</Button>
              <Button size="sm" onClick={() => {
                const next = billingPlan === "Professional" ? "Enterprise" : "Enterprise"
                setBillingPlan("Enterprise")
              }}>Upgrade</Button>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium mb-2">Payment Method</p>
            <div className="flex items-center justify-between rounded-lg border p-3 cursor-pointer" onClick={() => setPaymentExpanded(!paymentExpanded)}>
              <div className="flex items-center gap-3">
                <CreditCard className="size-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Visa ending in 4242</p>
                  <p className="text-xs text-muted-foreground">Expires 12/28</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" type="button">
                <ChevronRight className={"size-4 transition-transform " + (paymentExpanded ? "rotate-90" : "")} />
              </Button>
            </div>
            {paymentExpanded && (
              <div className="mt-2 rounded-lg border p-3 text-sm text-muted-foreground">
                Payment details expanded. You can update your card here.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
