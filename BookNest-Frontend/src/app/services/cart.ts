import { Injectable, signal, computed, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // 1. الـ State: مصفوفة لتخزين المنتجات
  // بنستخدم Signal عشان أي تغيير هنا يسمع في الموقع كله فوراً
  cartItems = signal<any[]>([]);

  // 2. Computed values: عشان نحسب العدد الإجمالي والسعر الكلي تلقائياً
  totalItems = computed(() => this.cartItems().reduce((sum, item) => sum + item.quantity, 0));
  totalPrice = computed(() => this.cartItems().reduce((sum, item) => sum + (item.price * item.quantity), 0));

  constructor() {
    // 3. استرجاع البيانات من LocalStorage عند فتح الموقع
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      this.cartItems.set(JSON.parse(savedCart));
    }

    // 4. Effect: أي تغيير في السلة هيحفظه أوتوماتيك في الـ LocalStorage
    effect(() => {
      localStorage.setItem('cartItems', JSON.stringify(this.cartItems()));
    });
  }

  // دالة الإضافة للسلة
  addToCart(product: any) {
    this.cartItems.update(items => {
      // بنشوف هل المنتج موجود قبل كدا ولا لا؟
      const existingItem = items.find(item => item._id === product._id);

      if (existingItem) {
        // لو موجود، زود الكمية بس
        return items.map(item => 
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // لو جديد، ضيفه واديله quantity = 1
        return [...items, { ...product, quantity: 1 }];
      }
    });

    // ملاحظة: هنا ممكن تضيف HTTP Request عشان تبعت الداتا للباك إند
    // this.http.post('/api/cart', { productId: product._id }).subscribe();
  }

  // دالة الحذف (للمستقبل)
  removeFromCart(productId: string) {
    this.cartItems.update(items => items.filter(item => item._id !== productId));
  }
}