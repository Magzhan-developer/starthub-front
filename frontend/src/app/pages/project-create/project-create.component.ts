import {AfterViewInit, Component, ElementRef, inject, OnInit, ViewChild} from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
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
  faArrowLeft, faArrowsUpDownLeftRight, faArrowTrendUp,
  faArrowUpFromBracket, faBriefcase, faBuilding, faBullseye, faCalendar,
  faChevronCircleRight, faChevronLeft, faChevronRight, faCircle,
  faCirclePlus,
  faClose, faDeleteLeft, faExpand, faFilePdf, faImage, faImages,
  faInfoCircle, faLink, faList, faLocationDot, faNewspaper, faPhone, faTag, faTrash, faUser, faUsers, faXmark,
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
import {log} from '@angular-devkit/build-angular/src/builders/ssr-dev-server';

interface collectionModel {
  collectionModelLabel: string;
  collectionModelDescription: string;
  collectionModelCode: modelCodes;
  funding_model_id: number;
  recomendedByPlatform:boolean
}

type modelCodes = 'adaptable' | 'allIn';
type selectValueTypes = 'model' | 'stage' | 'category'

export interface CreateProjectFormModel {
  projectName: string;
  projectDescription: string;
  projectCategory: string[];
  projectGoals: string;
  targetSum: string;
  collectionPeriod: string;
  collectionModel: string;
  projectStage: string;
  companyName: string;
  businessPlan: File | null;
  founderFirstName: string;
  founderSecondName: string;
  companyEstablishmentDate: string;
  companyBinIin: string;
  contactNumber: string;

  onCrowdfundingPlatform: {
    crowdfundingPlatformName: string;
    crowdfundingPlatformMoneyAmount: string;
  };

  didProjectHaveInvestment: {
    takenInvestmentsOrgName: string;
    takenInvestmentsContactInfo: {
      socialLinks:string[]
      phoneNumbers:string[]
    };
    takenInvestmentsAmount: string;
  };

  didProjectHaveGovernmentGrant: {
    takenGovernmentGrantName: string;
    takenGovernmentGrantAmount: string;
    takenGovernmentGrantOrgName: string;
  };

  growingForPersonalMoney: {
    growingForPersonalMoneyDesc: string;
  };

  haveStartUpLoan: {
    startUpLoanOrgName: string;
    startUpLoanAmount: string;
    startUpLoanConditions: string;
  };

  isYourProjectIncubatorResident:{
    incubatorName:string;
    incubatorHelpDesc:string;
  };

  isYourProjectMemberOfAccelarationProject:{
    acceleratorName:string;
    acceleratorProgramDesc:string;
  }
}


export interface teamMemberInfo {
  first_name: string;
  last_name: string;
  description: string;
  rowUUID: string;
}

export interface projectImageVideos{
  file:File,
  fileId:string,
  previewUrl:string,
  isImage:boolean,
}

export interface futureGoalsChronology{
  name:string,
  description:string,
  date:string,
  rowUUID:string
}

enum ControlCode {
  OnCrowdfundingPlatform = 'onCrowdfundingPlatform',
  DidProjectHaveInvestment = 'didProjectHaveInvestment',
  DidProjectHaveGovernmentGrant = 'didProjectHaveGovernmentGrant',
  GrowingForPersonalMoney = 'growingForPersonalMoney',
  HaveStartUpLoan = 'haveStartUpLoan',
  IsYourProjectIncubatorResident = 'isYourProjectIncubatorResident',
  IsYourProjectMemberOfAccelarationProject = 'isYourProjectMemberOfAccelarationProject',
}

interface FundRisingFormField {
  label: string;
  inputPlaceholder: string;
  inputType: 'stringText' | 'moneyText';
  formControlName: string;
}

interface FundRisingQuestion {
  questionLabel: string;
  controlCode: ControlCode;
  formGroupName:keyof CreateProjectFormModel,
  formFields: FundRisingFormField[];
}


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
    CdkDrag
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
  moderationResult: { verdict: string; explanation: string } | null = null;
  moderationLoading: boolean = false;
  isCreateProjectPageLoading = false
  private translocoService = inject(TranslocoService);
  @ViewChild('projectImageInput') projectImageInput: any;
  projectImagePreview: string | null = null;
  projectImageFile: File | null = null;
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
  constructor(
    private ApiUrlsService: ApiUrlsService,
    private fb: FormBuilder,
    private notification: NotificationService,
    private _router: Router,
    private staticMethods: StaticMethodsService
  ) {
    this.createProjectForm = this.fb.group({
      projectName: ['', [Validators.required, Validators.minLength(2),Validators.maxLength(255)]],
      projectDescription: ['',[Validators.required,Validators.maxLength(256)]],
      projectCategory: [[], [Validators.required]],
      projectGoals: ['', [Validators.required]],
      targetSum: ['', [Validators.required]],
      collectionPeriod: ['', [Validators.required]],
      collectionModel: ['', [Validators.required]],
      projectStage: ['', [Validators.required]],
      companyName: ['', [Validators.required, Validators.maxLength(128)]],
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
        crowdfundingPlatformName: ['', [Validators.required]],
        crowdfundingPlatformMoneyAmount: ['', [Validators.required]]
      }),
      didProjectHaveInvestment: this.fb.group({
        takenInvestmentsOrgName: ['', [Validators.required]],
        takenInvestmentsContactInfo: this.fb.group({
          socialLinks:this.fb.array([], Validators.required),
          phoneNumbers:this.fb.array([], Validators.required),
        }),
        takenInvestmentsAmount: ['', [Validators.required]]
      }),
      didProjectHaveGovernmentGrant: this.fb.group({
        takenGovernmentGrantName: ['', [Validators.required]],
        takenGovernmentGrantAmount: ['', [Validators.required]],
        takenGovernmentGrantOrgName: ['', [Validators.required]]
      }),
      growingForPersonalMoney: this.fb.group({
        growingForPersonalMoneyDesc: ['', [Validators.required]],
      }),
      haveStartUpLoan: this.fb.group({
        startUpLoanOrgName: ['', [Validators.required]],
        startUpLoanAmount: ['', [Validators.required]],
        startUpLoanConditions: ['', [Validators.required]]
      }),
      isYourProjectIncubatorResident: this.fb.group({
        incubatorName: ['', [Validators.required]],
        incubatorHelpDesc: ['', [Validators.required]],
      }),
      isYourProjectMemberOfAccelarationProject: this.fb.group({
        acceleratorName: ['', [Validators.required]],
        acceleratorProgramDesc: ['', [Validators.required]],
      }),
      projectFinancialIndicators:this.fb.group({
        ltv: ['', [Validators.required]],
        aov: ['', [Validators.required]],
        arpu: ['', [Validators.required]],
        churnRate: ['', [Validators.required]],
        cac: ['', [Validators.required]],
        retentionRate: ['', [Validators.required]],
        nps: ['', [Validators.required]],
        conversionRate: ['', [Validators.required]],
        roi: ['', [Validators.required]],
        arppu: ['', [Validators.required]],
      }),
      companyUrAddressInfo:this.fb.group({
        region:[0,[Validators.required]],
        city:[0,[Validators.required]],
        district:['',[Validators.required]],
        street:['',[Validators.required]],
        house_number:['',[Validators.required]],
        postal_code:['',[Validators.required]],
        raw_address:['',[Validators.required]],
      })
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
  collectionModels: collectionModel[] = [
    {
      collectionModelLabel: 'All or Nothing',
      collectionModelDescription:
        'Средства переходят к проекту только при достижении полной цели, иначе возврат донаторам',
      collectionModelCode: 'allIn',
      funding_model_id: 1,
      recomendedByPlatform:true
    },
    {
      collectionModelLabel: 'Гибкая модель ( Adaptable )',
      collectionModelDescription:
        'Все собранные средства переходят к проекту независимо от достижения цели',
      collectionModelCode: 'adaptable',
      funding_model_id: 2,
      recomendedByPlatform:false
    },
  ];
  projectCategories = [
    { label: 'AI', value: 'ai', category_id: 1 },
    { label: 'Smart City', value: 'smartCity', category_id: 2 },
    { label: 'Green Tech', value: 'greenTech', category_id: 3 },
    { label: 'Industry 4.0 and Robotics', value: 'industry4.0', category_id: 4 },
    { label: 'FinTech', value: 'finTech', category_id: 5 },
    { label: 'Business Automation and Legal Tech', value: 'businessAutomationLegalTech', category_id: 6 },
    { label: 'EduTech', value: 'EduTech', category_id: 7 },
    { label: 'FinTech', value: 'finTech', category_id: 8 },
    { label: 'Space and Aeronautics', value: 'spaceAndAeronautics', category_id: 9 },
  ];
  today = new Date();
  projectStages = [
    {
      projectStageId: 1,
      projectStageLabel: 'Идея',
      projectStageDesc:'Концепция и первоначальная идея'
    },
    {
      projectStageId: 2,
      projectStageLabel: 'Валидация',
      projectStageDesc:'Проверка гипотез и рынка'
    },
    {
      projectStageId: 3,
      projectStageLabel: 'Прототип',
      projectStageDesc:'Рабочий прототип продукта'
    },
    {
      projectStageId: 4,
      projectStageLabel: 'MVP',
      projectStageDesc:'Минимально жизнеспособный продукт'
    },
    {
      projectStageId: 5,
      projectStageLabel: 'Масштабирование',
      projectStageDesc:'Готовый продукт для роста'
    },
  ];
  questionControls: Record<ControlCode, boolean> = {
    [ControlCode.OnCrowdfundingPlatform]: false,
    [ControlCode.DidProjectHaveInvestment]: false,
    [ControlCode.DidProjectHaveGovernmentGrant]: false,
    [ControlCode.GrowingForPersonalMoney]: false,
    [ControlCode.HaveStartUpLoan]: false,
    [ControlCode.IsYourProjectIncubatorResident]: false,
    [ControlCode.IsYourProjectMemberOfAccelarationProject]: false,
  };
  fundraisingQuestions:FundRisingQuestion[] = [
    {
      questionLabel:'Находится ли проект на платформе краудфандинга?',
      controlCode:ControlCode.OnCrowdfundingPlatform,
      formGroupName:'onCrowdfundingPlatform',
      formFields:[
        {
          label:'Название платформы',
          inputPlaceholder:'StartHub, Kickstarter и т.д',
          inputType:'stringText',
          formControlName:'crowdfundingPlatformName'
        },
        {
          label:'Общая сумма собранных средств',
          inputPlaceholder:'0$',
          inputType:'moneyText',
          formControlName:'crowdfundingPlatformMoneyAmount'
        },
      ]
    },
    {
      questionLabel:'Получал ли проект инвестиции?',
      controlCode:ControlCode.DidProjectHaveInvestment,
      formGroupName:'didProjectHaveInvestment',
      formFields:[
        {
          label:'Имя инвестора/организации',
          inputPlaceholder:'Название инвестиционной компании',
          inputType:'stringText',
          formControlName:'takenInvestmentsOrgName'
        },
        {
          label:'Контактная информация',
          inputPlaceholder:'email@example.com или телефон',
          inputType:'stringText',
          formControlName:'takenInvestmentsContactInfo'
        },
        {
          label:'Сумма инвестиций',
          inputPlaceholder:'0$',
          inputType:'moneyText',
          formControlName:'takenInvestmentsAmount'
        },
      ]
    },
    {
      questionLabel:'Получал ли проект государственный грант?',
      controlCode:ControlCode.DidProjectHaveGovernmentGrant,
      formGroupName:'didProjectHaveGovernmentGrant',
      formFields:[
        {
          label:'Название гранта',
          inputPlaceholder:'Грант на развитие инноваций',
          inputType:'stringText',
          formControlName:'takenGovernmentGrantName'
        },
        {
          label:'Сумма гранта',
          inputPlaceholder:'0$',
          inputType:'moneyText',
          formControlName:'takenGovernmentGrantAmount'
        },
        {
          label:'Организация выдавшая грант',
          inputPlaceholder:'Министерство цифрового развития',
          inputType:'stringText',
          formControlName:'takenGovernmentGrantOrgName'
        },
      ]
    },
    {
      questionLabel:'Развивается ли проект на собственные средства?',
      controlCode:ControlCode.GrowingForPersonalMoney,
      formGroupName:'growingForPersonalMoney',
      formFields:[
        {
          label:'Краткое описание',
          inputPlaceholder:'Опишите, как вы финансируете проект собственными средствами',
          inputType:'stringText',
          formControlName:'growingForPersonalMoneyDesc'
        },
      ]
    },
    {
      questionLabel:'Есть ли у проекта стартап кредит?',
      controlCode:ControlCode.HaveStartUpLoan,
      formGroupName:'haveStartUpLoan',
      formFields:[
        {
          label:'Название банка/организации',
          inputPlaceholder:'Банк развития Казахстана',
          inputType:'stringText',
          formControlName:'startUpLoanOrgName'
        },
        {
          label:'Сумма кредита',
          inputPlaceholder:'0$',
          inputType:'moneyText',
          formControlName:'startUpLoanAmount'
        },
        {
          label:'Условия кредита',
          inputPlaceholder:'Процентная ставка, срок погашения и т.д',
          inputType:'stringText',
          formControlName:'startUpLoanConditions'
        },
      ]
    },
  ]
  accelarationIncubatorQuestions:{
    incubatorQuestions: FundRisingQuestion[];
    accelaratorQuestions: FundRisingQuestion[];
  } = {
    incubatorQuestions:[
      {
        questionLabel:'Является ли ваш проект резидентом инкубатора?',
        controlCode:ControlCode.IsYourProjectIncubatorResident,
        formGroupName:'isYourProjectIncubatorResident',
        formFields:[
          {
            label:'Название инкубатора',
            inputPlaceholder:'Введите название инкубатора...',
            inputType:'stringText',
            formControlName:'incubatorName'
          },
          {
            label:'Описание поддержки',
            inputPlaceholder:'Опишите какую поддержку вы получаете от инкубатора...',
            inputType:'stringText',
            formControlName:'incubatorHelpDesc'
          },
        ]
      },
    ],
    accelaratorQuestions:[
      {
        questionLabel:'Является ли ваш проект участником акселерационной программы?',
        controlCode:ControlCode.IsYourProjectMemberOfAccelarationProject,
        formGroupName:'isYourProjectMemberOfAccelarationProject',
        formFields:[
          {
            label:'Название акселератора',
            inputPlaceholder:'Введите название акселератора...',
            inputType:'stringText',
            formControlName:'acceleratorName'
          },
          {
            label:'Описание программы',
            inputPlaceholder:'Опишите программу акселерации и какие преимущества она дает',
            inputType:'stringText',
            formControlName:'acceleratorProgramDesc'
          },
        ]
      },
    ]
  }
  projectFinancialIndicators = {
    formGroupName:'projectFinancialIndicators',
    values:[
      {
        label:'LTV (Lifetime Value)',
        formControlName:'ltv'
      },
      {
        label:'AOV (Average Order Value',
        formControlName:'aov'
      },
      {
        label:'ARPU (Average Revenue Per User)',
        formControlName:'arpu'
      },
      {
        label:'Churn Rate',
        formControlName:'churnRate'
      },
      {
        label:'CAC (Customer Acquisition Cost)',
        formControlName:'cac'
      },
      {
        label:'Retention Rate',
        formControlName:'retentionRate'
      },
      {
        label:'NPS (Net Promoter Score)',
        formControlName:'nps'
      },
      {
        label:'Conversion Rate',
        formControlName:'conversionRate'
      },
      {
        label:'ROI (Return on Investment)',
        formControlName:'roi'
      },
      {
        label:'ARPPU (Average Revenue Per Paying User)',
        formControlName:'arppu'
      },
    ]
  }
  currentTab = 'financialInformation';
  currentDate = new Date();
  tableData: teamMemberInfo[] = [];
  loadingCreateProjectRequest = false;
  activeStep = 'teamInfo';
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
  selectedProjectImages: projectImageVideos[] = [];
  isProjectImageExpanded = false;
  expandedProjectImageUrl!:projectImageVideos | null;
  businessPlanSizeInfo = {
    inGb:0,
    inMb:0
  }
  socialLinks:{link:string,rowUUID:string,socialPlatformCode:string}[] = []
  futureGoalsChronology:futureGoalsChronology[] = []
  investmentTakenAllowedToNoteSocialLinks = [
    {
      label:'Facebook',
      code:'facebook'
    },
    {
      label:'Instagram',
      code:'instagram'
    },
    {
      label:'Twitter',
      code:'twitter'
    },
    {
      label:'Linkedin',
      code:'linkedin'
    },
    {
      label:'Vkontakte',
      code:'vk'
    },
    {
      label:'Telegram',
      code:'telegram'
    },
    {
      label:'Youtube',
      code:'youtube'
    },
    {
      label:'TikTok',
      code:'tiktok'
    },
  ]
  projectImagesUploadInstructions = [
    'Первое изображение будет использоваться как главное в карточке проекта',
    'Перетаскивайте изображения для изменения порядка',
    'Нажмите на звездочку чтобы сделать изображение главным',
    'Максимальный размер файла: 5 МБ',
    'Максимальное количество файлов: 7',
  ]

  ngOnInit() {
    if(this.tableData.length === 0) this.addNewRow('all')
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
      this.activeStep =
        this.activeStep === 'financialInformation' ? 'projectInfo' : 'financialInformation';
    } else {
      this.formSubmitted = true;
      if (
        (this.currentTab === 'projectInfo' &&
          (!this.createProjectForm.get('projectName')?.valid ||
            !this.createProjectForm.get('projectDescription')?.valid ||
            !this.createProjectForm.get('projectCategory')?.valid ||
            !this.createProjectForm.get('projectGoals')?.valid ||
                (this.selectedProjectImages.length === 0) ||
                (this.futureGoalsChronology.length === 0 || this.futureGoalsChronology[0].name === '' || this.futureGoalsChronology[0].description === '' || this.futureGoalsChronology[0].date === '') ||
            !this.createProjectForm.get('collectionModel')?.valid ||
            !this.createProjectForm.get('projectStage')?.valid
          )) ||
        (this.currentTab === 'financialInformation' &&
          (this.createProjectForm.get('targetSum')?.hasError('required') ||
            this.createProjectForm.get('collectionPeriod')?.hasError('required') ||
            this.createProjectForm.get('collectionModel')?.hasError('required') ||
            this.createProjectForm.get('projectStage')?.hasError('required')
          )
        ) ||
        (this.currentTab === 'teamInfo' &&
          (this.createProjectForm.get('companyName')?.hasError('required') ||
            this.createProjectForm.get('businessPlan')?.hasError('required') ||
            this.createProjectForm.get('founderFirstName')?.hasError('required') ||
            this.createProjectForm.get('founderSecondName')?.hasError('required') ||
            this.createProjectForm.get('companyEstablishmentDate')?.hasError('required') ||
            this.createProjectForm.get('companyBinIin')?.hasError('required') ||
            this.createProjectForm.get('contactNumber')?.hasError('required')
          )
        )
      ) {
        this.createProjectForm.markAllAsTouched();
        console.log('invalid')
        return;
      }
      this.activeStep =
        this.activeStep === 'projectInfo'
          ? 'financialInformation'
          : this.currentTab === 'financialInformation'
          ? 'teamInfo'
          : 'teamInfo';
      if(this.activeStep === 'teamInfo'){
        this.sendToModeration()
      }
    }
  }

  logFormValue(){
    console.log('form value:',this.createProjectForm.value)
  }

  addNewRow(type:'team_members' | 'social_links' | 'futureGoals' | 'socialLinksInvestment' | 'phoneNumberInvestment' | 'all') {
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
      console.log('futureGoalsChronology:',this.futureGoalsChronology)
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
    else{
      this.addNewRow('team_members')
      this.addNewRow('social_links')
      this.addNewRow('futureGoals')
      this.addNewRow('socialLinksInvestment')
      this.addNewRow('phoneNumberInvestment')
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
      console.log('is invalid:',this.createProjectForm.controls)
      this.createProjectForm.markAllAsTouched();
      return;
    }
    this.loadingCreateProjectRequest = true;
    const data = {
      project: {
        name: this.createProjectForm.value.projectName,
        description: this.createProjectForm.value.projectDescription,
        category_id: Number(this.createProjectForm.value.projectCategory),
        funding_model_id: this.createProjectForm.value.collectionModel,
        stage: this.createProjectForm.value.projectStage,
        goal_sum: Number(
          this.createProjectForm.value.targetSum
            .split('$')[1]
            .replace(/\s/g, '')
        ),
        deadline: this.formatDate(
          this.createProjectForm.value.collectionPeriod
        ),
        social_links: {},
        phone_number: '+' + this.createProjectForm.value.contactNumber,
      },
      project_plan: this.createProjectForm.value.businessPlan,
      team_members: this.filterTableData(),
      company: {
        name: this.createProjectForm.value.companyName,
        description: '',
        country_code: '',
        business_id: this.createProjectForm.value.companyBinIin,
        established_date: this.formatDate(
          this.createProjectForm.value.companyEstablishmentDate
        ),
      },
      company_founder: {
        first_name: this.createProjectForm.value.founderFirstName,
        last_name: this.createProjectForm.value.founderSecondName,
        description: '',
      },
    };
    this.ApiUrlsService.project.getCountryCode().subscribe({
      next: (dt: any) => {
        console.log('getCountryCode:', dt);
        data.company.country_code = dt.country_code;

        const formData = new FormData();
        for (const key in data as Record<string, any>) {
          const value = data[key as keyof typeof data];
          if (value instanceof File) {
            formData.append(key, value);
          } else if (Array.isArray(value) || typeof value === 'object') {
            formData.append(key, JSON.stringify(value));
          } else {
            formData.append(key, String(value));
          }
        }

        this.ApiUrlsService.project.createProject(formData).subscribe({
          next: (res) => {
            this.notification.success({
              successDescription: 'projectCreateSuccess',
            });
            this.loadingCreateProjectRequest = false;
            this._router.navigate(['catalog']);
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
      },
      error: () => {
        this.notification.errorNotif({
          errorDescription: 'projectCreateResponses.countryFindError',
        });
        this.loadingCreateProjectRequest = false;
      },
    });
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

  onInvestmentInfoChange(investmentInfoType:'social_links' | 'phone_numbers',fieldType:'platformSelect' | 'platformLink' | 'phoneNumber',infoItem:{rowUUID:string,socialPlatformCode?:string,link?:string,phoneNumber?:string},event:any){
    const control = this.createProjectForm.get(
      `didProjectHaveInvestment.takenInvestmentsContactInfo.${investmentInfoType === 'social_links' ? 'socialLinks' : 'phoneNumbers'}`
    ) as FormArray;
    if (!control) return;

    const idx = control.controls.findIndex(
      (c: AbstractControl) => c.value.rowUUID === infoItem.rowUUID
    );
    if (idx === -1) return;
    const group = control.at(idx) as FormGroup;

    switch (fieldType) {
    case 'platformSelect':
      group.patchValue({ socialPlatformCode: event?.value ?? '' ,link:''});
      break;
    case 'platformLink':
      group.patchValue({ link: event?.target?.value ?? '' });
      break;
    case 'phoneNumber':
      group.patchValue({ phoneNumber: event?.target?.value ?? '' });
      break;
    }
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
    console.log('futureGoalsChronology:',this.futureGoalsChronology)

  }

  onFutureGoalInputChange(
    type: 'name' | 'description' | 'date',
    futureGoal: futureGoalsChronology,
    event: Event | MatDatepickerInputEvent<Date>
  ) {
    const goal = this.futureGoalsChronology.find(item => item.rowUUID === futureGoal.rowUUID);
    if (goal) {
      console.log('goal:',goal)
      if (type === 'date') {
        const dateValue = (event as MatDatepickerInputEvent<Date>).value;
        console.log('dateValue:',dateValue)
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
    }else if(type === 'stage'){
      this.createProjectForm.get('projectStage')?.setValue(id)
    }else if(type === 'category'){
      const value =  this.createProjectForm.get('projectCategory')?.value
      this.createProjectForm.get('projectCategory')?.setValue([...value,id])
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
    console.log('mainImage info:',this.mainImageInfo, file)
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
        console.log('businessPlanArray:',this.businessPlanArray.controls)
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
  }
  projectInvestigationLinkDelete(index:number){
    this.socialLinksInvestment.removeAt(index);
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
  protected readonly log = log;
}
