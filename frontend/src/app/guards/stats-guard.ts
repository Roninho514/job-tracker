import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const statsGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const hasAccess = localStorage.getItem('allowStats') === 'true';

  if (!hasAccess) {
    return router.createUrlTree(['/home']);
  }
  
  return true;
};
