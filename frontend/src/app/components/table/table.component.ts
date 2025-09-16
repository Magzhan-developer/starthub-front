import {Component, Inject, Input, OnInit} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatNoDataRow, MatRow, MatRowDef,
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
    NgClass,
    MatNoDataRow
  ],
  standalone:true,
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent<T extends Record<string, any>> implements OnInit{
  @Input() tableData:T[] = []
  @Input() tableColumns!:columnInterface[]
  @Input() onClickRow!:(row : T) => void
  displayedColumns!:string[]
  ngOnInit() {
    this.displayedColumns = this.tableColumns.map((item) => {
      return item.columnCode
    })
  }
  onActionClick(event: MouseEvent, btn: any, element: any): void {
    event.stopPropagation();
    btn.onClick(element);
  }

  get hasTableData(): boolean {
    return this.tableData && this.tableData.length > 0;
  }

  protected readonly Array = Array;
}
