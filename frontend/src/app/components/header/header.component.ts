import {Component, EventEmitter, HostListener, inject, Input, OnInit, Output} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {NgClass, NgForOf, NgIf, NgStyle} from '@angular/common';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {Router} from '@angular/router';
import {ApiUrlsService, userProfileInterface} from '../../services/api-urls.service';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../../auth/auth.service';
import {faUserCircle} from '@fortawesome/free-solid-svg-icons';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {StaticMethodsService} from '../../utils/static-methods.service';

interface langInterface{
  langId:string,
  langName:string,
  iconPath:string
}

@Component({
  selector: 'app-header',
  imports: [TranslocoModule, NgForOf, MatMenu, MatButton, MatMenuItem, MatMenuTrigger, NgIf, MatIcon, MatIconButton, MatIconModule, NgClass, FormsModule, FaIconComponent],
  standalone:true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  private translocoService = inject(TranslocoService);
  @Output() isBurgerMenuExpanded = new EventEmitter<boolean>();
  @Output() isUserAuthorized = new EventEmitter<boolean>();
  @Input() isBurgerMenuOpened!:boolean
  t = (key: string) => this.translocoService.translate(key);
  currentLanguage!:string
  languageItems = [
    {
      langId:'lang_en',
      langName:'ENG',
      iconPath:'en-flag.png'
    },
    {
      langId:'lang_ru',
      langName:'РУС',
      iconPath:'ru-flag.png'
    },
    {
      langId:'lang_kz',
      langName:'ҚАЗ',
      iconPath:'kz-flag.png'
    }
  ]
  currentLanguageIconPath = 'ru-flag.png'
  isUserLoggedIn  = false;
  userData !:userProfileInterface
  langMap: Record<string, string> = {
    ru: 'РУС',
    en: 'ENG',
    kz: 'ҚАЗ'
  };
  constructor(private _router:Router,
              private _urlService:ApiUrlsService,
              private authService:AuthService,
              private staticMethods:StaticMethodsService) {
  }
  ngOnInit() {
    const foundedLangItem = this.languageItems.find(elem => elem.langId.split('_')[1] === this.translocoService.getActiveLang()) ?? this.languageItems[0]
    this.currentLanguage = foundedLangItem.langName
    this.currentLanguageIconPath = foundedLangItem.iconPath
    this.authService.checkAuth().subscribe({
      next: data => {
        this.isUserLoggedIn = data
        this.isUserAuthorized.emit(data)
      }
    })
    this._urlService.profileApi.getUserOwnProfile().subscribe({
      next: data => {
        this.userData = data
      }
    })
  }

  languageSwitcher(langItem:langInterface){
    const lang = langItem.langId.split('_')[1];
    this.translocoService.setActiveLang(lang);
    localStorage.setItem('currentLang', lang);
    this.currentLanguage = this.langMap[lang] ?? lang.toUpperCase();
    this.currentLanguageIconPath = langItem.iconPath
  }

  isSafeUrl(url: string): boolean {
    return url.startsWith('/') || url.startsWith('./') || url.startsWith('../');
  }

  sanitizeId(id: string): string {
    return id.replace(/[^a-zA-Z0-9\-_:.]/g, '');
  }

  onBurgerMenuChanged(event: Event) {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    const input = event.target as HTMLInputElement;
    this.isBurgerMenuOpened = input.checked;
    this.isBurgerMenuExpanded.emit(this.isBurgerMenuOpened);
  }

  navigateByUrl(url:string){
    this.staticMethods.saveNavigate(url)
  }

  protected readonly faUserCircle = faUserCircle;
}
