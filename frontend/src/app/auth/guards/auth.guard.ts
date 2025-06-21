import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import {catchError, map, Observable, of} from 'rxjs';
import {AuthService} from '../auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate
{
  /**
   * Constructor
   */
  constructor(
    private _authService: AuthService,
    private _router: Router
  )
  {
  }


  canActivate(): Observable<boolean> {
    return this._authService.checkAuth().pipe(
      map((isAuthenticated) => {
        if (!isAuthenticated) {
          this._router.navigate(['/login']);
          return false;
        }
        return true;
      }),
      catchError(() => {
        this._router.navigate(['/login']);
        return of(false);
      })
    );
  }

  // canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree
  // {
  //   const redirectUrl = state.url === '/sign-out' ? '/' : state.url;
  //   return this._check(redirectUrl);
  // }

  // private _check(redirectURL: string): Observable<boolean>
  // {
  //   // Check the authentication status
  //   return this._authService.check()
  //     .pipe(
  //       switchMap((authenticated) => {
  //
  //         // If the user is not authenticated...
  //         if ( !authenticated )
  //         {
  //           // Redirect to the sign-in page
  //           this._router.navigate(['login']);
  //
  //           // Prevent the access
  //           return of(false);
  //         }
  //
  //         // Allow the access
  //         return of(true);
  //       })
  //     );
  // }
}
