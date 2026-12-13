export interface Role {
  id: number
  name: string
  description: string | null
  is_active: "Y" | "N"
  created_at: string
  updated_at: string | null
  _count?: { users: number }
}

export interface CreateRoleInput {
  name: string
  description?: string
  is_active?: "Y" | "N"
}

export interface UpdateRoleInput {
  name?: string
  description?: string
  is_active?: "Y" | "N"
}
