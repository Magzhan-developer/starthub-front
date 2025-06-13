import { Component } from '@angular/core';
import {NgForOf, NgIf, NgStyle} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {TranslocoPipe} from '@ngneat/transloco';
import {RouterLink} from '@angular/router';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faEye, faEyeSlash} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-password-forget',
  imports: [
    NgIf,
    ReactiveFormsModule,
    TranslocoPipe,
    RouterLink,
    NgForOf,
    NgStyle,
    FaIconComponent
  ],
  standalone:true,
  templateUrl: './password-forget.component.html',
  styleUrl: './password-forget.component.css'
})
export class PasswordForgetComponent {
  passwordForgetStages = ['passwordForget','enterCode','createNewPass']
  currentStage = 'passwordForget'
  passwordForgetForm: FormGroup;
  codeDigitsVariables = [
    {
      formControlName: 'codeDigit1',
    },
    {
      formControlName: 'codeDigit2',
    },
    {
      formControlName: 'codeDigit3',
    },
    {
      formControlName: 'codeDigit4',
    },
  ]
  showPassword1 = false
  showPassword2 = false
  constructor(private fb:FormBuilder) {
    this.passwordForgetForm = this.fb.group({
      email:['',[Validators.required,Validators.email]],
      codeDigit1:['',[Validators.required,Validators.minLength(1),Validators.maxLength(1)]],
      codeDigit2:['',[Validators.required,Validators.minLength(1),Validators.maxLength(1)]],
      codeDigit3:['',[Validators.required,Validators.minLength(1),Validators.maxLength(1)]],
      codeDigit4:['',[Validators.required,Validators.minLength(1),Validators.maxLength(1)]],
      newPass:['',[Validators.required]],
      newPassRepeat:['',[Validators.required]]
    })
  }


  togglePassword(inputNumber:string){
    if(inputNumber === 'first'){
      this.showPassword1 = !this.showPassword1
    }else this.showPassword2 = !this.showPassword2
  }

  sendCodeOneMoreTime(){
    console.log('aaaa')
  }

  nextStep(){
    if(this.currentStage === 'passwordForget'){
      this.currentStage = 'enterCode'
    }else if(this.currentStage === 'enterCode'){
      this.currentStage = 'createNewPass'
    }

    return
  }

  protected readonly faEye = faEye;
  protected readonly faEyeSlash = faEyeSlash;
}
