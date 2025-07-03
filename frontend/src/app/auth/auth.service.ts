import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of, switchMap, tap} from 'rxjs';
import {ApiUrlsService} from '../services/api-urls.service';
import {Router} from '@angular/router';
import {StaticMethodsService} from '../utils/static-methods.service';
import {TokenService} from '../services/token-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService{
  constructor(private http: HttpClient,
              private apiUrlsService:ApiUrlsService,
              private _router:Router,
              private staticMethodsService:StaticMethodsService,
              private tokenService:TokenService){}

  checkAuth(): Observable<boolean> {
    return this.apiUrlsService.authApi.checkAuth().pipe(
      switchMap((data) => {
        if (!data.isAuthenticated && data.code === "TOKEN_EXPIRED") {
          return this.updateToken().pipe(
            map((updateSuccess) => updateSuccess),
            catchError(() => of(false))
          );
        } else if (data.isAuthenticated) {
          return of(true);
        } else {
          return of(false);
        }
      }),
      catchError(() => of(false))
    );
  }

  updateToken(): Observable<boolean>{
    return this.apiUrlsService.authApi.reissueAccess().pipe(
      map(data => {
        if(data.code === 'SUCCESS'){
          this.tokenService.setToken(data.access_token);
          return true
        }
        return false
      }),
      catchError(err => of(false))
    )
  }

  canActivateRoute(authType: 'auth' | 'noAuth'): Observable<boolean> {
    return this.checkAuth().pipe(
      map((isAuthenticated) => {
        if (authType === 'auth') {
          if (!isAuthenticated) {
            this.staticMethodsService.saveNavigate('/login');
            return false;
          }
          return true;
        }

        if (authType === 'noAuth') {
          if (isAuthenticated) {
            this.staticMethodsService.saveNavigate('/');
            return false;
          }
          return true;
        }

        return false;
      }),
      catchError(() => {
        if (authType === 'auth') {
          this.staticMethodsService.saveNavigate('/login');
          return of(false);
        }
        return of(true);
      })
    );
  }

}
