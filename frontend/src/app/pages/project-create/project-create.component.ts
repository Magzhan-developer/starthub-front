import {Component, inject, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import {ApiUrlsService} from '../../services/api-urls.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import {TranslocoPipe, TranslocoService} from '@ngneat/transloco';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';
import {MatFormField, MatHint, MatInput, MatInputModule, MatLabel} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatNativeDateModule} from '@angular/material/core';
import {MatButtonModule} from '@angular/material/button';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faChevronCircleRight, faCirclePlus} from '@fortawesome/free-solid-svg-icons';
import {animate, style, transition, trigger} from '@angular/animations';
import {NgxMaskDirective} from 'ngx-mask';
import {MatDialog} from '@angular/material/dialog';
import {AddTeamMemberDialogComponent} from './add-team-member-dialog/add-team-member-dialog.component';

interface collectionModel{
  collectionModelLabel:string,
  collectionModelDescription:string,
  collectionModelCode:modelCodes
}

type modelCodes  = 'adaptable' | 'allIn'

interface CreateProjectFormModel {
  projectName: string;
  projectDescription: string;
  projectCategory: string;
  targetSum: string;
  collectionPeriod: string;
  collectionModel: string;
  projectStage: string;
  companyName: string;
  businessPlan: string;
  founderName: string;
  companyEstablishmentDate: string;
  companyBinIin: string;
  contactNumber: string;
  peopleInStartUp: any[]; // уточните тип при необходимости
  socialLinks: any[];     // уточните тип при необходимости
}

@Component({
  selector: 'app-project-create',
  imports: [FormsModule,CommonModule, MatFormFieldModule, MatLabel, MatDatepickerToggle, MatInputModule, MatDatepickerInput, MatDatepickerModule, MatNativeDateModule, MatButtonModule, TranslocoPipe, ReactiveFormsModule, FaIconComponent, NgxMaskDirective],
  standalone:true,
  templateUrl: './project-create.component.html',
  styleUrl: './project-create.component.css',
  animations: [
    trigger('fadeSlideX', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateX(20px)' }))
      ])
    ]),
    trigger('fadeSlideY', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(20px)' }))
      ])
    ]),
  ]
})
export class ProjectCreateComponent {
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  @ViewChild('picker') collectionDatePicker!: MatDatepicker<Date>;
  @ViewChild('picker') companyEstablishmentDatePicker!: MatDatepicker<Date>;
  @ViewChild('picker') picker!: MatDatepicker<Date>;
  createProjectForm!: FormGroup
  formSubmitted = false
  selectedCollectionModel?:collectionModel
  constructor(
    private authService: AuthService,
    private ApiUrlsService: ApiUrlsService,
    private fb:FormBuilder,
    private dialog:MatDialog
  ) {
    this.createProjectForm = this.fb.group({
      projectName:['',[Validators.required,Validators.maxLength(256)]],
      projectDescription:['',[Validators.required,Validators.maxLength(256)]],
      projectCategory:['',Validators.required],
      targetSum:['',Validators.required],
      collectionPeriod:['',Validators.required],
      collectionModel:['',Validators.required],
      projectStage:['',Validators.required],
      companyName:['',Validators.required,Validators.maxLength(128)],
      businessPlan:['',Validators.required],
      founderName:['',Validators.required,Validators.maxLength(256)],
      companyEstablishmentDate:['',Validators.required],
      companyBinIin:['',Validators.required,Validators.minLength(12),Validators.maxLength(12)],
      contactNumber:['',Validators.required],
      peopleInStartUp:[[],Validators.required],
      socialLinks:[[],Validators.required]
    })
  }
  collectionModels:collectionModel[] = [
    {
      collectionModelLabel:'All in',
      collectionModelDescription:'"Всё или ничего" Как это работает? Модель "Всё или ничего" означает, что ваш проект получит собранные средства только в том случае, если будет достигнута или превышена заявленная цель сбора. Если проект не достигнет своей цели к установленному сроку, все деньги, пожертвованные сторонниками, будут автоматически возвращены им.',
      collectionModelCode:'allIn'
    },{
      collectionModelLabel:'Adaptable',
      collectionModelDescription:'"Гибкий" все пожертвования идут проекту, но при этом за наши услуги он по фиксированной цене платит)',
      collectionModelCode:'adaptable'
    },
  ]

  projectCategories = [
    { label: 'AI Tech', value: 'aiTech' },
    { label: 'Smart City Tech', value: 'smartCityTech' },
    { label: 'Green Tech', value: 'greenTech' },
    { label: 'Industry 4.0', value: 'industry4.0' },
    { label: 'FinTech', value: 'finTech' }
  ];
  today = new Date()
  project = {
    title: '',
    description: '',
    user_id: 0,
    category: '',
    target_funds: 0,
    deadline: '',
  };
  currentTab = 'projectInfo'
  createProjectTabs = [
    {
      tabLabel:'Информация о проекте',
      tabValue : 'projectInfo'
    },{
      tabLabel:'Цели на платформе',
      tabValue : 'goalsOnSite'
    },{
      tabLabel:'Информация о команде',
      tabValue : 'teamInfo'
    },
  ]
  currentDate = new Date()

  nextOrBack(btnType:string){
    if(btnType === 'back'){
      this.currentTab = this.currentTab === 'goalsOnSite' ? 'projectInfo' : 'goalsOnSite'
    }else{
      this.formSubmitted = true
      if(this.currentTab === 'projectInfo'
        && (
          this.createProjectForm.get('projectName')?.hasError('required') ||
          this.createProjectForm.get('projectDescription')?.hasError('required') ||
          this.createProjectForm.get('projectCategory')?.hasError('required')
        ) ||
        this.currentTab === 'goalsOnSite' && (
          this.createProjectForm.get('targetSum')?.hasError('required') ||
          this.createProjectForm.get('projectDescription')?.hasError('required') ||
          this.createProjectForm.get('projectCategory')?.hasError('required') ||
          this.createProjectForm.get('projectCategory')?.hasError('required')
        )
      ){
        this.createProjectForm.markAllAsTouched()
        return
      }
      this.currentTab = this.currentTab === 'projectInfo' ? 'goalsOnSite' : this.currentTab === 'goalsOnSite' ? 'teamInfo' : 'teamInfo'

      console.log('createProjectForm:',this.createProjectForm.value)
    }

  }


  sendToModeration(){
    console.log('sending to the moderation!')
  }


  collectionDateFilter(date:Date | null){
    let today = new Date()
    today.setHours(0,0,0,0)
    return date ? date >= today : false
  }


  selectModel(modelCode:modelCodes){
    this.createProjectForm.get('collectionModel')?.setValue(modelCode);
    this.selectedCollectionModel = this.collectionModels.find(colModel => colModel.collectionModelCode === modelCode)
  }

  onInputValueChange(formControlName:keyof CreateProjectFormModel,$event:any){
    const control = this.createProjectForm.get(formControlName);

    if (formControlName === 'targetSum' && control) {

      const prevValue = control.value;
      let rawValue = String(prevValue).replace(/[^0-9]/g, '');
      const inputElement = $event?.target as HTMLInputElement | null;
      if (inputElement) {
        rawValue = inputElement.value.replace(/[^0-9]/g, '').replace(/^0+/, '');
      }

      if (!rawValue) {
        control.setValue('');
        return;
      }

      let numericValue = Number(rawValue);

      if (numericValue > 10_000_000) {
        numericValue = Number(rawValue.slice(0,7))
      }
      const formatted = numericValue.toLocaleString('ru-RU');
      control.setValue(`$${formatted}`, { emitEvent: false });
    }
  }

  addTeamMembers(){
    this.dialog.open(AddTeamMemberDialogComponent,{
      minWidth:'50vw',
      data: {
        tableData:this.createProjectForm.get('peopleInStartUp')?.value ?? []
      }
    })
  }

  createProject() {
    const st = !this.project.category || !this.project.deadline || !this.project.description || !this.project.title;
    const deadlineDate = new Date(this.project.deadline);
    const formattedDeadline = deadlineDate.toISOString().split('T')[0]; // Форматируем дату

    const payload = {
      ...this.project,
      deadline: formattedDeadline,
    };

    console.log('Отправляем данные:', payload, st);

    this.ApiUrlsService.createProject(payload).subscribe(  // Отправляем payload, а не this.project
      (response: any) => {
        if (response.success) {
          console.log('Проект успешно создан:', response);
          alert(response.message); // Покажет "Успех"

          // Сброс формы
          this.project = {
            title: '',
            description: '',
            user_id: 0,
            category: '',
            target_funds: 0,
            deadline: '',
          };
        } else {
          console.error('Ошибка при создании проекта:', response.message);
          alert(response.message); // Покажет "Ошибка: ..."
        }
      },
      error => {
        console.error('Ошибка сети или сервера:', error);
        alert('Ошибка сети или сервера');
      }
    );
  }

  protected readonly faChevronCircleRight = faChevronCircleRight;
  protected readonly faCirclePlus = faCirclePlus;
}
