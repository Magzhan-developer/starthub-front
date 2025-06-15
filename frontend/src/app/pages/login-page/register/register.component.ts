import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import {NgForOf, NgIf} from '@angular/common';
import {appTranslator} from '../../../../../public/i18n/translocoExports';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {faEye, faEyeSlash} from '@fortawesome/free-solid-svg-icons';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {animate, style, transition, trigger} from '@angular/animations';
import {ApiUrlsService} from '../../../services/api-urls.service';
import {ContainerWithLoaderComponent} from '../../../components/container-with-loader/container-with-loader.component';
import {NotificationService} from '../../../components/notification/notification';

interface labelTextRegistration{
  labelText:string,
  frmCtrlName:string,
  placeholderText:string,
  type: string
}

@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    NgForOf,
    ReactiveFormsModule,
    NgIf,
    FaIconComponent,
    ContainerWithLoaderComponent
  ],
  standalone:true,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
  animations: [
    trigger('fadeSlideX', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateX(20px)' }))
      ])
    ])
  ]
})
export class RegisterComponent {
  t = appTranslator();
  registerForm: FormGroup;
  labelTextsRegistration:labelTextRegistration[] = [
    {labelText:'email_address',frmCtrlName:'emailRegister',placeholderText:'email_address',type:'email'},
    {labelText:'password',frmCtrlName:'passwordRegister',placeholderText:'enter_password',type:'password'}
    ,{labelText:'password',frmCtrlName:"repeatPasswordRegister",placeholderText:'password_repeat',type:'password'}];

  showPassword = false
  showPasswordRepeat = false
  private faEye = faEye;
  private faEyeSlash = faEyeSlash;
  isSubmitted = false;
  loading = false
  constructor(private fb:FormBuilder,
              private _router:Router,
              private ApiUrlsService:ApiUrlsService,
              private NotificationService: NotificationService) {
    this.registerForm = this.fb.group({
      emailRegister:['',[Validators.required,Validators.email]],
      passwordRegister:['',[Validators.required,Validators.minLength(6),this.strongPasswordValidator]],
      repeatPasswordRegister:['',[Validators.required,Validators.minLength(6)]],
    },{
      validators: this.passwordsMatchValidator
    })
  }

  strongPasswordValidator(control: AbstractControl): ValidationErrors | null {
    const value: string = control.value || '';

    const errors: ValidationErrors = {};

    if (value.length < 6) {
      errors['minLength'] = true;
    }

    if (value.length > 64) {
      errors['maxLength'] = true;
    }

    if (!/[a-z]/.test(value)) {
      errors['lowercase'] = true;
    }

    if (!/[A-Z]/.test(value)) {
      errors['uppercase'] = true;
    }

    if (!/\d/.test(value)) {
      errors['digit'] = true;
    }

    return Object.keys(errors).length > 0 ? errors : null;
  }

  passwordsMatchValidator(group: AbstractControl): ValidationErrors | null{
    const password = group.get('passwordRegister')?.value;
    const repeatPassword = group.get('repeatPasswordRegister')?.value;
    return password === repeatPassword ? null : { passwordsMismatch: true };
  }

  togglePassword(labelTextRegistration:labelTextRegistration){
    if(labelTextRegistration.frmCtrlName === 'passwordRegister'){
      this.showPassword = !this.showPassword;
    }else this.showPasswordRepeat = !this.showPasswordRepeat;
  }

  getInputType(controlName: string, type: string): string {
    if (type === 'email') {
      return 'email';
    }

    if (controlName === 'passwordRegister') {
      return this.showPassword ? 'text' : 'password';
    }

    if (controlName === 'repeatPasswordRegister') {
      return this.showPasswordRepeat ? 'text' : 'password';
    }

    return 'text';
  }

  getEyeIcon(controlName: string): any {
    if (controlName === 'passwordRegister') {
      return this.showPassword ? this.faEye : this.faEyeSlash;
    }
    if (controlName === 'repeatPasswordRegister') {
      return this.showPasswordRepeat ? this.faEye : this.faEyeSlash;
    }
    return this.faEyeSlash;
  }

  login(){
    this.isSubmitted = true;

    if (this.registerForm.invalid) {
      return;
    }
    this.loading = true

    const body = {
      email:this.registerForm.get('emailRegister')?.value,
      password:this.registerForm.get('passwordRegister')?.value,
      last_name:'testov',
      first_name:'test'
    }
    this.ApiUrlsService.authApi.register(body).subscribe({
      next:(res) => {
        this.loading = false
        if(res.code === 'SUCCESS'){
          this.NotificationService.success({successDescription:'title_success_register'})
          this._router.navigate(['login'])
        }
      },
      error:(err) => {
        this.loading = false
        if(err.error.code === 'EMAIL_ALREADY_EXISTS'){
          this.NotificationService.errorNotif({errorDescription:'title_user_already_exist'})
        }
        console.log('err:',err)
      },
      complete:() => {
        this.loading = false
      }
    })

  }
}
