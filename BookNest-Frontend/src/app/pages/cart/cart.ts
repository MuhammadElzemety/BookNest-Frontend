import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent {

// حقن السيرفس عشان نقرأ الداتا
  cartService = inject(CartService);

  // دالة زيادة الكمية
  increaseQuantity(item: any) {
    this.cartService.cartItems.update(items => 
      items.map(i => i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i)
    );
  }

  // دالة تقليل الكمية
  decreaseQuantity(item: any) {
    this.cartService.cartItems.update(items => {
      if (item.quantity > 1) {
        return items.map(i => i._id === item._id ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return items; // لو الكمية 1 مايقللش عن كدا، يستخدم زر الحذف
    });
  }

  // دالة الحذف
  removeItem(id: string) {
    this.cartService.cartItems.update(items => items.filter(i => i._id !== id));
  }

}
