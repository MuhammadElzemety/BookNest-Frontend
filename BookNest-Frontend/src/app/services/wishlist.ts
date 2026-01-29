import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  wishlistItems = signal<any[]>([]);

  constructor() {
    // استرجاع البيانات المحفوظة
    const savedWishlist = localStorage.getItem('wishlistItems');
    if (savedWishlist) {
      this.wishlistItems.set(JSON.parse(savedWishlist));
    }

    // حفظ تلقائي عند التغيير
    effect(() => {
      localStorage.setItem('wishlistItems', JSON.stringify(this.wishlistItems()));
    });
  }

  addToWishlist(product: any) {
    this.wishlistItems.update(items => {
      // التأكد من عدم تكرار المنتج
      const exists = items.find(item => item._id === product._id);
      if (exists) {
        return items; // لو موجود مرجعش أضيفه تاني
      }
      return [...items, product];
    });
    
    // هنا مكان كود الـ Backend API لو حبيت تضيفه
  }

  removeFromWishlist(productId: string) {
    this.wishlistItems.update(items => items.filter(item => item._id !== productId));
  }
}