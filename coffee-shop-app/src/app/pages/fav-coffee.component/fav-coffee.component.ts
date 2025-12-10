import { Component, inject } from '@angular/core';
import { ApiServices } from '../../services/api-services';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { CoffeeCard } from '../../common/coffee-card/coffee-card';

@Component({
  selector: 'app-fav-coffee.component',
  imports: [JsonPipe, AsyncPipe, CoffeeCard],
  templateUrl: './fav-coffee.component.html',
  styleUrl: './fav-coffee.component.css',
})
export class FavCoffeeComponent {
  api = inject(ApiServices);

    favCoffee() {
      let favs = this.api.getFavs();
      return this.api.getAllCoffee(0, Array.from(favs));
    }
    
    favCoffee$ = this.favCoffee();

}
