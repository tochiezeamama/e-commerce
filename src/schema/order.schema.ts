import { z } from 'zod'

export const orderResponseSchema = z.object({
  id: z.string(),
  status: z.string(),
  totalAmount: z.number(),
  shippingAddress: z.string(),
  createdAt: z.date(),
  updatedAt: z.date()
})

export type orderResponseData = z.infer<typeof orderResponseSchema>