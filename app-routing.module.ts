import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ToppingsComponent } from './toppings/toppings.component';
import { CartComponent } from './cart/cart.component';
import { HomeComponent } from './home/home.component';
import { CheckoutComponent } from './checkout/checkout.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'order-pizza', component: CheckoutComponent },
  { path: 'toppings', component: ToppingsComponent },
  { path: 'cart', component: CartComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
