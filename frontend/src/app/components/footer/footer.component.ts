import {Component} from '@angular/core';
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
    },{
      columnHeadDefinition:'social_networks',
      columnItems:[
        {name:'Twitter', link:'https://facebook.com',iconPath:'twitter.png'},
        {name:'GitHub', link:'https://instagram.com',iconPath:'github.png'},
        {name:'YouTube', link:'https://twitter.com',iconPath:'youtube.png'},
        {name:'LinkedIn', link:'https://linkedin.com',iconPath:'linkedin.png'}
      ]
    }
  ]

  navigateByUrl(url:string){
    if (url.startsWith('http')) {
      window.open(url, '_blank');
    } else {
      this._router.navigate([url]);
    }
  }
}
