"use client"

import { cn } from "@/lib/utils"

// ─── Skeleton primitives ────────────────────────────

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} />
}

function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border bg-card p-5 space-y-3 animate-pulse", className)}>
      <div className="flex items-start justify-between mb-3">
        <SkeletonBlock className="h-8 w-8 rounded-lg" />
        <div className="flex gap-1">
          <SkeletonBlock className="h-7 w-7 rounded-lg" />
          <SkeletonBlock className="h-7 w-7 rounded-lg" />
        </div>
      </div>
      <SkeletonBlock className="h-4 w-28" />
      <SkeletonBlock className="h-3 w-full" />
      <SkeletonBlock className="h-3 w-3/4" />
      <div className="flex items-center justify-between pt-1">
        <SkeletonBlock className="h-3 w-16" />
        <SkeletonBlock className="h-5 w-14 rounded-full" />
      </div>
    </div>
  )
}

// ─── Page skeletons ──────────────────────────────────

/** Page header + stat cards + table */
export function TablePageSkeleton({ cardCount = 4, rowCount = 5 }: { cardCount?: number; rowCount?: number }) {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex items-center justify-between animate-pulse">
        <div className="space-y-2">
          <SkeletonBlock className="h-5 w-48" />
          <SkeletonBlock className="h-3 w-32" />
        </div>
        <SkeletonBlock className="h-9 w-32 rounded-lg" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: cardCount }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>

      <div className="flex items-center gap-3">
        <SkeletonBlock className="h-9 w-72 rounded-lg" />
      </div>

      <div className="rounded-xl border bg-card p-5 space-y-4 animate-pulse">
        <div className="flex items-center justify-between">
          <SkeletonBlock className="h-5 w-36" />
          <SkeletonBlock className="h-8 w-24 rounded-lg" />
        </div>
        <div className="space-y-3">
          {/* Table header */}
          <div className="flex items-center gap-4 pb-2 border-b border-border">
            <SkeletonBlock className="h-4 w-1/3" />
            <SkeletonBlock className="h-4 w-1/4" />
            <SkeletonBlock className="h-4 w-1/6" />
            <SkeletonBlock className="h-4 w-1/6" />
          </div>
          {Array.from({ length: rowCount }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 py-2" style={{ animationDelay: `${i * 60}ms` }}>
              <SkeletonBlock className="h-4 flex-1" />
              <SkeletonBlock className="h-4 w-24" />
              <SkeletonBlock className="h-4 w-16" />
              <SkeletonBlock className="h-5 w-14 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Form page skeleton */
export function FormPageSkeleton() {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex items-center gap-4 animate-pulse">
        <SkeletonBlock className="h-9 w-9 rounded-lg" />
        <div className="space-y-2">
          <SkeletonBlock className="h-5 w-48" />
          <SkeletonBlock className="h-3 w-32" />
        </div>
      </div>

      <div className="rounded-xl border bg-card p-6 space-y-5 animate-pulse max-w-2xl">
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-5 w-5 rounded" />
          <SkeletonBlock className="h-5 w-40" />
        </div>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="h-9 w-full rounded-lg" />
          </div>
        ))}
        <div className="flex justify-end gap-3 pt-4">
          <SkeletonBlock className="h-9 w-24 rounded-lg" />
          <SkeletonBlock className="h-9 w-32 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

/** Dashboard / analytics page skeleton */
export function AnalyticsPageSkeleton() {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex items-center justify-between animate-pulse">
        <div className="space-y-2">
          <SkeletonBlock className="h-5 w-48" />
          <SkeletonBlock className="h-3 w-32" />
        </div>
        <SkeletonBlock className="h-9 w-28 rounded-lg" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="rounded-xl border bg-card p-5 space-y-4 animate-pulse">
            <SkeletonBlock className="h-5 w-36" />
            <SkeletonBlock className="h-48 w-full rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  )
}

/** Card grid page skeleton (e.g. categories, settings) */
export function CardGridPageSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex items-center justify-between animate-pulse">
        <div className="space-y-2">
          <SkeletonBlock className="h-5 w-48" />
          <SkeletonBlock className="h-3 w-32" />
        </div>
        <SkeletonBlock className="h-9 w-28 rounded-lg" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  )
}

/** Detail page skeleton (e.g. invoice detail) */
export function DetailPageSkeleton() {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex items-center gap-4 animate-pulse">
        <SkeletonBlock className="h-9 w-9 rounded-lg" />
        <div className="space-y-2">
          <SkeletonBlock className="h-5 w-48" />
          <SkeletonBlock className="h-3 w-32" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>

      <div className="rounded-xl border bg-card p-6 space-y-4 animate-pulse">
        <SkeletonBlock className="h-5 w-36" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-1">
              <SkeletonBlock className="h-3 w-24" />
              <SkeletonBlock className="h-5 w-40" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { SkeletonBlock, SkeletonCard }
