import { Component, ElementRef, inject, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatTabsModule } from "@angular/material/tabs";
import { MatCardModule } from "@angular/material/card";
import { MatChipsModule } from "@angular/material/chips";
import { MatListModule } from "@angular/material/list";
import { FormsModule } from "@angular/forms";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import { ApiUrlsService } from "../../services/api-urls.service";
import { OnInit } from "@angular/core";
import { TruncatePipe } from "./truncate.pipe";
import { BlogCardComponent } from "../../components/blog-card/blog-card.component";
import { Article } from "../../interfaces/article";
import { ArticleCardComponent } from "../../components/article-card/article-card.component";
import { CarouselComponent } from "../../components/carousel/carousel.component";
import { ComingSoonWrapperComponent } from "../../components/coming-soon-wrapper/coming-soon-wrapper.component";
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from '@angular/material/datepicker';
import {HttpParams} from '@angular/common/http';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faArrowLeft, faArrowRight} from '@fortawesome/free-solid-svg-icons';
import {ContainerWithLoaderComponent} from '../../components/container-with-loader/container-with-loader.component';

@Component({
  selector: "app-blog",
  templateUrl: "./blog-catalog.component.html",
  styleUrls: ["./blog-catalog.component.css"],
  standalone: true,
  imports: [
    CarouselComponent,
    CommonModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatTabsModule,
    MatCardModule,
    MatListModule,
    FormsModule,
    TranslocoModule,
    TruncatePipe,
    BlogCardComponent,
    ArticleCardComponent,
    ComingSoonWrapperComponent,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepicker,
    FaIconComponent,
    ContainerWithLoaderComponent,
  ],
})
export class BlogCatalogComponent implements OnInit {
  @ViewChild("carouselTrack") carouselTrack!: ElementRef<HTMLDivElement>;
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  basicFilter = {
    limit:10
  }
  carouselSlides: any;
  currentSlideIndex: any;
  isNewsLoading = false
  constructor(private apiUrlsService: ApiUrlsService) {}

  articles: Article[] = [];

  topArticles = [
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image1",
      title: "Работа с инвесторами: основные правила",
      description: "Краткое описание",
      date: "25 Май 2025",
      source: "StartHub",
    },
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image2",
      title: "Секреты успешного продвижения проекта",
      description: "Краткое описание",
      date: "24 Май 2025",
      source: "StartHub",
    },
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image3",
      title: "Как выбрать правильное время для запуска",
      description: "Краткое описание",
      date: "23 Май 2025",
      source: "StartHub",
    },
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image4",
      title: "Как правильно составить описание проекта",
      description: "Краткое описание",
      date: "22 Май 2025",
      source: "StartHub",
    },
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image4",
      title: "Как правильно составить описание проекта",
      description: "Краткое описание",
      date: "22 Май 2025",
      source: "StartHub",
    },
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image4",
      title: "Как правильно составить описание проекта",
      description: "Краткое описание",
      date: "22 Май 2025",
      source: "StartHub",
    },
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image4",
      title: "Как правильно составить описание проекта",
      description: "Краткое описание",
      date: "22 Май 2025",
      source: "StartHub",
    },
  ];

  topSearchInputs = [
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image1",
      title: "Работа с инвесторами: основные правила",
    },
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image2",
      title: "Секреты успешного продвижения проекта",
    },
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image3",
      title: "Как выбрать правильное время для запуска",
    },
    {
      image: "https://placehold.co/600x400/2c2c2c/ffffff?text=Image4",
      title: "Как правильно составить описание проекта",
    },
  ];

  scroll(direction: "prev" | "next") {
    console.log("scroll clicked", direction); // отладка

    const track = this.carouselTrack?.nativeElement;
    if (!track) {
      console.warn("Track not found");
      return;
    }

    console.log("before scrollLeft:", track.scrollLeft);

    const cardWidth = 250;
    const gap = 24;

    track.scrollBy({
      left: direction === "next" ? cardWidth + gap : -(cardWidth + gap),
      behavior: "smooth",
    });

    console.log("after scrollLeft:", track.scrollLeft);
  }

  ngOnInit(): void {
    this.isNewsLoading = true
    let params = new HttpParams();
    (Object.keys(this.basicFilter) as (keyof typeof this.basicFilter)[]).forEach((key) => {
      const value = this.basicFilter[key];
      if (value !== null && value !== undefined && value) {
        params = params.set(key as string, value);
      }
    });
    this.apiUrlsService.blog.getNews(params).subscribe({
      next: (data) => {
        this.articles = data;
        this.isNewsLoading = false
        console.log("articles", this.articles);
      },
      error: (error) => {
        this.isNewsLoading = false
        console.error("Ошибка при загрузке статей:", error);
      },
    });
  }

  searchQuery: string = "";
  selectedTabIndex = 0;

  searchArticles(): void {
    // Здесь будет логика поиска статей
  }

  currentPage = 1;
  itemsPerPage = 6;

  get paginatedNews() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.articles.slice(start, start + this.itemsPerPage);
  }

  onLikeClick(newsId: string) {
    //   const item = this.newsList.find((n) => n.id === newsId);
    //   if (item) {
    //     item.isLiked = !item.isLiked;
    //     item.likes = item.isLiked ? +item.likes + 1 : +item.likes - 1;
    //
    //   }
  }

  changePage(page: number) {
    this.currentPage = page;
  }

  get totalPages(): number {
    return Math.ceil(this.articles.length / this.itemsPerPage);
  }

  popularTags = [
    "blog_crowdfunding_tag",
    "blog_tips_tag",
    "blog_success_tag",
    "blog_marketing_tag",
    "blog_ecology_tag",
    "blog_innovation_tag",
    "blog_trends_tag",
    "blog_social_tag",
    "blog_technology_tag",
    "blog_business_tag",
    "blog_startup_tag",
    "blog_finance_tag",
  ];

  popularArticles = [
    {
      titleKey: "blog_popular_article1_title",
      dateKey: "blog_popular_article1_date",
    },
    {
      titleKey: "blog_popular_article2_title",
      dateKey: "blog_popular_article2_date",
    },
    {
      titleKey: "blog_popular_article3_title",
      dateKey: "blog_popular_article3_date",
    },
    {
      titleKey: "blog_popular_article4_title",
      dateKey: "blog_popular_article4_date",
    },
    {
      titleKey: "blog_popular_article5_title",
      dateKey: "blog_popular_article5_date",
    },
  ];

  authors = [
    {
      nameKey: "blog_author1_name",
      bioKey: "blog_author1_bio",
      image: "assets/images/blog/author1.jpg",
    },
    {
      nameKey: "blog_author2_name",
      bioKey: "blog_author2_bio",
      image: "assets/images/blog/author2.jpg",
    },
    {
      nameKey: "blog_author3_name",
      bioKey: "blog_author3_bio",
      image: "assets/images/blog/author3.jpg",
    },
    {
      nameKey: "blog_author4_name",
      bioKey: "blog_author4_bio",
      image: "assets/images/blog/author4.jpg",
    },
  ];
  protected readonly faArrowLeft = faArrowLeft;
  protected readonly faArrowRight = faArrowRight;
}
