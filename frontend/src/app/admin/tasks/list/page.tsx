"use client"

import { useState } from "react"
import { Plus, Search, CheckCircle2, Circle, Clock, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"

const initialTasks = [
  { id: 1, title: "Design new landing page", assignee: "Alice", priority: "High" as const, status: "In Progress" as const, due: "2026-06-15" },
  { id: 2, title: "Fix login bug on mobile", assignee: "Bob", priority: "Urgent" as const, status: "Todo" as const, due: "2026-06-10" },
  { id: 3, title: "Update API documentation", assignee: "Carol", priority: "Low" as const, status: "Done" as const, due: "2026-06-08" },
  { id: 4, title: "Implement dark mode toggle", assignee: "Dave", priority: "Medium" as const, status: "In Progress" as const, due: "2026-06-20" },
  { id: 5, title: "Write unit tests for auth", assignee: "Eve", priority: "High" as const, status: "Todo" as const, due: "2026-06-18" },
  { id: 6, title: "Optimize database queries", assignee: "Alice", priority: "Medium" as const, status: "Done" as const, due: "2026-06-05" },
]

const priorityVariant = { Urgent: "destructive" as const, High: "default" as const, Medium: "secondary" as const, Low: "outline" as const }
const statusIcon = { "Todo": Circle, "In Progress": Clock, "Done": CheckCircle2 }

export default function TaskListPage() {
  const [search, setSearch] = useState("")
  const filtered = initialTasks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Task List</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage and track your team tasks.</p>
        </div>
        <Button><Plus className="mr-1.5 size-4" /> Add Task</Button>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>All Tasks ({filtered.length})</CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search tasks..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((task) => {
                const Icon = statusIcon[task.status]
                return (
                  <TableRow key={task.id}>
                    <TableCell className="font-medium">{task.title}</TableCell>
                    <TableCell>{task.assignee}</TableCell>
                    <TableCell><Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge></TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-1.5 text-sm">
                        <Icon className={cn("size-4", task.status === "Done" ? "text-green-500 dark:text-green-400" : task.status === "In Progress" ? "text-blue-500 dark:text-blue-400" : "text-muted-foreground")} />
                        {task.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{task.due}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}


