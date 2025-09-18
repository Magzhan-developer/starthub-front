import {Component, OnInit, inject, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {ApiUrlsService} from '../../services/api-urls.service';
import { TranslocoService } from '@ngneat/transloco';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {MatButtonModule} from '@angular/material/button';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import {ProjectdeleteComponent} from './projectdelete/projectdelete.component';
import {ContainerWithLoaderComponent} from '../../components/container-with-loader/container-with-loader.component';
import {ProjectEditComponent} from './project-edit/project-edit.component';
import {PlatformService} from '../../services/platform.service';
import {NotificationService} from '../../components/notification/notification.service';
import {TokenService} from '../../services/token-service';
import {FundingModel, ProjectDetailedInfo, UsefulLink} from '../../interfaces/projectData/projectInfoInterface';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {
  faArrowUpRightFromSquare, faCircleCheck, faClock, faFire, faGlobe,
  faHouse,
  faLink,
  faPeopleGroup, faSeedling,
  faShield,
  faUser
} from '@fortawesome/free-solid-svg-icons';
import {faFile} from '@fortawesome/free-solid-svg-icons/faFile';
import {StaticMethodsService} from '../../utils/static-methods.service';
import {projectStatusesLabel} from '../../enums/projectStatusesEnum';
import {DomSanitizer} from '@angular/platform-browser';
import {
  FinancialScoreItem,
  FundrisingInfo, FundrisingInfoKeys,
  ProjectStage,
  projectStages
} from '../project-create/projectCreateVariables';
import {faStar} from '@fortawesome/free-solid-svg-icons/faStar';

type modeTypes = 'show' | 'edit'

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css'],
  standalone:true,
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  imports: [CommonModule, MatProgressSpinner, MatButtonModule, MatDialogModule, ContainerWithLoaderComponent, FaIconComponent]
})
export class ProjectComponent implements OnInit {
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  project!: ProjectDetailedInfo;
  isLoadingPage:boolean = false
  isCurrentUserAuthorOfProject:boolean = false;
  dialog = inject(MatDialog)
  currentMode:modeTypes = 'show'
  isMobile : boolean = false;
  companyInfo = [
    {
      label: "Категория",
      getValue: (project: ProjectDetailedInfo) => {
        if (project?.categories?.length) {
          return project.categories
            .filter((category: any) => category?.name)
            .map((category: any) => category.name)
            .join(", ");
        }
        return "Отсутствует";
      },
      code:'category'
    },
    { label: "Компания", destinationPath: "company.name" ,code:'company'},
    {
      label: "Основатель",
      getValue: (project: ProjectDetailedInfo) =>
        project?.company?.founder
          ? project.company.founder.name + " " + project.company.founder.surname
          : "",
      code:'founder'
    },
    { label: "Модель финансирования", destinationPath: "funding_model.name" ,code:'funding_model'},
    { label: "Цель (сумма)", destinationPath: "goal_sum" ,code:'goal_sum'},
    { label: "Текущая сумма", destinationPath: "current_sum" ,code:'current_sum'},
    { label: "Дедлайн", destinationPath: "deadline" ,code:'deadline'},
    { label: "Этап", destinationPath: "stage" ,code:'stage'},
    {
      label: "Статус",
      getValue:(project : ProjectDetailedInfo) => {
        if(project.status){
          return projectStatusesLabel[project.status]
        }else return 'Отсутствует'
      },
      code:'status'
    }
  ];
  fundingModels!:FundingModel | null
  projectStage!:ProjectStage | null
  fundrisingInfo!:FundrisingInfo | null
  fundrisingInfoKeys!:FundrisingInfoKeys[] | null
  constructor(
    private route: ActivatedRoute,
    private apiUrlsService: ApiUrlsService,
    private platformService:PlatformService,
    private notification:NotificationService,
    private tokenService:TokenService,
    private staticMethods:StaticMethodsService,
    private sanitizer: DomSanitizer
  ) {}
  ngOnInit(): void {
    const projectId = this.route.snapshot.paramMap.get('id');
    this.isMobile = this.platformService.isMobile()
    this.loadProjectDetail(projectId || '');
    // category.fintech
    // company.name
    // company.founder.name + company.founder.surname
    // funding_model.name
    // goal_sum
    // current_sum
    // deadline
    // stage
    // status
  }

  loadProjectDetail(projectId: string): void {
    this.isLoadingPage = true
    const extractedId = projectId.split('_')[2]
    this.apiUrlsService.project.getProjectById(Number(extractedId)).subscribe({
      next:(data) => {
        this.project = data;
        this.apiUrlsService.project.getFundingModel().subscribe({
          next:res => {
            this.fundingModels = res.find(item => item.id === data.funding_model.id) ?? null
          },
          error:err => {
            console.error('Ошибка при подтягивании Funding model!',err)
          }
        })
        this.fundrisingInfo = this.getFundrisingInfo(data)
        this.projectStage = projectStages.find(stage => stage.projectStageCode === data.stage) ?? null
        if(data.user.id === Number(this.tokenService.decryptToken()?.sub)){
          this.isCurrentUserAuthorOfProject = true;
          // if(this.platformService.isMobile()){
          //   this.notification.infoNotif({infoDescription:"unableEditingProjectOnMobile"})
          // }
        }
        this.isLoadingPage = false
      },
      error:(error) => {
        this.notification.errorNotif({})
        console.error('Ошибка при загрузке данных проекта', error);
        this.isLoadingPage = false
      },
    }
    );
  }

  getCategories():string{
    if (this.project?.categories?.length) {
      return this.project.categories
        .filter((category: any) => category?.name)
        .map((category: any) => category.name)
        .join(", ");
    }
    return "Отсутствует";
  }

  getFundrisingInfo(project: ProjectDetailedInfo): FundrisingInfo {
    const result: FundrisingInfo = {};

    if (project.crowdfunding) {
      result.crowdfunding = project.crowdfunding;
    }

    if (project.investments && project.investments.length > 0) {
      result.investments = project.investments;
    }

    if (project.government_grants && project.government_grants.length > 0) {
      result.government_grants = project.government_grants;
    }

    if (project.bootstraps && project.bootstraps.length > 0) {
      result.bootstraps = project.bootstraps;
    }

    if (project.bank_loans && project.bank_loans.length > 0) {
      result.bank_loans = project.bank_loans;
    }

    this.fundrisingInfoKeys = Object.keys(result).length !== 0 ? (Object.keys(result) as FundrisingInfoKeys[]) : null

    console.log('result:',result)

    return result;
  }

  getFinancialScore(project: ProjectDetailedInfo):FinancialScoreItem[]{
    const result:FinancialScoreItem[] = []
    if (project.ltv) {
      result.push({
        label:'LTV',
        type:'tg',
        value:project.ltv
      })
    }

    if (project.arpu) {
      result.push({
        label:'ARPU',
        type:'tg',
        value:project.arpu
      })
    }

    if (project.arppu) {
      result.push({
        label:'ARPPU',
        type:'tg',
        value:project.arppu
      })
    }

    if (project.cac) {
      result.push({
        label:'CAC',
        type:'tg',
        value:project.cac
      })
    }

    if (project.nps) {
      result.push({
        label:'LTV',
        type:'number',
        value:project.nps
      })
    }

    if (project.roi) {
      result.push({
        label:'ROI',
        type:'percentage',
        value:project.roi
      })
    }

    if (project.aov) {
      result.push({
        label:'AOV',
        type:'tg',
        value:project.aov
      })
    }

    if (project.nps) {
      result.push({
        label:'LTV',
        type:'number',
        value:project.nps
      })
    }

    if (project.churn_rate) {
      result.push({
        label:'Churn Rate',
        type:'percentage',
        value:project.churn_rate
      })
    }

    if (project.retention_rate) {
      result.push({
        label:'Retention Rate',
        type:'percentage',
        value:project.retention_rate
      })
    }

    if (project.conversion_rate) {
      result.push({
        label:'Conversion Rate',
        type:'percentage',
        value:project.conversion_rate
      })
    }

    return result;
  }
  openLink(usefullLink:UsefulLink){
    this.staticMethods.saveNavigate(usefullLink.url)
  }

  downloadFile(fileUrl:string):void{
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = '';
    link.target = '_blank'
    document.body.appendChild(link)
    link.click();
    document.body.removeChild(link)
  }

  getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((acc, key) => acc?.[key], obj);
  }

  getDisplayInfo(project: any): { label: string; value: any,code:string }[] {
    return this.companyInfo.map((info) => {
      const value = info.getValue
        ? info.getValue(project)
        : this.getNestedValue(project, info.destinationPath);
      return {
        label: info.label,
        value: value ?? '',
        code:info.code
      };
    });
  }

  openModal(modalType:'delete' | 'edit'){
    let dialogModal;
    if(modalType === 'delete'){
      dialogModal = this.dialog.open(ProjectdeleteComponent,{
        minWidth:'30%',
        minHeight:'20%',
        data:{projectId:this.project.id},
      }).afterClosed().subscribe(() => {
        window.scrollTo({top: 0, behavior: 'smooth'});
      })
    }else{
      this.currentMode = 'edit'
      dialogModal = this.dialog.open(ProjectEditComponent,{
        minWidth:'50vw',
        minHeight:'50vh',
        data:{projectInfo:this.project},
      }).afterClosed().subscribe(() => {
        this.currentMode = 'show'
      })
    }
  }

  protected readonly faPeopleGroup = faPeopleGroup;
  protected readonly faUser = faUser;
  protected readonly faShield = faShield;
  protected readonly faHouse = faHouse;
  protected readonly faFile = faFile;
  protected readonly faArrowUpRightFromSquare = faArrowUpRightFromSquare;
  protected readonly faLink = faLink;
  protected readonly faGlobe = faGlobe;
  protected readonly faClock = faClock;
  protected readonly faCircleCheck = faCircleCheck;
  protected readonly faStar = faStar;
  protected readonly faSeedling = faSeedling;
  protected readonly faFire = faFire;
  protected readonly Object = Object;
}
