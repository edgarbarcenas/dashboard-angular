import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

import { AuthService } from 'src/app/infrastructure/adapters/auth/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const isLogged = authService.isLoggedIn();
  console.log('🔐 AuthGuard ejecutado — isLogged:', isLogged);

  if (!isLogged) {
    router.navigateByUrl('/');
    return false;
  }

  return true;
};
