import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private tokenSubject = new BehaviorSubject<string | null>(null);

  constructor() {}

  get token$(): Observable<string | null> {
    return this.tokenSubject.asObservable();
  }
  setToken(token: string): void {
    this.tokenSubject.next(token);
  }

  getToken(): string | null {
    return this.tokenSubject.getValue();
  }

  clearToken(): void {
    this.tokenSubject.next(null);
  }

}
