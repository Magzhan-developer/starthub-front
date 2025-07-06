import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {catchError, Observable, of} from 'rxjs';
import { TranslocoLoader } from '@ngneat/transloco';
import {environment} from './environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TranslocoHttpLoader implements TranslocoLoader {
  constructor(private _httpClient: HttpClient) {}

  getTranslation(lang: string): Observable<any> {
    if(!environment.production){
      console.log(`📥 Вызван getTranslation() для: ${lang}`);
    }
    return this._httpClient.get(`/i18n/${lang}.json`).pipe(
      catchError(err => {
        console.error(`❌ Не удалось загрузить ${lang}.json`, err);
        return of({});
      })
    );
  };
}
