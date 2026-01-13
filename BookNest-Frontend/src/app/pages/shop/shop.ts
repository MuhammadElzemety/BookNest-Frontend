import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ApiService } from '../../services/api';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-shop',
  imports: [CommonModule],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class ShopComponent implements OnInit {

private apiService = inject(ApiService);
  
  // استخدام الـ Signal لتخزين الكتب
  books = signal<any[]>([]);

  // 1. الفلاتر والحالة
  selectedCategory = signal<string>('All Products');
  maxPrice = signal<number>(150);
  currentPage = signal<number>(1);
  currentSort = signal<string>('Recommended');
  pageSize = 6;

  ngOnInit() {
    this.apiService.getBooks().subscribe({
      next: (data) => {
        this.books.set(data); // تحديث الـ Signal بالبيانات الجديدة
      },
      error: (err) => console.error('Error fetching books:', err)
    });
  }

  // 3. الفلترة (تلقائية)
  filteredBooks = computed(() => {
    return this.books().filter(book => {
      const matchCategory = this.selectedCategory() === 'All Products' || book.category === this.selectedCategory();
      const matchPrice = book.price <= this.maxPrice();
      return matchCategory && matchPrice;
    });
  });


  // 2. مرحلة الترتيب (تتم على الكتب المفلترة)
  sortedBooks = computed(() => {
    // لازم نعمل نسخة من المصفوفة عشان الـ sort بيعدل في المصفوفة الأصلية
    const books = [...this.filteredBooks()]; 
    const sortType = this.currentSort();

    if (sortType === 'Price (low to high)') {
      return books.sort((a, b) => a.price - b.price);
    } 
    else if (sortType === 'Price (high to low)') {
      return books.sort((a, b) => b.price - a.price);
    }
    else if (sortType === 'Newest') {
      // هنا بفترض ان عندك حقل اسمه createdAt لو مش عندك ممكن ترتب بالـ ID
      return books.sort((a, b) => (new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())); 
    }
    
    return books; // لو Recommended برجعها زي ما هي
  });

  // 4. الترقيم (تلقائي بناءً على الكتب المفلترة)
  paginatedBooks = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.sortedBooks().slice(start, end);
  });

  totalPages = computed(() => Math.ceil(this.filteredBooks().length / this.pageSize));

  // 5. وظائف التحديث
  changeCategory(category: string) {
    this.selectedCategory.set(category);
    this.currentPage.set(1); // العودة للصفحة الأولى عند تغيير الفلتر
  }

  changePrice(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.maxPrice.set(Number(value));
    this.currentPage.set(1);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

   // دالة تغيير الترتيب
  changeSort(sortType: string) {
    this.currentSort.set(sortType);
    this.currentPage.set(1); // نرجع للصفحة الأولى لما نغير الترتيب
  }
}
