import {Component, HostListener, OnInit} from '@angular/core';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';
import { HeaderComponent } from '../components/header/header.component';
import { FooterComponent } from '../components/footer/footer.component';
import {filter} from 'rxjs';
import {NgForOf, NgIf, NgStyle} from '@angular/common';
import {ChatbotComponent} from '../components/chatbot/chatbot.component';
import {appTranslator} from '../../../public/i18n/translocoExports';
import {StaticMethodsService} from '../utils/static-methods.service';
import {SidebarComponent} from '../components/header/sidebar/sidebar.component';
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, NgIf, ChatbotComponent, NgForOf, NgStyle, SidebarComponent],
  standalone:true,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent{
  t = appTranslator()
  isFooterNeeded = true
  footerIsNotNeededRoutes = ['create-project','profile','catalog','profile','catalog','project','help']
  isBurgerMenuOpened = false
  isUserAuthorized = false
  constructor(private router: Router,private StaticMethodsService:StaticMethodsService) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        const urlTree = this.router.parseUrl(event.urlAfterRedirects);
        const pathSegments = urlTree.root.children['primary']?.segments.map(s => s.path) || [];

        this.isFooterNeeded = !pathSegments.some(segment =>
          this.footerIsNotNeededRoutes.includes(segment)
        );
      });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (this.isBurgerMenuOpened) {
      this.isBurgerMenuOpened = false;
    }
  }


  onBurgerMenuChanged(expanded: boolean){
    this.isBurgerMenuOpened = expanded;
  }

  checkUserAuthorization(isLoggedIn:boolean){
    this.isUserAuthorized = isLoggedIn

  }

}

