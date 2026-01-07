import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userJson = localStorage.getItem('user');

  if (userJson) {
    const user = JSON.parse(userJson);

    // بنعدل الشرط هنا عشان يطابق الداتا بيز بتاعتك
    if (user.role === 'admin') { 
      return true; // مسموح له بالدخول
    } else {
      alert('عفواً، هذه الصفحة مخصصة للمديرين فقط!');
      router.navigate(['/shop']);
      return false;
    }
  }

  router.navigate(['/login']);
  return false;
};

