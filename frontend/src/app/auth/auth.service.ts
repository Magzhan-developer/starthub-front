import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of, switchMap, tap} from 'rxjs';
import {ApiUrlsService} from '../services/api-urls.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService{
  constructor(private http: HttpClient,
              private apiUrlsService:ApiUrlsService){}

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
      map(data => data.code === 'SUCCESS'),
      catchError(err => of(false))
    )
  }

}
