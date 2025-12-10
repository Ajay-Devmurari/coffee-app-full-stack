import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavCoffeeComponent } from './fav-coffee.component';

describe('FavCoffeeComponent', () => {
  let component: FavCoffeeComponent;
  let fixture: ComponentFixture<FavCoffeeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavCoffeeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FavCoffeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
