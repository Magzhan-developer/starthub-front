import {Component, inject, Input} from '@angular/core';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {MatButton} from '@angular/material/button';
import {TranslocoService} from '@ngneat/transloco';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {Router} from '@angular/router';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-burger-menu',
  imports: [
    MatButton,
    MatMenuTrigger,
    MatMenu,
    NgForOf,
    MatMenuItem,
    NgIf,
    NgClass,
    MatIcon
  ],
  standalone:true,
  templateUrl: './burger-menu.component.html',
  styleUrl: './burger-menu.component.css'
})
export class BurgerMenuComponent {
  @Input() isBurgerMenuOpened = false;
  isUserLoggedIn = true
  userFullName: string | undefined = ''
  private translocoService = inject(TranslocoService);
  currentLanguage = this.translocoService.getActiveLang() === 'ru' ? 'РУС' : 'ҚАЗ'
  t = (key: string) => this.translocoService.translate(key);
  languageItems = [
    {
      langId:'lang_ru',
      langName:'РУС'
    },
    {
      langId:'lang_kz',
      langName:'ҚАЗ'
    }
  ]
  profileItems = [
    {
      profileItemId:'view_profile_button',
      profileItemName:'view_profile',
      iconName:'perm_identity',
      destinationPath:'profile'
    },
    {
      profileItemId:'log_out_button',
      profileItemName:'log_out',
      iconName:'logout',
      destinationPath: 'sign-out'
    }
  ]
  navigationChildren = [
    {
      translationCode:'projects',
      linkToThePage:'../catalog',
    },{
      translationCode:'faq',
      linkToThePage:'../help',
    },{
      translationCode:'blog',
      linkToThePage:'../blog',
    }
  ]

  constructor(private _router:Router) {
  }

  languageSwitcher($event:any){
    const currentLang = this.translocoService.getActiveLang();
    this.translocoService.setActiveLang($event.currentTarget.id.split('_')[1]);
    localStorage.setItem('currentLang',$event.currentTarget.id.split('_')[1]);
    this.currentLanguage = this.translocoService.getActiveLang() === 'ru' ? 'РУС' : 'ҚАЗ'
  }
  navigateByUrl(url:string){
    this._router.navigate([url])
  }

}
