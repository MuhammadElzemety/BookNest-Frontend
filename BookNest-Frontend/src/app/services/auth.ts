import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

// تعريف شكل بيانات المستخدم اللي جاية من الداتا بيز
export interface User {
  _id: string;
  fullName: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  // API main URL
  private baseUrl = 'http://localhost:3000/api/auth'; 

  // Signal for current user
  currentUser = signal<User | null>(null);

  // Computed to check if user is logged in
  isLoggedIn = computed(() => this.currentUser() !== null);

  constructor() {
    // retrieve token from localStorage on refresh
    const token = localStorage.getItem('token');
    if (token) {
      this.getProfile().subscribe({
        next: (response: any) => this.currentUser.set(response.data.user),
        error: () => this.logout() // if token is invalid, logout
      });
    }
  }

  // login method
  login(userData: any) {
    return this.http.post<any>(`${this.baseUrl}/login`, userData);
  }

  // get user profile (On refresh)
  getProfile() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(`${this.baseUrl}/profile`, { headers });
  }

  // logout method
  logout() {
    localStorage.removeItem('token');
    this.currentUser.set(null);
    this.router.navigate(['/']);
  }
}