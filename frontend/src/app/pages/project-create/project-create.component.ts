import { Component, ElementRef, inject, OnInit, ViewChild} from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ApiUrlsService } from '../../services/api-urls.service';
import { CommonModule } from '@angular/common';
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco';
import {
  MatDatepicker,
  MatDatepickerInput, MatDatepickerInputEvent,
  MatDatepickerModule,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MatInputModule, MatLabel } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatNativeDateModule, MatOption} from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowTrendUp,
  faArrowUpFromBracket, faBriefcase, faBullseye, faCalendar, faCheck,
  faChevronLeft, faChevronRight,
  faExpand, faFilePdf, faGlobe, faImage,
  faLink, faList, faLocationDot, faNewspaper, faPenNib, faPhone, faTag, faTrash, faUser, faUsers, faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { animate, style, transition, trigger } from '@angular/animations';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { v4 as uuidv4 } from 'uuid';
import { ContainerWithLoaderComponent } from '../../components/container-with-loader/container-with-loader.component';
import { Router } from '@angular/router';
import { projectCreateErrorCodes } from '../../error-codes';
import { NotificationService } from '../../components/notification/notification.service';
import { StaticMethodsService } from '../../utils/static-methods.service';
import {MatStep, MatStepLabel, MatStepper, MatStepperNext, MatStepperPrevious} from '@angular/material/stepper';
import {faFile} from '@fortawesome/free-solid-svg-icons/faFile';
import {MatSelectModule} from '@angular/material/select';
import {faStar} from '@fortawesome/free-solid-svg-icons/faStar';
import {CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray} from '@angular/cdk/drag-drop';
import {
  collectionModel,
  collectionModels,
  projectCategories,
  projectStages,
  questionControls,
  fundraisingQuestions,
  accelarationIncubatorQuestions,
  projectFinancialIndicators,
  projectImageVideos,
  projectImagesUploadInstructions,
  investmentTakenAllowedToNoteSocialLinks,
  teamMemberInfo,
  selectValueTypes,
  FundRisingQuestion,
  futureGoalsChronology,
  CreateProjectFormModel,
  addressTypes, cityType, ControlCode
} from './projectCreateVariables';
import {authResponseInterface} from '../login-page/login-page.component';
import {HttpParams} from '@angular/common/http';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {ComingSoonWrapperComponent} from '../../components/coming-soon-wrapper/coming-soon-wrapper.component';
import {TokenService} from '../../services/token-service';


@Component({
  selector: 'app-project-create',
  imports: [
    FormsModule,
    CommonModule,
    MatFormFieldModule,
    MatLabel,
    MatDatepickerToggle,
    MatInputModule,
    MatDatepickerInput,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    TranslocoPipe,
    ReactiveFormsModule,
    FaIconComponent,
    NgxMaskDirective,
    MatCell,
    MatCellDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatTable,
    MatHeaderCellDef,
    MatColumnDef,
    ContainerWithLoaderComponent,
    MatStepper,
    MatStep,
    MatStepLabel,
    MatStepperNext,
    MatButtonModule,
    MatStepperPrevious,
    MatSelectModule,
    MatOption,
    CdkDropList,
    CdkDrag,
    MatProgressSpinnerModule,
    ComingSoonWrapperComponent
  ],
  standalone: true,
  templateUrl: './project-create.component.html',
  styleUrl: './project-create.component.css',
  animations: [
    trigger('fadeSlideX', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(20px)' }),
        animate(
          '400ms ease-out',
          style({ opacity: 1, transform: 'translateX(0)' })
        ),
      ]),
      transition(':leave', [
        animate(
          '300ms ease-in',
          style({ opacity: 0, transform: 'translateX(20px)' })
        ),
      ]),
    ]),
    trigger('fadeSlideY', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate(
          '400ms ease-out',
          style({ opacity: 1, transform: 'translateY(0)' })
        ),
      ]),
      transition(':leave', [
        animate(
          '300ms ease-in',
          style({ opacity: 0, transform: 'translateY(20px)' })
        ),
      ]),
    ]),
  ],
})
export class ProjectCreateComponent implements OnInit{
  isCreateProjectPageLoading = false
  private translocoService = inject(TranslocoService);
  @ViewChild('projectImageInput') projectImageInput: any;
  t = (key: string) => this.translocoService.translate(key);
  @ViewChild('picker') collectionDatePicker!: MatDatepicker<Date>;
  @ViewChild('picker') companyEstablishmentDatePicker!: MatDatepicker<Date>;
  @ViewChild('picker') picker!: MatDatepicker<Date>;
  createProjectForm!: FormGroup;
  firstFormGroup!: FormGroup;
  secondFormGroup!: FormGroup;
  formSubmitted = false;
  selectedCollectionModel?: collectionModel;
  businessPlanFileName!: string;
  formattedPhone!: string;
  mainImageInfo!:projectImageVideos | null;
  regions!:addressTypes[];
  cities!:cityType[];
  currentLang:string = String(localStorage.getItem('currentLang')) ?? 'ru'
  constructor(
    private ApiUrlsService: ApiUrlsService,
    private fb: FormBuilder,
    private notification: NotificationService,
    private _router: Router,
    private staticMethods: StaticMethodsService,
    private tokenService:TokenService
  ) {
    this.createProjectForm = this.fb.group({
      projectName: ['', [Validators.required, Validators.minLength(2),Validators.maxLength(255)]],
      projectDescription: ['',[Validators.required]],
      projectCategory: [[], [Validators.required]],
      projectGoals: ['', [Validators.required]],
      targetSum: ['', [Validators.required]],
      collectionPeriod: ['', [Validators.required]],
      collectionModel: ['', [Validators.required]],
      projectStage: ['', [Validators.required]],
      companyName: ['', [Validators.required, Validators.maxLength(128)]],
      companyDescription: ['', [Validators.required]],
      businessPlan: this.fb.array([], Validators.required),
      founderFirstName: ['', [Validators.required, Validators.maxLength(50)]],
      founderSecondName: ['', [Validators.required, Validators.maxLength(50)]],
      companyEstablishmentDate: ['', [Validators.required]],
      companyBinIin: ['', [Validators.required, Validators.minLength(12),Validators.maxLength(12)]],
      contactNumber: [
        '',
        [Validators.required, Validators.pattern(/^\d{11}$/)],
      ],
      onCrowdfundingPlatform: this.fb.group({
        crowdfundingPlatformName: [''],
        crowdfundingPlatformMoneyAmount: ['']
      }),
      didProjectHaveInvestment: this.fb.group({
        takenInvestmentsOrgName: [''],
        takenInvestmentsContactInfo: this.fb.group({
          socialLinks:this.fb.array([]),
          phoneNumbers:this.fb.array([]),
        }),
        takenInvestmentsAmount: ['']
      }),
      didProjectHaveGovernmentGrant: this.fb.group({
        takenGovernmentGrantName: [''],
        takenGovernmentGrantAmount: [''],
        takenGovernmentGrantOrgName: ['']
      }),
      growingForPersonalMoney: this.fb.group({
        growingForPersonalMoneyDesc: [''],
      }),
      haveStartUpLoan: this.fb.group({
        startUpLoanOrgName: [''],
        startUpLoanAmount: [''],
        startUpLoanConditions: ['']
      }),
      isYourProjectIncubatorResident: this.fb.group({
        incubatorName: [''],
        incubatorHelpDesc: [''],
      }),
      isYourProjectMemberOfAccelarationProject: this.fb.group({
        acceleratorName: [''],
        acceleratorProgramDesc: [''],
      }),
      projectFinancialIndicators:this.fb.group({
        ltv: [''],
        aov: [''],
        arpu: [''],
        churnRate: [''],
        cac: [''],
        retentionRate: [''],
        nps: [''],
        conversionRate: [''],
        roi: [''],
        arppu: [''],
      }),
      companyUrAddressInfo:this.fb.group({
        region:[0,[Validators.required]],
        city:[0,[Validators.required]],
        district:['',[Validators.required]],
        street:['',[Validators.required]],
        house_number:['',[Validators.required]],
        postal_code:['',[Validators.required]],
        raw_address:['',[Validators.required]],
      }),
      usefullLinks:this.fb.array([]),
      patentNumber:['']
    });
    this.createProjectForm.get('companyName')?.clearAsyncValidators();
    this.createProjectForm.get('founderName')?.clearAsyncValidators();
    this.createProjectForm.get('founderFirstName')?.clearAsyncValidators();
    this.createProjectForm.get('founderSecondName')?.clearAsyncValidators();

    this.firstFormGroup = this.fb.group({
      firstCtrl: ['', Validators.required],
    });
    this.secondFormGroup = this.fb.group({
      secondCtrl: ['', Validators.required],
    });
  }
  collectionModels: collectionModel[] = collectionModels;
  projectCategories = projectCategories
  today = new Date();
  projectStages = projectStages;
  questionControls = questionControls;
  fundraisingQuestions = fundraisingQuestions;
  accelarationIncubatorQuestions = accelarationIncubatorQuestions;
  projectFinancialIndicators = projectFinancialIndicators;
  currentTab = 'financialInformation';
  currentDate = new Date();
  tableData: teamMemberInfo[] = [];
  loadingCreateProjectRequest = false;
  loadCities = false;
  activeStep:{ stepCode: string; stepIndex: number } = {
    stepCode:'projectInfo',
    stepIndex:1
  };
  stepCircles = [
    {
      stepNumberLabel:1,
      stepCode:'projectInfo',
      stepLabel:'Информация о проекте',
      formControlKeys:['projectName','projectDescription','projectCategory','projectGoals','collectionModel','projectStage']
    },{
      stepNumberLabel:2,
      stepCode:'financialInformation',
      stepLabel:'Финансовая информация',
      formControlKeys:['targetSum','collectionPeriod']
    },{
      stepNumberLabel:3,
      stepCode:'teamInfo',
      stepLabel:'Информация о команде',
      formControlKeys:[]
    },
  ]
  stepCodes = ['projectInfo','financialInformation','teamInfo']
  selectedProjectImages: projectImageVideos[] = [];
  isProjectImageExpanded = false;
  expandedProjectImageUrl!:projectImageVideos | null;
  businessPlanSizeInfo = {
    inGb:0,
    inMb:0
  }
  socialLinks:{link:string,rowUUID:string,socialPlatformCode:string}[] = []
  futureGoalsChronology:futureGoalsChronology[] = []
  investmentTakenAllowedToNoteSocialLinks = investmentTakenAllowedToNoteSocialLinks
  projectImagesUploadInstructions = projectImagesUploadInstructions
  ngOnInit() {
    if(this.tableData.length === 0) this.addNewRow('all')
    if(this.activeStep?.stepCode === 'teamInfo'){
      this.getAddress('region')
    }

    this.ApiUrlsService.admin.getPermissions().subscribe({
      next: data => {
        console.log('permissions:',data)
      }
    })
    console.log('decrypted token:',this.tokenService.decryptToken())
  }

  onProjectImageChange(event: any): void {
    const input = event.target as HTMLInputElement;
    if(input.files && input.files.length > 0){
      const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/gif',
        'image/webp',
        'image/avif',
        'video/mp4',
        'video/quicktime' // для MOV
      ];
      const allowedFiles = Array.from(input.files).filter(file => allowedTypes.includes(file.type)).map(elem => (
        {
          file:elem,
          fileId:this.staticMethods.getRandomUuidValue(),
          previewUrl: URL.createObjectURL(elem),
          isImage:elem.type.startsWith('image/')
        }
        )
      )
      if(allowedFiles.length < input.files.length){
        this.notification.warning({warningDescription:'onlySuchMediaFilesAllowedCreateProject'})
      }
      this.selectedProjectImages.push(...allowedFiles)
    }
    // if (input.files && input.files[0]) {
    //   const file = input.files[0];
    //   this.projectImageFile = file;
    //   this.moderationResult = null;
    //   this.moderationLoading = true;
    //   // Отправка на /copilot/moderate-image
    //   // В будущем можно будет вместе с картинкой отправлять и другие данные,
    //   // например описание проекта
    //   const formData = new FormData();
    //   formData.append('file', file); // file — это объект File
    //
    //   // fetch('/copilot/moderate-image/', {
    //   //   method: 'POST',
    //   //   body: formData,
    //   // })
    //   //   .then(async (response) => {
    //   //     this.moderationLoading = false;
    //   //     let data;
    //   //     try {
    //   //       data = await response.json();
    //   //     } catch {
    //   //       this.moderationResult = {
    //   //         verdict: 'error',
    //   //         explanation: 'Ошибка при обработке ответа сервера.',
    //   //       };
    //   //       return;
    //   //     }
    //   //     // Всегда показываем вердикт и explanation, даже если статус не 200
    //   //     this.moderationResult = {
    //   //       verdict: data.verdict || 'error',
    //   //       explanation:
    //   //         data.explanation || 'Ошибка при модерации изображения.',
    //   //     };
    //   //   })
    //   //   .catch(() => {
    //   //     this.moderationLoading = false;
    //   //     this.moderationResult = {
    //   //       verdict: 'error',
    //   //       explanation: 'Ошибка при модерации изображения.',
    //   //     };
    //   //   });
    //   // Для красивого вывода в HTML используйте:
    //   // <div *ngIf="moderationResult">
    //   //   <b>Вердикт:</b> {{ moderationResult.verdict }}<br>
    //   //   <b>Пояснение:</b> {{ moderationResult.explanation }}
    //   // </div>
    //   // Для предпросмотра
    //   const reader = new FileReader();
    //   reader.onload = (e: any) => {
    //     this.projectImagePreview = e.target.result;
    //   };
    //   reader.readAsDataURL(file);
    // }
  }

  removeProjectImage(fileInfo:projectImageVideos): void {
    URL.revokeObjectURL(fileInfo.previewUrl);
    this.selectedProjectImages = this.selectedProjectImages.filter(projectImage => projectImage.fileId !== fileInfo.fileId);
  }
  expandProjectImageVideo(fileInfo:projectImageVideos):void{
    this.expandedProjectImageUrl = fileInfo;
    this.isProjectImageExpanded = true;
    this.scrollToPartOfWindow('middle')
  }

  closeImageModal(){
    if(this.expandedProjectImageUrl){
      URL.revokeObjectURL(this.expandedProjectImageUrl.previewUrl);
      this.expandedProjectImageUrl = null;
    }
    this.isProjectImageExpanded = false
  }


  @ViewChild('ProjectImagesScrollContainer',{static:false}) scrollContainer!: ElementRef;
  scrollLeft() {
    this.scrollContainer.nativeElement.scrollBy({ left: -400, behavior: 'smooth' });
  }

  scrollRight() {
    this.scrollContainer.nativeElement.scrollBy({ left: 400, behavior: 'smooth' });
  }

  scrollToPartOfWindow(scrollDirection:'middle' | 'top' | 'bottom'){
    const middle = (document.documentElement.scrollHeight - window.innerHeight) / 2;

    window.scrollTo({
      top: scrollDirection === 'middle' ? middle : document.body.scrollHeight,
      behavior: 'smooth'
    });
  }

  nextOrBack(btnType: 'back' | 'next') {
    if (btnType === 'back') {
      this.activeStep = {
        stepCode:this.activeStep?.stepCode === 'financialInformation' ? 'projectInfo' : 'financialInformation',
        stepIndex :this.activeStep?.stepCode === 'financialInformation' ? 1 : 2
      }
    } else {
      this.formSubmitted = true;
      if (!this.checkStepForValidity()) {
        this.createProjectForm.markAllAsTouched();
        return;
      }
      this.activeStep = {
        stepCode :this.activeStep?.stepCode === 'projectInfo' ? 'financialInformation' : 'teamInfo',
        stepIndex : this.activeStep?.stepCode === 'projectInfo' ?  2 : 3
      }
      if(this.activeStep?.stepCode === 'teamInfo'){
        this.getAddress('region')
      }
    }
  }

  logFormValue(){
    console.log('form value:',this.createProjectForm.value)
  }
  getSelectedProjectImagesSize(){
    const totalBytes = this.selectedProjectImages
      .reduce((acc, fileElem) => acc + fileElem.file.size, 0);

    return this.staticMethods.getFileSize('mb', totalBytes);
  }
  getAddress(type:'region' | 'city'){
    if(type === 'region'){
      this.ApiUrlsService.addresses.getRegions().subscribe({
        next:(res:addressTypes[]) => {
          this.regions = res
        },
        error:(err) => {
          this.notification.errorNotif({errorDescription:'regionTakeError'})
        }
      })
    }else if (type === 'city'){
      this.loadCities = true
      const region = this.regions.find(region => {
        return this.createProjectForm.get('companyUrAddressInfo.region')?.value === region.id
      })
      if (!region) return
      const params = new HttpParams().set('region',region?.names.en)
      this.ApiUrlsService.addresses.getCitiesInAllLanguages(params).subscribe({
        next:(res:cityType[]) => {
          this.cities = res
        },
        error:(err) => {
          this.notification.errorNotif({errorDescription:'cityTakeError'})
        }
      })
    }
  }

  addNewRow(type:'team_members' | 'social_links' | 'futureGoals' | 'socialLinksInvestment' | 'phoneNumberInvestment' | 'usefullLinks' | 'all') {
    if(type === 'team_members'){
      this.tableData = [
        ...this.tableData,
        {
          first_name: '',
          last_name: '',
          description: '',
          rowUUID: this.getUuidValue(),
        },
      ];
    }
    else if (type === 'social_links'){
      this.socialLinks = [
        ...this.socialLinks,
        {
          link: '',
          rowUUID: this.getUuidValue(),
          socialPlatformCode:''
        },
      ];
    }
    else if (type === 'futureGoals'){
      this.futureGoalsChronology = [
        ...this.futureGoalsChronology,
        {
          name:'',
          description: '',
          date:'',
          rowUUID: this.getUuidValue()
        },
      ];
    }
    else if(['socialLinksInvestment','phoneNumberInvestment'].includes(type)){
      const control = this.createProjectForm.get(
        `didProjectHaveInvestment.takenInvestmentsContactInfo.${type === 'socialLinksInvestment' ? 'socialLinks' : 'phoneNumbers'}`
      ) as FormArray;
      const newObj = this.fb.group({
        rowUUID: this.getUuidValue(),
        ...(type === 'socialLinksInvestment' ? {socialPlatformCode:'',link:''} : {phoneNumber:''}),
      })
      control.push(newObj);
    }
    else if(type === 'usefullLinks'){
      const control = this.usefullLinks
      const newObj = this.fb.group({
        rowUUID: this.getUuidValue(),
        link:'',
        linkName:''
      })
      control.push(newObj);
      this.logFormValue()
    }
    else{
      this.addNewRow('team_members')
      this.addNewRow('social_links')
      this.addNewRow('futureGoals')
      this.addNewRow('socialLinksInvestment')
      this.addNewRow('phoneNumberInvestment')
      this.addNewRow('usefullLinks')
    }
  }

  getUuidValue() {
    return uuidv4().slice(0, 12);
  }
  inputValueSet(element: teamMemberInfo | {link:string,rowUUID:string,socialPlatformCode:string}, columnCode: string, event: any,type:'teamMembers' | 'socialLinks' | 'socialLinksSelect') {
    if(type === 'teamMembers'){
      if (['first_name', 'last_name', 'description'].includes(columnCode)) {
        const key = columnCode as keyof teamMemberInfo;
        const foundedElem = this.tableData.find(
          (elem) => elem.rowUUID === element.rowUUID
        );
        if (foundedElem) {
          foundedElem[key] = event.target.value;
        }
      }
    }
    else{
      const foundedElem = this.socialLinks.find(
        (elem) => elem.rowUUID === element.rowUUID
      );
      if (foundedElem) {
        if(type === 'socialLinks'){
          foundedElem['link'] = event.target.value;
        }else if (type === 'socialLinksSelect') {
          foundedElem['socialPlatformCode'] = event.value;
        }
      }
    }
  }

  sendToModeration() {
    if (this.createProjectForm.invalid) {
      this.createProjectForm.markAllAsTouched();
      return;
    }
    this.loadingCreateProjectRequest = true;
    const indicatorsGroup = this.createProjectForm.get('projectFinancialIndicators') as FormGroup;

    const financialIndicators = Object.entries(indicatorsGroup.value).reduce((acc, [key, value]) => {
      if (value !== null && value !== '' && value !== undefined) {
        // если значение похоже на число — конвертим
        acc[key] = isNaN(Number(value)) ? value : Number(value);
      }
      return acc;
    }, {} as Record<string, any>);
    const data = {
      project: {
        name: this.createProjectForm.value.projectName,
        goal_description: this.createProjectForm.value.projectGoals,
        description: this.createProjectForm.value.projectDescription,
        category_ids: this.createProjectForm.value.projectCategory,
        funding_model_id: this.createProjectForm.value.collectionModel,
        stage_id: this.createProjectForm.value.projectStage,
        project_steps:this.futureGoalsChronology.map(({rowUUID,...rest}) => rest),
        goal_sum: Number(
          this.createProjectForm.value.targetSum
            .split('$')[1]
            .replace(/\s/g, '')
        ),
        deadline: this.formatDate(
          this.createProjectForm.value.collectionPeriod
        ),
        social_links: this.socialLinks.reduce((acc, { socialPlatformCode, link }) => {
          if (socialPlatformCode && link) {
            acc[socialPlatformCode] = link;
          }
          return acc;
        }, {} as Record<string, string>),
        phone_number: '+' + this.createProjectForm.value.contactNumber,
        ...financialIndicators
      },
      team_members: this.filterTableData(),
      company: {
        name: this.createProjectForm.value.companyName,
        description: this.createProjectForm.value.companyDescription,
        country_code: 'KZ',
        business_id: this.createProjectForm.value.companyBinIin,
        established_date: this.formatDate(
          this.createProjectForm.value.companyEstablishmentDate
        ),
        address:{
          country_code:'KZ',
          region_id:this.createProjectForm.get('companyUrAddressInfo.region')?.value,
          city_id:this.createProjectForm.get('companyUrAddressInfo.city')?.value,
          district:this.createProjectForm.get('companyUrAddressInfo.district')?.value,
          street:this.createProjectForm.get('companyUrAddressInfo.street')?.value,
          house_number:this.createProjectForm.get('companyUrAddressInfo.house_number')?.value,
          postal_code:this.createProjectForm.get('companyUrAddressInfo.postal_code')?.value,
          raw_address:this.createProjectForm.get('companyUrAddressInfo.raw_address')?.value
        },
        ...(this.createProjectForm.get('patentNumber')?.value && {patent_number: this.createProjectForm.get('patentNumber')?.value})
      },
      company_founder: {
        first_name: this.createProjectForm.value.founderFirstName,
        last_name: this.createProjectForm.value.founderSecondName,
        description: 'default description',
      },
      ...(this.questionControls[ControlCode.OnCrowdfundingPlatform] && {
        crowdfunding: {
          name: this.createProjectForm.get('onCrowdfundingPlatform.crowdfundingPlatformName')?.value,
          amount: Number(this.createProjectForm.get('onCrowdfundingPlatform.crowdfundingPlatformMoneyAmount')?.value.split('$')[1].replace(/\s/g, ''))
        }
      }),
      ...(questionControls[ControlCode.DidProjectHaveInvestment] && {
        investment: {
          organization_name: this.createProjectForm.get('didProjectHaveInvestment.takenInvestmentsOrgName')?.value,
          amount: Number(
            this.createProjectForm.get('didProjectHaveInvestment.takenInvestmentsAmount')?.value
              .split('$')[1]
              .replace(/\s/g, '')),
          social_links: (
            this.createProjectForm.get('didProjectHaveInvestment.takenInvestmentsContactInfo.socialLinks')?.value || []
          ).reduce((acc: Record<string, string>, { socialPlatformCode, link }: any) => {
            if (socialPlatformCode && link) {
              acc[socialPlatformCode] = link;
            }
            return acc;
          }, {}),
          phone_numbers: (
            this.createProjectForm.get('didProjectHaveInvestment.takenInvestmentsContactInfo.phoneNumbers')?.value || []
          ).map(({ phoneNumber }: any) => '+7' + phoneNumber),
        }
      }),
      ...(questionControls[ControlCode.DidProjectHaveGovernmentGrant] && {
        government_grant: {
          grant_name: this.createProjectForm.get('didProjectHaveGovernmentGrant.takenGovernmentGrantName')?.value,
          amount: Number(
            this.createProjectForm.get('didProjectHaveGovernmentGrant.takenGovernmentGrantAmount')?.value
              .split('$')[1]
              .replace(/\s/g, '')),
          organization_name: this.createProjectForm.get('didProjectHaveGovernmentGrant.takenGovernmentGrantOrgName')?.value
        }
      }),
      ...(questionControls[ControlCode.GrowingForPersonalMoney] && {
        bootstrap: {
          description: this.createProjectForm.get('growingForPersonalMoney.growingForPersonalMoneyDesc')?.value
        }
      }),
      ...(questionControls[ControlCode.HaveStartUpLoan] && {
        bank_loan: {
          organization_name: this.createProjectForm.get('haveStartUpLoan.startUpLoanOrgName')?.value,
          amount: Number(
            this.createProjectForm.get('haveStartUpLoan.startUpLoanAmount')?.value
              .split('$')[1]
              .replace(/\s/g, '')),
          terms: this.createProjectForm.get('haveStartUpLoan.startUpLoanConditions')?.value
        }
      }),
      ...(questionControls[ControlCode.IsYourProjectIncubatorResident] && {
        incubator: {
          name: this.createProjectForm.get('isYourProjectIncubatorResident.incubatorName')?.value,
          description: this.createProjectForm.get('isYourProjectIncubatorResident.incubatorHelpDesc')?.value
        }
      }),
      ...(questionControls[ControlCode.IsYourProjectMemberOfAccelarationProject] && {
        accelerator: {
          name: this.createProjectForm.get('isYourProjectMemberOfAccelarationProject.acceleratorName')?.value,
          description: this.createProjectForm.get('isYourProjectMemberOfAccelarationProject.acceleratorProgramDesc')?.value
        }
      }),
      files: this.businessPlanArray?.value.map(({ file }: { file: File }) => file),
      media:this.selectedProjectImages.map(({file,...rest}) => file),
      ...((this.createProjectForm.get('usefullLinks')?.value.length > 0 && this.createProjectForm.get('usefullLinks')?.value[0].link !== '' && this.createProjectForm.get('usefullLinks')?.value[0].linkName !== '') &&
        {
          useful_links:this.createProjectForm.get('usefullLinks')?.value.map((item:{linkName:string,link:string,rowUUID:string}) => {
            return {name:item.linkName,url:item.link}
          })
        }
        )
    }
    console.log('data:',data)
    const formData = new FormData();
    for (const key in data as Record<string, any>) {
      const value = data[key as keyof typeof data];

      if (value instanceof File) {
        formData.append(key, value);
      } else if (Array.isArray(value) && value.every(v => v instanceof File)) {
        value.forEach(file => formData.append(key, file));
      } else if (Array.isArray(value) || typeof value === "object") {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, String(value));
      }
    }

        this.ApiUrlsService.project.createProject(formData).subscribe({
          next: (res) => {
            if(res.code === 'SUCCESS'){
              this.notification.success({
                successDescription: 'projectCreateSuccess',
              });
              this._router.navigate(['catalog']);
            }
            this.loadingCreateProjectRequest = false;
          },
          error: (err) => {
            const foundedError = projectCreateErrorCodes.find(
              (error) => error.code === err.error.code
            );
            if (foundedError) {
              this.notification.errorNotif({
                errorDescription: foundedError.errorMsg,
              });
            } else {
              this.notification.errorNotif({});
            }
            this.loadingCreateProjectRequest = false;
          },
        });
  }


  objectToFormData(obj: any, form?: FormData, namespace?: string): FormData {
    const formData = form || new FormData();

    for (const key in obj) {
      if (!obj.hasOwnProperty(key)) continue;

      const formKey = namespace ? `${namespace}[${key}]` : key;
      const value = obj[key];

      if (value === null || value === undefined) {
        continue;
      } else if (value instanceof File) {
        formData.append(formKey, value);
      } else if (Array.isArray(value)) {
        value.forEach((element, index) => {
          if (element instanceof File) {
            formData.append(`${formKey}[${index}]`, element);
          } else if (typeof element === "object") {
            this.objectToFormData(element, formData, `${formKey}[${index}]`);
          } else {
            formData.append(`${formKey}[${index}]`, element);
          }
        });
      } else if (typeof value === "object") {
        this.objectToFormData(value, formData, formKey);
      } else {
        formData.append(formKey, String(value));
      }
    }

    return formData;
  }

  filterTableData() {
    return this.tableData.map((elem) => {
      return {
        first_name: elem.first_name,
        last_name: elem.last_name,
        description: elem.description,
      };
    });
  }

  formatDate(dateString: string) {
    const date = new Date(dateString);
    const formatted = date.toISOString().split('T')[0];
    return formatted;
  }

  onPhoneInput(event: any,formControlName:keyof CreateProjectFormModel): void {
    const inputElement = event.target as HTMLInputElement;
    let digits = inputElement.value.replace(/\D/g, '');

    // Удаляем всё, кроме первых 11 цифр
    if (digits.startsWith('7')) {
      digits = digits.slice(1);
    }
    digits = digits.slice(0, 10); // без учёта +7

    let formatted = '+7';

    if (digits.length > 0) {
      formatted += ` (${digits.slice(0, 3)}`;
    }
    if (digits.length >= 3) {
      formatted += `) ${digits.slice(3, 6)}`;
    }
    if (digits.length >= 6) {
      formatted += ` - ${digits.slice(6, 8)}`;
    }
    if (digits.length >= 8) {
      formatted += ` - ${digits.slice(8, 10)}`;
    }

    this.formattedPhone = formatted;

    this.createProjectForm.get(formControlName)?.setValue('7' + digits);
  }

  onPhoneInputInvestment(event: Event, index: number): void {
    const inputElement = event.target as HTMLInputElement;
    let digits = inputElement.value.replace(/\D/g, '');

    if (digits.startsWith('7')) {
      digits = digits.slice(1);
    }
    digits = digits.slice(0, 10);

    // сохраняем в FormArray только цифры (например 7777777777)
    const formArray = this.createProjectForm.get(
      'didProjectHaveInvestment.takenInvestmentsContactInfo.phoneNumbers'
    ) as FormArray;

    (formArray.at(index) as FormGroup).get('phoneNumber')?.setValue(digits, { emitEvent: false });

    // а отображение мы контролируем через [value] → formatPhone(...)
    inputElement.value = this.formatPhone(digits);
  }
  formatPhone(digits: string): string {
    let formatted = '+7';
    if (digits.length > 0) formatted += ` (${digits.slice(0, 3)}`;
    if (digits.length >= 3) formatted += `) ${digits.slice(3, 6)}`;
    if (digits.length >= 6) formatted += `-${digits.slice(6, 8)}`;
    if (digits.length >= 8) formatted += `-${digits.slice(8, 10)}`;
    return formatted;
  }

  get socialLinksInvestment(): FormArray {
    return this.createProjectForm.get(
      'didProjectHaveInvestment.takenInvestmentsContactInfo.socialLinks'
    ) as FormArray;
  }

  get phoneNumbersInvestment(): FormArray {
    return this.createProjectForm.get(
      'didProjectHaveInvestment.takenInvestmentsContactInfo.phoneNumbers'
    ) as FormArray;
  }

  collectionDateFilter(date: Date | null) {
    let today = new Date();
    today.setHours(0, 0, 0, 0);
    return date ? date >= today : false;
  }
  deleteFutureGoal(futureGoal:futureGoalsChronology){
    this.futureGoalsChronology = this.futureGoalsChronology.filter(goal => goal.rowUUID !== futureGoal.rowUUID);
    if(this.futureGoalsChronology.length === 0){
      this.addNewRow('futureGoals')
    }
  }

  onFutureGoalInputChange(
    type: 'name' | 'description' | 'date',
    futureGoal: futureGoalsChronology,
    event: Event | MatDatepickerInputEvent<Date>
  ) {
    const goal = this.futureGoalsChronology.find(item => item.rowUUID === futureGoal.rowUUID);
    if (goal) {
      if (type === 'date') {
        const dateValue = (event as MatDatepickerInputEvent<Date>).value;
        goal.date = dateValue ? dateValue.toISOString().split('T')[0] : '';
      } else {
        goal[type] = (event.target as HTMLInputElement).value;
      }
    }
  }
  selectValue(type:selectValueTypes,id: number) {
    if(type === 'model'){
      this.createProjectForm.get('collectionModel')?.setValue(id);
      this.selectedCollectionModel = this.collectionModels.find(colModel => colModel.funding_model_id === id);
    }
    else if(type === 'stage'){
      this.createProjectForm.get('projectStage')?.setValue(id);
    }else if(type === 'category'){
      const control = this.createProjectForm.get('projectCategory');
      const value: number[] = control?.value || [];
      if (value.includes(id)) {
        control?.setValue(value.filter(v => v !== id));
      } else {
        control?.setValue([...value, id]);
      }
    }
  }

  onDateInput(event: any, frmCntrlName: keyof typeof this.createProjectForm.controls) {
    const input = (event.target as HTMLInputElement).value;
    const parsedDate = new Date(input);

    if (!isNaN(parsedDate.getTime())) {
      this.createProjectForm.get(frmCntrlName as string)?.setValue(parsedDate);
    }
  }

  makeMainImage(file:projectImageVideos){
    if(this.mainImageInfo?.fileId === file.fileId){
        this.mainImageInfo = null
    }else{
        this.mainImageInfo = file
        this.selectedProjectImages = this.selectedProjectImages.filter(f => f.fileId !== file.fileId);
        this.selectedProjectImages.unshift(file);
      }
  }

  drop(event: CdkDragDrop<any[]>) {
    moveItemInArray(
      this.selectedProjectImages,
      event.previousIndex,
      event.currentIndex
    );
  }

  checkStepForValidity(): boolean {
    const currentStep = this.activeStep.stepCode;
    console.log('form:',this.createProjectForm)
    if (currentStep === 'projectInfo') {
      return this.isValid('projectName') &&
        this.isValid('projectDescription') &&
        this.isValid('projectCategory') &&
        this.isValid('projectGoals') &&
        this.selectedProjectImages.length > 0 &&
        this.futureGoalsChronology.length > 0 &&
        this.socialLinks.length > 0 &&
        this.socialLinks[0].link !== '' &&
        this.socialLinks[0].socialPlatformCode !== '' &&
        this.futureGoalsChronology[0].name !== '' &&
        this.futureGoalsChronology[0].description !== '' &&
        this.futureGoalsChronology[0].date !== '' &&
        this.isValid('collectionModel') &&
        this.isValid('projectStage') &&
        this.isValid('contactNumber');
    } else if (currentStep === 'financialInformation') {
      return this.isValid('targetSum') &&
        this.isValid('collectionPeriod')
    } else {
      return this.isValid('companyName') &&
        this.isValid('businessPlan') &&
        this.isValid('founderFirstName') &&
        this.isValid('founderSecondName') &&
        this.isValid('companyEstablishmentDate') &&
        this.isValid('companyBinIin') &&
        this.isValid('patentNumber') &&
        this.isValid('companyUrAddressInfo') &&
        this.tableData.length > 0 &&
        this.tableData[0].first_name !== '' &&
        this.tableData[0].last_name !== '' &&
        this.tableData[0].description !== ''
    }
  }

  private isValid(controlName: string): boolean {
    return this.createProjectForm.get(controlName)?.valid ?? false;
  }

  onInputValueChange(
    formControlName: string,
    $event: Event,
    formGroupName?:string
  ): void {
    const innerKeys = ['crowdfundingPlatformMoneyAmount','takenInvestmentsAmount','takenGovernmentGrantAmount','startUpLoanAmount']
    const path = formGroupName ? `${formGroupName}.${formControlName}` : formControlName;
    const control = this.createProjectForm.get(path);
    if (!control) return;
    const inputElement = $event?.target as HTMLInputElement | null;

    if ((innerKeys.concat(['targetSum'])).includes(formControlName)) {
      const prevValue = control.value;
      let rawValue = String(prevValue).replace(/[^0-9]/g, '');
      if (inputElement) {
        rawValue = inputElement.value.replace(/[^0-9]/g, '').replace(/^0+/, '');
      }
      if (!rawValue) {
        control.setValue('', { emitEvent: false });
        return;
      }
      let numericValue = Number(rawValue);
      if (numericValue > 10_000_000) {
        numericValue = Number(rawValue.slice(0, 7));
      }

      const formatted = numericValue.toLocaleString('ru-RU');
      control.setValue(`$${formatted}`, { emitEvent: false });
    } else if (formControlName === 'companyBinIin') {
      let rawValue = '';
      if (inputElement) {
        rawValue = inputElement.value.replace(/[^0-9]/g, '');
        rawValue = rawValue.slice(0, 12);
        control.clearAsyncValidators();
        control.setValue(rawValue, { emitEvent: false });
      }
    }
  }
  selectFundrisingValue(question:FundRisingQuestion){
    this.questionControls[question.controlCode] = !this.questionControls[question.controlCode]
  }
  postalCodeChange(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const control = this.createProjectForm.get('companyUrAddressInfo.postal_code');

    if (inputElement && control) {
      let rawValue = inputElement.value.replace(/\D/g, '');
      rawValue = rawValue.slice(0, 6);
      control.setValue(rawValue, { emitEvent: false });

      control.updateValueAndValidity({ emitEvent: false });
    }
  }

  get businessPlanArray() {
    return this.createProjectForm.get('businessPlan') as FormArray;
  }
  get businessPlanControl() {
    return this.createProjectForm.get('businessPlan');
  }
  get hasBusinessPlan(): boolean {
    const files: FileList | null = this.businessPlanControl?.value;
    return !!files && files.length > 0;
  }

  onFileSelected(event: any) {
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0];

    this.businessPlanFileName = file?.name ?? '';

    if (!file) return;

    this.staticMethods.checkIfOneFormat(file, 'pdf').then((isPDF) => {
      if (isPDF) {
        this.businessPlanArray.push(
          this.fb.group({
            file: [file],
            sizeInMb: this.staticMethods.getFileSize('mb', file.size),
            uuid:this.staticMethods.getRandomUuidValue()
          })
        );
      } else {
        this.notification.warning({
          warningDescription: 'onlyPdfAllowed',
        });
      }
    });
  }

  deleteProjectFile(projectFile:{file:File,sizeInMb:number,uuid:string}){
    const index = this.businessPlanArray.controls.findIndex(
      (ctrl) => ctrl.value.uuid === projectFile.uuid
    );
    if (index !== -1) {
      this.businessPlanArray.removeAt(index);
    }
  }

  openFileInNewWindow(file:File) {
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, '_blank');
      // this.notification.errorNotif({
      //   errorDescription: 'unableToOpenFile',
      // });
      // console.warn('Нечего открывать — файл отсутствует или невалидный');
  }

  projectSocialLinkDelete(link:{link:string,rowUUID:string,socialPlatformCode:string}) :void{
    this.socialLinks = this.socialLinks.filter(elem => elem.rowUUID !== link.rowUUID)
    if(this.socialLinks.length === 0){
      this.addNewRow('social_links')
    }
  }
  projectInvestmentLinkDelete(index:number){
    this.socialLinksInvestment.removeAt(index);
    if(this.socialLinksInvestment.length === 0){
      this.addNewRow('socialLinksInvestment')
    }
  }
  projectInvestmentPhoneNumberDelete(index:number){
    this.phoneNumbersInvestment.removeAt(index);
    if(this.phoneNumbersInvestment.length === 0){
      this.addNewRow('phoneNumberInvestment')
    }
  }
  projectTeamMemberDelete(teamMemberInfo:teamMemberInfo) :void{
    this.tableData = this.tableData.filter(elem => elem.rowUUID !== teamMemberInfo.rowUUID)
    if(this.tableData.length === 0){
      this.addNewRow('team_members')
    }
  }
  usefullLinksDelete(index:number){
    this.usefullLinks.removeAt(index);
    if(this.usefullLinks.length === 0){
      this.addNewRow('usefullLinks')
    }
  }

  get usefullLinks(): FormArray {
    return this.createProjectForm.get(
      'usefullLinks'
    ) as FormArray;
  }

  isSendToModerationBtnDisabled():boolean{
    return this.createProjectForm.invalid ||
      this.selectedProjectImages.length === 0 ||
      this.businessPlanArray.controls.length === 0 ||
      (!this.socialLinks[0].link || !this.socialLinks[0].socialPlatformCode) ||
      (!this.tableData[0].first_name || !this.tableData[0].last_name || !this.tableData[0].description )
  }

  protected readonly faTag = faTag;
  protected readonly faNewspaper = faNewspaper;
  protected readonly faList = faList;
  protected readonly faArrowUpFromBracket = faArrowUpFromBracket;
  protected readonly faChevronLeft = faChevronLeft;
  protected readonly faChevronRight = faChevronRight;
  protected readonly faBullseye = faBullseye;
  protected readonly faCalendar = faCalendar;
  protected readonly faArrowTrendUp = faArrowTrendUp;
  protected readonly faBriefcase = faBriefcase;
  protected readonly faFile = faFile;
  protected readonly faFilePdf = faFilePdf;
  protected readonly faUser = faUser;
  protected readonly faUsers = faUsers;
  protected readonly faPhone = faPhone;
  protected readonly faLink = faLink;
  protected readonly faTrash = faTrash;
  protected readonly faExpand = faExpand;
  protected readonly faXmark = faXmark;
  protected readonly faLocationDot = faLocationDot;
  protected readonly faStar = faStar;
  protected readonly faImage = faImage;
  protected readonly faGlobe = faGlobe;
  protected readonly faCheck = faCheck;
  protected readonly faPenNib = faPenNib;
}
