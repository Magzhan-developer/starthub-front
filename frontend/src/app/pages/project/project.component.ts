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

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css'],
  standalone:true,
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  imports: [CommonModule, MatProgressSpinner, MatButtonModule, MatDialogModule, ContainerWithLoaderComponent]
})
export class ProjectComponent implements OnInit {
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  project: any;
  isLoadingPage:boolean = false
  isCurrentUserAuthorOfProject:boolean = false;
  dialog = inject(MatDialog)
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
    private apiUrlsService: ApiUrlsService
  ) {}
  ngOnInit(): void {
    const projectId = this.route.snapshot.paramMap.get('id');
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
    // window.scrollTo({top:0,behavior:'smooth'});
    this.apiUrlsService.project.getProjectById(Number(extractedId)).subscribe({
      next:(data) => {
        this.project = data;
        this.apiUrlsService.profileApi.getUserOwnProfile().subscribe( {
          next:(res:userProfileInterface) => {
            if(data.creator_id === res.id){
              this.isCurrentUserAuthorOfProject = true;
            }
            this.isLoadingPage = false
            console.log('this.isCurrentUserAuthorOfProject:',this.isCurrentUserAuthorOfProject)
          }
        })
      },
      error:(error) => {
        console.error('Ошибка при загрузке данных проекта', error);
        this.isLoadingPage = false
      },
    }
    );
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

  onDeleteProject(){
    const dialogModal = this.dialog.open(ProjectdeleteComponent,{
      minWidth:'30%',
      minHeight:'20%',
      data:{projectId:this.project.project_id},
    })
  }
}
