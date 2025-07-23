import {Component, HostListener, inject, OnInit} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {NgForOf, NgIf, NgStyle} from '@angular/common';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faCircleUser, faUserCircle} from '@fortawesome/free-solid-svg-icons';
import {NotificationService} from '../../components/notification/notification.service';

interface wealthItem{
  wealthType:string,
  wealthLabel:string,
  wealthIconPath:string,
  row:number,
  index:number
}


@Component({
  selector: 'app-home',
  imports: [TranslocoModule, NgForOf, NgStyle, NgIf, FaIconComponent],
  standalone:true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  cardItems = [
    {
      src:'assets/icons/tech.svg',
      altDesc:'Технологии',
      h3Code:'technology',
      paragraphCode:'technology_description'
    },{
      src:'assets/icons/art.svg',
      altDesc:'Искусство',
      h3Code:'art',
      paragraphCode:'art_description'
    },{
      src:'assets/icons/eco.svg',
      altDesc:'Экология',
      h3Code:'ecology',
      paragraphCode:'ecology_description'
    },{
      src:'assets/icons/social.svg',
      altDesc:'Социальные проекты',
      h3Code:'social',
      paragraphCode:'social_description'
    },
  ]
  innerWidth: number = window.innerWidth;
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.innerWidth = window.innerWidth;
  }


  ourMissionIcons = [
    {
      iconPath:'palette-icon.svg',
      iconLabel:'create'
    },{
      iconPath:'support-icon.svg',
      iconLabel:'support'
    },{
      iconPath:'earth-icon.svg',
      iconLabel:'change_world'
    },
  ]
  categoriesList = [
    {
      categoryName:'education_projects',
      categoryDesc:'education_description',
      gap:'4rem',
      categoryIconPathArray:[{
        categoryIconPath:'homepage-education-icon.svg',
        id:"homepage-education-icon",
      }]
    },
    {
      categoryName:'charity_projects',
      categoryDesc:'charity_description',
      gap:'1rem',
      categoryIconPathArray:[{
        categoryIconPath:'homePage-children-icon.svg',
        id:'homePage-children-icon'
      }]
    },
    {
      categoryName:'environmental_projects',
      categoryDesc:'environmental_description',
      gap:'2rem',
      categoryIconPathArray:[{
        categoryIconPath:'homepage-phone-icon1.svg',
        id:'homepage-phone-icon1'
      }, {
        categoryIconPath:'homepage-phone-icon2.svg',
        id:'homepage-phone-icon2'
      }]
    },
  ]
  wealthList:wealthItem[] = [
    {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:1,
      index:1
    }, {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:1,
      index:2
    }, {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:1,
      index:3
    }, {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:1,
      index:4
    },
    {
      wealthType:'text',
      wealthLabel:'transparency',
      wealthIconPath:'',
      row:2,
      index:1
    },{
      wealthType:'icon',
      wealthLabel:'',
      wealthIconPath:'talking-icon.svg',
      row:2,
      index:2
    },{
      wealthType:'text',
      wealthIconPath:'',
      wealthLabel:'community',
      row:2,
      index:3
    },{
      wealthType:'icon',
      wealthIconPath:'earth-icon.svg',
      wealthLabel:'',
      row:2,
      index:4
    },{
      wealthType:'icon',
      wealthIconPath:'speaker-icon.svg',
      wealthLabel:'',
      row:3,
      index:1
    },{
      wealthType:'text',
      wealthLabel:'support',
      wealthIconPath:'',
      row:3,
      index:2
    },{
      wealthType:'icon',
      wealthIconPath:'support-icon.svg',
      wealthLabel:'',
      row:3,
      index:3
    },{
      wealthType:'text',
      wealthIconPath:'',
      wealthLabel:'impact',
      row:3,
      index:4
    },
    {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:4,
      index:1
    }, {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:4,
      index:2
    }, {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:4,
      index:3
    }, {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:4,
      index:4
    },
  ]
  constructor(private notification:NotificationService) {
  }

  ngOnInit() {
    this.notification.success({successDescription:'successAddToFavourites'});
  }

  protected readonly faUserCircle = faUserCircle;
  protected readonly faCircleUser = faCircleUser;
  protected readonly document = document;
}
