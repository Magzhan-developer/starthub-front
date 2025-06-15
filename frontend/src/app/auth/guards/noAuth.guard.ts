import {Injectable} from '@angular/core';
import {
  CanActivate,
  Router,
} from '@angular/router';
import {AuthService} from '../auth.service';
import {catchError, map, Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class NoAuthGuard implements CanActivate {

  constructor(private _router: Router, private _authService: AuthService) {}
  canActivate(): Observable<boolean> {
    return this._authService.checkAuth().pipe(
      map((isAuthenticated) => {
        if (isAuthenticated) {
          // Если уже авторизован — перенаправить
          this._router.navigate(['']);
          return false;
        }
        return true;
      }),
      catchError(() => {
        // Если ошибка (токен отсутствует, недействителен) — пропустить
        return of(true);
      })
    );
  }

}
