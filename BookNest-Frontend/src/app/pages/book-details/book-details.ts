import { Component, inject, OnInit, ChangeDetectorRef, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { WishlistService } from '../../services/wishlist';

@Component({
  selector: 'app-book-details',
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private apiService = inject(ApiService);
  private cdr = inject(ChangeDetectorRef); 
  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);

  book: any = null;
  isLoading: boolean = true;
  errorMessage: string = '';
  isPurchased: boolean = false;
  backendUrl = 'http://localhost:3000/'; 

    isInWishlist = computed(() => {
    if (!this.book) return false;
    return this.wishlistService.wishlistItems().some(item => item._id === this.book._id);
  });

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      
      if (id) {
        this.book = null; 
        this.errorMessage = ''; 
        this.isLoading = true;
        this.getBookDetails(id);
      }
    });
  }

  getBookDetails(id: string) {
    this.apiService.getBookById(id).subscribe({
      next: (response) => {
        try {
          if (response) {
            // data processing
            this.book = {
              ...response,
              coverImage: this.fixPath(response.coverImage),
              previewPdfUrl: this.fixPath(response.previewPdfUrl),
              fullPdfUrl: this.fixPath(response.fullPdfUrl)
            };
          } else {
            console.warn('⚠️ Response is null');
            this.errorMessage = 'Book details not found.';
          }
        } catch (error) {
          console.error('❌ Error processing data:', error);
          this.errorMessage = 'Error displaying book data';
        } finally {
          // 5. close loading state and update UI
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('❌ API Error:', err);
        this.errorMessage = 'Server connection failed.';
        this.isLoading = false;
        this.cdr.detectChanges(); 
      }
    });
  }

  // fix paths for images and PDFs
  fixPath(path: any): string {
    // if no path provided return empty string
    if (!path || typeof path !== 'string') return '';
    
    if (path.startsWith('http')) return path;
    
    const cleanPath = path.replace(/\\/g, '/');
    return `${this.backendUrl}${cleanPath}`;
  }

  checkIfPurchased(bookId: string) {
    this.isPurchased = false; 
  }

  // add to cart function
  addToCart() {
    if (this.book) {
      this.cartService.addToCart(this.book);
      alert('Book added to cart successfully!'); // يمكنك استبدالها بـ Toast message
    }
  }

  // wishlist toggle function
  toggleWishlist() {
    if (!this.book) return;

    if (this.isInWishlist()) {
      this.wishlistService.removeFromWishlist(this.book._id);
    } else {
      this.wishlistService.addToWishlist(this.book);
    }
  }
}