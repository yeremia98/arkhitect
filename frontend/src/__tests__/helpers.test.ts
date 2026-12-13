import { describe, it, expect } from "vitest"
import { extractData } from "@/lib/api/helpers"

describe("extractData", () => {
  it("returns data when status is 200", () => {
    const response = { data: [{ id: 1 }], status: 200, headers: new Headers() }
    const result = extractData(response)
    expect(result).toEqual([{ id: 1 }])
  })

  it("returns undefined when status is 401", () => {
    const response = { data: undefined as unknown, status: 401, headers: new Headers() }
    const result = extractData(response)
    expect(result).toBeUndefined()
  })

  it("returns undefined when status is 403", () => {
    const response = { data: undefined as unknown, status: 403, headers: new Headers() }
    const result = extractData(response)
    expect(result).toBeUndefined()
  })

  it("returns undefined for null input", () => {
    const result = extractData(null)
    expect(result).toBeUndefined()
  })

  it("returns undefined for undefined input", () => {
    const result = extractData(undefined)
    expect(result).toBeUndefined()
  })

  it("returns empty array when data is empty array with status 200", () => {
    const response = { data: [] as unknown[], status: 200, headers: new Headers() }
    const result = extractData(response)
    expect(result).toEqual([])
  })

  it("preserves data shape", () => {
    const data = { name: "Admin", id: 5 }
    const response = { data, status: 200, headers: new Headers() }
    const result = extractData(response)
    expect(result).toEqual(data)
  })
})
