import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { WishlistService } from '../../services/wishlist';
import { CartService } from '../../services/cart';


@Component({
  selector: 'app-wishlist',
  imports: [CommonModule],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class WishlistComponent {

  // 1. حقن السيرفسز (Public عشان نقدر نستخدمهم في الـ HTML مباشرة)
  public wishlistService = inject(WishlistService);
  public cartService = inject(CartService);

  // 2. دالة الحذف من المفضلة
  removeItem(id: string) {
    this.wishlistService.removeFromWishlist(id);
  }

  // 3. دالة النقل للسلة (تضيف للسلة وممكن تحذف من المفضلة لو حابب)
  moveToCart(item: any) {
    this.cartService.addToCart(item);
    alert('Moved to cart!');
    //Remove from wishlist after moving to cart.
    this.wishlistService.removeFromWishlist(item._id);
  }

}
