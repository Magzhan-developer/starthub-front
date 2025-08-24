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
  ],
})
export class BlogCatalogComponent implements OnInit {
  @ViewChild("carouselTrack") carouselTrack!: ElementRef<HTMLDivElement>;
  private translocoService = inject(TranslocoService);
  t = (key: string) => this.translocoService.translate(key);
  carouselSlides: any;
  currentSlideIndex: any;

  constructor(private apiUrlsService: ApiUrlsService) {}

  articles: Article[] = [
    {
      id: 1,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 2,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 3,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 4,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 5,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 6,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 7,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 8,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 9,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 10,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 11,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 12,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 13,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 14,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
    {
      id: 15,
      title: "Определён первый получатель Digital Nomad Visa",
      date: new Date("2025-07-1T10:00:00"),
      author: "Даулет Серикбаева",
      comments: 0,
      likes: 7,
      isLiked: false,
    },
  ];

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
    this.apiUrlsService.getNews().subscribe({
      next: (data) => {
        this.articles = data;
        console.log("articles", this.articles);
      },
      error: (error) => {
        console.error("Ошибка при загрузке статей:", error);
        // Здесь можно добавить обработку ошибки, например, показать уведомление пользователю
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
}
