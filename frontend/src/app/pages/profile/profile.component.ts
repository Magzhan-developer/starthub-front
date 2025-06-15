import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {ApiUrlsService} from '../../services/api-urls.service';
import {ProfileInfo, ProfileInfoResponse} from '../../interfaces/profileInfoResponse';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {NgClass, NgForOf, NgIf, NgStyle} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CountryISO, NgxIntlTelInputModule, SearchCountryField} from 'ngx-intl-tel-input';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import {ProfileEditDialogComponent} from './profile-edit-dialog/profile-edit-dialog.component';
import {projectsDataTypes, UserProjectsResponse} from '../../interfaces/userProjectsResponse';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {Router} from '@angular/router';
import {v4 as uuidv4} from 'uuid';
import {TranslocoPipe, TranslocoService} from '@ngneat/transloco';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faCancel, faXmark} from '@fortawesome/free-solid-svg-icons';
import {animate, style, transition, trigger} from '@angular/animations';
import {Store} from '@ngrx/store';
import {selectUser} from '../../store/user/user.selector';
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
    FaIconComponent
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

  isProfileFilledEntirely = true

  constructor(private _urlService:ApiUrlsService,
              private fb:FormBuilder,
              private _dialog:MatDialog,
              private _router:Router,
              private store:Store) {
      this.profileForm = this.fb.group({
        user_fullName:['',[Validators.required]],
        user_name:['',[Validators.required,Validators.email]],
        user_phoneNumber:['',[Validators.required,Validators.minLength(11)]],
        user_description:['']
      })
  }
  ngOnInit() {
    this.isLoadingPage = true
    this.store.select(selectUser).subscribe(user => {
      console.log('userInfo in select:',user)
    })
    // this.headerAddRemoveStyleWhenPageLoading('add')
    // this.reloadProfileData()
    // this.getUserProjects()
    if (!this.isFormActive) {
      this.profileForm.disable();
    } else {
      this.profileForm.enable();
    }
  }

  // reloadProfileData(){
  //   this._urlService.profileApi.getUserProfileInformation().subscribe({
  //     next: (res:ProfileInfoResponse) => {
  //       if(res?.response_code === 'SUCCESS'  && res.data){
  //         this.userInfo = res.data
  //         Object.keys(res.data).forEach(item => {
  //           this.profileForm.patchValue({[item as keyof typeof res.data]:res?.data?.[item as keyof typeof res.data] })
  //         })
  //         if (!res.data.user_description || !res.data.user_fullName || !res.data.user_phoneNumber){
  //           this.isUserProfileConfigured = false
  //         }
  //       }
  //       this.headerAddRemoveStyleWhenPageLoading('remove')
  //       this.isLoadingPage = false
  //     },
  //     error:(err) => {
  //       console.error('Ошибка при загрузке профиля:',err)
  //       this.headerAddRemoveStyleWhenPageLoading('remove')
  //       this.isLoadingPage = false
  //     }
  //   })
  // }

  getUserProjects(){
    this._urlService.profileApi.getUserProjects().subscribe({
      next:(res:UserProjectsResponse) => {
        if(res.response_code === 'SUCCESS'){
            this.projectsData = res.data.map(p => ({
              ...p,
              uid:this.getUuidValue(p.project_id)
            }))
        }
      },
      error:(error) => {
        this.userProjectsStatus = error.error.response_code
        console.error('Ошибка:',error)
      },
    })
  }

  headerAddRemoveStyleWhenPageLoading(mode:string){
    const header = document.querySelector('header');
    if (header) {
      if (mode === 'add') {
        header.classList.add('header-when-isPageLoading');
      }else header.classList.remove('header-when-isPageLoading')
    }
  }

  changeTab(tabValue:string){
    this.selectedTab = tabValue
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

  protected readonly CountryISO = CountryISO;
  protected readonly SearchCountryField = SearchCountryField;
  protected readonly String = String;
  protected readonly faCancel = faCancel;
  protected readonly faXmark = faXmark;
}
