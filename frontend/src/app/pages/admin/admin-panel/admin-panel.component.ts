import {Component, OnInit} from '@angular/core';
import {ComingSoonWrapperComponent} from '../../../components/coming-soon-wrapper/coming-soon-wrapper.component';
import {ContainerWithLoaderComponent} from '../../../components/container-with-loader/container-with-loader.component';
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from '@angular/material/datepicker';
import {MatInput, MatLabel, MatSuffix} from '@angular/material/input';
import {NgForOf} from '@angular/common';
import {TableComponent} from '../../../components/table/table.component';
import {adminConstants} from '../../../constants';
import {columnInterface} from '../../../components/table/tableComponentInfoInterface';
import {Roles} from '../../../enums/rolesEnum';
import {ApiUrlsService} from '../../../services/api-urls.service';
import {MatDialog} from '@angular/material/dialog';
import {NotificationService} from '../../../components/notification/notification.service';
import {HttpParams} from '@angular/common/http';
import {UserModificationComponent} from '../action-modals/user-modification/user-modification.component';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatOptionModule} from '@angular/material/core';
import {ActivatedRoute} from '@angular/router';
import {projectInfo} from '../../../interfaces/projectData/projectInfoInterface';
import {ProjectModificationComponent} from '../action-modals/project-modification/project-modification.component';

export interface TableRow{
  id: number;
  first_name: string;
  last_name: string;
  is_active: boolean | string
  date_joined: string;
  email: string;
  roles: string[];
}

type modeTypes = 'manage-users' | 'manage-projects'

@Component({
  selector: 'app-admin-panel',
  imports: [
    ComingSoonWrapperComponent,
    ContainerWithLoaderComponent,
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatFormFieldModule,
    MatInput,
    MatLabel,
    MatSuffix,
    NgForOf,
    TableComponent,
    MatSelectModule,
    MatOptionModule
  ],
  standalone:true,
  templateUrl: './admin-panel.component.html',
  styleUrl: './admin-panel.component.css'
})
export class AdminPanelComponent implements OnInit{
  filterItems = adminConstants.filterItems
  manageUsersTableColumns:columnInterface[] = [
    {
      columnCode:'rowNumber',
      label:'№',
      needData:true
    },
    {
      columnCode:'first_name',
      label:'Имя',
      needData:true,
      valueFormatter: (value: string) => value === 'default first name' ? 'Отсутствует' : value
    },
    {
      columnCode:'last_name',
      label:'Фамилия',
      needData:true,
      valueFormatter: (value: string) => value === 'default last name' ? 'Отсутствует' : value
    },
    {
      columnCode:'roles',
      label:'Роли',
      needData:true,
      valueFormatter: (value: string | string[]) => {
        if (Array.isArray(value)) {
          return value.map(role => {
            switch (role) {
              case Roles.USER: return 'Пользователь';
              case Roles.ADMIN: return 'Админ';
              case Roles.BLOGGER: return 'Блогер';
              case Roles.MODERATOR: return 'Модератор';
              case Roles.SUPER_ADMIN: return 'Супер Админ';
              default: return role;
            }
          });
        }
        return value;
      }
    },
    {
      columnCode:'is_active',
      label:'Статус',
      needData:true,
      valueFormatter:(value:boolean) => value ? 'Активный' : 'Деактивированный'
    },
    {
      columnCode:'date_joined',
      label:'Дата регистраций',
      needData:true,
      valueFormatter:(value:string) => value.split('T')[0]
    },
    {
      columnCode:'email',
      label:'Электронная почта',
      needData:true
    },
    {
      columnCode:'actions',
      label:'Действия',
      needData:false,
      buttonTypes:[{
        type:'edit',
        onClick: (row: TableRow) => this.editUser(row)
      }]
    },
  ]
  manageProjectsTableColumns:columnInterface[] = [
    {
      columnCode:'rowNumber',
      label:'№',
      needData:true
    },
    {
      columnCode:'name',
      label:'Название проекта',
      needData:true,
      valueFormatter: (value: string) => value === 'default first name' ? 'Отсутствует' : value
    },
    {
      columnCode:'fio',
      label:'ФИО',
      needData:true,
      valueFormatter: (_: any, row: any) => {
        if (!row.user) return 'Отсутствует';
        const first = row.user.first_name === 'default first name' ? '' : row.user.first_name;
        const last = row.user.last_name === 'default last name' ? '' : row.user.last_name;
        return (first || last) ? `${first} ${last}`.trim() : 'Отсутствует';
      }
    },
    {
      columnCode:'email',
      label:'Email пользователя',
      needData:true,
      valueFormatter: (_: any, row: any) => row.user?.email ?? 'Отсутствует'
    },
    {
      columnCode:'status',
      label:'Статус',
      needData:true,
      valueFormatter:(value:boolean) => value ? 'Активный' : 'Деактивированный'
    },
    // {
    //   columnCode:'date_joined',
    //   label:'Дата регистраций',
    //   needData:true,
    //   valueFormatter:(value:string) => value.split('T')[0]
    // },
    {
      columnCode:'actions',
      label:'Действия',
      needData:false,
      buttonTypes:[{
        type:'edit',
        onClick: (row: TableRow) => this.editUser(row)
      }]
    },
  ]
  tableData!:(TableRow | projectInfo)[]
  basicFilter = {
    limit:20
  }
  isPageLoading = false
  mode!: modeTypes | string
  constructor(private _apiUrlService:ApiUrlsService,
              private _matDialog:MatDialog,
              private notification:NotificationService,
              private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.loadData()
  }

  loadData(){
    this.isPageLoading = true
    let params = new HttpParams();
    Object.keys(this.basicFilter).forEach((key) => {
      const typedKey = key as keyof typeof this.basicFilter;
      const value = this.basicFilter[typedKey];
      if (value !== null && value !== undefined) {
        params = params.set(key, value);
      }
    });
    this.route.paramMap.subscribe(paramsInfo => {
      this.mode = paramsInfo.get('mode') || 'manage-users';
      console.log('this.mode:',this.mode)
      if(this.mode === 'manage-users'){
        this._apiUrlService.admin.getAllUsers(params).subscribe({
          next:res => {
            this.tableData = res
            this.isPageLoading = false
          },
          error:err => {
            this.notification.errorNotif({})
            this.isPageLoading = false
          }
        })
      }else{
        this._apiUrlService.project.getProjects(params).subscribe({
          next:res => {
            this.tableData = res
            this.isPageLoading = false
          },
          error:err => {
            this.notification.errorNotif({})
            this.isPageLoading = false
          }
        })
      }
    })
  }
  editUser(row:TableRow){
    if(this.mode === 'manage-users'){
      const dialogRef = this._matDialog.open(UserModificationComponent, {
        width: '40vw',
        minHeight: '20vh',
        data: row
      });

      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          this.loadData()
        }
      });
    }else{
      const dialogRef = this._matDialog.open(ProjectModificationComponent, {
        width: '40vw',
        minHeight: '20vh',
        data: row
      });

      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          this.loadData()
        }
      });
    }
  }
}
