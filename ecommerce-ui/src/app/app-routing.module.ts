import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CartComponent } from './pages/cart/cart.component';
import { WishlistComponent } from './pages/wishlist/wishlist.component';
import { OrdersComponent } from './pages/orders/orders.component';
import { ReviewsComponent } from './pages/reviews/reviews.component';
import { ProductComponent } from './component/product/product.component';

const routes: Routes = [
  {path:'', component:HomeComponent},

  {path:'cart', component:CartComponent},

  {path:'wishlist', component:WishlistComponent},

  {path:'orders', component:OrdersComponent},

  {path:'reviews', component:ReviewsComponent},
  {path:'product', component:ProductComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
