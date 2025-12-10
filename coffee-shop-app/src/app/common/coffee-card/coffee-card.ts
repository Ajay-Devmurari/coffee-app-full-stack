import { Component, inject, input } from '@angular/core';
import { ApiServices } from '../../services/api-services';

@Component({
  selector: 'app-coffee-card',
  imports: [],
  templateUrl: './coffee-card.html',
  styleUrl: './coffee-card.css',
})
export class CoffeeCard {
  product = input.required<any>();

  api = inject(ApiServices);

  toggleFav(id: string) {
    this.api.toggleFav(id);
  }
}
