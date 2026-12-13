export interface UserRole {
  id: number
  name: string
}

export interface User {
  id: number
  email: string
  name: string
  phone: string | null
  is_active: "Y" | "N"
  last_login: string | null
  role: UserRole
  created_at: string
  updated_at: string | null
}

export interface UserDetail extends User {
  role: UserRole & { description: string | null }
}

export interface CreateUserInput {
  role_id: number
  email: string
  password: string
  pin: string
  name: string
  phone?: string
  is_active?: "Y" | "N"
}

export interface UpdateUserInput {
  role_id?: number
  email?: string
  name?: string
  phone?: string
  is_active?: "Y" | "N"
}
