import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItems:any[]=[]

  addToCart(product:any){

    const existing=this.cartItems.find(x=>x.id===product.id)

    if(existing){
      existing.quantity++
    }else{

      this.cartItems.push({
        ...product,
        quantity:1
      })

    }

  }

  getCart(){

    return this.cartItems

  }

  removeItem(id:number){

    this.cartItems=this.cartItems.filter(x=>x.id!==id)

  }

  clearCart(){

    this.cartItems=[]

  }

  constructor() { }
}
