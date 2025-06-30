import { Injectable } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormGroup} from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class StaticMethodsService {

  constructor(private _router:Router,
              private _activatedRoute: ActivatedRoute) { }

  updateQueryParams(filter:any) {
    this._router.navigate([], {
      queryParams: filter,
      queryParamsHandling: 'merge'
    });
  }

  getQueryParams(){
    return this._activatedRoute.snapshot.queryParams;
  }

  onPhoneInput(form:FormGroup,phoneNumberKey:string,event: any): string {
    const inputElement = event.target as HTMLInputElement;
    let digits = inputElement.value.replace(/\D/g, '');

    // Удаляем всё, кроме первых 11 цифр
    if (digits.startsWith('7')) {
      digits = digits.slice(1);
    }
    digits = digits.slice(0, 10); // без учёта +7

    let formatted = '+7';

    if (digits.length > 0) {
      formatted += ` (${digits.slice(0, 3)}`;
    }
    if (digits.length >= 3) {
      formatted += `) ${digits.slice(3, 6)}`;
    }
    if (digits.length >= 6) {
      formatted += ` - ${digits.slice(6, 8)}`;
    }
    if (digits.length >= 8) {
      formatted += ` - ${digits.slice(8, 10)}`;
    }
    // Записываем только цифры, включая 7
    form.get(phoneNumberKey)?.setValue('7' + digits);
    return formatted
  }

  jsonToFormData(data:any) {
    const formData = new FormData();
    for (const key in data as Record<string, any>) {
      const value = data[key as keyof typeof data];
      if (value instanceof File) {
        formData.append(key, value);
      } else if (Array.isArray(value) || typeof value === 'object') {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, String(value));
      }
    }

    return formData
  }

  isSafeInternalUrl(url: string): boolean {
    return url.startsWith('/') || url.startsWith('./') || url.startsWith('../');
  }

  isSafeExternalUrl(url: string): boolean {
    // Белый список внешних URL
    const allowedDomains = ['https://twitter.com', 'https://github.com', 'https://linkedin.com'];
    return allowedDomains.some(domain => url.startsWith(domain));
  }

  saveNavigate(url:string){
    if (this.isSafeInternalUrl(url)) {
      this._router.navigate([url]);
    } else if (this.isSafeExternalUrl(url)) {
      window.open(url, '_blank');
    }
  }
}
