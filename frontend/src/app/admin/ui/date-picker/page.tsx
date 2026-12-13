"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"

export default function DatePickerPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Date Picker</h1>
        <p className="text-sm text-muted-foreground mt-1">Single date and range picker with month navigation.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Single Date Picker</CardTitle>
            <CardDescription>Select a single date with month navigation</CardDescription>
          </CardHeader>
          <CardContent>
            <DatePicker value={date} onChange={setDate} />
            {date && <p className="mt-2 text-xs text-muted-foreground">Selected: {date.toDateString()}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Date Range Picker</CardTitle>
            <CardDescription>Select start and end dates</CardDescription>
          </CardHeader>
          <CardContent>
            <DateRangePicker />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
