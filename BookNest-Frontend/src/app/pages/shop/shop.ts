import { Component, OnInit, inject, signal } from '@angular/core';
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

  ngOnInit() {
    this.apiService.getBooks().subscribe({
      next: (data) => {
        this.books.set(data); // تحديث الـ Signal بالبيانات الجديدة
      },
      error: (err) => console.error('Error fetching books:', err)
    });
  }
}
