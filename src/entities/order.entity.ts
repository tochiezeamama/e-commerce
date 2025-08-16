import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    CreateDateColumn,
    UpdateDateColumn
} from "typeorm";
import { User } from "./user.entity";
import { OrderStatus } from "../types";
import { OrderItem } from "./orderItem.entity";

@Entity()
export class Order{
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @ManyToOne(() => User, user => user.order)
    user: User

    @Column({
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.PENDING
    })
    status: OrderStatus

    @Column('decimal')
    totalAmount: number   

    @Column({ type: 'text' })
    shippingAddress: string  
    
    @CreateDateColumn({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP(6)'
        })
    createdAt!: Date
    
    @UpdateDateColumn({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP(6)',
        onUpdate: 'CURRENT_TIMESTAMP',
        })
    updatedAt: Date
    
    // one order can have many items
    @OneToMany(() => OrderItem, item => item.order, { cascade: true })
    items:OrderItem[]
}