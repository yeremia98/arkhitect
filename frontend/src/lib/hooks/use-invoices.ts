import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from "@/lib/services/api-client"

export interface Invoice {
  id: string
  number: string
  customer: string
  amount: number
  status: "paid" | "pending" | "overdue" | "cancelled"
  dueDate: string
  createdAt: string
}

export const invoiceKeys = {
  all: ["invoices"] as const,
  list: (filters?: Record<string, string>) => [...invoiceKeys.all, "list", filters] as const,
  detail: (id: string) => [...invoiceKeys.all, "detail", id] as const,
}

export function useInvoices(filters?: Record<string, string>) {
  return useQuery({
    queryKey: invoiceKeys.list(filters),
    queryFn: () => api.get<Invoice[]>("/invoices"),
    placeholderData: [
      { id: "INV-001", number: "INV-2026-0042", customer: "PT Konstruksi Maju", amount: 125000000, status: "paid", dueDate: "2026-06-15", createdAt: "2026-06-01" },
      { id: "INV-002", number: "INV-2026-0043", customer: "CV Bangun Negeri", amount: 87500000, status: "pending", dueDate: "2026-07-20", createdAt: "2026-06-10" },
      { id: "INV-003", number: "INV-2026-0044", customer: "PT Alat Berat Tbk", amount: 250000000, status: "overdue", dueDate: "2026-05-30", createdAt: "2026-05-15" },
      { id: "INV-004", number: "INV-2026-0045", customer: "UD Sinar Jaya", amount: 45000000, status: "pending", dueDate: "2026-08-01", createdAt: "2026-07-01" },
    ] as Invoice[],
  })
}

export function useInvoice(id: string) {
  return useQuery({
    queryKey: invoiceKeys.detail(id),
    queryFn: () => api.get<Invoice>(`/invoices/${id}`),
    enabled: !!id,
  })
}

export function useUpdateInvoiceStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Invoice["status"] }) =>
      api.patch<Invoice>(`/invoices/${id}`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: invoiceKeys.all })
    },
  })
}
