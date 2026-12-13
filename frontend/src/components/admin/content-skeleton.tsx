"use client"

import { cn } from "@/lib/utils"
import { useRouteLoading } from "@/contexts/route-loading-context"
import { SkeletonBlock, SkeletonCard } from "@/components/ui/skeletons"

export default function ContentSkeleton() {
  const { loading } = useRouteLoading()

  return (
    <div
      className={cn(
        "absolute inset-x-0 top-0 bottom-0 z-50 bg-background transition-all duration-300 mt-16",
        loading ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="h-full w-full overflow-y-auto p-4 lg:p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between animate-pulse">
          <div className="space-y-2">
            <SkeletonBlock className="h-5 w-48" />
            <SkeletonBlock className="h-3 w-32" />
          </div>
          <SkeletonBlock className="h-9 w-32 rounded-lg" />
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>

        {/* Table */}
        <div className="rounded-xl border bg-card p-5 space-y-4 animate-pulse">
          <div className="flex items-center justify-between">
            <SkeletonBlock className="h-5 w-36" />
            <SkeletonBlock className="h-8 w-24 rounded-lg" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-4 pb-2 border-b border-border">
              <SkeletonBlock className="h-4 w-1/3" />
              <SkeletonBlock className="h-4 w-1/4" />
              <SkeletonBlock className="h-4 w-1/6" />
              <SkeletonBlock className="h-4 w-1/6" />
            </div>
            {Array.from({ length: 5 }).map((_, i) => (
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
    </div>
  )
}
