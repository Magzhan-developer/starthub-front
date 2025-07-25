import {Component, inject, OnInit} from '@angular/core';
import {ApiUrlsService} from '../../services/api-urls.service';
import { CommonModule } from '@angular/common';
import {HttpParams} from '@angular/common/http';
import {TranslocoService} from '@ngneat/transloco';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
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
import {projectInfo} from '../../interfaces/projectData/projectInfoInterface';
import {debounceTime, distinctUntilChanged, filter} from 'rxjs';

export interface filterInterface{
  limit:number,
  enteredProjectName?:string,
  category?:string,
  status?:string,
  sortBy?:string,
}

@Component({
  selector: 'app-project-catalog',
  imports: [CommonModule, ReactiveFormsModule, MatSelectModule, MatProgressSpinnerModule, RouterModule, ContainerWithLoaderComponent, SaveButtonComponent, FaIconComponent, DaysLeftPipe, BasicProjectCardComponent, FormsModule],
  standalone:true,
  templateUrl: './project-catalog.component.html',
  styleUrls: ['./project-catalog.component.css']
})
export class ProjectCatalogComponent implements OnInit{
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  projects!:projectInfo[];
  filterForm: FormGroup;
  filterItems = catalogConstants.filterItems
  isLoadingProjects = false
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
        category:[''],
        status:[''],
        sortBy:[''],
      })
  }

  ngOnInit(): void {
    this.filterForm.valueChanges.pipe(debounceTime(300),distinctUntilChanged()).subscribe((filters) => {
      const filterBody:any = {...this.defaultFilter}
      if(Object.keys(this.staticMethodsService.cleanObject(filters)).length !== 0){
        filterBody.filters = JSON.stringify(this.staticMethodsService.cleanObject(filters))
      }
      this.updateQueryParams(filterBody)
      let bodyToRequest = this.defaultFilter;
      if(filterBody.filters){
        bodyToRequest = {...bodyToRequest,...JSON.parse(filterBody['filters'])}
      }
      this.loadProjects(this.getFilterBodyToLoadProjects(bodyToRequest,'notFirstRender'))
    })

    const queryParamsObject = this._activatedRoute.snapshot.queryParams
    let bodyToRequest = this.defaultFilter;
    if(Object.keys(queryParamsObject).length === 0){
      this.updateQueryParams(this.defaultFilter)
    }else{
      if(queryParamsObject['filters']){
        this.filterForm.patchValue(JSON.parse(queryParamsObject['filters']))
        bodyToRequest = this.getFilterBodyToLoadProjects({...this.defaultFilter,...queryParamsObject['filters']},'notFirstRender')
      }
    }
    this.loadProjects(bodyToRequest)

  }

  loadProjects(filterObjects:filterInterface): void {
    this.isLoadingProjects = true
    Object.entries(filterObjects).forEach(([key,value]) => {
      this.params = this.params.set(key,value)
    })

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
          // this.loadProjects()
        }
      })
    } else {

    }
  }

  getFilterBodyToLoadProjects(queryBody:filterInterface,renderType:'firstRender' | 'notFirstRender'){
    console.log('queryBody:',queryBody)
    const filterBodyForRequest = this.staticMethodsService.cloneObject(queryBody)
    if(renderType === 'notFirstRender'){
      if(filterBodyForRequest['category']){
        filterBodyForRequest['category_slug'] = filterBodyForRequest['category']
        delete filterBodyForRequest['category']
      }
    }
    console.log('filterBodyForRequest:',filterBodyForRequest)
    return filterBodyForRequest
  }

  updateQueryParams(filterObject:any) {
    console.log('in updateQueryParams:',filterObject)
    this.router.navigate([], {
      queryParams: filterObject,
      queryParamsHandling: 'replace'
    });
  }

  goToProjectPage(projectId:number){
    const strictedId = this.getUuidValue(projectId)
    this.staticMethodsService.saveNavigate(`/project/${strictedId}`)
  }

  onChangeSearchInput(){
    console.log('')
  }

  getUuidValue(id:string | number){
    const additionalString = `_project_${id}`
    return  uuidv4().slice(0,12) + additionalString;
  }

  protected readonly faUserCircle = faUserCircle;
}
