import { z } from 'zod'
import { orderResponseSchema } from './order.schema'
import { UserRole } from '../types'

export const registerUserSchema = z.object({
    email: z.string(),
    password: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    role : z.nativeEnum(UserRole).optional() //this is done when when you use TSenum
})

export const loginUserSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
})

export const updateUserSchema = z.object({
    email: z.string().email().optional(),
    password: z.string().min(6).optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional()
})

// export const UserResponseSchema = z.object({
//      id: string
//         email: string
//         paswword: string
//         firstName: string
//         lastName: string
//         role?: UserRole
//         createdAt: Date;
//         updatedAt: Date;
//         orders?: OrderResponseDto[]
// })



export const userResponseSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  password: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  role: z.nativeEnum(UserRole).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  orders: z.array(orderResponseSchema).optional()
})


// export const OrderResponse = z.object({
//      id: string;
//     status: string;
//     totalAmount: number;
//     shippingAddress: string;
//     createdAt: Date;
//     updatedAt: Date;
// })


export type registerUserData = z.infer<typeof registerUserSchema>
export type loginUserData = z.infer<typeof loginUserSchema>
export type updateUserData = z.infer<typeof updateUserSchema>
export type UserResponseData = z.infer<typeof userResponseSchema>