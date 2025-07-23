import {Component, HostListener} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {NgForOf, NgIf} from '@angular/common';
import {Router} from '@angular/router';
import {appTranslator} from '../../../../public/i18n/translocoExports';


interface columnItem{
  name:string,
  link:string,
  iconPath?:string
}

interface footerItem{
  columnHeadDefinition:string,
  columnItems:columnItem[]
}


@Component({
  selector: 'app-footer',
  imports: [TranslocoModule, NgForOf, NgIf],
  standalone:true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  t = appTranslator()
  date = new Date()
  constructor(private _router:Router) {}

  footerItems:footerItem[] = [
    {
      columnHeadDefinition:'about_platform',
      columnItems:[
        {name:'about_us', link:'../about'},
        {name:'how_it_works', link:'../about'},
        {name:'rules', link:'../about'},
        {name:'security', link:'../about'}
      ]
    },{
      columnHeadDefinition:'contacts',
      columnItems:[
        {name:'email', link:'#'},
        {name:'phone', link:'#'},
        {name:'address', link:'#'}
      ]
    },{
      columnHeadDefinition:'legal_information',
      columnItems:[
        {name:'terms_of_use', link:'../about'},
        {name:'privacy_policy', link:'../about'},
        {name:'platform_rules', link:'../about'}
      ]
    }
  ]
  withIconLinks = {
    columnHeadDefinition:'social_networks',
    columnItems:[
      {name:'Twitter', link:'https://twitter.com',iconPath:'twitter.png'},
      {name:'GitHub', link:'https://github.com',iconPath:'github.png'},
      {name:'YouTube', link:'https://www.youtube.com/',iconPath:'youtube.png'},
      {name:'LinkedIn', link:'https://linkedin.com',iconPath:'linkedin.png'}
    ]
  }
  allowedIcons = ['twitter.png', 'github.png', 'youtube.png', 'linkedin.png'];
  allowedLinkPrefixes = ['https://', '../', '#'];
  allowedHosts = ['https://twitter.com', 'https://github.com','https://facebook.com','https://instagram.com','https://linkedin.com','https://www.youtube.com/'];
  usePolitics = [
    {
      link:'#',
      label:'Политика конфиденциальности'
    },
    {
      link:'#',
      label:'Пользовательское соглашение'
    },
    {
      link:'#',
      label:'Условия использования'
    },
    {
      link:'#',
      label:'Политика использования файлов cookie'
    },
  ]
  @HostListener('window:resize',['$event'])
    onResize(event: Event) {
        if(window.innerWidth <= 700){
         this.footerItems = this.footerItems.filter(item => item.columnHeadDefinition !== 'contacts')
        }
  }

  isSafeIcon(iconPath: string): boolean {
    return this.allowedIcons.includes(iconPath);
  }

  isSafeLink(link: string): boolean {
    return this.allowedLinkPrefixes.some(prefix => link.startsWith(prefix));
  }


  navigateByUrl(url: string) {
    if (url.startsWith('http')) {
      const isAllowed = this.allowedHosts.some(host => url.startsWith(host));
      if (isAllowed) {
        window.open(url, '_blank');
      }
    } else if (url.startsWith('/')) {
      this._router.navigate([url]);
    }
  }
}
