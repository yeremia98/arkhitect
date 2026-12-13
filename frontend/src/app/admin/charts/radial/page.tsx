"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const radialItems = [
  { label: "Completion", value: 65, color: "#ef4444" },
  { label: "Performance", value: 80, color: "#f59e0b" },
  { label: "Satisfaction", value: 45, color: "#3758f9" },
  { label: "Growth", value: 90, color: "#10b981" },
]

function RadialBar({ value, color, label, size = 120, strokeWidth = 10 }: { value: number; color: string; label: string; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700"
        />
      </svg>
      <span className="absolute mt-10 text-xl font-bold" style={{ color }}>
        {value}%
      </span>
      <span className="mt-4 text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

function GaugeChart({ value }: { value: number }) {
  const size = 200
  const strokeWidth = 16
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const arcLength = circumference * 0.75
  const offset = arcLength - (value / 100) * arcLength
  const startAngle = -225
  const endAngle = 45
  const angleRange = endAngle - startAngle
  const needleAngle = startAngle + (value / 100) * angleRange
  const needleRad = (needleAngle * Math.PI) / 180

  const needleLength = radius * 0.7
  const nx = size / 2 + needleLength * Math.cos(needleRad)
  const ny = size / 2 + needleLength * Math.sin(needleRad)

  const getGaugeColor = (v: number) => {
    if (v < 40) return "#ef4444"
    if (v < 70) return "#f59e0b"
    return "#10b981"
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size * 0.6} viewBox={`0 0 ${size} ${size * 0.6}`}>
        <path
          d={describeArc(size / 2, size / 2, radius, -225, 45)}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <path
          d={describeArc(size / 2, size / 2, radius, -225, -225 + (value / 100) * 270)}
          fill="none"
          stroke={getGaugeColor(value)}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className="transition-all duration-700"
        />
        <line
          x1={size / 2}
          y1={size / 2}
          x2={nx}
          y2={ny}
          stroke={getGaugeColor(value)}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <circle cx={size / 2} cy={size / 2} r={5} fill={getGaugeColor(value)} />
      </svg>
      <span className="text-2xl font-bold" style={{ color: getGaugeColor(value) }}>
        {value}%
      </span>
      <span className="text-xs text-muted-foreground">Overall Score</span>
    </div>
  )
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const startRad = ((startAngle - 90) * Math.PI) / 180
  const endRad = ((endAngle - 90) * Math.PI) / 180
  const x1 = cx + r * Math.cos(startRad)
  const y1 = cy + r * Math.sin(startRad)
  const x2 = cx + r * Math.cos(endRad)
  const y2 = cy + r * Math.sin(endRad)
  const largeArc = endAngle - startAngle > 180 ? "1" : "0"
  return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`
}

export default function RadialChartsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Radial & Gauge Charts</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Circular progress bars and gauge chart with needle pointer.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Radial Progress Bars</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap justify-center gap-10 py-4">
            {radialItems.map((item) => (
              <RadialBar key={item.label} label={item.label} value={item.value} color={item.color} />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Gauge Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center py-4">
            <GaugeChart value={72} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
