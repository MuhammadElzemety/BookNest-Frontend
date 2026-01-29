import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./components/navbar/navbar";
import { FooterComponent } from './components/footer/footer';
import { CartComponent } from "./pages/cart/cart";
// import { BookDetailsComponent } from './pages/book-details/book-details';
// import { WishlistComponent } from './pages/wishlist/wishlist';
// import { CartComponent } from './pages/cart/cart';
// import { CheckoutComponent } from './pages/checkout/checkout';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent, CartComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('BookNest-Frontend');
}
