import {inject, Injectable} from '@angular/core';
import {appTranslator} from '../../../../public/i18n/translocoExports';
import {TranslocoService} from '@ngneat/transloco';
import {ToastrService} from 'ngx-toastr';
import {forkJoin, take} from 'rxjs';
import {CustomNotificationComponent} from './custom-notification/custom-notification.component';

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

@Injectable({
  providedIn: 'root'
})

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
      this.toastr.show(
        description,
        title,
        {
          toastComponent: CustomNotificationComponent,
          positionClass: 'toast-top-right',
          toastClass: 'ngx-toastr custom-toast-wrapper',
          timeOut:4000
        },
        'success'
      );
    });
  }

  errorNotif(notificationMessagesCode:notificationMessagesCodesInterface){
    const errorTitle = notificationMessagesCode.errorTitle || 'title_error'
    const errorDescription = notificationMessagesCode.errorDescription || 'title_error_desc'
    forkJoin({
      title: this.translocoService.selectTranslate(errorTitle).pipe(take(1)),
      description: this.translocoService.selectTranslate(errorDescription).pipe(take(1))
    }).subscribe(({ title, description }) => {
      this.toastr.show(
        description,
        title,
        {
          toastComponent: CustomNotificationComponent,
          positionClass: 'toast-top-right',
          toastClass: 'ngx-toastr custom-toast-wrapper'
        },
        'error'
      );
    });
  }

  warning(notificationMessagesCode:notificationMessagesCodesInterface) {
    const warningTitle = notificationMessagesCode.warningTitle || 'title_warning'
    const warningDescription = notificationMessagesCode.warningDescription || 'warning_desc'
    forkJoin({
      title: this.translocoService.selectTranslate(warningTitle).pipe(take(1)),
      description: this.translocoService.selectTranslate(warningDescription).pipe(take(1))
    }).subscribe(({ title, description }) => {
      this.toastr.show(
        description,
        title,
        {
          toastComponent: CustomNotificationComponent,
          positionClass: 'toast-top-right',
          toastClass: 'ngx-toastr custom-toast-wrapper',
        },
        'warning'
      );
    });
  }

  infoNotif(notificationMessagesCode:notificationMessagesCodesInterface) {
    const infoTitle = notificationMessagesCode.infoTitle || 'title_info'
    const infoDescription = notificationMessagesCode.infoDescription ||  'info_desc'
    forkJoin({
      title: this.translocoService.selectTranslate(infoTitle).pipe(take(1)),
      description: this.translocoService.selectTranslate(infoDescription).pipe(take(1))
    }).subscribe(({ title, description }) => {
      this.toastr.show(
        description,
        title,
        {
          toastComponent: CustomNotificationComponent,
          positionClass: 'toast-top-right',
          toastClass: 'ngx-toastr custom-toast-wrapper'
        },
        'info'
      );
    });
  }
}
