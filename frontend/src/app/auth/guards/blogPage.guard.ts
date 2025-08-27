import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import {StaticMethodsService} from '../../utils/static-methods.service';

export const blogPageGuard: CanActivateFn = () => {
  const staticMethods = inject(StaticMethodsService);
  const router = inject(Router);

  if (staticMethods.isPagesAllowed('blogPage')) {
    return true;
  }

  console.warn('Попытка ручного перехода на /blog — запрещено');
  router.navigate(['/blog-catalog']);
  return false;
};
