import { Injectable, inject } from '@angular/core';
import { HttpClient , HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient); // الطريقة الحديثة للـ Inject
  private baseUrl = 'http://localhost:3000/api'; 

  // Books Section
  getBooks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/books`);
  }

  getBookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/books/${id}`);
  }

  addBook(bookData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/books`, bookData);
  }
  
  updateBook(id: string, bookData: any): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { 'Authorization': `Bearer ${token}` };
    return this.http.put(`${this.baseUrl}/books/${id}`, bookData, { headers });
  }

  deleteBook(id: string): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { 'Authorization': `Bearer ${token}` };
  return this.http.delete(`${this.baseUrl}/books/${id}`, { headers });
  }

  // Orders Section
  getAllOrders(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/orders`);
  }

  // Authentication
  register(userData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/register`, userData);
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, credentials);
  }

  // Users Section
  getUsers(): Observable<any[]> {
    const token = localStorage.getItem('token');
    const headers = { 'Authorization': `Bearer ${token}` };
    return this.http.get<any[]>(`${this.baseUrl}/users`, { headers });
  }

  // get all reviews
  getAllReviews() {
    // 1. هاتي التوكن من المكان اللي مخزناه فيه (غالباً localStorage)
  const token = localStorage.getItem('token'); // أو 'token' حسب مسمياتك

  // 2. جهزي الهيدر
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
    return this.http.get<any[]>(`${this.baseUrl}/reviews/admin/all`, { headers });
  }

  // update review status
  updateReviewStatus(id: string, status: string) {
    const token = localStorage.getItem('token'); // أو 'token' حسب مسمياتك

  // 2. جهزي الهيدر
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
    return this.http.patch(`${this.baseUrl}/reviews/${id}`, { status }, { headers });
  }

  // delete review by id
  deleteReview(id: string) {
    const token = localStorage.getItem('token'); // أو 'token' حسب مسمياتك

  // 2. جهزي الهيدر
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
    return this.http.delete(`${this.baseUrl}/reviews/${id}`, { headers });
  } 
}
