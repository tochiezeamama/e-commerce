import { Entity, Column, PrimaryGeneratedColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { UserRole } from "../types";
import { Order } from "./order.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column()
    firstName: string

    @Column()
    lastName: string
    
    @Column({unique:true})
    email: string
    
    @Column()
    password: string
    
    @Column({type:'enum', enum:UserRole, default:UserRole.USER})
    role: UserRole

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
        
    @OneToMany(() => Order, order=>order.user)
    order:Order[]
}