import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode, JwtPayload } from 'jwt-decode';

export const authGuardGuard: CanActivateFn = (route, state) => {
  // Get token from the localStorage
  const token = localStorage['token'];
  const router = inject(Router);

  if (token) {
    // Confirm token validity
    const decoded: any = jwtDecode<JwtPayload>(token);
    const expTime = decoded.exp * 1000;
    const now = Date.now();


    if ((now - expTime) < 3600) {
      return true;
    } else {
      router.navigate(['/login']);
      return false; 
    }
  }

  router.navigate(['/login']);
  return false;
};
