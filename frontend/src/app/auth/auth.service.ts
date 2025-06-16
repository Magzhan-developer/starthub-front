import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService{
  constructor(private http: HttpClient){}

  checkAuth(): Observable<boolean> {
    return this.http.post('http://starthub-api:8000/api/v2/auth/verify-access/',{}, { withCredentials: true }).pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }

}
