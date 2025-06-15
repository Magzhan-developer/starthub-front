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
import {ApiUrlsService} from '../../services/api-urls.service';
import {TranslocoPipe} from '@ngneat/transloco';
import {NotificationService} from '../../components/notification/notification';
import {ContainerWithLoaderComponent} from '../../components/container-with-loader/container-with-loader.component';
import {Store} from '@ngrx/store';
import {loadUser} from '../../store/user/user.actions';
import {selectUser} from '../../store/user/user.selector';


export interface authResponseInterface {
  detail:string,
  code:string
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
  constructor(private fb:FormBuilder,
                private _router:Router,
              private ApiUrlsService:ApiUrlsService,
              private notification: NotificationService,
              private store : Store
              ) {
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
            this.loading = false
            this.notification.success({
              successDescription:'weAreHappyToSeeYou_success',
              successTitle:'welcome_success'
            })
          }
          this.store.dispatch(loadUser())
          this._router.navigate([''])
        },
        error:err => {
          this.loading = false
          this.notification.errorNotif({})
        }
      })
    }
}
