import {Component, OnDestroy, OnInit} from '@angular/core';
import { Location } from '@angular/common';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-not-found',
  imports: [
    FaIconComponent
  ],
  standalone:true,
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.css'
})
export class NotFoundComponent implements OnInit,OnDestroy{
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
