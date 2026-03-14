import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  products = [
    {
      name: 'Laptop',
      price: 1200,
      image: 'Laptop.jpg'
    },
    {
      name: 'Headphones',
      price: 150,
      image: 'Headphones.jpg'
    },
    {
      name: 'Smart Watch',
      price: 250,
      image: 'Smart Watch.jpg'
    },
    {
      name: 'Camera',
      price: 900,
      image: 'Camera.webp'
    }
  ];
  constructor(private cartService:CartService){}

  addToCart(product:any){

    this.cartService.addToCart(product)

  }
}
