export interface collectionModel {
  collectionModelLabel: string;
  collectionModelDescription: string;
  collectionModelCode: modelCodes;
  funding_model_id: number;
  recomendedByPlatform:boolean
}
export interface ProjectStage{
    projectStageId: number,
    projectStageLabel: string,
    projectStageDesc:string,
    projectStageCode:string
}
export type FundrisingInfoKeys = 'crowdfunding' | 'investments' | 'government_grants' | 'bootstraps' | 'bank_loans'

export interface FundrisingInfo extends Partial<Record<FundrisingInfoKeys, any>>{
  crowdfunding?: Crowdfunding;
  investments?: Investment[];
  government_grants?: GovernmentGrant[];
  bootstraps?: Bootstrap[];
  bank_loans?: BankLoan[];
}

export interface FinancialScoreItem {
  label:string,
  type:'percentage' | 'tg' | 'number',
  value:number,
}


export interface Crowdfunding {
  id: number;
  name: string;
  amount: number;
}

export interface Investment {
  id: number;
  organization_name: string;
  slug: string;
  amount: number;
  social_links: SocialLink[];
  phones: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface GovernmentGrant {
  id: number;
  grant_name: string;
  grant_name_slug: string;
  amount: number;
  organization_name: string;
  organization_name_slug: string;
}

export interface Bootstrap {
  id: number;
  description: string;
}

export interface BankLoan {
  id: number;
  organization_name: string;
  amount: number;
  terms: string;
}

export type modelCodes = 'adaptable' | 'allIn';
export type selectValueTypes = 'model' | 'stage' | 'category'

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

export interface addressTypes {
  id: number;
  names:{
    en:string,
    ru:string,
    kk:string,
  }
}

export interface cityType {
  id: number;
  names:{
    en:string,
    ru:string,
    kk:string,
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


export enum ControlCode {
  OnCrowdfundingPlatform = 'onCrowdfundingPlatform',
  DidProjectHaveInvestment = 'didProjectHaveInvestment',
  DidProjectHaveGovernmentGrant = 'didProjectHaveGovernmentGrant',
  GrowingForPersonalMoney = 'growingForPersonalMoney',
  HaveStartUpLoan = 'haveStartUpLoan',
  IsYourProjectIncubatorResident = 'isYourProjectIncubatorResident',
  IsYourProjectMemberOfAccelarationProject = 'isYourProjectMemberOfAccelarationProject',
}

export interface FundRisingFormField {
  label: string;
  inputPlaceholder: string;
  inputType: 'stringText' | 'moneyText';
  formControlName: string;
}

export interface FundRisingQuestion {
  questionLabel: string;
  controlCode: ControlCode;
  formGroupName:keyof CreateProjectFormModel,
  formFields: FundRisingFormField[];
}



export const collectionModels: collectionModel[] = [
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
export const projectCategories = [
  { label: 'AI', value: 'ai', category_id: 1 },
  { label: 'Smart City', value: 'smartCity', category_id: 2 },
  { label: 'Green Tech', value: 'greenTech', category_id: 3 },
  { label: 'Industry 4.0 and Robotics', value: 'industry4.0', category_id: 4 },
  { label: 'FinTech', value: 'finTech', category_id: 5 },
  { label: 'Business Automation and Legal Tech', value: 'businessAutomationLegalTech', category_id: 6 },
  { label: 'EduTech', value: 'EduTech', category_id: 7 },
  { label: 'Space and Aeronautics', value: 'spaceAndAeronautics', category_id: 9 },
];


export const projectStages:ProjectStage[] = [
  {
    projectStageId: 1,
    projectStageLabel: 'Прототип',
    projectStageDesc:'Рабочий прототип продукта',
    projectStageCode:'prototype'
  },
  {
    projectStageId: 2,
    projectStageLabel: 'Идея',
    projectStageDesc:'Концепция и первоначальная идея',
    projectStageCode:'idea'
  },{
    projectStageId: 3,
    projectStageLabel: 'MVP',
    projectStageDesc:'Минимально жизнеспособный продукт',
    projectStageCode:'mvp'
  },
  {
    projectStageId: 4,
    projectStageLabel: 'Масштабирование',
    projectStageDesc:'Готовый продукт для роста',
    projectStageCode:'scale'
  },
  {
    projectStageId: 5,
    projectStageLabel: 'Валидация',
    projectStageDesc:'Проверка гипотез и рынка',
    projectStageCode:'validation'
  },
];
export const questionControls: Record<ControlCode, boolean> = {
  [ControlCode.OnCrowdfundingPlatform]: false,
  [ControlCode.DidProjectHaveInvestment]: false,
  [ControlCode.DidProjectHaveGovernmentGrant]: false,
  [ControlCode.GrowingForPersonalMoney]: false,
  [ControlCode.HaveStartUpLoan]: false,
  [ControlCode.IsYourProjectIncubatorResident]: false,
  [ControlCode.IsYourProjectMemberOfAccelarationProject]: false,
};
export const fundraisingQuestions:FundRisingQuestion[] = [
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
export const accelarationIncubatorQuestions:{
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
export const projectFinancialIndicators = {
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

export const investmentTakenAllowedToNoteSocialLinks = [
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
export const projectImagesUploadInstructions = [
  'Первое изображение будет использоваться как главное в карточке проекта',
  'Перетаскивайте изображения для изменения порядка',
  'Нажмите на звездочку чтобы сделать изображение главным',
  'Максимальный размер файла: 5 МБ',
  'Максимальное количество файлов: 7',
]
