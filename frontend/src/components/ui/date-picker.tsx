"use client"

import { useState, useRef, useEffect } from "react"
import { CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface DatePickerProps {
  value?: Date
  onChange?: (date: Date) => void
  placeholder?: string
  className?: string
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

export function DatePicker({ value, onChange, placeholder = "Pick a date", className }: DatePickerProps) {
  const [open, setOpen] = useState(false)
  const [viewDate, setViewDate] = useState(value || new Date())
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  function prevMonth() { setViewDate(new Date(year, month - 1, 1)) }
  function nextMonth() { setViewDate(new Date(year, month + 1, 1)) }

  function selectDay(day: number) {
    const selected = new Date(year, month, day)
    onChange?.(selected)
    setOpen(false)
  }

  const isSelected = (day: number) => value && value.getDate() === day && value.getMonth() === month && value.getFullYear() === year
  const isToday = (day: number) => {
    const t = new Date()
    return t.getDate() === day && t.getMonth() === month && t.getFullYear() === year
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        onClick={() => setOpen(!open)}
        className="flex h-9 w-full items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm text-left transition-all hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none"
      >
        <CalendarIcon className="size-4 text-muted-foreground shrink-0" />
        <span className={cn("flex-1", !value && "text-muted-foreground/60")}>
          {value ? `${value.getDate()} ${months[value.getMonth()]} ${value.getFullYear()}` : placeholder}
        </span>
      </button>

      {open && (
        <div className="absolute top-full left-0 z-50 mt-1.5 w-72 rounded-2xl border border-border bg-popover p-3 shadow-xl animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="flex items-center justify-between mb-3">
            <button onClick={prevMonth} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors">
              <ChevronLeft className="size-4" />
            </button>
            <span className="text-sm font-medium">{months[month]} {year}</span>
            <button onClick={nextMonth} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors">
              <ChevronRight className="size-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-0.5 text-center">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <span key={d} className="py-1 text-[10px] font-medium text-muted-foreground/60">{d}</span>
            ))}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              return (
                <button
                  key={day}
                  onClick={() => selectDay(day)}
                  className={cn(
                    "flex items-center justify-center rounded-lg py-1.5 text-xs transition-all",
                    isSelected(day) ? "bg-primary text-primary-foreground font-medium" : isToday(day) ? "bg-primary/10 text-primary font-medium" : "text-foreground hover:bg-muted"
                  )}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export function DateRangePicker() {
  const [start, setStart] = useState<Date | undefined>()
  const [end, setEnd] = useState<Date | undefined>()
  return (
    <div className="flex items-center gap-2">
      <DatePicker value={start} onChange={setStart} placeholder="Start date" />
      <span className="text-muted-foreground text-xs">—</span>
      <DatePicker value={end} onChange={setEnd} placeholder="End date" />
    </div>
  )
}
