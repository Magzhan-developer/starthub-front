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
type ColumnCode = 'fio' | 'role' | 'status' | 'registration_date';
type TableRow = Record<ColumnCode, string>;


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
      columnCode:'fio',
      label:'ФИО',
      needData:true
    },
    {
      columnCode:'role',
      label:'Роль',
      needData:true
    },
    {
      columnCode:'status',
      label:'Статус',
      needData:true
    },
    {
      columnCode:'registration_date',
      label:'Дата регистраций',
      needData:true
    },
    {
      columnCode:'actions',
      label:'Действия',
      needData:false,
      buttonTypes:['edit']
    },
  ]
  tableData:TableRow[] = [
    {
      fio: 'Алиев Нурлан Ермекович',
      role: 'Админ',
      status: 'Активен',
      registration_date: '22/05/2025',
    },
    {
      fio: 'Серикова Айдана Руслановна',
      role: 'Модератор',
      status: 'Неактивен',
      registration_date: '15/03/2025',
    },
    {
      fio: 'Жумабаев Ерлан Асхатович',
      role: 'Пользователь',
      status: 'Активен',
      registration_date: '10/07/2025',
    },
    {
      fio: 'Нурпеисова Алия Бауыржановна',
      role: 'Админ',
      status: 'Заблокирован',
      registration_date: '28/01/2025',
    },
    {
      fio: 'Калиев Тимур Сергеевич',
      role: 'Пользователь',
      status: 'Активен',
      registration_date: '01/06/2025',
    }
  ]

  constructor(private _apiUrlService:ApiUrlsService) {
  }

  ngOnInit() {}

  protected readonly faPaperPlane = faPaperPlane;
}
