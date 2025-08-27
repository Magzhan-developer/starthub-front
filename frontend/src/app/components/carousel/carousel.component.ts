import { CommonModule } from "@angular/common";
import { Component, ElementRef, HostListener, ViewChild } from "@angular/core";

@Component({
  selector: "app-carousel",
  imports: [CommonModule],
  templateUrl: "./carousel.component.html",
  styleUrl: "./carousel.component.css",
  standalone: true
})
export class CarouselComponent {
  onImageError($event: ErrorEvent, arg1: any) {
    throw new Error("Method not implemented.");
  }
  onImageLoad(arg0: any) {
    throw new Error("Method not implemented.");
  }
  @ViewChild("slidesTrack") slidesTrackRef!: ElementRef<HTMLDivElement>;

  // Данные для слайдов
  slides = [
    {
      img: "assets/images/blog/bgCarousel1.jpg",
      title:
        "Краудфандинг для бизнеса: Как это работает и где искать поддержку?",
      description:
        "Разбираемся, как работает краудфандинг, кому он подходит и как собрать первые средства на свой проект.",
    },
    {
      img: "assets/images/blog/bgCarousel2.jpg",
      title: "Как стартап из Алматы собрал $50,000 на протезы для детей?",
      description:
        "История одного проекта, который не только достиг цели, но и изменил жизни. Советы от основателей.",
    },
    {
      img: "assets/images/blog/bgCarousel3.jpg",
      title: "5 советов, как продвигать свой проект и привлекать спонсоров",
      description:
        "Без аудитории нет сбора. Рассказываем, как подготовиться, запуститься и не провалить кампанию.",
    },
  ];

  currentSlide = 0;
  slideInterval: any;

  ngAfterViewInit(): void {
    this.showSlide(0);
    this.startSlideShow();
  }

  ngOnDestroy(): void {
    this.stopSlideShow();
  }

  /** Перемещаем трек по оси X */
  showSlide(index: number): void {
    const track = this.slidesTrackRef.nativeElement;
    const slidesElements = track.children as HTMLCollectionOf<HTMLElement>;
    if (slidesElements.length === 0) return;

    const slideWidth = slidesElements[0].offsetWidth;
    const slideMargin = parseFloat(
      getComputedStyle(slidesElements[0]).marginRight
    );
    const totalSlideWidth = slideWidth + slideMargin;

    // Двигаем влево, чтобы текущий слайд был в области видимости
    const newX = -index * totalSlideWidth;
    track.style.transform = `translateX(${newX}px)`;

    this.currentSlide = index;
  }

  nextSlide(): void {
    const newSlideIndex = (this.currentSlide + 1) % this.slides.length;
    this.showSlide(newSlideIndex);
  }

  startSlideShow(): void {
    this.stopSlideShow();
    this.slideInterval = setInterval(() => this.nextSlide(), 5000);
  }

  stopSlideShow(): void {
    clearInterval(this.slideInterval);
  }

  onDotClick(index: number): void {
    this.showSlide(index);
    this.startSlideShow();
  }

  @HostListener("mouseenter") onMouseEnter() {
    this.stopSlideShow();
  }

  @HostListener("mouseleave") onMouseLeave() {
    this.startSlideShow();
  }

  @HostListener("window:resize") onResize() {
    this.showSlide(this.currentSlide);
  }
}
