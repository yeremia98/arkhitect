import { z } from "zod"

export const createUserSchema = z.object({
  role_id: z.number().min(1, "Role wajib dipilih"),
  email: z.string().min(1, "Email wajib diisi").email("Format email tidak valid").max(100),
  password: z.string().min(8, "Minimal 8 karakter").max(100),
  pin: z.string().regex(/^\d{6}$/, "PIN harus 6 digit angka"),
  name: z.string().min(1, "Nama wajib diisi").max(100),
  phone: z.string().max(20).optional().or(z.literal("")),
  is_active: z.enum(["Y", "N"]),
})

export const updateUserSchema = z.object({
  role_id: z.number().min(1).optional(),
  email: z.string().email("Format email tidak valid").max(100).optional(),
  name: z.string().min(1).max(100).optional(),
  phone: z.string().max(20).optional().or(z.literal("")),
  is_active: z.enum(["Y", "N"]).optional(),
})

export const createRoleSchema = z.object({
  name: z.string().min(1, "Nama role wajib diisi").max(50),
  description: z.string().max(255).optional().or(z.literal("")),
  is_active: z.enum(["Y", "N"]),
})

export const updateRoleSchema = z.object({
  name: z.string().min(1).max(50).optional(),
  description: z.string().max(255).optional().or(z.literal("")),
  is_active: z.enum(["Y", "N"]).optional(),
})

export type CreateUserFormData = z.infer<typeof createUserSchema>
export type UpdateUserFormData = z.infer<typeof updateUserSchema>
export type CreateRoleFormData = z.infer<typeof createRoleSchema>
export type UpdateRoleFormData = z.infer<typeof updateRoleSchema>
