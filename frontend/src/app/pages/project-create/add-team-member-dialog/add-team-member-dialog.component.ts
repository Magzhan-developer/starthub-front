// import {Component, Inject, Input} from '@angular/core';
// import {
//   MatCell, MatCellDef,
//   MatColumnDef,
//   MatHeaderCell,
//   MatHeaderRow,
//   MatHeaderRowDef,
//   MatRow,
//   MatRowDef,
//   MatTable, MatTableModule
// } from '@angular/material/table';
// import {NgForOf, NgIf} from '@angular/common';
// import {
//   MAT_DIALOG_DATA,
//   MatDialogActions, MatDialogClose,
//   MatDialogContent,
//   MatDialogRef,
//   MatDialogTitle
// } from '@angular/material/dialog';
// import {v4 as uuidv4} from 'uuid';
//
//
// @Component({
//   selector: 'app-add-team-member-dialog',
//   imports: [
//     MatTableModule,
//     MatHeaderRow,
//     MatRow,
//     MatRowDef,
//     MatHeaderRowDef,
//     MatHeaderCell,
//     NgForOf,
//     MatColumnDef,
//     MatCell,
//     MatCellDef,
//     NgIf,
//     MatDialogTitle,
//     MatDialogContent,
//     MatDialogActions,
//     MatDialogClose
//   ],
//   standalone:true,
//   templateUrl: './add-team-member-dialog.component.html',
//   styleUrl: './add-team-member-dialog.component.css'
// })
// export class AddTeamMemberDialogComponent {
//   tableData!:teamMemberInfo[];
//   addTeamMemberColumns = [
//     {
//       columnCode:'rowNumber',
//       columnLabel:'№'
//     },{
//       columnCode:'first_name',
//       columnLabel:'Имя'
//     },{
//       columnCode:'last_name',
//       columnLabel:'Фамилия'
//     },{
//       columnCode:'description',
//       columnLabel:'Должность'
//     },
//   ];
//   displayedColumns = ['rowNumber','first_name','last_name','description']
//
//   constructor(
//     @Inject(MAT_DIALOG_DATA) public data: { tableData: teamMemberInfo[] },
//     private dialogRef: MatDialogRef<AddTeamMemberDialogComponent>
//   ) {
//     if(data.tableData.length === 1){
//       data.tableData[0].rowUUID = this.getUuidValue()
//     }
//     this.tableData = data.tableData
//   }
//
//   addNewRow(){
//      let item = {
//         'rowNumber':this.tableData.length + 1,
//         'first_name':'',
//         'last_name':'',
//         'description':'',
//         'rowUUID': this.getUuidValue(),
//     }
//     this.tableData = [...this.tableData,item]
//   }
//
//   getUuidValue(){
//     return  uuidv4().slice(0,12);
//   }
//   inputValueSet(element:teamMemberInfo,event:any){
//     const columnCode = event.target.id.split(':')[0] as keyof teamMemberInfo;
//     let foundedElem = this.tableData.find(elem => elem.rowUUID === element.rowUUID)
//     if (foundedElem) {
//       foundedElem[columnCode] = event.target.value;
//     }
//   }
//
//   save(){
//     this.dialogRef.close(this.tableData);
//   }
//
//   cancel(){
//     this.dialogRef.close();
//   }
// }
