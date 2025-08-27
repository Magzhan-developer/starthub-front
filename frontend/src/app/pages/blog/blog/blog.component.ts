import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {PreviewService} from '../blog-create/preview.service';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {ApiUrlsService, userProfileInterface} from '../../../services/api-urls.service';
import {StaticMethodsService} from '../../../utils/static-methods.service';
import {NgForOf, NgIf} from '@angular/common';
import {ContainerWithLoaderComponent} from '../../../components/container-with-loader/container-with-loader.component';
import {NotificationService} from '../../../components/notification/notification.service';
import {NgxEditorComponent} from 'ngx-editor';
import {DomSanitizer, SafeHtml} from '@angular/platform-browser';
import {createBlogData, EditorImage, headingInfo} from '../blog-create/blog-create.component';
import {marked} from 'marked';
import {blogEntity} from '../../../interfaces/article';
import {tokenInterface, TokenService} from '../../../services/token-service';

interface ArticleImage{
  image_name:string,
  image_url:string,
}

type modeTypes = 'preview' | 'readArticle'

@Component({
  selector: 'app-blog',
  imports: [
    FaIconComponent,
    NgForOf,
    ContainerWithLoaderComponent,
    NgxEditorComponent,
    NgIf
  ],
  standalone:true,
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent implements OnInit{
  mode!:modeTypes | string;
  articleData!:createBlogData;
  authorInfo!:userProfileInterface
  isLoadingPage = false
  safeArticleHtml!: SafeHtml;
  currentUserInfo!:tokenInterface | null
  currentArticleId!:number
  constructor(private route: ActivatedRoute,
              private _previewService: PreviewService,
              private _apiUrlsService:ApiUrlsService,
              private _staticMethodService:StaticMethodsService,
              private notification:NotificationService,
              private sanitizer: DomSanitizer,
              private router:Router,
              private _tokenService:TokenService) {
  }

  ngOnInit(): void {
    this.isLoadingPage = true;

    this.route.paramMap.subscribe(params => {
      this.mode = params.get('mode') || 'readArticle';
      if (this.mode === 'preview') {
        const createBlogData = this._previewService.getData()
        if(createBlogData){
          this.articleData = createBlogData;
          this.safeArticleHtml = this.sanitizer.bypassSecurityTrustHtml(
            createBlogData.articleInfo.html
          );
          if(!this.articleData){
            this.notification.errorNotif({})
            this._staticMethodService.saveNavigate('/blog-create/preview')
          }
        }

        this._apiUrlsService.profileApi.getUserOwnProfile().subscribe({
          next: (res) => {
            this.authorInfo = res;
            const images: string[] = [
              this.articleData.coverInfo.url,
              this.authorInfo.picture
            ].filter((url): url is string => !!url);
            this.waitForImages(images).then(() => {
              this.isLoadingPage = false;
            });
            this.isLoadingPage = false;
          },
          error: (err) => {
            console.error(err);
            this.notification.errorNotif({});
            this._staticMethodService.saveNavigate('/');
            this.isLoadingPage = false;
          }
        });
      }
      else {
        const nav = this.router.getCurrentNavigation();
        this.currentArticleId = nav?.extras?.state ?? history.state.articleBlogData.id;
        this.currentUserInfo = this._tokenService.decryptToken()
        this._apiUrlsService.blog.getBlogById(this.currentArticleId).subscribe({
          next: (res) => {
            this._apiUrlsService.profileApi.getUserProfileById(res.author_id).subscribe({
              next:userInfoResponse => {
                this.authorInfo = userInfoResponse;
              }
            })
            this.articleData = {
              articleInfo: {
                title: res.title,
                subTitle: res.subtitle,
                published_at:this.formatDateOrTimeAgo(res.published_at),
                html:this.sanitizer.bypassSecurityTrustHtml(this.cleanHeadings(this.fixImageUrls(res.content, res.images))),
                headingIDS:this.extractHeadingsFromMarkdown(res.content)
              },
              coverInfo: { url: res.cover }
            } as createBlogData;

            this.isLoadingPage = false;

          },
          error:(err) => {
            this.notification.errorNotif({})
            this._staticMethodService.saveNavigate('/blog-catalog')
            this.isLoadingPage = false;
          }
        })
      }
    });
  }


  fixImageUrls(content: string, images: ArticleImage[]): string {
    let fixedHtml = marked.parse(content) as string;

    images.forEach(img => {
      // Находим именно <img ... src="имя" ...>
      const regex = new RegExp(`<img([^>]*?)src=["']${img.image_name}["']([^>]*)>`, 'g');
      fixedHtml = fixedHtml.replace(
        regex,
        `<img$1src="${img.image_url}" class="article-image"$2>`
      );
    });

    return fixedHtml;
  }

  cleanHeadings(html: string): string {
    return html.replace( /<(p|h[1-6])([^>]*)>(.*?)\s*\{#([^}]+)\}\s*<\/\1>/g,
      (match, tag, attrs, innerText,headingId) => {
        return `<${tag}${attrs} id="${headingId}" class="heading">${innerText.trim()}</${tag}>`;
      });
  }

  extractHeadingsFromMarkdown(md: string): headingInfo[] {
    const regex = /(.*?)\s*\{#([^}]+)\}/g;
    const headings: headingInfo[] = [];
    let match;
    while ((match = regex.exec(md)) !== null) {
      const text = match[1].trim();
      const headingId = match[2];
      headings.push({ headingId, headingText: text });
    }
    return headings;
  }


  formatDateOrTimeAgo(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays < 1) {
      if (diffMinutes < 60) {
        return `${diffMinutes} минут назад`;
      } else {
        return `${diffHours} ${this.declOfNum(diffHours, ['час', 'часа', 'часов'])} назад`;
      }
    } else {
      return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }
  }

  private declOfNum(n: number, titles: [string, string, string]): string {
    return titles[
      n % 10 === 1 && n % 100 !== 11
        ? 0
        : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)
          ? 1
          : 2
      ];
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

  deleteNews(){
    this.isLoadingPage = true
    this._apiUrlsService.blog.deleteNews(this.currentArticleId).subscribe({
      next:res => {
        if(res.code === 'SUCCESS'){
          this.notification.success({successDescription:'blogTranslates.newsSuccessfullyDeleted'})
        }
        this.isLoadingPage = false
        this._staticMethodService.saveNavigate('/blog-catalog')
      },
      error:err => {
        this.notification.errorNotif({errorDescription:'blogTranslates.newsDeleteError'})
        this.isLoadingPage = false
      }
    })
  }

  back(){
    if(this.mode === 'preview'){
      this._staticMethodService.saveNavigate('/blog-create')
    }else{
      this._staticMethodService.saveNavigate('/blog-catalog')
    }
  }

  protected readonly faArrowLeft = faArrowLeft;
  protected readonly Number = Number;
}
