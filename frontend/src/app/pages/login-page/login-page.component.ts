import {Component} from '@angular/core';
import {
  FormBuilder,
  FormGroup, FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {MatButtonModule } from '@angular/material/button';
import {NgForOf, NgIf, NgStyle} from '@angular/common';
import {MatCard, MatCardContent, MatCardHeader} from '@angular/material/card';
import {Router} from '@angular/router';
import {MatProgressBar} from '@angular/material/progress-bar';
import {ApiUrlsService, userProfileInterface} from '../../services/api-urls.service';
import {TranslocoPipe} from '@ngneat/transloco';
import {ContainerWithLoaderComponent} from '../../components/container-with-loader/container-with-loader.component';
import {StaticMethodsService} from '../../utils/static-methods.service';
import {NotificationService} from '../../components/notification/notification.service';
import {TokenService} from '../../services/token-service';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faEye, faEyeSlash} from '@fortawesome/free-solid-svg-icons';
import {defer} from 'rxjs';

export interface authResponseInterface {
  detail:string,
  code:string,
  access_token:string
}


@Component({
  selector: 'app-login-page',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    NgForOf,
    MatCard,
    MatCardHeader,
    MatCardContent,
    NgIf,
    MatProgressBar,
    NgStyle,
    FormsModule,
    TranslocoPipe,
    ContainerWithLoaderComponent,
    FaIconComponent,
  ],
  standalone:true,
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent{
    loginForm: FormGroup;
    authorizationStatus:string | 'login' | 'register';
    formSubmitted = false;
    loading = false
    showPassword = false
  constructor(private fb:FormBuilder,
                private _router:Router,
              private ApiUrlsService:ApiUrlsService,
              private notification: NotificationService,
              private staticMethods:StaticMethodsService,
              private tokenService:TokenService) {
      this.loginForm = this.fb.group({
        email:['',[Validators.required,Validators.email]],
        password:['',[Validators.required,Validators.minLength(6)]],
      })
      this.authorizationStatus = 'login'
    }

    login(){
      this.formSubmitted = true
      if(this.loginForm.invalid){
        this.loginForm.markAllAsTouched()
        return
      }
      this.loading = true
      this.ApiUrlsService.authApi.login(this.loginForm.value).subscribe({
        next:(res:authResponseInterface) => {
          if(res.code === 'SUCCESS'){
            this.tokenService.setToken(res.access_token)
            this.loading = false
            this.notification.success({
              successDescription:'weAreHappyToSeeYou_success',
              successTitle:'welcome_success'
            })
            this.staticMethods.saveNavigate('/')
            // this.ApiUrlsService.profileApi.getUserOwnProfile().subscribe({
            //   next:(res:userProfileInterface) => {
            //     if(!(res.first_name && res.last_name)){
            //       this.staticMethods.saveNavigate('profile')
            //     }else this.staticMethods.saveNavigate('')
            //   },
            //   error :(err) => {
            //     this.staticMethods.saveNavigate('')
            //     console.log(err)
            //   }
            // })
          }
        },
        error:err => {
          this.loading = false
          switch (err.error.code){
            case "UNAUTHORIZED":
              this.notification.errorNotif({errorDescription:'wrongEmailOrPassword'})
              break
            case "INVALID_PASSWORD_FORMAT":
              this.notification.errorNotif({errorDescription:'incorrectPasswordFormat'})
              break
            default:
              this.notification.errorNotif({})

          }
        }
      })
    }

  togglePassword(){
      this.showPassword = !this.showPassword;
  }

  protected readonly faEye = faEye;
  protected readonly faEyeSlash = faEyeSlash;
}
