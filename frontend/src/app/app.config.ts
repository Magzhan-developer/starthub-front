import {ApplicationConfig, ErrorHandler, LOCALE_ID, provideZoneChangeDetection} from '@angular/core';
import {provideRouter, withRouterConfig} from '@angular/router';
import { Platform } from '@angular/cdk/platform';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors} from '@angular/common/http';
import {provideAnimations} from '@angular/platform-browser/animations';
import {provideToastr} from 'ngx-toastr';
import {provideTransloco, TRANSLOCO_MISSING_HANDLER} from '@ngneat/transloco';
import {translocoConfigOptions} from './core/transloco.config';
import {TranslocoHttpLoader} from './core/transloco.loader';
import {CustomMissingHandler} from './core/customMissingHandler';
import {MAT_DATE_LOCALE, provideNativeDateAdapter} from '@angular/material/core';
import {NgxMaskOptions,provideNgxMask} from 'ngx-mask';
import {errorInterceptor} from './interceptors/ErrorInterceptor';
import {appInitializerProvider} from './APP_INITIALIZER';
import {GlobalErrorHandler} from './utils/errorHandlers/GlobalErrorHandler';

const maskConfig: NgxMaskOptions = {
  showMaskTyped: true,
};

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(
    routes,
    withRouterConfig({
      onSameUrlNavigation:'reload',
    })
  ),
    provideHttpClient(withInterceptors([
      errorInterceptor
    ])),
    appInitializerProvider,
    provideAnimations(),
    provideToastr({
      positionClass: 'toast-bottom-right',
      timeOut: 5000,
      progressBar: true,
      closeButton: true,
    }),
    provideTransloco({
      config: translocoConfigOptions,
      loader: TranslocoHttpLoader,
    }),
    {
      provide:ErrorHandler,
      useClass:GlobalErrorHandler
    },
    {
      provide:TRANSLOCO_MISSING_HANDLER,
      useClass:CustomMissingHandler
    },
    provideNativeDateAdapter(),
    {
      provide:LOCALE_ID,
      useValue:'ru'
    },
    {
      provide:MAT_DATE_LOCALE,
      useValue:'ru-RU'
    },
    {
      provide: Platform,
      useClass: Platform
    },
    provideNgxMask(maskConfig),
  ]
};
