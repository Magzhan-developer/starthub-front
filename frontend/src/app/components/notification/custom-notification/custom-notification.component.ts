import { Component } from '@angular/core';
import {Toast, ToastPackage, ToastrService} from 'ngx-toastr';
import {NgClass} from '@angular/common';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faClose} from '@fortawesome/free-solid-svg-icons';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-custom-notification',
  imports: [
    NgClass,
    FaIconComponent,
    MatButtonModule,
  ],
  templateUrl: './custom-notification.component.html',
  standalone: true,
  styleUrl: './custom-notification.component.css'
})
export class CustomNotificationComponent extends Toast{
  iconPath!:string
  constructor(toastrService: ToastrService, public override toastPackage: ToastPackage) {
    super(toastrService, toastPackage);
    this.iconPath = toastPackage.toastType === 'success' ? 'checked.png' :
                      toastPackage.toastType === 'info' ? 'check-blue.png' :
                        toastPackage.toastType === 'warning' ? 'exclamation-mark.png' : 'cross.png'
  }

  close() {
    this.toastPackage.triggerAction();
  }

  protected readonly faClose = faClose;
}
