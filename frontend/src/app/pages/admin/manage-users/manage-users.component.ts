import {Component, OnInit} from '@angular/core';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faPaperPlane} from '@fortawesome/free-solid-svg-icons';
import {NgForOf} from '@angular/common';
import {MatSelect} from '@angular/material/select';
import {MatOptionModule} from '@angular/material/core';
import {MatInputModule, MatLabel} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {adminConstants} from '../../../constants';
import {ComingSoonWrapperComponent} from '../../../components/coming-soon-wrapper/coming-soon-wrapper.component';
import {TableComponent} from '../../../components/table/table.component';
import {columnInterface} from '../../../components/table/tableComponentInfoInterface';
import {
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';
import {ApiUrlsService} from '../../../services/api-urls.service';
import {HttpParams} from '@angular/common/http';
import {Roles} from '../../../enums/rolesEnum';
import {MatDialog} from '@angular/material/dialog';
import {UserModificationComponent} from '../action-modals/user-modification/user-modification.component';
import {ContainerWithLoaderComponent} from '../../../components/container-with-loader/container-with-loader.component';
import {NotificationService} from '../../../components/notification/notification.service';

export interface TableRow{
  id: number;
  first_name: string;
  last_name: string;
  is_active: boolean | string
  date_joined: string;
  email: string;
  roles: string[];
}


@Component({
  selector: 'app-manage-users',
  imports: [
    FaIconComponent,
    MatFormFieldModule,
    MatLabel,
    MatOptionModule,
    MatSelect,
    NgForOf,
    ComingSoonWrapperComponent,
    ComingSoonWrapperComponent,
    TableComponent,
    MatInputModule,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepickerModule,
    ContainerWithLoaderComponent,
  ],
  standalone:true,
  templateUrl: './manage-users.component.html',
  styleUrl: './manage-users.component.css'
})
export class ManageUsersComponent implements OnInit{
  filterItems = adminConstants.filterItems
  tableColumns:columnInterface[] = [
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
              case Roles.ADMIN: return 'Администратор';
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
  tableData!:TableRow[]
  basicFilter = {
    limit:20
  }
  isPageLoading = false
  constructor(private _apiUrlService:ApiUrlsService,
              private _matDialog:MatDialog,
              private notification:NotificationService) {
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
  }
  editUser(row:TableRow){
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
  }

  protected readonly faPaperPlane = faPaperPlane;
}
