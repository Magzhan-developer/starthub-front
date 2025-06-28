import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {ApiUrlsService, userProfileInterface} from '../../services/api-urls.service';
import {ProfileInfo, ProfileInfoResponse} from '../../interfaces/profileInfoResponse';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {NgClass, NgForOf, NgIf, NgStyle} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CountryISO, NgxIntlTelInputModule, SearchCountryField} from 'ngx-intl-tel-input';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import {ProfileEditDialogComponent} from './profile-edit-dialog/profile-edit-dialog.component';
import {projectsDataTypes, UserProjectsResponse} from '../../interfaces/userProjectsResponse';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {ActivatedRoute, Router} from '@angular/router';
import {v4 as uuidv4} from 'uuid';
import {TranslocoPipe, TranslocoService} from '@ngneat/transloco';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faCancel, faXmark} from '@fortawesome/free-solid-svg-icons';
import {animate, style, transition, trigger} from '@angular/animations';
import {ContainerWithLoaderComponent} from '../../components/container-with-loader/container-with-loader.component';
import {StaticMethodsService} from '../../utils/static-methods.service';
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
    user_description:''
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
      formControlName:'user_description',
    },
  ]
  isFormActive = false
  selectedTab = 'profile'
  currentMode = 'show'
  projectsData:Array<projectsDataTypes> = []
  userProjectsStatus:string = ''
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
  constructor(private _urlService:ApiUrlsService,
              private fb:FormBuilder,
              private _dialog:MatDialog,
              private _router:Router,
              private _activatedRoute:ActivatedRoute,
              private staticMethods:StaticMethodsService) {
      this.profileForm = this.fb.group({
        first_name:['',[Validators.required]],
        last_name:['',[Validators.required,Validators.email]],
        user_phoneNumber:['',[Validators.required,Validators.minLength(11)]],
        user_description:['',Validators.required],
        picture:['',Validators.required],
        email:['',Validators.required]
      })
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
        this.profileForm.patchValue(res)
        this.isLoadingPage = false
      },
      error:(err) => {
        console.error('Ошибка при загрузке профиля:',err)
        this.isLoadingPage = false
      }
    })
  }



  changeTab(tabValue:string){
    this.selectedTab = tabValue
    this.staticMethods.updateQueryParams({...this.defaultFilter,currentTab:tabValue})
  }
  onEdit(){
    this.currentMode = 'edit'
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
  }

  protected readonly CountryISO = CountryISO;
  protected readonly SearchCountryField = SearchCountryField;
  protected readonly String = String;
  protected readonly faCancel = faCancel;
  protected readonly faXmark = faXmark;
}
