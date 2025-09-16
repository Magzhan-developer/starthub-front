import {Component, OnInit, inject, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {ApiUrlsService, userProfileInterface} from '../../services/api-urls.service';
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
import {ProjectDetailedInfo, UsefulLink} from '../../interfaces/projectData/projectInfoInterface';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {
  faArrowUpRightFromSquare, faGlobe,
  faHouse,
  faLink,
  faPeopleGroup,
  faShield,
  faUser
} from '@fortawesome/free-solid-svg-icons';
import {faFile} from '@fortawesome/free-solid-svg-icons/faFile';
import {StaticMethodsService} from '../../utils/static-methods.service';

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
    { label: "Категория", destinationPath: "category.name" ,code:'category'},
    { label: "Компания", destinationPath: "company.name" ,code:'company'},
    {
      label: "Основатель",
      getValue: (project: any) =>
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
    { label: "Статус", destinationPath: "status" ,code:'status'}
  ];
  constructor(
    private route: ActivatedRoute,
    private apiUrlsService: ApiUrlsService,
    private platformService:PlatformService,
    private notification:NotificationService,
    private tokenService:TokenService,
    private staticMethods:StaticMethodsService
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

  openLink(usefullLink:UsefulLink){
    this.staticMethods.saveNavigate(usefullLink.url)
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
}
