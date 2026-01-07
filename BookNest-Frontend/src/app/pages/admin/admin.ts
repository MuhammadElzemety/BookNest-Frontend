import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-admin',
  imports: [CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class AdminComponent implements OnInit{
  private apiService = inject(ApiService);


  // Signal لتخزين قائمة الكتب
  books = signal<any[]>([]);

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.apiService.getBooks().subscribe({
      next: (data) => this.books.set(data),
      error: (err) => console.error('Error loading books:', err)
    });
  }

  deleteBook(id: string) {
    if (confirm('هل أنت متأكد من حذف هذا الكتاب؟')) {
      this.apiService.deleteBook(id).subscribe({
        next: () => {
          // تحديث القائمة بعد الحذف
          this.books.update(prev => prev.filter(b => b._id !== id));
          alert('تم الحذف بنجاح');
        },
        error: (err) => alert('فشل الحذف: ' + err.error.message)
      });
    }
  }
}
