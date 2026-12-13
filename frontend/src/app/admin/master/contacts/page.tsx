"use client"

import { useState } from "react"
import { Plus, Search, Phone, Mail, MapPin, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const contacts = [
  { id: "CON-001", name: "Budi Santoso", company: "PT Konstruksi Maju", email: "budi@konstruksimaju.co.id", phone: "0812-3456-7890", role: "Director", status: "active" as const },
  { id: "CON-002", name: "Siti Rahma", company: "CV Bangun Negeri", email: "siti@bangunnegeri.co.id", phone: "0878-9012-3456", role: "Finance Manager", status: "active" as const },
  { id: "CON-003", name: "Ahmad Fauzi", company: "PT Alat Berat Tbk", email: "ahmad@alatberat.co.id", phone: "021-5550130", role: "Procurement", status: "inactive" as const },
  { id: "CON-004", name: "Dian Permata", company: "UD Sinar Jaya", email: "dian@sinarjaya.com", phone: "0856-7890-1234", role: "Owner", status: "active" as const },
]

export default function ContactsPage() {
  const [search, setSearch] = useState("")
  const filtered = contacts.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Contacts</h1><p className="text-sm text-muted-foreground mt-1">Contact directory</p></div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Contact</Button>
      </div>
      <Separator />
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search contacts..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((c) => (
          <Card key={c.id}>
            <CardHeader><CardTitle className="flex items-center justify-between text-base">
              <span>{c.name}</span>
              <Badge variant={c.status === "active" ? "secondary" : "secondary"} className="capitalize">{c.status}</Badge>
            </CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">{c.role} at {c.company}</p>
              <div className="flex flex-col gap-1 text-sm">
                <span className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-muted-foreground" /> {c.email}</span>
                <span className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-muted-foreground" /> {c.phone}</span>
              </div>
              <div className="flex justify-end gap-1 pt-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer"><Edit className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
