import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';

export interface tokenInterface{
  email: string;
  exp:number,
  first_name:string,
  last_name:string,
  iat:number,
  roles:string[],
  sub:string,
  type:string,
}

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
  decryptToken():tokenInterface | null{
    const token = this.getToken();
    if (!token) return null;
    try {
      const payload = token.split('.')[1];
      const decodedPayload = atob(payload);
      return JSON.parse(decodedPayload);
    } catch (e) {
      console.error('Ошибка при декодировании токена', e);
      return null;
    }
  }

  clearToken(): void {
    this.tokenSubject.next(null);
  }

}
