import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {ProjectDetailedInfo} from '../../../../interfaces/projectData/projectInfoInterface';
import {NgIf} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {animate, style, transition, trigger} from '@angular/animations';
import {ApiUrlsService} from '../../../../services/api-urls.service';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {
  ContainerWithLoaderComponent
} from '../../../../components/container-with-loader/container-with-loader.component';
import {NotificationService} from '../../../../components/notification/notification.service';
import {TranslocoPipe} from '@ngneat/transloco';

@Component({
  selector: 'app-project-modification',
  imports: [
    NgIf,
    FormsModule,
    MatProgressSpinnerModule,
    ContainerWithLoaderComponent,
    TranslocoPipe,
  ],
  standalone:true,
  templateUrl: './project-modification.component.html',
  styleUrl: './project-modification.component.css',
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(20px)' }))
      ])
    ])
  ]
})
export class ProjectModificationComponent {
  projectInfo!:ProjectDetailedInfo
  rejectReport = ''
  isRejectReportTextAreaVisible = false
  isProcessLoading = false
  constructor(
    public dialogRef: MatDialogRef<ProjectModificationComponent>,
    @Inject(MAT_DIALOG_DATA) public data:any,
    private apiUrlService:ApiUrlsService,
    private notification:NotificationService,
  ) {
    this.projectInfo = this.data
  }

  manageAction(actionType:'deactivate' | 'activate' | 'reject'){
    if(actionType === 'reject'){
      if(this.isRejectReportTextAreaVisible && this.rejectReport !== ''){
        this.isProcessLoading = true
        this.apiUrlService.admin.rejectProject(this.projectInfo.id,{report:this.rejectReport}).subscribe({
          next: (res) => {
            this.isProcessLoading = false
            if(res.code === 'SUCCESS'){
              this.notification.success({successDescription:'admin-page.success_rejection'})
            }
          },
          error:err => {
            this.isProcessLoading = false
            this.notification.errorNotif({})
          },
          complete:() => {
            this.dialogRef.close()
          }
        })
      }else this.isRejectReportTextAreaVisible = true
    }
    else if(actionType === 'deactivate'){
      this.isProcessLoading = true
      this.apiUrlService.admin.deactivateProject(this.projectInfo.id).subscribe({
        next: (res) => {
          this.isProcessLoading = false
          if(res.code === 'SUCCESS'){
            this.notification.success({successDescription:'admin-page.success_deactivation'})
          }
        },
        error:err => {
          this.isProcessLoading = false
          this.notification.errorNotif({})
        },
        complete:() => {
          this.dialogRef.close()
        }
      })
    }
    else if(actionType === 'activate'){
      this.isProcessLoading = true
      this.apiUrlService.admin.activateProject(this.projectInfo.id).subscribe({
        next: (res) => {
          this.isProcessLoading = false
          if(res.code === 'SUCCESS'){
            this.notification.success({successDescription:'admin-page.success_activation'})
          }
          this.dialogRef.close(true)
        },
        error:err => {
          this.isProcessLoading = false
          this.notification.errorNotif({})
          this.dialogRef.close()
        }
      })
    }
  }
}
