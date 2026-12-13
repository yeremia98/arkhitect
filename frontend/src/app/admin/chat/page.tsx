"use client"

import { useState } from "react"
import { Search, Send, Phone, Video, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface Message {
  id: number
  text: string
  time: string
  sent: boolean
}

interface Contact {
  id: number
  name: string
  lastMessage: string
  time: string
  unread: number
  online: boolean
  initials: string
  messages: Message[]
}

const initialContacts: Contact[] = [
  {
    id: 1, name: "Sarah Johnson", lastMessage: "Sounds great! Let's do it tomorrow",
    time: "2m", unread: 2, online: true, initials: "SJ",
    messages: [
      { id: 1, text: "Hey, how's the project going?", time: "10:30 AM", sent: false },
      { id: 2, text: "Almost done! Finishing up the dashboard today.", time: "10:32 AM", sent: true },
      { id: 3, text: "Perfect, client is asking for a preview.", time: "10:33 AM", sent: false },
      { id: 4, text: "Sure, I'll send a demo link by evening.", time: "10:35 AM", sent: true },
      { id: 5, text: "Sounds great! Let's do it tomorrow", time: "10:36 AM", sent: false },
    ],
  },
  {
    id: 2, name: "Michael Chen", lastMessage: "Can you review my PR?",
    time: "1h", unread: 0, online: true, initials: "MC",
    messages: [
      { id: 1, text: "I've pushed the new feature branch.", time: "9:00 AM", sent: false },
      { id: 2, text: "Great, I'll take a look shortly.", time: "9:15 AM", sent: true },
      { id: 3, text: "Can you review my PR?", time: "9:30 AM", sent: false },
    ],
  },
  {
    id: 3, name: "Emily Davis", lastMessage: "Meeting postponed to 3pm",
    time: "3h", unread: 1, online: false, initials: "ED",
    messages: [
      { id: 1, text: "Are we still on for 2pm?", time: "12:00 PM", sent: false },
      { id: 2, text: "Yes, I'll be there.", time: "12:05 PM", sent: true },
      { id: 3, text: "Meeting postponed to 3pm", time: "12:30 PM", sent: false },
    ],
  },
  {
    id: 4, name: "James Wilson", lastMessage: "Thanks for the update!",
    time: "5h", unread: 0, online: false, initials: "JW",
    messages: [
      { id: 1, text: "The deployment is complete.", time: "8:00 AM", sent: true },
      { id: 2, text: "Thanks for the update!", time: "8:10 AM", sent: false },
    ],
  },
  {
    id: 5, name: "Lisa Anderson", lastMessage: "I'll share the mockups soon",
    time: "1d", unread: 3, online: true, initials: "LA",
    messages: [
      { id: 1, text: "How are the mockups coming along?", time: "Yesterday", sent: true },
      { id: 2, text: "Almost finished, just refining a few details.", time: "Yesterday", sent: false },
      { id: 3, text: "I'll share the mockups soon", time: "Yesterday", sent: false },
    ],
  },
  {
    id: 6, name: "David Kim", lastMessage: "Let's sync up next week",
    time: "2d", unread: 0, online: false, initials: "DK",
    messages: [
      { id: 1, text: "I'm out of office until Monday.", time: "Fri", sent: false },
      { id: 2, text: "No problem, enjoy your weekend!", time: "Fri", sent: true },
      { id: 3, text: "Let's sync up next week", time: "Fri", sent: false },
    ],
  },
]

export default function ChatPage() {
  const [contacts, setContacts] = useState(initialContacts)
  const [activeId, setActiveId] = useState(contacts[0].id)
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const activeContact = contacts.find(c => c.id === activeId) ?? contacts[0]

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSend = () => {
    if (!messageInput.trim()) return
    const newMsg: Message = {
      id: Date.now(),
      text: messageInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sent: true,
    }
    setContacts(prev => prev.map(c =>
      c.id === activeId
        ? { ...c, messages: [...c.messages, newMsg], lastMessage: newMsg.text, time: "now", unread: 0 }
        : c
    ))
    setMessageInput("")
  }

  const showAlert = (action: string) => {
    alert(`${action} clicked`)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Messages</h1>

      <div className="flex h-[calc(100vh-12rem)] overflow-hidden rounded-xl border bg-card">
        <div className="flex w-full max-w-sm flex-col border-r sm:w-80">
          <div className="border-b p-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search contacts..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredContacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => setActiveId(contact.id)}
                className={cn(
                  "flex w-full items-center gap-3 border-b p-3 text-left transition-colors hover:bg-muted/50",
                  activeContact.id === contact.id && "bg-muted"
                )}
              >
                <div className="relative shrink-0">
                  <Avatar>
                    <AvatarFallback>{contact.initials}</AvatarFallback>
                  </Avatar>
                  {contact.online && (
                    <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-card bg-green-500" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{contact.name}</span>
                    <span className="text-xs text-muted-foreground">{contact.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="truncate text-xs text-muted-foreground">{contact.lastMessage}</span>
                    {contact.unread > 0 && (
                      <span className="ml-2 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                        {contact.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{activeContact.initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{activeContact.name}</p>
                <p className="text-xs text-green-500">Online</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon-sm" onClick={() => showAlert("Phone")}>
                <Phone className="size-4" />
              </Button>
              <Button variant="ghost" size="icon-sm" onClick={() => showAlert("Video")}>
                <Video className="size-4" />
              </Button>
              <Button variant="ghost" size="icon-sm" onClick={() => showAlert("More")}>
                <MoreHorizontal className="size-4" />
              </Button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {activeContact.messages.map((msg) => (
              <div key={msg.id} className={cn("flex", msg.sent ? "justify-end" : "justify-start")}>
                <div className="max-w-[75%]">
                  <div
                    className={cn(
                      "rounded-2xl px-3 py-2 text-sm",
                      msg.sent
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-muted text-foreground rounded-bl-md"
                    )}
                  >
                    {msg.text}
                  </div>
                  <p
                    className={cn(
                      "mt-0.5 text-[10px] text-muted-foreground px-1",
                      msg.sent && "text-right"
                    )}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t p-3">
            <div className="flex items-center gap-2">
              <Input
                placeholder="Type your message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <Button size="icon" onClick={handleSend}>
                <Send className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
