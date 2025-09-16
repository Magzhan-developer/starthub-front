import {Component, Input, OnInit} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {TranslocoPipe} from '@ngneat/transloco';
import {StaticMethodsService} from '../../../utils/static-methods.service';
import {ApiUrlsService, userProfileInterface} from '../../../services/api-urls.service';
import {NotificationService} from '../../notification/notification.service';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faArrowRightFromBracket, faUser} from '@fortawesome/free-solid-svg-icons';
import {MatButtonModule} from '@angular/material/button';
import {TokenService} from '../../../services/token-service';
import {navigationChildren} from '../../../constants';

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
  navigationChildren = navigationChildren
  constructor(private staticMethods: StaticMethodsService,
              private ApiUrlsService:ApiUrlsService,
              private notification: NotificationService,
              private tokenService:TokenService) {
  }


  ngOnInit() {
    this.ApiUrlsService.profileApi.getUserOwnProfile().subscribe({
      next:(res:userProfileInterface) => {
        this.userInfo = res
      },
      error :(err) => {
        console.error('Ошибка при получении данных пользователя:',err)
      }
    })
    const tokenInfo = this.tokenService.decryptToken()
    if(tokenInfo){
      this.navigationChildren = this.navigationChildren.filter(navElem => {
        return tokenInfo.roles.some(role => navElem.accessableRoles.includes(role))
      })
    }else{
      this.navigationChildren = this.navigationChildren.filter(navElem => {
        return navElem.accessableRoles.includes('user')
      })
    }
  }

  checkForValidInternalUrl(url:string){
    return this.staticMethods.isSafeInternalUrl(url)
  }

  onClickQuit(){
    this.staticMethods.saveNavigate('sign-out')
  }

  protected readonly faArrowRightFromBracket = faArrowRightFromBracket;
  protected readonly faUser = faUser;
  protected readonly URLSearchParams = URLSearchParams;
}
