import { Component, OnInit } from '@angular/core';
import {NavigationCancel, NavigationError, NavigationStart, RouterOutlet} from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslocoService } from '@ngneat/transloco';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';
import { ApiUrlsService } from './services/api-urls.service';
import { TokenService } from './services/token-service';

import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CopilotPopupComponent } from './components/copilot-popup/copilot-popup.component';
import {LoaderService} from './services/loader.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CommonModule,
    NgxMaskDirective,
    NgxMaskPipe,
    CopilotPopupComponent,
  ],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  showCopilot = false;

  title = 'frontend';
  constructor(
    private translocoService: TranslocoService,
    private apiUrlService: ApiUrlsService,
    private tokenService: TokenService,
    private router: Router,
    protected loaderService:LoaderService
  ) {
    translocoService.load('ru').subscribe(
      () => {
        console.log('✅ Перевод ru загружен');
      },
      (error) => {
        console.error('❌ Ошибка загрузки перевода:', error);
      }
    );

    translocoService.load('kz').subscribe(
      () => {
        console.log('✅ Перевод ru загружен');
      },
      (error) => {
        console.error('❌ Ошибка загрузки перевода:', error);
      }
    );

    this.router.events.subscribe(event => {
      if(event instanceof NavigationStart){
        this.loaderService.show()
      }else if(  event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError){
        this.loaderService.hide();
      }
    })

  }

  ngOnInit() {
    const savedLang = localStorage.getItem('currentLang') || 'ru';
    this.translocoService.setActiveLang(savedLang);

    // Показываем Copilot только если пользователь залогинен и на нужных страницах
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        const allowed = ['/project', '/help'];
        const url = event.urlAfterRedirects || event.url;
        const isAllowedPage = allowed.some((path) => url.includes(path));

        // const isLoggedIn = !!this.tokenService.getToken();
        // this.showCopilot = isAllowedPage && isLoggedIn;
        this.showCopilot = isAllowedPage;
      });
  }
}
