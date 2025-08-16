import {
    Entity,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
    OneToOne,
    JoinColumn,
    OneToMany
} from "typeorm";
import { User } from "./user.entity";
import { CartItem } from "./cartItem.entity";



@Entity()
export class Cart {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    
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
    updateAt!: Date

//  one cart can have one user and vice versa
    @OneToOne(() => User)
    @JoinColumn()
    user: User;

  // One cart can have many items
   @OneToMany(() => CartItem, cartItem => cartItem.cart, { cascade: true })
   items: CartItem[];
    

}