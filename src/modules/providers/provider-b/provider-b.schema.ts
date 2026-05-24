import { z } from "zod";

export const ProviderBSchema = z.object({
  response: z.object({
    plate: z.string(),
    debts: z.object({
      debt: z.array(
        z.object({
          category: z.string(),
          value: z.number(),
          expiration: z.string()
        })
      )
    })
  })
});

export type ProviderBResponse = z.infer<typeof ProviderBSchema>;