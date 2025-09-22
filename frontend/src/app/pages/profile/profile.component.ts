import {ApiUrlsService, userProfileInterface} from '../../services/api-urls.service';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {NgClass, NgForOf, NgIf, NgStyle} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CountryISO, NgxIntlTelInputModule, SearchCountryField} from 'ngx-intl-tel-input';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {ActivatedRoute, Router} from '@angular/router';
import {v4 as uuidv4} from 'uuid';
import {TranslocoPipe} from '@ngneat/transloco';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faCancel, faImage, faXmark} from '@fortawesome/free-solid-svg-icons';
import {animate, style, transition, trigger} from '@angular/animations';
import {ContainerWithLoaderComponent} from '../../components/container-with-loader/container-with-loader.component';
import {StaticMethodsService} from '../../utils/static-methods.service';
import {NotificationService} from '../../components/notification/notification.service';
import {HttpParams} from '@angular/common/http';
import {BasicProjectCardComponent} from '../../components/basic-project-card/basic-project-card.component';
import {ProjectDetailedInfo} from '../../interfaces/projectData/projectInfoInterface';
import {Component, OnInit} from '@angular/core';
@Component({
  selector: 'app-profile',
  imports: [
    MatProgressSpinnerModule,
    NgClass,
    NgIf,
    ReactiveFormsModule,
    NgxIntlTelInputModule,
    NgForOf,
    MatDialogModule,
    MatIconModule,
    TranslocoPipe,
    NgStyle,
    FaIconComponent,
    ContainerWithLoaderComponent,
    BasicProjectCardComponent
  ],
  templateUrl: './profile.component.html',
  standalone: true,
  styleUrl: './profile.component.css',
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(20px)' }))
      ])
    ])
  ]

})
export class ProfileComponent implements OnInit{
  isLoadingPage = false
  profileForm: FormGroup;
  selectedTab = 'profile'
  currentMode = 'show'
  // userFavouriteProjects:ProjectDetailedInfo[] = []
  myProjects:ProjectDetailedInfo[] = []
  profileTabs = [
    {
      tabName:'profilePage.tabs.profile',
      tabValue:'profile',
    },{
      tabName:'profilePage.tabs.myProjects',
      tabValue:'myProjects',
    },
    // {
    //   tabName:'profilePage.tabs.supportedProjects',
    //   tabValue:'supportedProjects',
    // },{
    //   tabName:'profilePage.tabs.chosenProjects',
    //   tabValue:'chosenProjects',
    // },
  ]
  defaultFilter = {
    currentTab:this.selectedTab,
  }
  formattedPhone = ''
  formSubmitted = false
  imagePreview: string | null = null;
  selectedFile: File | null = null;
  originalProfileInfo:any
  constructor(private _urlService:ApiUrlsService,
              private fb:FormBuilder,
              private _dialog:MatDialog,
              private _router:Router,
              private _activatedRoute:ActivatedRoute,
              private staticMethods:StaticMethodsService,
              private notification:NotificationService) {
      this.profileForm = this.fb.group({
        first_name:['',[Validators.required]],
        last_name:['',[Validators.required]],
        user_phoneNumber:['',[Validators.required,Validators.minLength(11)], Validators.pattern(/^\d{11}$/)],
        description:['',Validators.required],
        picture:['',],
        email:['',Validators.required]
      })
    this.profileForm.get('user_phoneNumber')?.clearAsyncValidators();
  }
  ngOnInit() {
    const queryParams = this.staticMethods.getQueryParams()
    if (queryParams && queryParams['currentTab']) {
      this.selectedTab = queryParams['currentTab'];
    } else {
      this.staticMethods.updateQueryParams(this.defaultFilter);
    }
    if(this.selectedTab === 'profile'){
      this.reloadProfileData()
    }else if(['chosenProjects','myProjects'].includes(this.selectedTab)){
      this.getProjects(this.selectedTab as 'chosenProjects' | 'myProjects')
    }
  }

  reloadProfileData(){
    this.isLoadingPage = true
    this._urlService.profileApi.getUserOwnProfile().subscribe({
      next: (res:userProfileInterface) => {
        if(res['last_name'] === 'default last name') res['last_name'] = ''
        if(res['first_name'] === 'default first name') res['first_name'] = ''
        if(res['phone_numbers'].length > 0) this.profileForm.patchValue({user_phoneNumber:res['phone_numbers'][0]})
        this.profileForm.patchValue(res)
        this.originalProfileInfo = this.profileForm.getRawValue()
        this.isLoadingPage = false
      },
      error:(err) => {
        console.error('Ошибка при загрузке профиля:',err)
        this.isLoadingPage = false
      }
    })
  }

  getProjects(projectType:'chosenProjects' | 'myProjects'){
    this.isLoadingPage = true
    //избранные проекты пользователя
    if(projectType === 'chosenProjects'){
      // this._urlService.profileApi.getUserFavouriteProjects().subscribe({
      //   next: (res) => {
      //     this.userFavouriteProjects = res
      //     this.isLoadingPage = false
      //   },
      //   error:(err) => {
      //     console.error(err)
      //     this.isLoadingPage = false
      //   }
      // })
    }else{
      const params = new HttpParams().set('limit', 10)
      this._urlService.profileApi.getUserProjects(params).subscribe({
        next:data => {
          this.myProjects = data
          this.isLoadingPage = false
        },
        error:err => {
          console.error('Ошибка:',err)
          this.notification.errorNotif({errorDescription:'errorLoadingProjects'})
          this.isLoadingPage = false
        }
      })
    }
  }

  onClickSaveButton($event:any){
    $event.stopPropagation()
  }
  onChangeSaveButtonValue = ($event:any,cardId:number) => {
    const input = $event.currentTarget as HTMLInputElement;
    this.isLoadingPage = true
    if (input?.checked) {
      this._urlService.project.addToFavourites(cardId).subscribe({
        next:data => {
          this.notification.success({successDescription:"successAddToFavourites"})
          this.isLoadingPage = false
        },
        error:err => {
          if(err.error.code === 'USER_FAVORITE_ALREADY_EXISTS'){
            this.notification.errorNotif({errorDescription:'projectAlreadyInFavourites'})
          }
          // this.loadProjects()
        },
        complete:() => {
          this.getProjects(this.selectedTab as 'chosenProjects' | 'myProjects')
        }
      })
    } else {
      this._urlService.project.removeFromFavourites(cardId).subscribe({
        next:data => {
          this.notification.success({successDescription:"successAddToFavourites"})
          this.isLoadingPage = false
        },
        error:err => {
          if(err.error.code === 'USER_FAVORITE_ALREADY_EXISTS'){
            this.notification.errorNotif({errorDescription:'projectAlreadyInFavourites'})
          }
          // this.loadProjects()
        },
        complete:() => {
          this.getProjects(this.selectedTab as 'chosenProjects' | 'myProjects')
        }
      })
    }
  }

  isFormChanged(): boolean {
    return JSON.stringify(this.profileForm.getRawValue()) !== JSON.stringify(this.originalProfileInfo);
  }

  getChangedKeys(): string[] {
    const currentValue = this.profileForm.getRawValue();
    const changedKeys: string[] = [];

    for (const key in currentValue) {
      if (currentValue.hasOwnProperty(key)) {
        let originalValue;
        const current = currentValue[key];
        if(this.originalProfileInfo){
          originalValue = this.originalProfileInfo[key]
        }

        // Простое сравнение — для примитивов
        if (originalValue !== current) {
          changedKeys.push(key);
        }
      }
    }

    return changedKeys;
    }

  navigateToPage(route:string){
    this.staticMethods.saveNavigate(route)
  }

  changeTab(tabValue:string){
    this.selectedTab = tabValue
    this.staticMethods.updateQueryParams({...this.defaultFilter,currentTab:tabValue})
    if(tabValue === 'profile'){
      this.reloadProfileData()
    }else if(['chosenProjects','myProjects'].includes(tabValue)){
      this.getProjects(tabValue as 'chosenProjects' | 'myProjects')
    }
  }
  onEdit(){
    this.currentMode = 'edit'
  }


  onEditPhoto($event:any){
    const input = $event.target as HTMLInputElement
    if(input.files && input.files[0]){
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      this.staticMethods.checkIfOneFormat(input.files[0],"png").then(isPNG => {
        if (isPNG) {
          reader.onload = () => {
            this.imagePreview = reader.result as string;
            input.value = ''
          };
          this.profileForm.get('picture')?.setValue(this.selectedFile)
          // @ts-ignore
          reader.readAsDataURL(this.selectedFile);
        } else {
          this.notification.warning({
            warningDescription:'onlyPngAllowed'
          })
        }
      });

    }
  }
  deletePhoto(){
    this.imagePreview = ''
    this.profileForm.get('picture')?.setValue('');
  }

  navigateByRoute(route:string,id?:string){
    if(route === 'project'){
     return this._router.navigate([route,id])
    }
    return this._router.navigate([route])
  }

  getUuidValue(id:string | number){
    const additionalString = `_project_${id}`
    return  uuidv4().slice(0,12) + additionalString;
  }

  onPhoneInput($event:any){
    this.formattedPhone = this.staticMethods.onPhoneInput(this.profileForm,'user_phoneNumber',$event)
    console.log('this.formattedPhone:',this.profileForm.get('user_phoneNumber')?.value)
  }

  saveProfileEdit(){
    this.formSubmitted = true
    if(this.profileForm.invalid){
      console.log('invalid')
      return
    }
    const changedKeys = this.getChangedKeys()
    console.log('changedKeys:',changedKeys)
    let body:any = {}
    changedKeys.forEach(key => {
      if (key === 'user_phoneNumber') {
        body.add_phone = this.profileForm.value['user_phoneNumber'].startsWith('+') ? this.profileForm.value['user_phoneNumber'] : '+' + this.profileForm.value['user_phoneNumber'];
        if(this.originalProfileInfo){
          body.remove_phone = this.originalProfileInfo['user_phoneNumber'];
        }
      }else if(key === 'picture'){
        body['profile_picture'] = this.profileForm.value['picture']
      }else{
        body[key] = this.profileForm.value[key];
      }
    })
    this.isLoadingPage = true
    body = this.staticMethods.jsonToFormData(body)
    this._urlService.profileApi.updateUserProfile(body).subscribe({
      next:res => {
        if(res.code === 'SUCCESS'){
          this.notification.success({successDescription:'profilePage.notificationMessages.successSaveProfile'})
        }
        this.isLoadingPage = false
        this.reloadProfileData()
      },
      error:err => {
        this.isLoadingPage = false
        let errorDescriptionMessage = ''
        if(err.error.code === 'USER_PHONE_ALREADY_EXISTS'){
          errorDescriptionMessage = 'userPhoneAlreadyExists'
        }
        this.notification.errorNotif({errorDescription:errorDescriptionMessage})
      }
    })
  }

  protected readonly CountryISO = CountryISO;
  protected readonly SearchCountryField = SearchCountryField;
  protected readonly String = String;
  protected readonly faCancel = faCancel;
  protected readonly faXmark = faXmark;
  protected readonly faImage = faImage;
}
