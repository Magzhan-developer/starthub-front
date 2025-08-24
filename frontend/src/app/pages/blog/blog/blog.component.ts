import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {PreviewService} from '../blog-create/preview.service';
import {TokenService} from '../../../services/token-service';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {ApiUrlsService, userProfileInterface} from '../../../services/api-urls.service';
import {StaticMethodsService} from '../../../utils/static-methods.service';
import {NgForOf} from '@angular/common';
import {ContainerWithLoaderComponent} from '../../../components/container-with-loader/container-with-loader.component';
import {NotificationService} from '../../../components/notification/notification.service';
import {NgxEditorComponent} from 'ngx-editor';
import {DomSanitizer, SafeHtml} from '@angular/platform-browser';

type modeTypes = 'preview' | 'readArticle'
interface previewArticle{
  html:string,
  articleSubtitle:string,
  articleTitle:string,
  coverArticle:{
    file:File,
    sizeInMB:number
  },
  headingIDS:{
    headingId:string,
    headingText:string,
    uuid:string
  }[]
}
@Component({
  selector: 'app-blog',
  imports: [
    FaIconComponent,
    NgForOf,
    ContainerWithLoaderComponent,
    NgxEditorComponent
  ],
  standalone:true,
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent implements OnInit{
  mode!:string;
  previewArticleInfo!:previewArticle;
  previewCoverArticle!:string
  userInfo!:userProfileInterface
  headingInfo:any
  isLoadingPage = false
  safeArticleHtml!: SafeHtml;
  constructor(private route: ActivatedRoute,
              private _previewService: PreviewService,
              private _tokenService:TokenService,
              private _apiUrlsService:ApiUrlsService,
              private _staticMethodService:StaticMethodsService,
              private notification:NotificationService,
              private sanitizer: DomSanitizer) {
  }

  ngOnInit(): void {
    this.isLoadingPage = true;
    this.route.paramMap.subscribe(params => {
      this.mode = params.get('mode') || '';
      if (this.mode === 'preview') {
        this.previewArticleInfo = this._previewService.getData();
        this.previewCoverArticle = this._previewService.getImage() ?? '';
        this.safeArticleHtml = this.sanitizer.bypassSecurityTrustHtml(
          this.previewArticleInfo.html
        );
        if(!this.previewArticleInfo){
          this.notification.errorNotif({})
          this._staticMethodService.saveNavigate('/blog-create/preview')
        }
        // Получаем профиль пользователя
        this._apiUrlsService.profileApi.getUserOwnProfile().subscribe({
          next: (res) => {
            this.userInfo = res;

            // Ждём, пока все изображения загрузятся
            const images: string[] = [
              this.previewCoverArticle,
              this.userInfo.picture
            ].filter((url): url is string => !!url);
            this.waitForImages(images).then(() => {
              this.isLoadingPage = false; // скрываем лоадер только когда всё загружено
            });
          },
          error: (err) => {
            console.error(err);
            this.notification.errorNotif({});
            this._staticMethodService.saveNavigate('/');
            this.isLoadingPage = false;
          }
        });
      } else {
        this.isLoadingPage = false;
      }
    });
  }


  private waitForImages(urls: string[]): Promise<void> {
    const promises = urls.map(url => new Promise<void>((resolve) => {
      const img = new Image();
      img.src = url;
      if (img.complete) {
        resolve();
      } else {
        img.onload = () => resolve();
        img.onerror = () => resolve();
      }
    }));
    return Promise.all(promises).then(() => {});
  }

  navigateByHeading(headingId:string){
    const element = document.getElementById(headingId);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({
        top: y,
        behavior: 'smooth'
      });
    }
  }


  back(){
    if(this.mode === 'preview'){
      this._staticMethodService.saveNavigate('/blog-create')
    }
  }

  protected readonly faArrowLeft = faArrowLeft;
}
