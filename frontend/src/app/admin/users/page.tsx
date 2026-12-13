"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Pencil, Trash2, Mail, Shield, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormField,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DataTable, {
  type Column,
  type FilterConfig,
} from "@/components/ui/data-table";
import { useConfirm } from "@/components/ui/confirm-dialog";
import { useToast } from "@/contexts/toast-context";
import { TablePageSkeleton } from "@/components/ui/skeletons";
import { cn } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import {
  useUsersControllerFindAll,
  useUsersControllerCreate,
  useUsersControllerUpdate,
  useUsersControllerRemove,
  getUsersControllerFindAllQueryKey,
  getRolesControllerFindAllQueryKey,
} from "@/lib/api/generated/endpoints";
import { useRolesControllerFindAll } from "@/lib/api/generated/endpoints";
import type { UserListResponseDto } from "@/lib/api/generated/model";
import {
  createUserSchema,
  updateUserSchema,
  type CreateUserFormData,
  type UpdateUserFormData,
} from "@/lib/api/schemas";

export default function UserManagementPage() {
  const queryClient = useQueryClient();
  const { data: usersResponse, isLoading } = useUsersControllerFindAll();
  const { data: rolesResponse } = useRolesControllerFindAll();
  const createUser = useUsersControllerCreate({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getUsersControllerFindAllQueryKey(),
        });
        queryClient.invalidateQueries({
          queryKey: getRolesControllerFindAllQueryKey(),
        });
      },
    },
  });
  const updateUser = useUsersControllerUpdate({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getUsersControllerFindAllQueryKey(),
        });
        queryClient.invalidateQueries({
          queryKey: getRolesControllerFindAllQueryKey(),
        });
      },
    },
  });
  const deleteUser = useUsersControllerRemove({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getUsersControllerFindAllQueryKey(),
        });
        queryClient.invalidateQueries({
          queryKey: getRolesControllerFindAllQueryKey(),
        });
      },
    },
  });
  const { confirm } = useConfirm();
  const { toast } = useToast();

  const users = usersResponse?.status === 200 ? (usersResponse.data ?? []) : [];
  const roles = rolesResponse?.status === 200 ? (rolesResponse.data ?? []) : [];

  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserListResponseDto | null>(
    null,
  );

  const createForm = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      role_id: 0,
      email: "",
      password: "",
      pin: "",
      name: "",
      phone: "",
      is_active: "Y",
    },
  });

  const editForm = useForm<UpdateUserFormData>({
    resolver: zodResolver(updateUserSchema),
  });

  async function handleCreate(data: CreateUserFormData) {
    try {
      await createUser.mutateAsync({
        data: { ...data, phone: data.phone || undefined },
      });
      setCreateOpen(false);
      createForm.reset();
      toast({
        type: "success",
        title: "User dibuat",
        description: `${data.name} berhasil ditambahkan.`,
      });
    } catch (err: unknown) {
      toast({
        type: "error",
        title: "Gagal membuat user",
        description: err instanceof Error ? err.message : "Terjadi kesalahan",
      });
    }
  }

  function openEdit(user: UserListResponseDto) {
    setEditingUser(user);
    editForm.reset({
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      role_id: user.role.id,
      is_active: user.is_active,
    });
    setEditOpen(true);
  }

  async function handleUpdate(data: UpdateUserFormData) {
    if (!editingUser) return;
    try {
      await updateUser.mutateAsync({
        pathParams: { id: editingUser.id },
        data: { ...data, phone: data.phone || undefined },
      });
      setEditOpen(false);
      setEditingUser(null);
      toast({
        type: "success",
        title: "User diperbarui",
        description: "Perubahan berhasil disimpan.",
      });
    } catch (err: unknown) {
      toast({
        type: "error",
        title: "Gagal update user",
        description: err instanceof Error ? err.message : "Terjadi kesalahan",
      });
    }
  }

  async function handleDelete(user: UserListResponseDto) {
    const ok = await confirm({
      title: "Hapus User",
      description: `Yakin ingin menghapus ${user.name}? Tindakan ini tidak dapat dibatalkan.`,
      variant: "danger",
      confirmLabel: "Hapus",
    });
    if (!ok) return;
    try {
      await deleteUser.mutateAsync({ pathParams: { id: user.id } });
      toast({
        type: "success",
        title: "User dihapus",
        description: `${user.name} telah dihapus.`,
      });
    } catch (err: unknown) {
      toast({
        type: "error",
        title: "Gagal menghapus",
        description: err instanceof Error ? err.message : "Terjadi kesalahan",
      });
    }
  }

  async function handleToggleStatus(user: UserListResponseDto) {
    const newStatus = user.is_active === "Y" ? "N" : "Y";
    try {
      await updateUser.mutateAsync({
        pathParams: { id: user.id },
        data: { is_active: newStatus },
      });
      toast({
        type: "info",
        title: newStatus === "Y" ? "User diaktifkan" : "User dinonaktifkan",
        description: `${user.name} sekarang ${newStatus === "Y" ? "aktif" : "nonaktif"}.`,
      });
    } catch (err: unknown) {
      toast({
        type: "error",
        title: "Gagal mengubah status",
        description: err instanceof Error ? err.message : "Terjadi kesalahan",
      });
    }
  }

  const columns: Column<UserListResponseDto>[] = [
    {
      key: "name",
      header: "Nama",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-medium">
            {row.name.charAt(0)}
            {row.name.split(" ")[1]?.charAt(0)}
          </div>
          <span className="text-sm font-medium">{row.name}</span>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Mail className="size-3" /> {row.email}
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1.5 text-xs">
          <Shield className="size-3 text-primary" />
          {row.role.name}
        </div>
      ),
    },
    {
      key: "is_active",
      header: "Status",
      sortable: true,
      render: (row) => (
        <Badge
          className={cn(
            "rounded-full text-[10px]",
            row.is_active === "Y"
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30"
              : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/30",
          )}
        >
          {row.is_active === "Y" ? "Aktif" : "Nonaktif"}
        </Badge>
      ),
    },
    {
      key: "created_at",
      header: "Dibuat",
      sortable: true,
      render: (row) =>
        new Date(row.created_at).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
    },
    {
      key: "actions",
      header: "Aksi",
      align: "right",
      render: (row) => (
        <div className="flex items-center justify-end gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => openEdit(row)}
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
          >
            <Pencil className="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleToggleStatus(row)}
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
          >
            <Shield className="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleDelete(row)}
            className="h-7 w-7 text-muted-foreground hover:text-red-500 dark:hover:text-red-400"
          >
            <Trash2 className="size-3" />
          </Button>
        </div>
      ),
    },
  ];

  const filters: FilterConfig[] = [
    {
      key: "is_active",
      label: "Status",
      type: "select",
      options: [
        { label: "Aktif", value: "Y" },
        { label: "Nonaktif", value: "N" },
      ],
      placeholder: "Semua Status",
    },
  ];

  if (isLoading) {
    return <TablePageSkeleton rowCount={8} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            User Management
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Kelola user, role, dan permission.
          </p>
        </div>
        <Button
          onClick={() => {
            createForm.reset();
            setCreateOpen(true);
          }}
        >
          <Plus className="mr-1.5 size-4" /> Tambah User
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={users}
        searchable
        searchPlaceholder="Cari nama atau email..."
        searchKeys={["name", "email"]}
        filters={filters}
        idKey="id"
        pageSize={10}
        exportFilename="users"
        loading={isLoading}
        emptyMessage="Tidak ada user ditemukan."
      />

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Tambah User Baru</DialogTitle>
          </DialogHeader>
          <Form
            onSubmit={createForm.handleSubmit(handleCreate)}
            className="space-y-4 py-4"
          >
            <FormField
              name="name"
              error={createForm.formState.errors.name?.message}
            >
              <FormLabel>Nama Lengkap</FormLabel>
              <FormControl>
                <Input
                  placeholder="John Doe"
                  {...createForm.register("name")}
                />
              </FormControl>
              <FormMessage />
            </FormField>
            <FormField
              name="email"
              error={createForm.formState.errors.email?.message}
            >
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  {...createForm.register("email")}
                />
              </FormControl>
              <FormMessage />
            </FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField
                name="password"
                error={createForm.formState.errors.password?.message}
              >
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Min 8 karakter"
                    {...createForm.register("password")}
                  />
                </FormControl>
                <FormMessage />
              </FormField>
              <FormField
                name="pin"
                error={createForm.formState.errors.pin?.message}
              >
                <FormLabel>PIN</FormLabel>
                <FormControl>
                  <Input
                    placeholder="6 digit"
                    maxLength={6}
                    {...createForm.register("pin")}
                  />
                </FormControl>
                <FormMessage />
              </FormField>
            </div>
            <FormField
              name="phone"
              error={createForm.formState.errors.phone?.message}
            >
              <FormLabel>Telepon (opsional)</FormLabel>
              <FormControl>
                <Input
                  placeholder="081234567890"
                  {...createForm.register("phone")}
                />
              </FormControl>
              <FormMessage />
            </FormField>
            <FormField
              name="role_id"
              error={createForm.formState.errors.role_id?.message}
            >
              <FormLabel>Role</FormLabel>
              <FormControl>
                <Select
                  value={
                    createForm.watch("role_id")
                      ? String(createForm.watch("role_id"))
                      : ""
                  }
                  onValueChange={(v) =>
                    createForm.setValue("role_id", Number(v), {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih role">
                      {
                        roles.find(
                          (r) =>
                            String(r.id) ===
                            String(createForm.watch("role_id")),
                        )?.name
                      }
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((r) => (
                      <SelectItem key={r.id} value={String(r.id)}>
                        {r.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormField>
          </Form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={createForm.handleSubmit(handleCreate)}
              disabled={createUser.isPending}
            >
              {createUser.isPending ? (
                <Loader2 className="mr-1.5 size-4 animate-spin" />
              ) : null}{" "}
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>
          <Form
            onSubmit={editForm.handleSubmit(handleUpdate)}
            className="space-y-4 py-4"
          >
            <FormField
              name="name"
              error={editForm.formState.errors.name?.message}
            >
              <FormLabel>Nama</FormLabel>
              <FormControl>
                <Input {...editForm.register("name")} />
              </FormControl>
              <FormMessage />
            </FormField>
            <FormField
              name="email"
              error={editForm.formState.errors.email?.message}
            >
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...editForm.register("email")} />
              </FormControl>
              <FormMessage />
            </FormField>
            <FormField
              name="phone"
              error={editForm.formState.errors.phone?.message}
            >
              <FormLabel>Telepon</FormLabel>
              <FormControl>
                <Input {...editForm.register("phone")} />
              </FormControl>
              <FormMessage />
            </FormField>
            <FormField
              name="role_id"
              error={editForm.formState.errors.role_id?.message}
            >
              <FormLabel>Role</FormLabel>
              <FormControl>
                <Select
                  value={
                    editForm.watch("role_id")
                      ? String(editForm.watch("role_id"))
                      : ""
                  }
                  onValueChange={(v) =>
                    editForm.setValue("role_id", Number(v), {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih role">
                      {roles.find(
                        (r) =>
                          String(r.id) === String(editForm.watch("role_id")),
                      )?.name || editingUser?.role?.name}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((r) => (
                      <SelectItem key={r.id} value={String(r.id)}>
                        {r.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormField>
            <FormField
              name="is_active"
              error={editForm.formState.errors.is_active?.message}
            >
              <FormLabel>Status</FormLabel>
              <FormControl>
                <Select
                  value={editForm.watch("is_active") || "Y"}
                  onValueChange={(v) =>
                    editForm.setValue("is_active", v as "Y" | "N", {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Y">Aktif</SelectItem>
                    <SelectItem value="N">Nonaktif</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormField>
          </Form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={editForm.handleSubmit(handleUpdate)}
              disabled={updateUser.isPending}
            >
              {updateUser.isPending ? (
                <Loader2 className="mr-1.5 size-4 animate-spin" />
              ) : null}{" "}
              Simpan Perubahan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
