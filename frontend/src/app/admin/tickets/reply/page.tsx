"use client"

import { useState } from "react"
import { ArrowLeft, Send, Paperclip } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"

export default function TicketReplyPage() {
  const [reply, setReply] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/tickets" className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft className="size-4" /></Link>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">#TKT-1024</h1>
            <Badge>Open</Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Cannot connect to database server</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Conversation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">JC</div>
            <div className="flex-1">
              <div className="flex items-center gap-2"><span className="text-sm font-medium">John Customer</span><span className="text-xs text-muted-foreground">2 hours ago</span></div>
              <p className="mt-1 text-sm text-muted-foreground">Hi, I&apos;m unable to connect to the database server since this morning. I keep getting a timeout error. Can you help?</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-medium">SU</div>
            <div className="flex-1">
              <div className="flex items-center gap-2"><span className="text-sm font-medium">Support User</span><span className="text-xs text-muted-foreground">1 hour ago</span></div>
              <p className="mt-1 text-sm text-muted-foreground">Hello John, I&apos;m sorry about the issue. Could you please try clearing your DNS cache and restarting the application? Let me know if that helps.</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Reply</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea placeholder="Type your reply..." rows={4} value={reply} onChange={(e) => setReply(e.target.value)} />
          <div className="flex gap-2">
            <Button disabled={!reply.trim()}><Send className="mr-1.5 size-4" /> Send Reply</Button>
            <Button variant="outline"><Paperclip className="mr-1.5 size-4" /> Attach File</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
