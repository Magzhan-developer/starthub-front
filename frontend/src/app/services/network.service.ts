import {Injectable, NgZone} from '@angular/core';
import {NotificationService} from '../components/notification/notification.service';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  constructor(
    private notification: NotificationService,
    private zone: NgZone
  ) {
    window.addEventListener('offline', () => this.handleOffline());
    window.addEventListener('online', () => this.handleOnline());
  }

  private handleOffline() {
    this.zone.run(() => {
      this.notification.warning({ warningDescription: 'globalErrors.internetConnectionLost' });
    });
  }

  private handleOnline() {
    this.zone.run(() => {
      this.notification.success({ successDescription: 'globalErrors.internetConnectionBack' });
    });
  }
}
