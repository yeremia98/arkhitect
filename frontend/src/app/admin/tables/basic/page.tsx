"use client"

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const users = [
  { name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "Active" as const },
  { name: "Bob Smith", email: "bob@example.com", role: "Editor", status: "Active" as const },
  { name: "Carol White", email: "carol@example.com", role: "Viewer", status: "Inactive" as const },
  { name: "David Brown", email: "david@example.com", role: "Editor", status: "Active" as const },
  { name: "Eve Davis", email: "eve@example.com", role: "Admin", status: "Active" as const },
  { name: "Frank Miller", email: "frank@example.com", role: "Viewer", status: "Inactive" as const },
  { name: "Grace Lee", email: "grace@example.com", role: "Editor", status: "Active" as const },
  { name: "Henry Wilson", email: "henry@example.com", role: "Viewer", status: "Inactive" as const },
]

const statusVariant = {
  Active: "default" as const,
  Inactive: "secondary" as const,
}

export default function BasicTables() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Basic Tables</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Three table style variants using shadcn Table components.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Default Table</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.name}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[user.status]}>{user.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Striped Table</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user, i) => (
                <TableRow
                  key={user.name}
                  className={cn(i % 2 !== 0 && "bg-muted/40")}
                >
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[user.status]}>{user.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bordered Table</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="border-r">Name</TableHead>
                <TableHead className="border-r">Email</TableHead>
                <TableHead className="border-r">Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.name} className="border-b">
                  <TableCell className="border-r font-medium">{user.name}</TableCell>
                  <TableCell className="border-r">{user.email}</TableCell>
                  <TableCell className="border-r">{user.role}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[user.status]}>{user.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
