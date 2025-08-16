import { UserRole } from ".";

// Data Transfer Object (DTO)
// This defines what data we expect when someone registers

// export interface CreateUserDto {
//     email: string
//     paswword: string
//     firstName: string
//     lastName: 'string'
//     role? : UserRole
// }

// export interface LoginDto {
//     email: string
//     password: string
// }

// export interface UpdateUserDto {
//     email?: string
//     paswword?: string
//     firstName?: string
//     lastName?: string
//  // they are all optional since the user might want to update some info   
// }

// export interface UserResponseDto {
//     id: string
//     email: string
//     paswword: string
//     firstName: string
//     lastName: string
//     role?: UserRole
//     createdAt: Date;
//     updatedAt: Date;
//     orders?: OrderResponseDto[]
// }

export interface JWTPayload {
    userId: number;
    email: string;
    role: UserRole;
    iat?: number; // Issued at (timestamp)
    exp?: number; // Expires at (timestamp)
}

export interface OrderResponseDto {
    id: string;
    status: string;
    totalAmount: number;
    shippingAddress: string;
    createdAt: Date;
    updatedAt: Date;
}

