// Data export utilities — CSV, Excel (HTML table), Print-friendly PDF
// Usage: import { exportToCsv, exportToExcel, exportToPdf } from "@/lib/export"

/** Convert array of objects to CSV string */
function toCsv<T extends Record<string, unknown>>(data: T[], columns: { key: keyof T; label: string }[]): string {
  const header = columns.map((c) => `"${c.label}"`).join(",")
  const rows = data.map((row) =>
    columns.map((c) => {
      const val = row[c.key]
      const str = val == null ? "" : String(val)
      return `"${str.replace(/"/g, '""')}"`
    }).join(",")
  )
  return [header, ...rows].join("\n")
}

/** Download CSV file */
export function exportToCsv<T extends Record<string, unknown>>(
  data: T[],
  columns: { key: keyof T; label: string }[],
  filename = "export.csv"
) {
  const csv = toCsv(data, columns)
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
  downloadBlob(blob, filename)
}

/** Download Excel file (HTML table format — opens natively in Excel) */
export function exportToExcel<T extends Record<string, unknown>>(
  data: T[],
  columns: { key: keyof T; label: string }[],
  filename = "export.xls",
  title = "Export"
) {
  const header = columns.map((c) => `<th style="padding:8px;background:#f3f4f6;font-weight:600;border:1px solid #d1d5db">${c.label}</th>`).join("")
  const rows = data.map((row) =>
    `<tr>${columns.map((c) => {
      const val = row[c.key]
      return `<td style="padding:8px;border:1px solid #d1d5db">${val == null ? "" : String(val)}</td>`
    }).join("")}</tr>`
  ).join("")

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
    <head><meta charset="UTF-8"><title>${title}</title></head>
    <body>
      <table>${header}${rows}</table>
    </body></html>
  `
  const blob = new Blob([html], { type: "application/vnd.ms-excel" })
  downloadBlob(blob, filename)
}

/** Print-friendly PDF (opens browser print dialog) */
export function exportToPdf<T extends Record<string, unknown>>(
  data: T[],
  columns: { key: keyof T; label: string }[],
  title = "Report"
) {
  const header = columns.map((c) => `<th style="padding:8px;background:#f3f4f6;font-weight:600;border:1px solid #d1d5db;text-align:left">${c.label}</th>`).join("")
  const rows = data.map((row) =>
    `<tr>${columns.map((c) => {
      const val = row[c.key]
      return `<td style="padding:8px;border:1px solid #d1d5db">${val == null ? "" : String(val)}</td>`
    }).join("")}</tr>`
  ).join("")

  const win = window.open("", "_blank")
  if (!win) return

  win.document.write(`
    <html>
    <head>
      <title>${title}</title>
      <style>
        @media print { @page { margin: 20mm; } }
        body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; color: #111; }
        h1 { font-size: 20px; margin-bottom: 16px; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th, td { padding: 8px; border: 1px solid #d1d5db; text-align: left; }
        th { background: #f3f4f6; font-weight: 600; }
        tr:nth-child(even) { background: #fafafa; }
      </style>
    </head>
    <body>
      <h1>${title}</h1>
      <table>${header}${rows}</table>
      <p style="margin-top:16px;font-size:11px;color:#6b7280">Generated on ${new Date().toLocaleDateString()}</p>
      <script>window.print()</script>
    </body>
    </html>
  `)
  win.document.close()
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
