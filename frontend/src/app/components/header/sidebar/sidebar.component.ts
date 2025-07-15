import {Component, Input, OnInit} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {TranslocoPipe} from '@ngneat/transloco';
import {StaticMethodsService} from '../../../utils/static-methods.service';
import {ApiUrlsService, userProfileInterface} from '../../../services/api-urls.service';
import {environment} from '../../../core/environments/environment';
import {NotificationService} from '../../notification/notification.service';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faArrowRightFromBracket} from '@fortawesome/free-solid-svg-icons';
import {MatButtonModule} from '@angular/material/button';
import {TokenService} from '../../../services/token-service';

@Component({
  selector: 'app-sidebar',
  imports: [
    NgForOf,
    TranslocoPipe,
    NgIf,
    FaIconComponent,
    MatButtonModule
  ],
  standalone:true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit{
  @Input() isBurgerMenuOpened!:boolean
  @Input() isUserAuthorized!:boolean
  userInfo!:userProfileInterface
  readonly navigationChildren = [
    {
      isQuitSystem:false,
      iconPath:'profile.svg',
      translationCode:'sidebarTranslations.profile',
      linkToThePage:'/profile',
    },
    {
      isQuitSystem:false,
      iconPath:'mainPanel.svg',
      translationCode:'sidebarTranslations.mainPanel',
      linkToThePage:'/',
    },{
      isQuitSystem:false,
      iconPath:'projects.svg',
      translationCode:'sidebarTranslations.projects',
      linkToThePage:'/catalog',
    },{
      isQuitSystem:false,
      iconPath:'faq.svg',
      translationCode:'sidebarTranslations.faq',
      linkToThePage:'/help',
    },
    {
      isQuitSystem:false,
      iconPath:'contactUs.svg',
      translationCode:'sidebarTranslations.contactUs',
      linkToThePage:'/contact-us',
    },
    {
      isQuitSystem:false,
      iconPath:'setting.svg',
      translationCode:'sidebarTranslations.settings',
      linkToThePage:'/profile',
    }
  ]
  constructor(private staticMethods: StaticMethodsService,private ApiUrlsService:ApiUrlsService,private notification: NotificationService,private tokenService:TokenService) {
  }


  ngOnInit() {
    this.ApiUrlsService.profileApi.getUserOwnProfile().subscribe({
      next:(res:userProfileInterface) => {
        this.userInfo = res
      },
      error :(err) => {
        console.error('Ошибка при получении данных пользователя:',err)
        this.staticMethods.saveNavigate('')
      }
    })
  }

  checkForValidInternalUrl(url:string){
    return this.staticMethods.isSafeInternalUrl(url)
  }

  onClickQuit(){
    this.staticMethods.saveNavigate('sign-out')
  }

  protected readonly faArrowRightFromBracket = faArrowRightFromBracket;
}
