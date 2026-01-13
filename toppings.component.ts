import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Toppings } from '../shared/toppings.model';
import { PizzaService } from '../shared/pizza.service';

@Component({
  selector: 'app-toppings',
  templateUrl: './toppings.component.html',
  styleUrls: ['./toppings.component.css']
})
export class ToppingsComponent implements OnInit {

  toppings: Toppings[] = [];
  toppingsTotal: number = 0;
  toppingsInCart: Toppings[] = [];

  constructor(public pizzaService: PizzaService) { }

  ngOnInit(): void {
    this.pizzaService.getToppingsList().subscribe(data => {
      this.toppings = data;
    });
  }

  onToppingChange(event: any, topping: Toppings) {
    if (event.target.checked) {
      this.pizzaService.addTopping(topping);
    } else {
      this.pizzaService.removeTopping(topping);
    }
  }

}
