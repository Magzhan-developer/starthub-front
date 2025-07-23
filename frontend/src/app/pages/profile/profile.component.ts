import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {ApiUrlsService, userProfileInterface} from '../../services/api-urls.service';
import {ProfileInfo, ProfileInfoResponse} from '../../interfaces/profileInfoResponse';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {NgClass, NgForOf, NgIf, NgStyle} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CountryISO, NgxIntlTelInputModule, SearchCountryField} from 'ngx-intl-tel-input';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import {projectsDataTypes, UserProjectsResponse} from '../../interfaces/userProjectsResponse';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {ActivatedRoute, Router} from '@angular/router';
import {v4 as uuidv4} from 'uuid';
import {TranslocoPipe, TranslocoService} from '@ngneat/transloco';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faCancel, faImage, faXmark} from '@fortawesome/free-solid-svg-icons';
import {animate, style, transition, trigger} from '@angular/animations';
import {ContainerWithLoaderComponent} from '../../components/container-with-loader/container-with-loader.component';
import {StaticMethodsService} from '../../utils/static-methods.service';
import {NotificationService} from '../../components/notification/notification.service';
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
    ContainerWithLoaderComponent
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
  userInfo?  :ProfileInfo = {
    user_name:'',
    user_fullName:'',
    user_phoneNumber:'',
    description:''
  }as ProfileInfo;
  isLoadingPage = false
  isUserProfileConfigured = true
  profileForm: FormGroup;
  profileItems = [
    {
      labelStr:'Ваше имя',
      formControlName:'user_fullName',
    },
    {
      labelStr:'Ваша электронная почта',
      formControlName:'user_name',
    },
    {
      labelStr:'Ваш номер телефона',
      formControlName:'user_phoneNumber',
    },
    {
      labelStr:'Опишите себя',
      formControlName:'description',
    },
  ]
  isFormActive = false
  selectedTab = 'profile'
  currentMode = 'show'
  projectsData:Array<projectsDataTypes> = []
  userProjectsStatus:string = ''
  userFavouriteProjects!:any
  projectCardsActionButtons = [
    {
      btn_code:'just_edit',
      onBtnClick:($event:any) => {
        this.navigateByRoute('project',$event.currentTarget.parentElement.parentElement.id)
      }
    },
    {
      btn_code:'update',
      onBtnClick:($event:any) => {
        this.navigateByRoute('project',$event.currentTarget.parentElement.parentElement.id)
      }
    },
    {
      btn_code:'statistics',
      onBtnClick:() => {}
    }
  ]
  profileTabs = [
    {
      tabName:'profilePage.tabs.profile',
      tabValue:'profile',
    },{
      tabName:'profilePage.tabs.myProjects',
      tabValue:'myProjects',
    },{
      tabName:'profilePage.tabs.supportedProjects',
      tabValue:'supportedProjects',
    },{
      tabName:'profilePage.tabs.chosenProjects',
      tabValue:'chosenProjects',
    },
  ]
  defaultFilter = {
    currentTab:this.selectedTab,
  }
  formattedPhone = ''
  formSubmitted = false
  imagePreview: string | null = null;
  selectedFile: File | null = null;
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
        picture:['',Validators.required],
        email:['',Validators.required]
      })
    this.profileForm.get('user_phoneNumber')?.clearAsyncValidators();
  }
  ngOnInit() {
    this.reloadProfileData()

    const queryParams = this.staticMethods.getQueryParams()
    if (queryParams && queryParams['currentTab']) {
      this.selectedTab = queryParams['currentTab'];
    } else {
      this.staticMethods.updateQueryParams(this.defaultFilter);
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
    this._urlService.profileApi.getUserFavouriteProjects().subscribe({
      next: (res) => {
        this.userFavouriteProjects = res
        this.isLoadingPage = false
      },
      error:(err) => {
        console.error(err)
        this.isLoadingPage = false
      }
    })
  }


  changeTab(tabValue:string){
    this.selectedTab = tabValue
    this.staticMethods.updateQueryParams({...this.defaultFilter,currentTab:tabValue})
    switch (tabValue){
      case 'profile':
        this.reloadProfileData()
        break
      case 'chosenProjects':
        this.getProjects('chosenProjects')
        break
      default:
        console.log('just log')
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
      console.log('invalid!',this.profileForm.value)
      return
    }
    this.isLoadingPage = true
    let body:any = {
      first_name:this.profileForm.value['first_name'],
      last_name:this.profileForm.value['last_name'],
      add_phone:this.profileForm.value['user_phoneNumber'].startsWith('+') ? this.profileForm.value['user_phoneNumber'] : '+' + this.profileForm.value['user_phoneNumber'],
      profile_picture:this.profileForm.value['picture'],
      description:this.profileForm.value['description'],
    }
    body = this.staticMethods.jsonToFormData(body)
    this._urlService.profileApi.updateUserProfile(body).subscribe({
      next:res => {
        if(res.code === 'SUCCESS'){
          this.notification.success({successDescription:'profilePage.notificationMessages.successSaveProfile'})
        }
        this.isLoadingPage = false
      },
      error:err => {
        this.isLoadingPage = false
        this.notification.errorNotif({})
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
