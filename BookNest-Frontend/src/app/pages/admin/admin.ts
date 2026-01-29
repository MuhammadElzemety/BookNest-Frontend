import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../services/api';
import { HttpHeaders } from '@angular/common/http';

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
  reviews = signal<any[]>([]);

  ngOnInit() {
    this.loadBooks();
    this.loadReviews();
  }

  loadBooks() {
    this.apiService.getBooks().subscribe({
      next: (data) => this.books.set(data),
      error: (err) => console.error('Error loading books:', err)
    });
  }

  loadReviews() {
    this.apiService.getAllReviews().subscribe({
      next: (data) => this.reviews.set(data),
      error: (err) => console.error('Error loading reviews:', err)
    });
  }

  changeReviewStatus(id: string, newStatus: string) {
    const token = localStorage.getItem('userToken'); 

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
    this.apiService.updateReviewStatus(id, newStatus).subscribe({
      next: (updatedReview: any) => { // نحدد النوع any مؤقتاً
        // تحديث الحالة محلياً في الـ Signal
        this.reviews.update(prev => 
          prev.map(r => r._id === id ? { ...r, status: newStatus } : r)
        );
        alert(`Review marked as ${newStatus}`);
      },
      error: (err) => alert('Error updating status')
    });
  }

  deleteReviewAdmin(id: string) {
    if(confirm('Are you sure you want to delete this review?')) {
      this.apiService.deleteReview(id).subscribe({
        next: () => {
          this.reviews.update(prev => prev.filter(r => r._id !== id));
          alert('Review deleted');
        },
        error: (err) => alert('Error deleting review')
      });
    }
  }

  deleteBook(id: string) {
    if (confirm('Are you sure you want to delete this book?')) {
      this.apiService.deleteBook(id).subscribe({
        next: () => {
          // update the signal to remove the deleted book
          this.books.update(prev => prev.filter(b => b._id !== id));
          alert('Deleted successfully.');
        },
        error: (err) => alert('Unable to delete book: ' + err.error.message)
      });
    }
  }
  
  updateBook(id: string) {
  const newTitle = prompt('Enter new title:');
  const newPrice = prompt('Enter new price:');
  const newCoverImage = prompt('Enter new cover image URL:');
  const newAuthor = prompt('Enter new author:');
  const newStock = prompt('Enter new stock quantity:');
  const newDescription = prompt('Enter new description:');


  if (newTitle && newPrice && newCoverImage && newAuthor && newStock && newDescription) {
    const updatedData = {
      title: newTitle,
      price: Number(newPrice),
      coverImage: newCoverImage,
      author: newAuthor,
      stock: Number(newStock),
      description: newDescription
    };

    this.apiService.updateBook(id, updatedData).subscribe({
      next: (updatedBook) => {
        this.books.update(prev => prev.map(book => book._id === id ? updatedBook : book));
        alert('Book updated successfully.');
      },
      error: (err) => alert('Error: ' + err.message)
    });
  }
}
};
