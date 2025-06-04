import {Component, inject} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup, FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import {MatButtonModule } from '@angular/material/button';
import {NgForOf, NgIf, NgStyle} from '@angular/common';
import {MatCard, MatCardContent, MatCardHeader} from '@angular/material/card';
import {Router} from '@angular/router';
import {MatProgressBar} from '@angular/material/progress-bar';
import {ApiUrlsService} from '../../services/api-urls.service';
import {ToastrService} from 'ngx-toastr';
import {AuthResponseInterface} from '../../interfaces/authResponseInterface';
import {TranslocoPipe, TranslocoService} from '@ngneat/transloco';
import {NotificationService} from '../../components/notification/notification';

export interface authResponseInterface {
  detail:string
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
  ],
  standalone:true,
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent{
    loginForm: FormGroup;
    authorizationStatus:string | 'login' | 'register';
    formSubmitted = false;

    labelTextsLogin = [
      {labelText:'email_address_short',frmCtrlName:'email',placeholderText:'email_address',type:'email'},
      {labelText:'password',frmCtrlName:'password',placeholderText:'enter_password',type:'password'}];

    loading:boolean = false
  constructor(private fb:FormBuilder,
                private _router:Router,
              private ApiUrlsService:ApiUrlsService,
              private notification: NotificationService) {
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
      this.ApiUrlsService.authApi.login(this.loginForm.value).subscribe({
        next:(res:authResponseInterface) => {
          if(res.detail === 'success'){
            this.notification.success({
              successDescription:'weAreHappyToSeeYou_success',
              successTitle:'welcome_success'
            })
            this._router.navigate(['/'])

          }
        },
        error:err => {
          this.notification.errorNotif({})
        }
      })
    }

    // submitForm(){
    //   this.loading = true;
    //
    //   const body = {
    //     username: this.authorizationStatus === 'login'
    //       ? this.loginForm.get('email')?.value || ''
    //       : this.loginForm.get('emailRegister')?.value || '',
    //
    //     password: this.authorizationStatus === 'login'
    //       ? this.loginForm.get('password')?.value || ''
    //       : this.loginForm.get('passwordRegister')?.value || '',
    //     auth_mode: this.authorizationStatus
    //   };
    //
    //   // @ts-ignore
    //   this.ApiUrlsService.authApi['authorizationApi'](body).subscribe<AuthResponseInterface>({
    //     next: (res:AuthResponseInterface) => {
    //       switch (res.AUTH_STATUS){
    //         case 'SUCCESS_LOGIN':
    //           this.toastr.success(this.t('weAreHappyToSeeYou_success'),this.t('welcome_success'), {
    //             positionClass: 'toast-top-right'
    //           })
    //           localStorage.setItem('accessToken',res.access_token)
    //           setTimeout(() => {
    //             this._router.navigate(['']);
    //           }, 1000);
    //           break
    //         case 'SUCCESS_REGISTER':
    //           this.toastr.success(this.t('title_success_register'),this.t('title_success'), {
    //             positionClass: 'toast-top-right'
    //           })
    //           break
    //         default:
    //           this.toastr.error(this.t('title_error_desc'),this.t('title_error'), {
    //             positionClass: 'toast-top-right'
    //           })
    //       }
    //     },
    //     error: (err) => {
    //       switch (err.error.AUTH_STATUS){
    //         case 'USER_NOT_EXISTS':
    //           this.toastr.error(this.t('title_user_not_exist'),this.t('title_error'), {
    //             positionClass: 'toast-top-right'
    //           })
    //           break
    //         case 'INCORRECT_PASSWORD':
    //           this.toastr.error(this.t('title_entered_invalid_pass'),this.t('title_error'), {
    //             positionClass: 'toast-top-right'
    //           })
    //           break
    //         case 'ALREADY_EXISTS':
    //           this.toastr.error(this.t('title_user_already_exist'),this.t('title_error'), {
    //             positionClass: 'toast-top-right'
    //           })
    //           break
    //         default:
    //           this.toastr.error(this.t('title_error_desc'),this.t('title_error'), {
    //             positionClass: 'toast-top-right'
    //           })
    //       }
    //       this.loading = false;
    //     },
    //     complete: () => {
    //       this.loading = false;
    //     }
    //   });
    // }
}
