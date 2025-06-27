import {Component, HostListener, OnInit} from '@angular/core';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';
import { HeaderComponent } from '../components/header/header.component';
import { FooterComponent } from '../components/footer/footer.component';
import {filter} from 'rxjs';
import {NgForOf, NgIf, NgStyle} from '@angular/common';
import {ChatbotComponent} from '../components/chatbot/chatbot.component';
import {appTranslator} from '../../../public/i18n/translocoExports';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {MatButton} from '@angular/material/button';
import {BurgerMenuComponent} from './burger-menu/burger-menu.component';
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, NgIf, ChatbotComponent, NgForOf, NgStyle, MatMenu, MatMenuItem, MatButton, MatMenuTrigger, BurgerMenuComponent],
  standalone:true,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent{
  t = appTranslator()
  isFooterNeeded = true
  footerIsNotNeededRoutes = ['create-project','profile','catalog']
  isBurgerMenuOpened = false

  navigationChildren = [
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

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        const pathname = event.urlAfterRedirects.split('/').filter(path => path !== "")
        this.isFooterNeeded = !pathname.some(path => this.footerIsNotNeededRoutes.includes(path))
    })
  }
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    if(window.innerWidth >= 768){
      this.isBurgerMenuOpened = false
    }
  }

  onBurgerMenuChanged(expanded: boolean){
    this.isBurgerMenuOpened = expanded;
  }

}

