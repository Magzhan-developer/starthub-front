import {Component, inject, OnInit} from '@angular/core';
import {ApiUrlsService} from '../../services/api-urls.service';
import { CommonModule } from '@angular/common';
import {HttpParams} from '@angular/common/http';
import {TranslocoService} from '@ngneat/transloco';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule} from '@angular/material/select';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {ActivatedRoute, Router} from '@angular/router';
import { RouterModule } from '@angular/router';
import {v4 as uuidv4} from 'uuid';
import {catalogConstants} from '../../constants';
import {ContainerWithLoaderComponent} from '../../components/container-with-loader/container-with-loader.component';
import {SaveButtonComponent} from '../../components/ui/save-button/save-button.component';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faUserCircle} from '@fortawesome/free-solid-svg-icons';
import { DaysLeftPipe } from '../../pipes/days-left.pipe';
import {StaticMethodsService} from '../../utils/static-methods.service';
import {log} from '@angular-devkit/build-angular/src/builders/ssr-dev-server';
import {NotificationService} from '../../components/notification/notification.service';

export interface projectInfo{
  "id": number,
  "name": string,
  "slug": string,
  "description": string,
  "category": {
    "id": number,
    "name": string,
    "slug": string
  },
  "company": {
    "name": string,
    "slug": string,
    "founder": {
      "name": string,
      "surname": string,
      "description": string
    },
    "country_code": string,
    "business_id": string,
    "established_date": string
  },
  "creator_id": number,
  "funding_model": {
    "id": number,
    "name": string,
    "slug": string
  },
  "goal_sum": number,
  "current_sum": number,
  "deadline": string,
  "stage": string,
  "projectImg":string
}

@Component({
  selector: 'app-project-catalog',
  imports: [CommonModule,ReactiveFormsModule, MatSelectModule, MatProgressSpinnerModule, RouterModule, ContainerWithLoaderComponent, SaveButtonComponent, FaIconComponent,DaysLeftPipe],
  standalone:true,
  templateUrl: './project-catalog.component.html',
  styleUrls: ['./project-catalog.component.css']
})
export class ProjectCatalogComponent implements OnInit{
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  projects:projectInfo[] = [];
  filterForm: FormGroup;
  filterItems = catalogConstants.filterItems
  categoriesList = [
    {
      code:'technology'
    },
    {
      code:'culture'
    },
    {
      code:'echology'
    },
    {
      code:'social_projects'
    },
  ]
  sortOptions = [
    {
      code:'by_addition_date'
    },
    {
      code:'by_popularity'
    },
    {
      code:'by_raised_funds'
    },
    {
      code:'by_time_to_finish'
    },
  ]
  projectStatuses = [
    {
      code:'status_active'
    },{
      code:'status_finished'
    },
  ]
  isLoadingProjects = false
  isLoadingSaveButton = false
  params = new HttpParams()
  defaultFilter = {
    limit:10
  }
  constructor(private ApiUrlsService: ApiUrlsService,
              private fb : FormBuilder,
              private _activatedRoute:ActivatedRoute,
              private router:Router,
              private staticMethodsService:StaticMethodsService,
              private notification:NotificationService) {
      this.filterForm = this.fb.group({
        enteredProjectName:[''],
        category:[[]],
        project_status:[''],
        projects_sort:[''],
      })
  }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoadingProjects = true

    Object.entries(this.defaultFilter).forEach(([key,value]) => {
      this.params = this.params.set(key,value)
    })
    this.updateQueryParams()

    this.ApiUrlsService.project.getProjects(this.params).subscribe({
      next:data => {
        this.projects = data
        this.isLoadingProjects = false
      },
      error: error => {
        this.isLoadingProjects = false
      }
    })
  }

  onClickSaveButton($event:any){
    $event.stopPropagation()
  }
  onChangeSaveButtonValue = ($event:any,cardId:number) => {
    const input = $event.currentTarget as HTMLInputElement;
    if (input?.checked) {
      this.isLoadingProjects = true
      this.ApiUrlsService.project.addToFavourites(cardId).subscribe({
        next:data => {
          this.notification.success({successDescription:"successAddToFavourites"})
          this.isLoadingProjects = false
        },
        error:err => {
          if(err.error.code === 'USER_FAVORITE_ALREADY_EXISTS'){
            this.notification.errorNotif({errorDescription:'projectAlreadyInFavourites'})
          }
          this.loadProjects()
        }
      })
    } else {

    }
  }

  updateQueryParams() {
    this.router.navigate([], {
      queryParams: this.defaultFilter,
      queryParamsHandling: 'merge'
    });
  }

  goToProjectPage(projectId:number){
    const strictedId = this.getUuidValue(projectId)
    this.staticMethodsService.saveNavigate(`/project/${strictedId}`)
  }


  getUuidValue(id:string | number){
    const additionalString = `_project_${id}`
    return  uuidv4().slice(0,12) + additionalString;
  }

  protected readonly faUserCircle = faUserCircle;
}
