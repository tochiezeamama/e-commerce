import { Repository } from "typeorm";
import { User } from "../entities/user.entity";
import { AppDataSource } from "../config/dataSource";
import { UserRole } from "../types";

export class UserRepository {
    public model: Repository<User>;

    constructor() {
        this.model = AppDataSource.getRepository(User)
    }

    async create(data: Partial<User>): Promise<User>{
        const user = this.model.create(data);
        return await this.model.save(user) // await is not really necessary here, just return is fine
    }
     
    async findByEmail(email: string): Promise<User | null>{
        return this.model.findOne({
            where: {email},
        })
    }

    async findAdmins(): Promise<User[]>{
        return await this.model.find({
            where:{role : UserRole.ADMIN}
        })
    }

    async findById(id: string): Promise<User | null>{
        return this.model.findOne({where : {id}})
    }

    async findUserWithOrders(userId: string): Promise<User | null>{
        //use query builder to loaduser with nested relations
        const queryBuilder = this.model
            .createQueryBuilder('user')
            .leftJoinAndSelect('user.orders', 'orders')
            .leftJoinAndSelect('orders.items', 'items')
            .leftJoinAndSelect('items.product', 'product')
            .where('user.id = :id', { id: userId })
        return await queryBuilder.getOne()
    }

    //check if an email addresss is already taken
    async update(id: string, data: Partial<User>): Promise<User | undefined> {
    await this.model.update(id, data);      // Perform update
    return this.model.findOne({ where: { id } }); // Return updated user
    }
    
    async delete(id: string): Promise<void>{
        await this.model.delete(id)
    }

    async findIfEmailExists(email: string): Promise<boolean>{
        const count = await this.model.count({ where: { email } })
        return count < 0
    }

}

export const userRepository = new UserRepository()