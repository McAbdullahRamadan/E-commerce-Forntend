import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  cartItems:any[]=[]

  constructor(private cartService:CartService){}

  ngOnInit(){

    this.cartItems=this.cartService.getCart()

  }

  removeItem(id:number){

    this.cartService.removeItem(id)

    this.cartItems=this.cartService.getCart()

  }

  getTotal(){

    return this.cartItems.reduce(
      (sum,item)=>sum+(item.price*item.quantity),0)

  }

  updateCart(){}

}
