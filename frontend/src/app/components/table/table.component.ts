import {Component, Inject, Input, OnInit} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable
} from '@angular/material/table';
import {NgClass, NgForOf, NgIf, NgStyle, NgSwitch, NgSwitchCase, NgSwitchDefault} from '@angular/common';
import {MatFormField, MatInput} from '@angular/material/input';
import {FormsModule} from '@angular/forms';
import {MatSelect} from '@angular/material/select';
import {columnInterface} from './tableComponentInfoInterface';
import {MatIconButton} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-table',
  imports: [
    MatTable,
    MatHeaderCell,
    NgForOf,
    MatHeaderCellDef,
    MatColumnDef,
    MatCell,
    MatCellDef,
    NgStyle,
    NgSwitch,
    NgSwitchCase,
    MatFormField,
    MatInput,
    FormsModule,
    MatFormField,
    MatSelect,
    NgSwitchDefault,
    NgIf,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    MatHeaderRowDef,
    MatIconButton,
    MatIconModule,
    NgClass
  ],
  standalone:true,
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent implements OnInit{
  @Input() tableData:Record<string,string>[] = []
  @Input() tableColumns!:columnInterface[]
  displayedColumns!:string[]
  ngOnInit() {
    this.displayedColumns = this.tableColumns.map((item) => {
      return item.columnCode
    })
  }

  onActionClick(btn:string, element:Record<string,string>){

  }
}
