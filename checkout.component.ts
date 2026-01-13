import { Component, OnInit } from '@angular/core';
import { PizzaService } from '../shared/pizza.service';
import { Pizza } from '../shared/pizza.model';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  pizzas: Pizza[] = [];
  pizzasInCart: Pizza[] = [];
  totalAmt: number = 0;

  constructor(public pizzaService: PizzaService) { }

  ngOnInit(): void {
    this.pizzaService.getPizzaList().subscribe(data => {
      this.pizzas = data;
    });
  }

  ngOnInIt(): void {
    this.pizzasInCart = this.pizzaService.getCartItems();
  }

  addPizzaToCart(pizza: Pizza) {
    this.pizzaService.addToCart(pizza);
    alert(`${pizza.name} added to cart`);
  }

}
