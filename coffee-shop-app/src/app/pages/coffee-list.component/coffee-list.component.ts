import { Component, inject, signal } from '@angular/core';
import { ApiServices } from '../../services/api-services';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CoffeeCard } from '../../common/coffee-card/coffee-card';

@Component({
  selector: 'app-coffee-list',
  standalone: true,
  imports: [AsyncPipe, RouterLink, CoffeeCard],
  templateUrl: './coffee-list.component.html',
  styleUrls: ['./coffee-list.component.css'],
})
export class CoffeeListComponent {
  api = inject(ApiServices);
  coffeeList$ = this.api.getAllCoffee(10);

}
