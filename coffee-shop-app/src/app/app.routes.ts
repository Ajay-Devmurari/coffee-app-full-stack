import { Routes } from '@angular/router';
import { CoffeeListComponent } from './pages/coffee-list.component/coffee-list.component';
import { HomeComponent } from './pages/home.component/home.component';
import { FavCoffeeComponent } from './pages/fav-coffee.component/fav-coffee.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'coffee-list', component: CoffeeListComponent },
  { path: 'fav-coffee', component: FavCoffeeComponent },
];
