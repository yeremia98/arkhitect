"use client"

import { useState, useRef, useCallback } from "react"
import { Upload, File, X, CheckCircle2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  accept?: string
  maxSize?: number
  multiple?: boolean
  onUpload?: (files: File[]) => void
}

interface FileItem {
  file: File
  progress: number
  status: "uploading" | "done" | "error"
  preview?: string
}

export function FileUpload({ accept = "image/*", maxSize = 5 * 1024 * 1024, multiple = true, onUpload }: FileUploadProps) {
  const [files, setFiles] = useState<FileItem[]>([])
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const items: FileItem[] = Array.from(newFiles)
      .filter((f) => f.size <= maxSize)
      .map((f) => ({
        file: f,
        progress: 0,
        status: "uploading" as const,
        preview: f.type.startsWith("image/") ? URL.createObjectURL(f) : undefined,
      }))

    setFiles((prev) => [...prev, ...items])

    items.forEach((item, i) => {
      let p = 0
      const interval = setInterval(() => {
        p += Math.random() * 30
        if (p >= 100) {
          p = 100
          clearInterval(interval)
          setFiles((prev) => prev.map((f, idx) => (idx === files.length + i ? { ...f, progress: 100, status: "done" as const } : f)))
          return
        }
        setFiles((prev) => prev.map((f, idx) => (idx === files.length + i ? { ...f, progress: p } : f)))
      }, 200)
    })

    onUpload?.(Array.from(newFiles))
  }, [maxSize, files.length, onUpload])

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files) }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 transition-all",
          dragOver ? "border-primary bg-primary/5 scale-[1.02]" : "border-border hover:border-muted-foreground/30 hover:bg-muted/30"
        )}
      >
        <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-primary/10">
          <Upload className="size-5 text-primary" />
        </div>
        <p className="text-sm font-medium">Drop files here or click to browse</p>
        <p className="mt-0.5 text-xs text-muted-foreground">Max {Math.round(maxSize / 1024 / 1024)}MB per file</p>
        <input ref={inputRef} type="file" accept={accept} multiple={multiple} className="hidden" onChange={(e) => e.target.files && addFiles(e.target.files)} />
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((item, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-all">
              {item.preview ? (
                <div className="size-10 shrink-0 overflow-hidden rounded-lg border border-border">
                  <img src={item.preview} alt="" className="size-full object-cover" />
                </div>
              ) : (
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <File className="size-4 text-muted-foreground" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.file.name}</p>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      item.status === "done" ? "bg-emerald-500" : item.status === "error" ? "bg-red-500" : "bg-primary"
                    )}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
              {item.status === "done" ? (
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0" />
              ) : item.status === "error" ? (
                <AlertCircle className="size-4 text-red-500 shrink-0" />
              ) : (
                <span className="text-xs font-medium text-muted-foreground shrink-0">{Math.round(item.progress)}%</span>
              )}
              <button onClick={() => removeFile(i)} className="rounded-lg p-1 text-muted-foreground/40 hover:text-foreground hover:bg-muted transition-colors shrink-0">
                <X className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
