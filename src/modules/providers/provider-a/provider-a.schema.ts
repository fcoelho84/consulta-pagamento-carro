import { z } from "zod";

export const ProviderASchema = z.object({
  vehicle: z.string(),
  debts: z.array(
    z.object({
      type: z.string(),
      amount: z.number(),
      due_date: z.string()
    })
  )
})


export type ProviderAResponse = z.infer<typeof ProviderASchema>
