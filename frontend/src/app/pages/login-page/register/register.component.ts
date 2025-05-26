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
import {NgForOf} from '@angular/common';
import {appTranslator} from '../../../../../public/i18n/translocoExports';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    NgForOf,
    ReactiveFormsModule
  ],
  standalone:true,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  t = appTranslator();
  registerForm: FormGroup;
  labelTextsRegistration = [
    {labelText:'email_address',frmCtrlName:'emailRegister',placeholderText:'email_address',type:'email'},
    {labelText:'password',frmCtrlName:'passwordRegister',placeholderText:'enter_password',type:'password'}
    ,{labelText:'password',frmCtrlName:"repeatPasswordRegister",placeholderText:'password_repeat',type:'password'}];
  constructor(private fb:FormBuilder,
              private _router:Router,
              // private ApiUrlsService:ApiUrlsService,
              private toastr: ToastrService) {
    this.registerForm = this.fb.group({
      emailRegister:['',[Validators.required,Validators.email]],
      passwordRegister:['',[Validators.required,Validators.minLength(6)]],
      repeatPasswordRegister:['',[Validators.required,Validators.minLength(6)]],
    },{ validators: this.passwordsMatchValidator })
  }

  passwordsMatchValidator(group: AbstractControl): ValidationErrors | null{
    const password = group.get('passwordRegister')?.value;
    const repeatPassword = group.get('repeatPasswordRegister')?.value;
    return password === repeatPassword ? null : { passwordsMismatch: true };
  }

  login(){

  }
}
