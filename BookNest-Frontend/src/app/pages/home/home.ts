import { AfterViewInit, Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../services/api';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { WishlistService } from '../../services/wishlist';

declare var Swiper: any;

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit, AfterViewInit {
private apiService = inject(ApiService);
private cartService = inject(CartService);
private wishlistService = inject(WishlistService);
  
  // استخدام الـ Signal لتخزين الكتب
  books = signal<any[]>([]);

  ngOnInit() {
    this.apiService.getBooks().subscribe({
      next: (data) => {
        this.books.set(data); // تحديث الـ Signal بالبيانات الجديدة
      },
      error: (err) => console.error('Error fetching books:', err)
    });
  }

  // 5. هذه الدالة هي المسؤولة عن تشغيل السهمين وحركة السلايدر
  ngAfterViewInit() {
    // نضع setTimeout بسيط لضمان أن الـ Signal قد قام برسم العناصر في الـ DOM
    setTimeout(() => {
      this.initSwiper();
    }, 500);
  }

  initSwiper() {
    new Swiper(".mySwiper", {
      slidesPerView: 1,      // عدد الكتب في الشاشات الصغيرة
      spaceBetween: 20,     // المسافة بين كل كتاب والآخر
      loop: true,           // جعل السلايدر يدور بشكل لا نهائي
      navigation: {         // تفعيل الأسهم الجانبية
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {         // تفعيل النقاط السفلية
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {        // إعدادات التجاوب مع الشاشات المختلفة
        640: { slidesPerView: 2 },  // تابلت
        1024: { slidesPerView: 4 }, // كمبيوتر (4 كتب)
      },
    });
  }
  addToCart(book: any) {
    this.cartService.addToCart(book);
    // ممكن هنا تضيف SweetAlert أو Toast عشان تنبه المستخدم
    alert(`${book.title} added to cart!`); 
  }

  // دالة للتحقق هل الكتاب موجود في المفضلة أم لا
  isInWishlist(book: any): boolean {
    // بنفحص الليستة اللي في السيرفس لو فيها كتاب بنفس الـ ID
    return this.wishlistService.wishlistItems().some(item => item._id === book._id);
  }

  addToWishlist(book: any) {
    this.wishlistService.addToWishlist(book);
    alert(`${book.title} added to wishlist!`);
  }
}
