import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany
} from "typeorm";
import { Category } from "./category.entity";
import { CartItem } from "./cartItem.entity";
import { OrderItem } from "./orderItem.entity";

@Entity()
export class Product {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    name: string;

    @Column('decimal')
    price: number;

    @Column('text')
    description: string;

    @Column({nullable: true}) //nullable means it can be empty
    image: string

    @Column({ default: true })
    isActive: true //isActive is to soft-delete a product without removing the product entirely from the db
    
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
    
    @ManyToOne(()=> Category, category => category.product)
    category: Category

     // One product can appear in many cart items
    @OneToMany(() => CartItem, cartItem => cartItem.product)
    cartItems: CartItem[];

   // One product can appear in many order items
    @OneToMany(() => OrderItem, orderItem => orderItem.product)
    orderItems: OrderItem[];
}