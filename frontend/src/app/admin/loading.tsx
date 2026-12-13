export default function AdminLoading() {
  return (
    <div className="h-full w-full space-y-6 p-4 lg:p-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-5 w-48 rounded-md bg-muted" />
          <div className="h-3 w-32 rounded-md bg-muted" />
        </div>
        <div className="h-9 w-32 rounded-lg bg-muted" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-xl border bg-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-4 w-24 rounded-md bg-muted" />
              <div className="h-8 w-8 rounded-lg bg-muted" />
            </div>
            <div className="h-8 w-20 rounded-md bg-muted" />
            <div className="h-3 w-36 rounded-md bg-muted" />
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-5 w-36 rounded-md bg-muted" />
          <div className="h-8 w-24 rounded-lg bg-muted" />
        </div>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="h-2 w-2 rounded-full bg-muted" />
              <div className="h-4 flex-1 rounded-md bg-muted" />
              <div className="h-4 w-24 rounded-md bg-muted" />
              <div className="h-4 w-16 rounded-md bg-muted" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
