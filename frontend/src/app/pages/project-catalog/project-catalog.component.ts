import {Component, inject, OnInit} from '@angular/core';
import {ApiUrlsService} from '../../services/api-urls.service';
import { CommonModule } from '@angular/common';
import {HttpClientModule, HttpParams} from '@angular/common/http';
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
import {faTimesCircle, faUserCircle} from '@fortawesome/free-solid-svg-icons';
import { DaysLeftPipe } from '../../pipes/days-left.pipe';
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
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule, MatSelectModule, MatProgressSpinnerModule, RouterModule, ContainerWithLoaderComponent, SaveButtonComponent, FaIconComponent,DaysLeftPipe],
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
  constructor(private ApiUrlsService: ApiUrlsService,
              private fb : FormBuilder,
              private _activatedRoute:ActivatedRoute,
              private router:Router) {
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
    this.ApiUrlsService.project.getProjects().subscribe({
      next:data => {
        this.projects = data
        this.isLoadingProjects = false
      },
      error: error => {
        this.isLoadingProjects = false
      }
    })
  }

  writeToQueryParams(){
    const queryParamObject:any = {}
    Object.keys(this.filterForm.value).forEach(item => {
      const value = this.filterForm.get(item)?.value;
      if (value && (Array.isArray(value) ? value.length > 0 : value.trim() !== '')) {
        queryParamObject[item] = value;
      }
    });
    this.router.navigate([],{
      relativeTo:this._activatedRoute,
      queryParams:queryParamObject,
      queryParamsHandling:'replace',
      replaceUrl:true
    })

    return queryParamObject
  }

  getUuidValue(id:string | number){
    const additionalString = `_project_${id}`
    return  uuidv4().slice(0,12) + additionalString;
  }

  onSearchProjects(){
    this.isLoadingProjects = true
    const queryObject = this.writeToQueryParams()
    let params = new HttpParams()
    for(const key in queryObject){
      if(queryObject[key]){
        params = params.set(key,queryObject[key])
      }
    }
    this.ApiUrlsService.catalogApi.getCatalogData(params).subscribe({
      next: (res:any) => {
        if(res.code === 'SUCCESS_FOUND'){
          this.projects = res.data
        }
        this.isLoadingProjects = false
      },
      error:(err:any) => {
        if(err.error.code === 'PROJECT_NOT_FOUND'){
          this.projects = []
        }
        this.isLoadingProjects = false
        console.error(err)
      },
      complete:() => {
        this.isLoadingProjects = false
      }
    })
  }

  onFilterChange($event:any,filterField:string){
    if(filterField === 'category'){
      const checkBox = $event.target as HTMLInputElement;
      const value = checkBox.value;
      const categoryControl = this.filterForm.get('category')
      const currentValues = categoryControl?.value || []
      if(checkBox.checked){
        categoryControl?.setValue([...currentValues,value])
      }else{
        categoryControl?.setValue(currentValues.filter((v:string) => v !== value))
      }
      categoryControl?.updateValueAndValidity()
    }else if(filterField === 'status'){
      const currentValue = this.filterForm.get('project_status')?.value
      this.filterForm.get('project_status')?.setValue(currentValue === $event.target.value ? '' : $event.target.value)
    }

    console.log('filterForm:',this.filterForm.value)
  }

  protected readonly faUserCircle = faUserCircle;
}
