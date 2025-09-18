import {Component, Input} from '@angular/core';
import {faUserCircle} from '@fortawesome/free-solid-svg-icons';
import {DaysLeftPipe} from '../../pipes/days-left.pipe';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {NgForOf, NgIf} from '@angular/common';
import {SaveButtonComponent} from '../ui/save-button/save-button.component';
import {v4 as uuidv4} from 'uuid';
import {StaticMethodsService} from '../../utils/static-methods.service';
import {ProjectDetailedInfo, projectInfo} from '../../interfaces/projectData/projectInfoInterface';

@Component({
  selector: 'app-basic-project-card',
  imports: [
    DaysLeftPipe,
    FaIconComponent,
    NgForOf,
    SaveButtonComponent,
    NgIf
  ],
  standalone:true,
  templateUrl: './basic-project-card.component.html',
  styleUrl: './basic-project-card.component.css'
})
export class BasicProjectCardComponent {
  @Input() isChecked!:boolean
  @Input() project!:ProjectDetailedInfo
  @Input() saveButtonNeed!:boolean;
  @Input() onClickSaveButton!:(...args:any[]) => any;
  @Input() onChangeSaveButtonValue!:(...args:any[]) => any;


  constructor(private staticMethodsService:StaticMethodsService) {
  }

  getUuidValue(id:string | number){
    const additionalString = `_project_${id}`
    return  uuidv4().slice(0,12) + additionalString;
  }

  goToProjectPage(projectId:number){
    const strictedId = this.getUuidValue(projectId)
    this.staticMethodsService.saveNavigate(`/project/${strictedId}`)
  }
  protected readonly faUserCircle = faUserCircle;
}
