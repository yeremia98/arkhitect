"use client"

import { useState } from "react"
import { Search, Plus, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const defaultMembers = [
  { name: "Alice Johnson", role: "UX Designer", email: "alice@adminkit.dev", phone: "+1 (555) 123-4567", dept: "Design", initials: "AJ" },
  { name: "Bob Smith", role: "Frontend Developer", email: "bob@adminkit.dev", phone: "+1 (555) 234-5678", dept: "Engineering", initials: "BS" },
  { name: "Carol White", role: "Product Manager", email: "carol@adminkit.dev", phone: "+1 (555) 345-6789", dept: "Product", initials: "CW" },
  { name: "David Brown", role: "Backend Developer", email: "david@adminkit.dev", phone: "+1 (555) 456-7890", dept: "Engineering", initials: "DB" },
  { name: "Eve Davis", role: "Marketing Lead", email: "eve@adminkit.dev", phone: "+1 (555) 567-8901", dept: "Marketing", initials: "ED" },
  { name: "Frank Wilson", role: "Data Analyst", email: "frank@adminkit.dev", phone: "+1 (555) 678-9012", dept: "Analytics", initials: "FW" },
  { name: "Grace Lee", role: "QA Engineer", email: "grace@adminkit.dev", phone: "+1 (555) 789-0123", dept: "Engineering", initials: "GL" },
  { name: "Henry Martinez", role: "DevOps Engineer", email: "henry@adminkit.dev", phone: "+1 (555) 890-1234", dept: "Infrastructure", initials: "HM" },
]

export default function TeamPage() {
  const [search, setSearch] = useState("")
  const [members, setMembers] = useState(defaultMembers)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [newName, setNewName] = useState("")
  const [newEmail, setNewEmail] = useState("")
  const [newRole, setNewRole] = useState("")
  const [newDept, setNewDept] = useState("")

  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase()) ||
      m.dept.toLowerCase().includes(search.toLowerCase())
  )

  function handleAddMember() {
    if (!newName || !newEmail) return
    const initials = newName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    setMembers([
      ...members,
      { name: newName, role: newRole || "Member", email: newEmail, phone: "-", dept: newDept || "General", initials },
    ])
    setNewName("")
    setNewEmail("")
    setNewRole("")
    setNewDept("")
    setDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Team Directory</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your team members and their roles.</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80 focus-visible:outline-none">
            <Plus className="mr-1.5 size-4" /> Add Member
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="new-name">Name</Label>
                <Input id="new-name" placeholder="John Doe" value={newName} onChange={(e) => setNewName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-email">Email</Label>
                <Input id="new-email" type="email" placeholder="john@example.com" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-role">Role</Label>
                <Select value={newRole} onValueChange={(v: string | null) => v && setNewRole(v)}>
                  <SelectTrigger id="new-role"><SelectValue placeholder="Select role" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UX Designer">UX Designer</SelectItem>
                    <SelectItem value="Frontend Developer">Frontend Developer</SelectItem>
                    <SelectItem value="Backend Developer">Backend Developer</SelectItem>
                    <SelectItem value="Product Manager">Product Manager</SelectItem>
                    <SelectItem value="Marketing Lead">Marketing Lead</SelectItem>
                    <SelectItem value="Data Analyst">Data Analyst</SelectItem>
                    <SelectItem value="QA Engineer">QA Engineer</SelectItem>
                    <SelectItem value="DevOps Engineer">DevOps Engineer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-dept">Department</Label>
                <Select value={newDept} onValueChange={(v: string | null) => v && setNewDept(v)}>
                  <SelectTrigger id="new-dept"><SelectValue placeholder="Select department" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Product">Product</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Analytics">Analytics</SelectItem>
                    <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                    <SelectItem value="General">General</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full" onClick={handleAddMember}>Add Member</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="pt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, role, or department..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((member) => (
          <Card key={member.name}>
            <CardContent className="flex flex-col items-center py-6 text-center">
              <Avatar size="lg" className="mb-3">
                <AvatarFallback>{member.initials}</AvatarFallback>
              </Avatar>
              <h3 className="text-sm font-medium">{member.name}</h3>
              <p className="text-xs text-muted-foreground">{member.role}</p>
              <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                <Mail className="size-3" /> {member.email}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <Phone className="size-3" /> {member.phone}
              </div>
              <Badge variant="secondary" className="mt-3">
                {member.dept}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
