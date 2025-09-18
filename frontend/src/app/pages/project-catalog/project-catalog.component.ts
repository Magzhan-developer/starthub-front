import {Component, inject, OnDestroy, OnInit} from '@angular/core';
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
import {NotificationService} from '../../components/notification/notification.service';
import {BasicProjectCardComponent} from '../../components/basic-project-card/basic-project-card.component';
import {projectCategory, ProjectDetailedInfo, projectInfo} from '../../interfaces/projectData/projectInfoInterface';
import {debounceTime, filter, Subject, takeUntil} from 'rxjs';

@Component({
  selector: 'app-project-catalog',
  imports: [CommonModule, ReactiveFormsModule, MatSelectModule, MatProgressSpinnerModule, RouterModule, ContainerWithLoaderComponent, SaveButtonComponent, FaIconComponent, DaysLeftPipe, BasicProjectCardComponent],
  standalone:true,
  templateUrl: './project-catalog.component.html',
  styleUrls: ['./project-catalog.component.css']
})
export class ProjectCatalogComponent implements OnInit, OnDestroy{
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  projects:ProjectDetailedInfo[] = [];
  filterForm: FormGroup;
  filterItems = catalogConstants.filterItems
  isLoadingProjects = false
  params = new HttpParams()
  defaultFilter = {
    status:'active',
    // pageNumber:1,
    limit:9,
  }
  currentPageLimit = 9
  currentPageNumber = 1
  projectCategories!:projectCategory[]
  private destroy$ = new Subject<void>()
  constructor(private ApiUrlsService: ApiUrlsService,
              private fb : FormBuilder,
              private _activatedRoute:ActivatedRoute,
              private router:Router,
              private staticMethodsService:StaticMethodsService,
              private notification:NotificationService) {
      this.filterForm = this.fb.group({
        name:[''],
        category:[''],
        status:[''],
        projects_sort:[''],
      })
  }

  ngOnInit(): void {
    if(!this.hasQueryParams()){
      this.updateQueryParams()
    }
    this.loadCategories()

    this._activatedRoute.queryParams
      .pipe(
        filter(params => Object.keys(params).length > 0)
      )
      .subscribe(params => {
      const formValues = {
        name: params['name'] || '',
        category: params['category'] || '',
        status: params['status'] || '',
      };

      this.filterForm.patchValue(formValues, { emitEvent: false });
      this.loadProjects();

    });

    this.filterForm.valueChanges
      .pipe(debounceTime(300), takeUntil(this.destroy$))
      .subscribe(values => {
        const currentParams = { ...this._activatedRoute.snapshot.queryParams };
        const newParams = { ...currentParams, ...values };
        Object.keys(newParams).forEach(key => {
          if (
            newParams[key] === '' ||
            newParams[key] === null ||
            (Array.isArray(newParams[key]) && newParams[key].length === 0)
          ) {
            delete newParams[key];
          }
        });

        this.router.navigate([], {
          relativeTo: this._activatedRoute,
          queryParams: newParams,
          queryParamsHandling: 'merge',
        });

      });
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCategories():void{
    this.ApiUrlsService.project.getProjectCategories().subscribe({
      next:res => {
        this.projectCategories = [{id:0,name:'Все',slug:'all'},...res]
      },
      error:err => {
        console.error('Ошибка при загрузке категории:',err)
      }
    })
  }

  loadProjects(): void {
    this.isLoadingProjects = true
    this.ApiUrlsService.project.getProjects(this.queryParams).subscribe({
      next:data => {
        this.projects = Array.isArray(data) ? data : [];
        this.isLoadingProjects = false
      },
      error: error => {
        this.notification.errorNotif({})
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

  get hasProjects(): boolean {
    return this.projects.length > 0;
  }

  hasQueryParams(): boolean {
    return Object.keys(this._activatedRoute.snapshot.queryParams).length > 0;
  }

  updateQueryParams() {
    this.router.navigate([], {
      queryParams: this.defaultFilter,
      queryParamsHandling: 'merge'
    });
  }

  get queryParams(): HttpParams {
    let params = new HttpParams();
    const query: Record<string, any> = {
      ...this.defaultFilter,
      ...this._activatedRoute.snapshot.queryParams
    };

    Object.keys(query).forEach(key => {
      const value = query[key];
      if (value !== null && value !== undefined && value !== '') {
        params = params.set(key, value);
      }
    });

    return params;
  }

}
