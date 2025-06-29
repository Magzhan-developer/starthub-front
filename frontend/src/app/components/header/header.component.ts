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
  @Input() isBurgerMenuOpened!:boolean
  t = (key: string) => this.translocoService.translate(key);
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
  currentLanguage = this.translocoService.getActiveLang() === 'ru' ? 'РУС' : 'ҚАЗ'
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
  isUserLoggedIn  = false;
  userData !:userProfileInterface
  constructor(private _router:Router,
              private _urlService:ApiUrlsService,
              private authService:AuthService) {
  }
  @HostListener('window:resize', ['$event'])

  ngOnInit() {
    this.authService.checkAuth().subscribe({
      next: data => {
        this.isUserLoggedIn = data
      }
    })
    this._urlService.profileApi.getUserOwnProfile().subscribe({
      next: data => {
        this.userData = data
      }
    })

    // this._urlService.profileApi.getUserProfileInformation().subscribe({
    //   next: (res:ProfileInfoResponse) => {
    //     if(res?.response_code === 'SUCCESS'  && res.data){
    //       this.userFullName = res.data.user_fullName
    //     }
    //   },
    //   error:(err) => {
    //     console.error('Ошибка при загрузке профиля:',err)
    //   }
    // })
  }

  languageSwitcher($event:any){
    const currentLang = this.translocoService.getActiveLang();
    this.translocoService.setActiveLang($event.currentTarget.id.split('_')[1]);
    localStorage.setItem('currentLang',$event.currentTarget.id.split('_')[1]);
    this.currentLanguage = this.translocoService.getActiveLang() === 'ru' ? 'РУС' : 'ҚАЗ'
  }

  onBurgerMenuChanged(event: Event) {
    const input = event.target as HTMLInputElement;
    this.isBurgerMenuOpened = input.checked;
    this.isBurgerMenuExpanded.emit(this.isBurgerMenuOpened);
  }

  navigateByUrl(url:string){
    this._router.navigate([url])
  }

  protected readonly faUserCircle = faUserCircle;
}
