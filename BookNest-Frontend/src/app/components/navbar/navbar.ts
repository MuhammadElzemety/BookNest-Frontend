import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { WishlistService } from '../../services/wishlist';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent {

  // حقن سيرفس الكارت عشان نستخدمه في النافبار
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);
  authService = inject(AuthService);

}
