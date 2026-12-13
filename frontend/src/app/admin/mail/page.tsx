"use client"

import { useState } from "react"
import {
  Search,
  Plus,
  Inbox,
  Send,
  FileText,
  AlertTriangle,
  Trash2,
  Star,
  Paperclip,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const folders = [
  { label: "Inbox", icon: Inbox, count: 12 },
  { label: "Sent", icon: Send, count: 0 },
  { label: "Drafts", icon: FileText, count: 3 },
  { label: "Spam", icon: AlertTriangle, count: 2 },
  { label: "Trash", icon: Trash2, count: 0 },
]

const labels = [
  { label: "Important", color: "bg-red-500" },
  { label: "Work", color: "bg-blue-500" },
  { label: "Personal", color: "bg-green-500" },
]

const allEmails = [
  { id: 1, name: "Sarah Johnson", subject: "Q3 Design Review Meeting", preview: "Hi, I'd like to schedule a review for the upcoming quarter...", date: "Jun 25", hasAttach: true, unread: true, initials: "SJ" },
  { id: 2, name: "Michael Chen", subject: "Weekly Sprint Report", preview: "Here's the summary of what we accomplished this sprint...", date: "Jun 24", hasAttach: false, unread: true, initials: "MC" },
  { id: 3, name: "Emily Davis", subject: "New Feature Request: Dark Mode", preview: "Multiple users have requested dark mode support...", date: "Jun 23", hasAttach: true, unread: false, initials: "ED" },
  { id: 4, name: "James Wilson", subject: "Invoice INV-2024-001", preview: "Please find attached the invoice for June services...", date: "Jun 22", hasAttach: true, unread: false, initials: "JW" },
  { id: 5, name: "Lisa Anderson", subject: "Onboarding Documentation", preview: "I've updated the onboarding docs with the new流程...", date: "Jun 21", hasAttach: false, unread: false, initials: "LA" },
  { id: 6, name: "David Kim", subject: "Server Maintenance Tomorrow", preview: "We'll be performing scheduled maintenance from 2-4 AM...", date: "Jun 20", hasAttach: false, unread: true, initials: "DK" },
]

const PAGE_SIZE = 4

export default function MailPage() {
  const [activeFolder, setActiveFolder] = useState("Inbox")
  const [selectedEmail, setSelectedEmail] = useState(allEmails[0])
  const [searchQuery, setSearchQuery] = useState("")
  const [page, setPage] = useState(0)
  const [starred, setStarred] = useState(new Set<number>())
  const [selected, setSelected] = useState(new Set<number>())
  const [composeOpen, setComposeOpen] = useState(false)
  const [composeTo, setComposeTo] = useState("")
  const [composeSubject, setComposeSubject] = useState("")
  const [composeMessage, setComposeMessage] = useState("")

  const filteredEmails = allEmails.filter(e =>
    e.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalPages = Math.ceil(filteredEmails.length / PAGE_SIZE)
  const pagedEmails = filteredEmails.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  const toggleStar = (id: number) => {
    setStarred(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleSelected = (id: number) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleCompose = () => {
    if (!composeTo.trim() || !composeSubject.trim() || !composeMessage.trim()) return
    setComposeTo("")
    setComposeSubject("")
    setComposeMessage("")
    setComposeOpen(false)
    alert("Email sent!")
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Inbox</h1>

      <div className="flex h-[calc(100vh-12rem)] overflow-hidden rounded-xl border bg-card">
        <div className="flex w-56 flex-col border-r max-sm:hidden">
          <div className="p-3">
            <Button className="w-full" onClick={() => setComposeOpen(true)}>
              <Plus className="mr-1.5" /> Compose
            </Button>
          </div>
          <nav className="flex-1 space-y-0.5 px-2">
            {folders.map((folder) => (
              <button
                key={folder.label}
                onClick={() => setActiveFolder(folder.label)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors",
                  activeFolder === folder.label
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                <folder.icon className="size-4" />
                <span className="flex-1 text-left">{folder.label}</span>
                {folder.count > 0 && (
                  <span className="text-xs">{folder.count}</span>
                )}
              </button>
            ))}
          </nav>
          <div className="border-t p-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">LABELS</p>
            <div className="space-y-1">
              {labels.map((label) => (
                <div key={label.label} className="flex items-center gap-2 px-1 text-sm">
                  <span className={cn("size-2 rounded-full", label.color)} />
                  {label.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="border-b p-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search emails..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-1 overflow-hidden">
            <div className="w-full overflow-y-auto lg:w-[400px] lg:border-r">
              {pagedEmails.map((email) => (
                <div
                  key={email.id}
                  onClick={() => setSelectedEmail(email)}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 border-b p-3 transition-colors hover:bg-muted/50",
                    email.unread && "bg-muted/30",
                    selectedEmail.id === email.id && "bg-muted/50"
                  )}
                >
                  <Checkbox
                    className="mt-0.5 shrink-0"
                    checked={selected.has(email.id)}
                    onCheckedChange={() => toggleSelected(email.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Avatar size="sm">
                        <AvatarFallback>{email.initials}</AvatarFallback>
                      </Avatar>
                      <div className="flex items-center justify-between gap-2 min-w-0 flex-1">
                        <span className={cn("text-sm truncate", email.unread && "font-semibold")}>
                          {email.name}
                        </span>
                        <span className="shrink-0 text-xs text-muted-foreground">{email.date}</span>
                      </div>
                    </div>
                    <p className={cn("mt-0.5 text-sm truncate", email.unread && "font-medium")}>
                      {email.subject}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{email.preview}</p>
                    <div className="mt-1 flex items-center gap-2">
                      {email.hasAttach && <Paperclip className="size-3 text-muted-foreground" />}
                      {email.unread && <span className="size-1.5 rounded-full bg-primary" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden flex-1 flex-col lg:flex">
              <div className="flex items-center justify-between border-b px-4 py-3">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setPage(p => Math.max(0, p - 1))}
                    disabled={page === 0}
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                    disabled={page >= totalPages - 1}
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => toggleStar(selectedEmail.id)}
                  >
                    <Star
                      className={cn(
                        "size-4",
                        starred.has(selectedEmail.id) && "fill-yellow-400 text-yellow-400"
                      )}
                    />
                  </Button>
                  <Button variant="ghost" size="icon-sm">
                    <MoreHorizontal className="size-4" />
                  </Button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{selectedEmail.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{selectedEmail.name}</p>
                    <p className="text-xs text-muted-foreground">to me</p>
                  </div>
                </div>
                <h2 className="mt-4 text-lg font-semibold">{selectedEmail.subject}</h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground">
                  <p>Hi there,</p>
                  <p>
                    I hope this email finds you well. I wanted to follow up on the project status
                    and discuss the next steps for the upcoming release.
                  </p>
                  <p>
                    We have made significant progress on the frontend components and the API
                    integration is on track. Please review the attached document for more details.
                  </p>
                  <p>
                    Let me know if you have any questions or would like to schedule a call to
                    discuss further.
                  </p>
                  <p>Best regards,</p>
                  <p className="font-medium">{selectedEmail.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Compose Email</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>To</Label>
              <Input value={composeTo} onChange={(e) => setComposeTo(e.target.value)} placeholder="recipient@example.com" />
            </div>
            <div>
              <Label>Subject</Label>
              <Input value={composeSubject} onChange={(e) => setComposeSubject(e.target.value)} placeholder="Subject" />
            </div>
            <div>
              <Label>Message</Label>
              <Textarea value={composeMessage} onChange={(e) => setComposeMessage(e.target.value)} placeholder="Write your message..." rows={6} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setComposeOpen(false)}>Discard</Button>
            <Button onClick={handleCompose}>Send</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
