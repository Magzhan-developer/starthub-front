import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogTitle} from '@angular/material/dialog';
import {ProjectDetailedInfo} from '../../../interfaces/projectData/projectInfoInterface';

@Component({
  selector: 'app-project-edit',
  imports: [
    MatDialogTitle
  ],
  standalone:true,
  templateUrl: './project-edit.component.html',
  styleUrl: './project-edit.component.css'
})
export class ProjectEditComponent implements OnInit{

  constructor(@Inject(MAT_DIALOG_DATA) public data: {projectInfo:ProjectDetailedInfo}) {
  }

  ngOnInit() {
    console.log('datadatadata:', this.data);
  }
}
