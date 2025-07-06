import {Component, HostListener, OnInit} from '@angular/core';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';
import { HeaderComponent } from '../components/header/header.component';
import { FooterComponent } from '../components/footer/footer.component';
import {filter} from 'rxjs';
import {NgForOf, NgIf, NgStyle} from '@angular/common';
import {ChatbotComponent} from '../components/chatbot/chatbot.component';
import {appTranslator} from '../../../public/i18n/translocoExports';
import {StaticMethodsService} from '../utils/static-methods.service';
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, NgIf, ChatbotComponent, NgForOf, NgStyle],
  standalone:true,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent{
  t = appTranslator()
  isFooterNeeded = true
  footerIsNotNeededRoutes = ['create-project','profile','catalog']
  isBurgerMenuOpened = false

  readonly navigationChildren = [
    {
      translationCode:'projects',
      linkToThePage:'../catalog',
    },{
      translationCode:'faq',
      linkToThePage:'../help',
    },{
      translationCode:'blog',
      linkToThePage:'../blog',
    }
  ]

  constructor(private router: Router,private StaticMethodsService:StaticMethodsService) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        const pathname = event.urlAfterRedirects.split('/').filter(path => path !== "")
        this.isFooterNeeded = !pathname.some(path => this.footerIsNotNeededRoutes.includes(path))
    })
  }
  resizeTimeout!:number;
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    clearTimeout(this.resizeTimeout);
    // @ts-ignore
    this.resizeTimeout = setTimeout(() => {
      if (window.innerWidth >= 768) {
        this.isBurgerMenuOpened = false;
      }
    }, 200);
  }

  checkForValidInternalUrl(url:string){
    return this.StaticMethodsService.isSafeInternalUrl(url)
  }

  onBurgerMenuChanged(expanded: boolean){
    this.isBurgerMenuOpened = expanded;
  }

}

