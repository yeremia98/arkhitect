import type { UseFormSetError, FieldValues, Path } from "react-hook-form"

/**
 * Maps NestJS ValidationPipe errors to react-hook-form field errors.
 * NestJS returns: { message: string[], error: "Bad Request", statusCode: 400 }
 * where message is an array like ["email must be an email", "name should not be empty"]
 */
export function handleNestFormError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fieldMap?: Record<string, Path<T>>
) {
  if (
    error &&
    typeof error === "object" &&
    "errors" in error &&
    error.errors &&
    typeof error.errors === "object"
  ) {
    const apiError = error as { errors: Record<string, string[]> }
    const map = fieldMap || ({} as Record<string, Path<T>>)

    Object.entries(apiError.errors).forEach(([field, messages]) => {
      const targetField = (map[field] || field) as Path<T>
      setError(targetField, {
        type: "server",
        message: Array.isArray(messages) ? messages.join(". ") : String(messages),
      })
    })
    return true
  }

  return false
}

/**
 * Extracts data from Orval response wrapper.
 * Orval responses have shape: { data: T, status: number, headers: Headers }
 * For union types (200 | 401 | 403), we narrow to 200 via status check.
 */
export function extractData<T>(response: { data: T; status: number } | null | undefined): T | undefined {
  if (!response) return undefined
  if (response.status === 200 && response.data !== undefined) {
    return response.data
  }
  return undefined
}
