import {Component, HostListener, inject, OnInit} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {NgClass, NgForOf, NgIf, NgStyle} from '@angular/common';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faCircleUser, faUserCircle} from '@fortawesome/free-solid-svg-icons';
import {NotificationService} from '../../components/notification/notification.service';
import {StaticMethodsService} from '../../utils/static-methods.service';

interface wealthItem{
  wealthType:string,
  wealthLabel:string,
  wealthIconPath:string,
  row:number,
  index:number
}


@Component({
  selector: 'app-home',
  imports: [TranslocoModule, NgForOf, NgStyle, NgIf, FaIconComponent, NgClass],
  standalone:true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent{
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  innerWidth: number = window.innerWidth;
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.innerWidth = window.innerWidth;
  }


  ourMissionDescs = [
    {
      missionIcon:'balance-icon.svg',
      missionLabel:'analyze',
      missionDesc:'analyze_desc'
    },{
      missionIcon:'explore-icon.svg',
      missionLabel:'explore',
      missionDesc:'explore_desc'
    },{
      missionIcon:'rate_review-icon.svg',
      missionLabel:'rate_startups',
      missionDesc:'rate_startups_desc'
    },
  ]
  categoriesList = [
    {
      categoryName:'education_projects',
      categoryDesc:'education_description',
      categoryIconPathArray:[{
        categoryIconPath:'home-teacher.svg',
      }],
      order:1
    },
    {
      categoryName:'charity_projects',
      categoryDesc:'charity_description',
      categoryIconPathArray:[{
        categoryIconPath:'home-prof.svg',
      }],
      order:2
    },
    {
      categoryName:'environmental_projects',
      categoryDesc:'environmental_description',
      categoryIconPathArray:[{
        categoryIconPath:'home-nature.svg',
      }],
      order:1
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
      wealthType:'text',
      wealthIconPath:'',
      wealthLabel:'community',
      row:2,
      index:2
    },{
      wealthType:'text',
      wealthLabel:'support',
      wealthIconPath:'',
      row:2,
      index:3
    },{
      wealthType:'text',
      wealthIconPath:'',
      wealthLabel:'impact',
      row:2,
      index:4
    },
    {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:3,
      index:1
    }, {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:3,
      index:2
    }, {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:3,
      index:3
    }, {
      wealthType:'text',
      wealthLabel:'',
      wealthIconPath:'',
      row:3,
      index:4
    },
  ]

  constructor(private staticMethodService: StaticMethodsService){}

  goToPage(route:string){
    this.staticMethodService.saveNavigate(route)
  }

  protected readonly faUserCircle = faUserCircle;
  protected readonly faCircleUser = faCircleUser;
  protected readonly document = document;
}
