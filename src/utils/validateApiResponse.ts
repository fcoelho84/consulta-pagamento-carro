import { ZodSchema } from "zod"

export async function validateApiResponse<T>(
  response: Response,
  schema: ZodSchema<T>
): Promise<T> {
  const data = await response.json()
  const result = schema.safeParse(data)

  if (!result.success) {
    throw new Error(
      `API response validation failed: ${JSON.stringify(result.error.format())}`
    )
  }

  return result.data
}