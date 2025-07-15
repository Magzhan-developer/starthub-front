import {Component, Input, OnInit} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {TranslocoPipe} from '@ngneat/transloco';
import {StaticMethodsService} from '../../../utils/static-methods.service';
import {ApiUrlsService, userProfileInterface} from '../../../services/api-urls.service';
import {environment} from '../../../core/environments/environment';
import {NotificationService} from '../../notification/notification.service';

@Component({
  selector: 'app-sidebar',
  imports: [
    NgForOf,
    TranslocoPipe,
    NgIf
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
      iconPath:'mainPanel.svg',
      translationCode:'sidebarTranslations.mainPanel',
      linkToThePage:'/',
    },{
      iconPath:'projects.svg',
      translationCode:'sidebarTranslations.projects',
      linkToThePage:'/catalog',
    },{
      iconPath:'faq.svg',
      translationCode:'sidebarTranslations.faq',
      linkToThePage:'/help',
    },{
      iconPath:'profile.svg',
      translationCode:'sidebarTranslations.profile',
      linkToThePage:'/profile',
    },
    {
      iconPath:'contactUs.svg',
      translationCode:'sidebarTranslations.contactUs',
      linkToThePage:'/contact-us',
    },
    {
      iconPath:'setting.svg',
      translationCode:'sidebarTranslations.settings',
      linkToThePage:'/profile',
    }
  ]
  constructor(private staticMethods: StaticMethodsService,private ApiUrlsService:ApiUrlsService,private notification: NotificationService) {
  }

  ngOnInit() {
    this.ApiUrlsService.profileApi.getUserOwnProfile().subscribe({
      next:(res:userProfileInterface) => {
        this.userInfo = res
      },
      error :(err) => {
        if(!environment.production){
          this.notification.errorNotif({errorDescription:"cannotGetUserDataInLogin_developerCheck"})
          console.error('Ошибка при получении данных пользователя:',err)
        }
        this.staticMethods.saveNavigate('')
      }
    })
  }

  checkForValidInternalUrl(url:string){
    return this.staticMethods.isSafeInternalUrl(url)
  }

}
