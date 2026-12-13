"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

const initialEvents: { day: number; title: string; time: string; color: string }[] = [
  { day: 3, title: "Team Standup", time: "09:00 AM", color: "bg-blue-500" },
  { day: 5, title: "Design Review", time: "02:00 PM", color: "bg-green-500" },
  { day: 12, title: "Sprint Planning", time: "10:30 AM", color: "bg-purple-500" },
  { day: 18, title: "Client Meeting", time: "03:00 PM", color: "bg-orange-500" },
  { day: 24, title: "Project Deadline", time: "05:00 PM", color: "bg-red-500" },
]

const upcomingEvents = [
  { title: "Team Standup", date: "Jun 3, 2026", time: "09:00 AM", color: "bg-blue-500" },
  { title: "Design Review", date: "Jun 5, 2026", time: "02:00 PM", color: "bg-green-500" },
  { title: "Sprint Planning", date: "Jun 12, 2026", time: "10:30 AM", color: "bg-purple-500" },
  { title: "Client Meeting", date: "Jun 18, 2026", time: "03:00 PM", color: "bg-orange-500" },
  { title: "Project Deadline", date: "Jun 24, 2026", time: "05:00 PM", color: "bg-red-500" },
  { title: "Lunch & Learn", date: "Jun 27, 2026", time: "12:00 PM", color: "bg-pink-500" },
]

export default function CalendarPage() {
  const [month, setMonth] = useState(5)
  const [year, setYear] = useState(2026)
  const [events, setEvents] = useState(initialEvents)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [newDay, setNewDay] = useState("")
  const [newColor, setNewColor] = useState("bg-blue-500")

  const currentMonth = `${monthNames[month]} ${year}`

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1) }
    else { setMonth(m => m - 1) }
  }

  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1) }
    else { setMonth(m => m + 1) }
  }

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const firstDayOfWeek = new Date(year, month, 1).getDay()
  const today = new Date().getDate()

  const handleAddEvent = () => {
    if (!newTitle.trim() || !newDay.trim()) return
    const day = parseInt(newDay)
    if (isNaN(day) || day < 1 || day > daysInMonth) return
    setEvents([...events, { day, title: newTitle.trim(), time: "All Day", color: newColor }])
    setNewTitle("")
    setNewDay("")
    setNewColor("bg-blue-500")
    setDialogOpen(false)
  }

  const colors = ["bg-blue-500", "bg-green-500", "bg-purple-500", "bg-orange-500", "bg-red-500", "bg-pink-500"]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Calendar</h1>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-1.5" /> Add Event
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{currentMonth}</CardTitle>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon-sm" onClick={prevMonth}>
                  <ChevronLeft className="size-4" />
                </Button>
                <Button variant="ghost" size="icon-sm" onClick={nextMonth}>
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-px">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="p-2 text-center text-xs font-medium text-muted-foreground"
                >
                  {day}
                </div>
              ))}
              {Array.from({ length: firstDayOfWeek }, (_, i) => (
                <div key={`empty-${i}`} className="min-h-[90px] p-1" />
              ))}
              {monthDays.map((day) => {
                const dayEvents = events.filter((e) => e.day === day)
                const isToday = day === today
                return (
                  <div
                    key={day}
                    className={cn(
                      "min-h-[90px] rounded-lg border p-1 text-sm transition-colors hover:bg-muted/50",
                      isToday && "border-primary bg-primary/5"
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex size-6 items-center justify-center rounded-full text-xs",
                        isToday && "bg-primary text-primary-foreground font-medium"
                      )}
                    >
                      {day}
                    </span>
                    <div className="mt-1 space-y-1">
                      {dayEvents.map((event, i) => (
                        <div
                          key={`${event.title}-${i}`}
                          className="flex items-center gap-1 rounded px-1 py-0.5 text-xs text-muted-foreground"
                        >
                          <span className={cn("size-1.5 rounded-full shrink-0", event.color)} />
                          <span className="truncate">{event.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.title} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className={cn("size-2 rounded-full shrink-0 mt-1.5", event.color)} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{event.title}</p>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                      <CalendarIcon className="size-3" />
                      <span>{event.date}</span>
                      <Clock className="size-3" />
                      <span>{event.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Event</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Title</Label>
              <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Event title" />
            </div>
            <div>
              <Label>Day</Label>
              <Input value={newDay} onChange={(e) => setNewDay(e.target.value)} placeholder={`Day (1-${daysInMonth})`} type="number" min={1} max={daysInMonth} />
            </div>
            <div>
              <Label>Color</Label>
              <div className="flex gap-2">
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setNewColor(c)}
                    className={cn("size-6 rounded-full", c, newColor === c && "ring-2 ring-offset-1 ring-foreground")}
                  />
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleAddEvent}>Add Event</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
