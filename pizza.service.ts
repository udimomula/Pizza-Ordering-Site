import { Injectable } from '@angular/core';
import { Pizza } from './pizza.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Toppings } from './toppings.model';


@Injectable({
  providedIn: 'root'
})
export class PizzaService {
  toppings: Toppings[] = [];
  pizzas: Pizza[] = [];
  pizzasInCart: Pizza[] = [];
  totalAmount: number = 0;

  toppingsTotal: number = 0;
  toppingsInCart: Toppings[] = [];

  readonly baseURL = 'http://localhost:3000/api/pizzas';
  readonly topURL = 'http://localhost:3000/api/toppings';

  constructor(private http: HttpClient) { }

  getPizzaList(): Observable<Pizza[]> {
    return this.http.get<Pizza[]>(this.baseURL);
  }

  getToppingsList(): Observable<Toppings[]> {
    return this.http.get<Toppings[]>(this.topURL);
  }

  addToCart(pizza: Pizza) {
    const alreadyexisting = this.pizzasInCart.find(p => p.id === pizza.id);

    if (alreadyexisting) {
      alreadyexisting.quantity! += 1;
    } else {
      this.pizzasInCart.push({ ...pizza, quantity: 1 });
    }
  }

  incQty(index: number) {
    this.pizzasInCart[index].quantity! += 1;
  }

  decQty(index: number) {
    if (this.pizzasInCart[index].quantity! > 1) {
      this.pizzasInCart[index].quantity! -= 1;
    } else {
      this.pizzasInCart.splice(index, 1);
    }
  }
  clearCart() {
    this.pizzasInCart = [];
    this.toppingsInCart = [];
    this.toppingsTotal = 0;
  }

  getCartItems(): Pizza[] {
    return this.pizzasInCart;
  }

  removeFromCart(index: number): void {
    this.pizzasInCart.splice(index, 1);
  }

  getTotalAmount(): number {
    return this.pizzasInCart.reduce(
      (total, pizza) => total + pizza.price, 0);
  }

  addTopping(topping: Toppings): void {
    const exists = this.toppingsInCart.find(t => t.id === topping.id);

    if (!exists) {
      this.toppingsInCart.push(topping);
      this.toppingsTotal += topping.price;
    }
  }

  removeTopping(topping: Toppings): void {
    const index = this.toppingsInCart.findIndex(t => t.id === topping.id);

    if (index !== -1) {
      this.toppingsTotal -= this.toppingsInCart[index].price;
      this.toppingsInCart.splice(index, 1);
    }
  }

  isToppingSelected(topping: Toppings): boolean {
    return this.toppingsInCart.some(t => t.id === topping.id);
  }



}
