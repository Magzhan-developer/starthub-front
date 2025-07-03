import {Component, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {CommonModule} from '@angular/common';
import {TranslocoService} from '@ngneat/transloco';
import {NgxMaskDirective, NgxMaskPipe} from 'ngx-mask';
import {ApiUrlsService} from './services/api-urls.service';
import {TokenService} from './services/token-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,NgxMaskDirective,NgxMaskPipe],
  standalone:true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title = 'frontend';
  constructor(private translocoService: TranslocoService,
              private apiUrlService:ApiUrlsService,
              private tokenService: TokenService) {
    translocoService.load('ru').subscribe(() => {
      console.log('✅ Перевод ru загружен');
    }, error => {
      console.error('❌ Ошибка загрузки перевода:', error);
    });

    translocoService.load('kz').subscribe(() => {
      console.log('✅ Перевод ru загружен');
    }, error => {
      console.error('❌ Ошибка загрузки перевода:', error);
    });
  }

  ngOnInit() {
    const savedLang = localStorage.getItem('currentLang') || 'ru'
    this.translocoService.setActiveLang(savedLang);

    this.apiUrlService.authApi.reissueAccess().subscribe(res => {
      this.tokenService.setToken(res.access_token)
    })
  }
}
