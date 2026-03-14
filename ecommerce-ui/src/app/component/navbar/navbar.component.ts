import { Component, DoCheck } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements DoCheck {

  cartCount = 0;
  wishlistCount = 0;
  isDark = false;

  constructor(private cartService:CartService){}

  ngDoCheck(){

    this.cartCount = this.cartService.getCart().length;

  }


  ngOnInit(){
  const theme = localStorage.getItem("theme") || "light-theme"

  document.body.classList.add(theme + "-theme")
}

toggleTheme(){


  this.isDark = !this.isDark;

  if(this.isDark){
    document.body.classList.add('dark-theme');
    localStorage.setItem('theme','dark');
  }else{
    document.body.classList.remove('dark-theme');
    localStorage.setItem('theme','light-theme');
  }
}


}
