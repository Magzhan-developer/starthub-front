import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import {StaticMethodsService} from '../../utils/static-methods.service';

export const accessDeniedGuard: CanActivateFn = () => {
  const staticMethods = inject(StaticMethodsService);
  const router = inject(Router);

  if (staticMethods.isPagesAllowed('access-denied')) {
    return true;
  }

  console.warn('Попытка ручного перехода на /access-denied — запрещено');
  router.navigate(['/']);
  return false;
};
