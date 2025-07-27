import { Injectable } from '@angular/core';
import {Platform} from '@angular/cdk/platform';

@Injectable({
  providedIn: 'root'
})
export class PlatformService {

  constructor(private platform:Platform) { }

  isMobile(): boolean {
    return this.platform.ANDROID || this.platform.IOS;
  }

  isDesktop(): boolean {
    return !this.isMobile();
  }

  isBrowser(): boolean {
    return this.platform.isBrowser;
  }

  getPlatformInfo() {
    return this.platform;
  }
}
