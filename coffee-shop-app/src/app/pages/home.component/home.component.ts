import { Component, inject } from '@angular/core';
import { ApiServices } from '../../services/api-services';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AsyncPipe , RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  api = inject(ApiServices);
  featuredProducts$ = this.api.getAllCoffee(4);
}
