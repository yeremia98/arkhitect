"use client";

import { Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Tipe data ID disesuaikan dengan serializer BigInt dari backend (number / string)
export interface ProjectCategory {
  id: number | string;
  code: string;
  name: string;
  description?: string | null;
  status: "Y" | "N";
  sort_order: number;
}

interface ColumnProps {
  onEdit: (category: ProjectCategory) => void;
  onDelete: (category: ProjectCategory) => void;
}

export const getColumns = ({
  onEdit,
  onDelete,
}: ColumnProps): Column<ProjectCategory>[] => [
  {
    key: "code",
    header: "Kode",
    sortable: true,
    render: (row) => (
      <span className="font-mono text-xs font-semibold">{row.code}</span>
    ),
  },
  {
    key: "name",
    header: "Nama Kategori",
    sortable: true,
    render: (row) => <span className="text-sm font-medium">{row.name}</span>,
  },
  {
    key: "description",
    header: "Deskripsi",
    render: (row) => (
      <span className="text-xs text-muted-foreground">
        {row.description || "-"}
      </span>
    ),
  },
  {
    key: "sort_order",
    header: "Urutan",
    sortable: true,
    align: "center",
    render: (row) => row.sort_order,
  },
  {
    key: "status",
    header: "Status",
    sortable: true,
    render: (row) => (
      <Badge
        className={cn(
          "rounded-full text-[10px]",
          row.status === "Y"
            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30"
            : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/30"
        )}
      >
        {row.status === "Y" ? "Aktif" : "Nonaktif"}
      </Badge>
    ),
  },
  {
    key: "actions",
    header: "Aksi",
    align: "right",
    render: (row) => (
      <div className="flex items-center justify-end gap-0.5">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(row);
          }}
          className="h-7 w-7 text-muted-foreground hover:text-foreground"
          title="Edit"
        >
          <Pencil className="size-3" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(row);
          }}
          className="h-7 w-7 text-muted-foreground hover:text-red-500 dark:hover:text-red-400"
          title="Hapus"
        >
          <Trash2 className="size-3" />
        </Button>
      </div>
    ),
  },
];