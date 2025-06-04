import {Component, inject, Injectable} from '@angular/core';
import {ToastrService} from 'ngx-toastr';
import {appTranslator} from '../../../../public/i18n/translocoExports';
import {forkJoin, take} from 'rxjs';
import {TranslocoService} from '@ngneat/transloco';

interface notificationMessagesCodesInterface{
  successTitle?:string
  successDescription?:string
  errorTitle?:string
  errorDescription?:string
  warningTitle?:string
  warningDescription?:string
  infoTitle?:string
  infoDescription?:string
}

@Component({
  selector: 'app-notification',
  imports: [],
  standalone:true,
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css'
})

@Injectable({providedIn:'root'})
export class NotificationService  {
  t = appTranslator()
  translocoService = inject(TranslocoService)
  constructor(private toastr: ToastrService) {
  }

  success(notificationMessagesCode:notificationMessagesCodesInterface){
    const successTitle = notificationMessagesCode.successTitle || 'title_success'
    const successDescription = notificationMessagesCode.successDescription || 'success_action_desc'
    forkJoin({
      title: this.translocoService.selectTranslate(successTitle).pipe(take(1)),
      description: this.translocoService.selectTranslate(successDescription).pipe(take(1))
    }).subscribe(({ title, description }) => {
      this.toastr.success(description, title, {
        positionClass: 'toast-top-right'
      });
    });
  }

  errorNotif(notificationMessagesCode:notificationMessagesCodesInterface){
    const errorTitle = notificationMessagesCode.errorTitle || 'title_error'
    const errorDescription = notificationMessagesCode.errorDescription || 'title_error_desc'
    forkJoin({
      title: this.translocoService.selectTranslate(errorTitle).pipe(take(1)),
      description: this.translocoService.selectTranslate(errorDescription).pipe(take(1))
    }).subscribe(({ title, description }) => {
      this.toastr.error(description, title, {
        positionClass: 'toast-top-right'
      });
    });
  }

  warning(notificationMessagesCode:notificationMessagesCodesInterface) {
    const warningTitle = notificationMessagesCode.warningTitle || 'title_warning'
    const warningDescription = notificationMessagesCode.warningDescription || 'warning_desc'
    forkJoin({
      title: this.translocoService.selectTranslate(warningTitle).pipe(take(1)),
      description: this.translocoService.selectTranslate(warningDescription).pipe(take(1))
    }).subscribe(({ title, description }) => {
      this.toastr.warning(description, title, {
        positionClass: 'toast-top-right'
      });
    });
  }

  infoNotif(notificationMessagesCode:notificationMessagesCodesInterface) {
    const infoTitle = notificationMessagesCode.infoTitle || 'title_info'
    const infoDescription = notificationMessagesCode.infoDescription ||  'info_desc'
    forkJoin({
      title: this.translocoService.selectTranslate(infoTitle).pipe(take(1)),
      description: this.translocoService.selectTranslate(infoDescription).pipe(take(1))
    }).subscribe(({ title, description }) => {
      this.toastr.info(description, title, {
        positionClass: 'toast-top-right'
      });
    });
  }
}
