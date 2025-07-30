import { Component } from '@angular/core';
import {NgForOf, NgStyle} from '@angular/common';
import {contactUsInfo} from '../../constants';

interface contactInfoInterface{
  iconPath:string,
  label:string,
  mainInfo:string,
  additionalInfo:string,
  iconBackgroundColor:string | string[],
  iconBorderColor:string,
  isBackgroundLinearGradient:boolean,
}

@Component({
  selector: 'app-contact-us',
  imports: [
    NgForOf,
    NgStyle
  ],
  standalone:true,
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.css'
})
export class ContactUsComponent {
  contactInfo:contactInfoInterface[] = contactUsInfo
  constructor() {
  }

  getIconStyle(info:contactInfoInterface){
    const styles: Record<string, string> = {};
    if (info.isBackgroundLinearGradient && Array.isArray(info.iconBackgroundColor)) {
      styles['background'] = `linear-gradient(to right, ${info.iconBackgroundColor.join(',')})`;
    } else {
      if (typeof info.iconBackgroundColor === "string") {
        styles['background-color'] = info.iconBackgroundColor;
      }
    }

    if (info.iconBorderColor) {
      styles['border'] = `3px solid ${info.iconBorderColor}`;
      styles['border-radius'] = `20px`;
      styles['padding'] = '20px';
    }

    return styles
  }

}
