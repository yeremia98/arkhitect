"use client"

import { Folder, File, Image, Video, FileText, Download, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const folders = [
  { name: "Documents", files: 128, size: "2.4 GB", modified: "Jun 24, 2026" },
  { name: "Images", files: 342, size: "4.8 GB", modified: "Jun 23, 2026" },
  { name: "Videos", files: 56, size: "12.3 GB", modified: "Jun 22, 2026" },
  { name: "Design Assets", files: 89, size: "3.1 GB", modified: "Jun 21, 2026" },
  { name: "Backups", files: 24, size: "8.7 GB", modified: "Jun 20, 2026" },
  { name: "Archives", files: 67, size: "5.2 GB", modified: "Jun 18, 2026" },
  { name: "Projects", files: 45, size: "1.8 GB", modified: "Jun 15, 2026" },
  { name: "Templates", files: 33, size: "0.6 GB", modified: "Jun 12, 2026" },
]

const recentFiles = [
  { name: "Project_Report_Q2.pdf", type: "PDF", size: "2.4 MB", modified: "Today, 3:45 PM", icon: FileText },
  { name: "Team_Photo_2026.jpg", type: "Image", size: "4.8 MB", modified: "Today, 2:30 PM", icon: Image },
  { name: "Demo_Video.mp4", type: "Video", size: "156 MB", modified: "Yesterday, 5:00 PM", icon: Video },
  { name: "Budget_2026.xlsx", type: "Spreadsheet", size: "1.2 MB", modified: "Jun 24, 2026", icon: FileText },
  { name: "Presentation_Final.pptx", type: "Presentation", size: "8.5 MB", modified: "Jun 23, 2026", icon: FileText },
  { name: "Notes_Meeting.md", type: "Markdown", size: "0.02 MB", modified: "Jun 22, 2026", icon: File },
]

export default function FileManagerPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">File Manager</h1>
        <Button>
          <Download className="mr-1.5" /> Upload Files
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Storage Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">30 GB of 50 GB used</span>
                <span className="font-medium">60%</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-muted">
                <div className="h-full w-[60%] rounded-full bg-primary" />
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-2xl font-semibold">20 GB</p>
              <p className="text-xs text-muted-foreground">Free Space</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {folders.map((folder) => (
          <Card key={folder.name} className="cursor-pointer hover:ring-1 hover:ring-primary/30">
            <CardContent className="flex items-start gap-3 py-4">
              <div className="rounded-lg bg-primary/10 p-2">
                <Folder className="size-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate">{folder.name}</p>
                <p className="text-xs text-muted-foreground">
                  {folder.files} files &bull; {folder.size}
                </p>
                <p className="text-xs text-muted-foreground">Modified {folder.modified}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Files</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Modified</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentFiles.map((file) => (
                <TableRow key={file.name}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <file.icon className="size-4 text-muted-foreground" />
                      <span className="text-sm">{file.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">
                      {file.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{file.size}</TableCell>
                  <TableCell className="text-muted-foreground">{file.modified}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon-xs">
                      <MoreHorizontal className="size-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
