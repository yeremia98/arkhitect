"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Plus, Pencil, Trash2, Users, Loader2, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Form, FormField, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useConfirm } from "@/components/ui/confirm-dialog"
import { useToast } from "@/contexts/toast-context"
import { CardGridPageSkeleton } from "@/components/ui/skeletons"
import { cn } from "@/lib/utils"
import { useQueryClient } from "@tanstack/react-query"
import {
  useRolesControllerFindAll,
  useRolesControllerCreate,
  useRolesControllerUpdate,
  useRolesControllerRemove,
  getRolesControllerFindAllQueryKey,
  getUsersControllerFindAllQueryKey,
} from "@/lib/api/generated/endpoints"
import type { RoleWithCountResponseDto } from "@/lib/api/generated/model"
import { createRoleSchema, updateRoleSchema, type CreateRoleFormData, type UpdateRoleFormData } from "@/lib/api/schemas"

const ACCENT_COLORS = [
  { name: "Biru", value: "blue", class: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800/30" },
  { name: "Hijau", value: "green", class: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30" },
  { name: "Ungu", value: "purple", class: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800/30" },
  { name: "Oranye", value: "orange", class: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800/30" },
  { name: "Merah", value: "red", class: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/30" },
]

function getAccent(index: number) {
  return ACCENT_COLORS[index % ACCENT_COLORS.length]
}

export default function RoleManagementPage() {
  const queryClient = useQueryClient()
  const { data: rolesResponse, isLoading } = useRolesControllerFindAll()
  const createRole = useRolesControllerCreate({
    mutation: {
      onSuccess: () =>  {
        queryClient.invalidateQueries({ queryKey: getRolesControllerFindAllQueryKey() })
        queryClient.invalidateQueries({ queryKey: getUsersControllerFindAllQueryKey() })
      }
        
    },
  })
  const updateRole = useRolesControllerUpdate({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getUsersControllerFindAllQueryKey() })
        queryClient.invalidateQueries({ queryKey: getRolesControllerFindAllQueryKey() })
      },
    },
  })
  const deleteRole = useRolesControllerRemove({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getRolesControllerFindAllQueryKey() })
        queryClient.invalidateQueries({ queryKey: getUsersControllerFindAllQueryKey() })
      },
    },
  })
  const { confirm } = useConfirm()
  const { toast } = useToast()

  const roles = rolesResponse?.status === 200 ? rolesResponse.data ?? [] : []

  const [createOpen, setCreateOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [editingRole, setEditingRole] = useState<RoleWithCountResponseDto | null>(null)

  const createForm = useForm<CreateRoleFormData>({
    resolver: zodResolver(createRoleSchema),
    defaultValues: { name: "", description: "", is_active: "Y" },
  })

  const editForm = useForm<UpdateRoleFormData>({
    resolver: zodResolver(updateRoleSchema),
  })

  async function handleCreate(data: CreateRoleFormData) {
    try {
      await createRole.mutateAsync({ data: { ...data, description: data.description || undefined } })
      setCreateOpen(false)
      createForm.reset()
      toast({ type: "success", title: "Role dibuat", description: `Role "${data.name}" berhasil ditambahkan.` })
    } catch (err: unknown) {
      toast({ type: "error", title: "Gagal membuat role", description: err instanceof Error ? err.message : "Terjadi kesalahan" })
    }
  }

  function openEdit(role: RoleWithCountResponseDto) {
    setEditingRole(role)
    editForm.reset({
      name: role.name,
      description: role.description || "",
      is_active: role.is_active,
    })
    setEditOpen(true)
  }

  async function handleUpdate(data: UpdateRoleFormData) {
    if (!editingRole) return
    try {
      await updateRole.mutateAsync({
        pathParams: { id: editingRole.id },
        data: { ...data, description: data.description || undefined },
      })
      setEditOpen(false)
      setEditingRole(null)
      toast({ type: "success", title: "Role diperbarui", description: "Perubahan berhasil disimpan." })
    } catch (err: unknown) {
      toast({ type: "error", title: "Gagal update role", description: err instanceof Error ? err.message : "Terjadi kesalahan" })
    }
  }

  async function handleDelete(role: RoleWithCountResponseDto) {
    const ok = await confirm({
      title: "Hapus Role",
      description: `Yakin ingin menghapus "${role.name}"? ${role._count?.users ?? 0} user akan kehilangan role ini.`,
      variant: "danger",
      confirmLabel: "Hapus",
    })
    if (!ok) return
    try {
      await deleteRole.mutateAsync({ pathParams: { id: role.id } })
      toast({ type: "success", title: "Role dihapus", description: `"${role.name}" telah dihapus.` })
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan"
      toast({ type: "error", title: "Gagal menghapus", description: msg })
    }
  }

  if (isLoading) {
    return <CardGridPageSkeleton count={6} />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Role Management</h1>
          <p className="text-sm text-muted-foreground mt-1">Kelola role dan hak akses user.</p>
        </div>
        <Button onClick={() => { createForm.reset(); setCreateOpen(true) }}>
          <Plus className="mr-1.5 size-4" /> Tambah Role
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roles.map((role, index) => {
          const accent = getAccent(index)
          return (
            <div key={role.id} className={cn("relative rounded-xl border bg-card p-5 transition-all hover:shadow-md group", role.is_active !== "Y" && "opacity-60")}>
              <div className="flex items-start justify-between mb-3">
                <div className={cn("rounded-lg p-2", accent.class)}>
                  <Palette className="size-4" />
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(role)}>
                    <Pencil className="size-3" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-red-500 hover:text-red-600" onClick={() => handleDelete(role)}>
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              </div>
              <h3 className="font-semibold text-sm mb-1">{role.name}</h3>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{role.description || "Tidak ada deskripsi"}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Users className="size-3" /> {role._count?.users ?? 0} user
                </div>
                <Badge className={cn("rounded-full text-[10px]", role.is_active === "Y" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30" : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/30")}>
                  {role.is_active === "Y" ? "Aktif" : "Nonaktif"}
                </Badge>
              </div>
            </div>
          )
        })}
      </div>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Tambah Role Baru</DialogTitle></DialogHeader>
           <Form onSubmit={createForm.handleSubmit(handleCreate)} className="space-y-4 py-4">
              <FormField name="name" error={createForm.formState.errors.name?.message}>
                <FormLabel>Nama Role</FormLabel>
                <FormControl><Input placeholder="contoh: Editor" {...createForm.register("name")} /></FormControl>
                <FormMessage />
              </FormField>
              <FormField name="description" error={createForm.formState.errors.description?.message}>
                <FormLabel>Deskripsi (opsional)</FormLabel>
                <FormControl><Input placeholder="Deskripsi singkat role ini" {...createForm.register("description")} /></FormControl>
                <FormMessage />
              </FormField>
              <FormField name="is_active" error={createForm.formState.errors.is_active?.message}>
                <FormLabel>Status</FormLabel>
                <FormControl>
                  <Select value={createForm.watch("is_active")} onValueChange={(v) => createForm.setValue("is_active", v as "Y" | "N", { shouldValidate: true })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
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
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Batal</Button>
            <Button onClick={createForm.handleSubmit(handleCreate)} disabled={createRole.isPending}>
              {createRole.isPending ? <Loader2 className="mr-1.5 size-4 animate-spin" /> : null} Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Edit Role</DialogTitle></DialogHeader>
           <Form onSubmit={editForm.handleSubmit(handleUpdate)} className="space-y-4 py-4">
              <FormField name="name" error={editForm.formState.errors.name?.message}>
                <FormLabel>Nama Role</FormLabel>
                <FormControl><Input {...editForm.register("name")} /></FormControl>
                <FormMessage />
              </FormField>
              <FormField name="description" error={editForm.formState.errors.description?.message}>
                <FormLabel>Deskripsi</FormLabel>
                <FormControl><Input {...editForm.register("description")} /></FormControl>
                <FormMessage />
              </FormField>
              <FormField name="is_active" error={editForm.formState.errors.is_active?.message}>
                <FormLabel>Status</FormLabel>
                <FormControl>
                  <Select value={editForm.watch("is_active") || "Y"} onValueChange={(v) => editForm.setValue("is_active", v as "Y" | "N", { shouldValidate: true })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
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
            <Button variant="outline" onClick={() => setEditOpen(false)}>Batal</Button>
            <Button onClick={editForm.handleSubmit(handleUpdate)} disabled={updateRole.isPending}>
              {updateRole.isPending ? <Loader2 className="mr-1.5 size-4 animate-spin" /> : null} Simpan Perubahan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
