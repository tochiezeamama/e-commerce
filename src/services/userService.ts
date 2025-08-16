import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../entities/user.entity'
import { UserRepository } from '../repositories/user.repository'
import { loginUserData, registerUserData, registerUserSchema, UserResponseData,} from '../schema/user.schema'

export class UserService {
    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository()
    }

    // Register a new user
    async registerUser(userData: registerUserData): Promise<UserResponseData>{
        // check if email already exists
        const existingUser = await this.userRepository.findByEmail(userData.email)
        if (existingUser) {
            throw new Error ('user already exists')
        }
        //hash password before storing
        const hashedPassword = await bcrypt.hash(userData.password, 10)
        //create and save the new user
        const user = await this.userRepository.create({
            ...userData,
            password:hashedPassword
        })
        return this.formatUserResponse(user);
    }

    // Login a user
    async loginUser(loginData: loginUserData): Promise<{ user: UserResponseData, token: string }>{
        //find user by email
        const user = await this.userRepository.findByEmail(loginData.email)
        if (!user) {
            throw new Error ("User does not exist")
        }
        //compare password
        const isPasswordValid = await bcrypt.compare(loginData.password, user.password)
        if (!isPasswordValid) {
            throw new Error ("Invalid password or email")
        }
        //generate jwt token with user info
        const token = jwt.sign({
            userId: user.id,
            role: user.role,
            email: user.email,
        },process.env.JWT_SECRET,
            {expiresIn: "24h"}
        )
        return {
      user: this.formatUserResponse(user),
      token,
    };
    }
     // Fetch user profile with orders
    async getUserProfile(userId: string): Promise<UserResponseData>{
        const user = await this.userRepository.findUserWithOrders(userId)
        if (!user) {
            throw new Error ('User not found')
        }
        return this.formatUserResponse(user)
    }

    // Update user profile, optionally hashing the password
  async updateUserProfile(userId: string, updateData: Partial<registerUserData>): Promise<UserResponseData> {
    // If password is present, hash it
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }

    // Update and retrieve updated user
    const updatedUser = await this.userRepository.update(userId, updateData);
    if (!updatedUser) {
      throw new Error('User not found');
    }

    return this.formatUserResponse(updatedUser);
  }

  // Verify token and return user info
  async verifyToken(token: string): Promise<UserResponseData> {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET ) as any;
      const user = await this.userRepository.findById(decoded.userId);

      if (!user) {
        throw new Error('User not found');
      }

      return this.formatUserResponse(user);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

     // Formats the user object to exclude sensitive information
    private formatUserResponse(user: User): UserResponseData {
       return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      orders: user.order || [],
    };
  }
  
}