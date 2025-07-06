import { Injectable } from '@angular/core';
import {TranslocoMissingHandler,TranslocoMissingHandlerData} from '@ngneat/transloco';
import {environment} from './environments/environment';

@Injectable({ providedIn: 'root' })
export class CustomMissingHandler implements TranslocoMissingHandler{
  handle(key: string,config:TranslocoMissingHandlerData): string {
    const message = `🔍 Отсутствует перевод для "${key}"`;
    if(environment.debug){
      console.warn(`[i18n] ${message}`);
    }
    return message;
  }
}
