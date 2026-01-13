import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { PizzaService } from '../shared/pizza.service';
import { Pizza } from '../shared/pizza.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  pizzas: Pizza[] = [];
  pizzasInCart: Pizza[] = [];
  totalAmount: number = 0;

  searchText: string = '';
  filteredPizzas: Pizza[] = [];

  constructor(public pizzaService: PizzaService) { }

  ngOnInit(): void {
    this.pizzasInCart = this.pizzaService.pizzasInCart;
    this.filteredPizzas = this.pizzasInCart;
    this.calculateTotal();
  }

  clearCart() {
    this.pizzaService.clearCart();
    this.pizzasInCart = [];
    this.filteredPizzas = [];
    this.totalAmount = 0;
  }

  removePizza(index: number): void {
    this.pizzaService.removeFromCart(index);
    this.calculateTotal();

  }

  increaseQty(index: number) {
    this.pizzaService.incQty(index);
    this.calculateTotal();
  }

  decreaseQty(index: number) {
    this.pizzaService.decQty(index);
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.totalAmount = 0;

    for (let i = 0; i < this.pizzasInCart.length; i++) {
      this.totalAmount += this.pizzasInCart[i].quantity! * this.pizzasInCart[i].price;
    }
  }

  searchCartPizza(): void {
    const text = this.searchText.toLowerCase().trim();

    if (text === '') {
      this.filteredPizzas = this.pizzasInCart;
      return;
    }

    this.filteredPizzas = this.pizzasInCart.filter(pizza =>
      pizza.name.toLowerCase().includes(text)
    );
  }






}
