"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { FileUpload } from "@/components/ui/file-upload"

export default function FileUploadPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">File Upload</h1>
        <p className="text-sm text-muted-foreground mt-1">Drag & drop file upload with preview, progress bar, and status indicators.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Default Upload</CardTitle>
          <CardDescription>Accepts images, max 5MB per file</CardDescription>
        </CardHeader>
        <CardContent>
          <FileUpload />
        </CardContent>
      </Card>
    </div>
  )
}
