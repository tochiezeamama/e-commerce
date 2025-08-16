import { Entity, Column, PrimaryGeneratedColumn, ManyToMany, ManyToOne } from "typeorm";
import { Order } from "./order.entity";
import { Product } from "./product.entity";

@Entity()
export class OrderItem {
    @PrimaryGeneratedColumn('uuid')
    id: string;


   // Many order items belong to one order
    @ManyToOne(() => Order, order => order.items)
    order: Order
    
     // Many order items can reference one product
    @ManyToOne(() => Product)
    product: Product

    @Column()
    quantity: number
    
  // Price at the time of order (products prices might change later)
   @Column('decimal')
   priceAtTime: number;
}