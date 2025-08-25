import { APP_INITIALIZER } from '@angular/core';
import { ApiUrlsService } from './services/api-urls.service';
import { of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import {TokenService} from './services/token-service';
import {NetworkService} from './services/network.service';

export function initApp(apiUrlService: ApiUrlsService, tokenService: TokenService,NetworkService: NetworkService) {
  return () => apiUrlService.authApi.reissueAccess().pipe(
    tap(res => tokenService.setToken(res.access_token)),
    catchError(() => of(null))
  ).toPromise();
}

export const appInitializerProvider = {
  provide: APP_INITIALIZER,
  useFactory: initApp,
  deps: [ApiUrlsService, TokenService,NetworkService],
  multi: true
};
