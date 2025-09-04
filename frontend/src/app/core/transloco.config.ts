import { translocoConfig, TranslocoConfig } from '@ngneat/transloco';
import {environment} from './environments/environment';

export const translocoConfigOptions: TranslocoConfig = translocoConfig({
  availableLangs: ['kz', 'ru','en'],
  defaultLang: 'en',
  fallbackLang: 'en',
  reRenderOnLangChange: true,
  prodMode: environment.production,
});
