import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private apiService = inject(ApiService);
  private router = inject(Router);

  // Signals for form fields
  email = signal('');
  password = signal('');

  onLogin() {
    const credentials = { email: this.email(), password: this.password() };
    
    this.apiService.login(credentials).subscribe({
      next: (res: any) => {
        // save token and user info in localStorage
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        
        alert(`Welcome back, ${res.user.fullName}!`);
        
        // if user is admin, navigate to admin dashboard
        if (res.user.role=='admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (err) => alert('Login failed: ' + err.error.message)
    });
  }
}

