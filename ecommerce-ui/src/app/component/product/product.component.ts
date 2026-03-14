import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {

  searchText = "";
  maxPrice = 2000;
  selectedCategory = "";

  categories = [
    "All",
    "Electronics",
    "Fashion",
    "Accessories"
  ];

  products = [

    {
      id:1,
      name:"Laptop",
      price:1200,
      category:"Electronics",
      image:"Laptop.jpg"
    },

    {
      id:2,
      name:"Headphones",
      price:150,
      category:"Electronics",
      image:"Headphones.jpg"
    },

    {
      id:3,
      name:"Smart Watch",
      price:250,
      category:"Accessories",
      image:"Smart Watch.jpg"
    },

    {
      id:4,
      name:"Camera",
      price:900,
      category:"Electronics",
      image:"Camera.webp"
    },

    {
      id:5,
      name:"T-Shirt",
      price:50,
      category:"Fashion",
      image:"T-shirt.jpg"
    }

  ];

  constructor(private cartService:CartService){}

  filterCategory(cat:string){

    this.selectedCategory = cat

  }

  filteredProducts(){

    return this.products.filter(product =>

      (this.selectedCategory === "" || this.selectedCategory === "All" || product.category === this.selectedCategory)

      &&

      product.name.toLowerCase().includes(this.searchText.toLowerCase())

      &&

      product.price <= this.maxPrice

    )

  }

  addToCart(product:any){

    this.cartService.addToCart(product)

  }
}
