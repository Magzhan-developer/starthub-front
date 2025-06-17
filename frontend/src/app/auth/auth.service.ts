import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of} from 'rxjs';
import {ApiUrlsService} from '../services/api-urls.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService{
  constructor(private http: HttpClient,
              private apiUrlsService:ApiUrlsService){}

  checkAuth(): Observable<boolean>{
    return this.apiUrlsService.authApi.checkAuth()
  }

}
