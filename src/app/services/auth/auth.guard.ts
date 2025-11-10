import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isLoggedIn = localStorage.getItem('isLoggedIn');

  if (isLoggedIn) {
    return true; // OK, tu peux passer
  } else {
    router.navigateByUrl('/login'); // NON, retourne à la page de connexion
    return false;
  }
};