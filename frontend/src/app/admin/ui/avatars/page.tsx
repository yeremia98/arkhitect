"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const users = [
  { initials: "JD", name: "John Doe", role: "Admin", color: "bg-primary text-primary-foreground" },
  { initials: "SM", name: "Sarah Miller", role: "Editor", color: "bg-green-500 text-white dark:bg-green-600" },
  { initials: "AK", name: "Alex Kumar", role: "Viewer", color: "bg-purple-500 text-white dark:bg-purple-600" },
  { initials: "RJ", name: "Rachel Jones", role: "Admin", color: "bg-orange-500 text-white dark:bg-orange-600" },
  { initials: "PL", name: "Patrick Lee", role: "Editor", color: "bg-blue-500 text-white dark:bg-blue-600" },
  { initials: "TW", name: "Taylor Wilson", role: "Viewer", color: "bg-pink-500 text-white dark:bg-pink-600" },
]

export default function AvatarsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Avatars</h1>
        <p className="text-sm text-muted-foreground mt-1">Avatar component for user representation with multiple sizes, colors, and group layouts.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Avatar Sizes</CardTitle>
        </CardHeader>
        <CardContent className="flex items-end gap-8">
          {[
            { size: "size-6", text: "text-[10px]", label: "XS" },
            { size: "size-8", text: "text-xs", label: "SM" },
            { size: "size-10", text: "text-sm", label: "MD" },
            { size: "size-12", text: "text-base", label: "LG" },
            { size: "size-16", text: "text-xl", label: "XL" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2">
              <Avatar className={s.size}>
                <AvatarFallback className={`${s.text} bg-primary text-primary-foreground`}>JD</AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Avatar With Colors</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-8">
          {users.map((u) => (
            <div key={u.initials} className="flex flex-col items-center gap-2">
              <Avatar>
                <AvatarFallback className={u.color}>{u.initials}</AvatarFallback>
              </Avatar>
              <div className="text-center">
                <p className="text-sm font-medium">{u.name}</p>
                <p className="text-xs text-muted-foreground">{u.role}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Avatar Group</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center">
            <div className="flex -space-x-3">
              {users.slice(0, 4).map((u) => (
                <Avatar key={u.initials} className="ring-2 ring-background">
                  <AvatarFallback className={u.color}>{u.initials}</AvatarFallback>
                </Avatar>
              ))}
              <Avatar className="ring-2 ring-background">
                <AvatarFallback className="bg-muted text-muted-foreground">+2</AvatarFallback>
              </Avatar>
            </div>
            <span className="ml-4 text-sm text-muted-foreground">Team members working on this project</span>
          </div>
          <div className="flex items-center">
            <div className="flex -space-x-2">
              {users.map((u) => (
                <Avatar key={u.initials} className="size-8 ring-2 ring-background">
                  <AvatarFallback className={`${u.color} text-[10px]`}>{u.initials}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <Badge className="ml-3">6 members</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Avatar With Status</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-8">
          {[
            { initials: "JD", status: "Online", color: "bg-green-500 dark:bg-green-600" },
            { initials: "SM", status: "Away", color: "bg-yellow-500 dark:bg-yellow-600" },
            { initials: "AK", status: "Busy", color: "bg-red-500 dark:bg-red-600" },
            { initials: "RJ", status: "Offline", color: "bg-muted-foreground" },
          ].map((u) => (
            <div key={u.initials} className="relative">
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">{u.initials}</AvatarFallback>
                <span className={`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background ${u.color}`} />
              </Avatar>
              <p className="mt-1.5 text-center text-xs text-muted-foreground">{u.status}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
