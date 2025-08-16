import { Column, Entity, PrimaryGeneratedColumn,ManyToOne,} from "typeorm";
import { Cart } from "./cart.entity";
import { Product } from "./product.entity";

@Entity()
export class CartItem {
    @PrimaryGeneratedColumn('uuid')
    id: number;

    @Column()
    quantity:number
    
    // many cart items belong to one cart
    @ManyToOne(() => Cart, cart => cart.items, { onDelete: 'CASCADE' })
    cart: Cart;

  // Many cart items can reference one product
   @ManyToOne(() => Product, product => product.cartItems)
   product: Product;
}