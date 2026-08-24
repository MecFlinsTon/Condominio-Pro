import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Role } from './models';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const roles = route.data['roles'] as Role[] | undefined;

  if (!auth.isLoggedIn()) {
    return router.parseUrl('/login');
  }

  if (!auth.canAccess(roles)) {
    return router.parseUrl('/dashboard');
  }

  return true;
};
