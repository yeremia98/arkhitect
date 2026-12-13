import { describe, it, expect } from "vitest"
import {
  createUserSchema,
  updateUserSchema,
  createRoleSchema,
  updateRoleSchema,
} from "@/lib/api/schemas"

// ─── createUserSchema ─────────────────────────────────────────────

describe("createUserSchema", () => {
  const valid = {
    role_id: 1,
    email: "user@example.com",
    password: "secret1234",
    pin: "123456",
    name: "John Doe",
    phone: "081234567890",
    is_active: "Y" as const,
  }

  it("accepts valid input", () => {
    const result = createUserSchema.safeParse(valid)
    expect(result.success).toBe(true)
  })

  it("requires name", () => {
    const result = createUserSchema.safeParse({ ...valid, name: "" })
    expect(result.success).toBe(false)
  })

  it("requires valid email format", () => {
    const result = createUserSchema.safeParse({ ...valid, email: "not-an-email" })
    expect(result.success).toBe(false)
  })

  it("requires password >= 8 characters", () => {
    const result = createUserSchema.safeParse({ ...valid, password: "short" })
    expect(result.success).toBe(false)
  })

  it("requires pin to be exactly 6 digits", () => {
    expect(createUserSchema.safeParse({ ...valid, pin: "12345" }).success).toBe(false)
    expect(createUserSchema.safeParse({ ...valid, pin: "1234567" }).success).toBe(false)
    expect(createUserSchema.safeParse({ ...valid, pin: "abcdef" }).success).toBe(false)
    expect(createUserSchema.safeParse({ ...valid, pin: "123456" }).success).toBe(true)
  })

  it("requires role_id >= 1", () => {
    expect(createUserSchema.safeParse({ ...valid, role_id: 0 }).success).toBe(false)
    expect(createUserSchema.safeParse({ ...valid, role_id: -1 }).success).toBe(false)
    expect(createUserSchema.safeParse({ ...valid, role_id: 1 }).success).toBe(true)
  })

  it("allows empty phone", () => {
    const result = createUserSchema.safeParse({ ...valid, phone: "" })
    expect(result.success).toBe(true)
  })

  it("allows missing phone", () => {
    const { phone, ...noPhone } = valid
    const result = createUserSchema.safeParse(noPhone)
    expect(result.success).toBe(true)
  })

  it("enforces is_active enum", () => {
    expect(createUserSchema.safeParse({ ...valid, is_active: "X" }).success).toBe(false)
    expect(createUserSchema.safeParse({ ...valid, is_active: "Y" }).success).toBe(true)
    expect(createUserSchema.safeParse({ ...valid, is_active: "N" }).success).toBe(true)
  })
})

// ─── updateUserSchema ─────────────────────────────────────────────

describe("updateUserSchema", () => {
  it("accepts empty object (all fields optional)", () => {
    const result = updateUserSchema.safeParse({})
    expect(result.success).toBe(true)
  })

  it("validates email format when provided", () => {
    const result = updateUserSchema.safeParse({ email: "bad" })
    expect(result.success).toBe(false)
  })

  it("validates name min length when provided", () => {
    const result = updateUserSchema.safeParse({ name: "" })
    expect(result.success).toBe(false)
  })

  it("validates role_id min when provided", () => {
    expect(updateUserSchema.safeParse({ role_id: 0 }).success).toBe(false)
    expect(updateUserSchema.safeParse({ role_id: 1 }).success).toBe(true)
  })
})

// ─── createRoleSchema ─────────────────────────────────────────────

describe("createRoleSchema", () => {
  const valid = {
    name: "Editor",
    description: "Can edit content",
    is_active: "Y" as const,
  }

  it("accepts valid input", () => {
    const result = createRoleSchema.safeParse(valid)
    expect(result.success).toBe(true)
  })

  it("requires name", () => {
    const result = createRoleSchema.safeParse({ ...valid, name: "" })
    expect(result.success).toBe(false)
  })

  it("allows empty description", () => {
    const result = createRoleSchema.safeParse({ ...valid, description: "" })
    expect(result.success).toBe(true)
  })

  it("allows missing description", () => {
    const { description, ...noDesc } = valid
    const result = createRoleSchema.safeParse(noDesc)
    expect(result.success).toBe(true)
  })

  it("enforces is_active enum", () => {
    expect(createRoleSchema.safeParse({ ...valid, is_active: "M" }).success).toBe(false)
  })
})

// ─── updateRoleSchema ─────────────────────────────────────────────

describe("updateRoleSchema", () => {
  it("accepts empty object", () => {
    const result = updateRoleSchema.safeParse({})
    expect(result.success).toBe(true)
  })

  it("validates name min length when provided", () => {
    expect(updateRoleSchema.safeParse({ name: "" }).success).toBe(false)
    expect(updateRoleSchema.safeParse({ name: "A" }).success).toBe(true)
  })
})
