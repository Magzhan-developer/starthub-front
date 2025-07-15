import {Component, inject, OnInit} from '@angular/core';
import {MatCard, MatCardContent, MatCardHeader, MatCardImage} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {Router} from '@angular/router';
import {TranslocoService} from '@ngneat/transloco';
import {StaticMethodsService} from '../../utils/static-methods.service';
import {ApiUrlsService} from '../../services/api-urls.service';
import {NotificationService} from '../../components/notification/notification.service';
import {TokenService} from '../../services/token-service';

@Component({
  selector: 'app-sign-out',
  imports: [
    MatCard,
    MatCardImage,
    MatCardHeader,
    MatCardContent,
    MatButtonModule
  ],
  standalone:true,
  templateUrl: './sign-out.component.html',
  styleUrl: './sign-out.component.css'
})
export class SignOutComponent implements OnInit{
  private translocoService = inject(TranslocoService);
  currentLang = this.translocoService.getActiveLang();
  t = (key: string) => this.translocoService.translate(key);

  seconds = 5
  constructor(private staticMethods:StaticMethodsService,
              private apiUrlService:ApiUrlsService,
              private notification:NotificationService,
              private tokenService:TokenService) {}
  ngOnInit() {
    this.secondTaker()
  }

  secondTaker() {
    const interval = setInterval(() => {
      if (this.seconds > 0) {
        this.seconds -= 1;
      } else {
        clearInterval(interval);
        this.navigateToLogin()
      }
    }, 1000);
  }

  navigateToLogin(){
    this.apiUrlService.authApi.logout().subscribe({
      next:(res) => {
        if(res.detail === 'SUCCESS'){
          this.tokenService.clearToken()
          this.staticMethods.saveNavigate('/login')
        }
      },
      error:(err) => {
        this.notification.errorNotif({})
      }
    })
  }



}
