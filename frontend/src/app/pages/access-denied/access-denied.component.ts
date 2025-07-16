import {Component, OnDestroy, OnInit} from '@angular/core';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {Location} from '@angular/common';
import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-access-denied',
  imports: [
    FaIconComponent
  ],
  standalone:true,
  templateUrl: './access-denied.component.html',
  styleUrl: './access-denied.component.css'
})
export class AccessDeniedComponent implements OnInit,OnDestroy{
  loadingText: string = 'Упс';
  private dotCount: number = 0;
  private intervalId: any;

  constructor(private location: Location) {}

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.dotCount = (this.dotCount + 1) % 5;
      this.loadingText = 'Упс' + '.'.repeat(this.dotCount);
    }, 500);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  goBack() {
    this.location.back();
  }

  protected readonly faArrowLeft = faArrowLeft;
}
