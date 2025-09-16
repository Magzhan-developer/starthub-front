import {Injectable, NgZone} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormGroup} from '@angular/forms';
import {v4 as uuidv4} from 'uuid';

type AllowedFileFormats = 'pdf' | 'png' | 'jpg'

@Injectable({
  providedIn: 'root'
})
export class StaticMethodsService {
  magicNumbers: Record<AllowedFileFormats, number[]> = {
    'png': [0x89, 0x50, 0x4E, 0x47],
    'pdf': [0x25, 0x50, 0x44, 0x46],
    'jpg': [0xFF, 0xD8, 0xFF],
  };
  private allowAccessDenied = false;
  private allowBlogPage = false;

  constructor(private _router:Router,
              private _activatedRoute: ActivatedRoute,
              private zone:NgZone) { }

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

  saveNavigate(url:string,data?:any){
    if (url === '/access-denied') {
      this.allowAccessDenied = true;
    }
    if (['/blog/preview','/blog/readArticle'].includes(url)) {
      this.allowBlogPage = true;
    }
    this.zone.run(() => {
      if (this.isSafeInternalUrl(url)) {
        this._router.navigate([url],{state:data}).then(() => {
          this.allowAccessDenied = false;
        });
      } else if (this.isSafeExternalUrl(url)) {
        window.open(url, '_blank');
      }
    });

  }

  isPagesAllowed(pageType:'access-denied' | 'blogPage'): boolean {
    return pageType === 'access-denied' ? this.allowAccessDenied : this.allowBlogPage;
  }


  checkIfOneFormat(file: File, format: AllowedFileFormats): Promise<boolean> {
    return new Promise((resolve, reject) => {
      const expectedSignature = this.magicNumbers[format];
      const blob = file.slice(0, expectedSignature.length);
      const reader = new FileReader();

      reader.onloadend = () => {
        const arr = new Uint8Array(reader.result as ArrayBuffer);
        const isMatch = expectedSignature.every((byte, i) => arr[i] === byte);
        resolve(isMatch);
      };

      reader.onerror = () => reject(reader.error);
      reader.readAsArrayBuffer(blob);
    });
  }
  getRandomUuidValue():string{
    return  uuidv4().slice(0,12);
  }

  getFileSize(type:'mb' | 'gb',sizeInBytes:number){
    return type === 'mb' ? Number((sizeInBytes / (1024 * 1024)).toFixed(4)):Number((sizeInBytes / (1024 * 1024 * 1024)).toFixed(4));
  }

  getRandomUuid():string{
    return  uuidv4().slice(0,12);
  }

  getToughProjectId(projectId:string | number):string{
    return  uuidv4().slice(0,12) + `_project_${projectId}`;
  }

  slugify(text: string) {
    return text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, '') // убираем всё, кроме букв, чисел, пробелов и -
      .trim()
      .replace(/\s+/g, '-');
  }
}
