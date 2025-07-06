import { translocoConfig, TranslocoConfig } from '@ngneat/transloco';
import {environment} from './environments/environment';

export const translocoConfigOptions: TranslocoConfig = translocoConfig({
  availableLangs: ['kz', 'ru'],
  defaultLang: 'ru',
  fallbackLang: 'ru',
  reRenderOnLangChange: true,
  prodMode: environment.production,
});
