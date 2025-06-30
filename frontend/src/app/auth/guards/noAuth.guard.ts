import {Injectable} from '@angular/core';
import {
  CanActivate,
  Router,
} from '@angular/router';
import { Observable } from 'rxjs';
import {AuthUtils} from '../auth.utils';
import {AuthService} from '../auth.service';

@Injectable({
  providedIn: 'root'
})

export class NoAuthGuard implements CanActivate {

  constructor(
    private _authService:AuthService
  ) {}



  canActivate(): Observable<boolean> {
    return this._authService.canActivateRoute('noAuth');
  }

}
