"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/ui/data-table";
import { useConfirm } from "@/components/ui/confirm-dialog";
import { useToast } from "@/contexts/toast-context";
import { TablePageSkeleton } from "@/components/ui/skeletons";
import { useQueryClient } from "@tanstack/react-query";

import { getColumns, type ProjectCategory } from "./_components/columns";
import {
  CategoryDialog,
  type CategoryFormValues,
} from "./_components/category-dialog";

import {
  useProjectCategoriesControllerFindAll,
  useProjectCategoriesControllerCreate,
  useProjectCategoriesControllerUpdate,
  useProjectCategoriesControllerRemove,
  getProjectCategoriesControllerFindAllQueryKey,
} from "@/lib/api/generated/endpoints";

export default function ProjectCategoriesPage() {
  const queryClient = useQueryClient();
  const { confirm } = useConfirm();
  const { toast } = useToast();

  const { data: categoriesResponse, isLoading } =
    useProjectCategoriesControllerFindAll();

  const createCategory = useProjectCategoriesControllerCreate({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getProjectCategoriesControllerFindAllQueryKey(),
        });
      },
    },
  });

  const updateCategory = useProjectCategoriesControllerUpdate({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getProjectCategoriesControllerFindAllQueryKey(),
        });
      },
    },
  });

  const deleteCategory = useProjectCategoriesControllerRemove({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getProjectCategoriesControllerFindAllQueryKey(),
        });
      },
    },
  });

  const categories =
    categoriesResponse?.status === 200
      ? ((categoriesResponse.data ?? []) as unknown as ProjectCategory[])
      : [];

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<ProjectCategory | null>(null);

  function handleOpenCreate() {
    setEditingCategory(null);
    setDialogOpen(true);
  }

  function handleOpenEdit(category: ProjectCategory) {
    setEditingCategory(category);
    setDialogOpen(true);
  }

  async function handleSubmitForm(formData: CategoryFormValues) {
    try {
      if (editingCategory) {
        // Casting id ke Number/String sesuai tipe pathParams Orval
        await updateCategory.mutateAsync({
          pathParams: { id: Number(editingCategory.id) as any },
          data: formData as any,
        });
        toast({
          type: "success",
          title: "Kategori diperbarui",
          description: "Perubahan berhasil disimpan.",
        });
      } else {
        await createCategory.mutateAsync({
          data: formData as any,
        });
        toast({
          type: "success",
          title: "Kategori dibuat",
          description: `${formData.name} berhasil ditambahkan.`,
        });
      }
      setDialogOpen(false);
      setEditingCategory(null);
    } catch (err: unknown) {
      toast({
        type: "error",
        title: editingCategory ? "Gagal update" : "Gagal membuat",
        description: err instanceof Error ? err.message : "Terjadi kesalahan",
      });
    }
  }

  async function handleDelete(category: ProjectCategory) {
    const ok = await confirm({
      title: "Hapus Kategori",
      description: `Yakin ingin menghapus ${category.name}? Tindakan ini tidak dapat dibatalkan.`,
      variant: "danger",
      confirmLabel: "Hapus",
    });
    if (!ok) return;

    try {
      await deleteCategory.mutateAsync({
        pathParams: { id: Number(category.id) as any },
      });
      toast({
        type: "success",
        title: "Kategori dihapus",
        description: `${category.name} telah dihapus.`,
      });
    } catch (err: unknown) {
      toast({
        type: "error",
        title: "Gagal menghapus",
        description: err instanceof Error ? err.message : "Terjadi kesalahan",
      });
    }
  }

  const columns = useMemo(
    () =>
      getColumns({
        onEdit: (category) => handleOpenEdit(category),
        onDelete: (category) => handleDelete(category),
      }),
    // eslint-disable-next-deps
    []
  );

  if (isLoading) {
    return <TablePageSkeleton rowCount={8} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Kategori Project
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Kelola data master kategori project.
          </p>
        </div>
        <Button onClick={handleOpenCreate}>
          <Plus className="mr-1.5 size-4" /> Tambah Kategori
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={categories}
        searchable
        searchPlaceholder="Cari kode atau nama..."
        searchKeys={["code", "name"]}
        idKey="id"
        pageSize={10}
        loading={isLoading}
        emptyMessage="Tidak ada data kategori ditemukan."
      />

      <CategoryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleSubmitForm}
        initialData={editingCategory}
        isLoading={createCategory.isPending || updateCategory.isPending}
      />
    </div>
  );
}