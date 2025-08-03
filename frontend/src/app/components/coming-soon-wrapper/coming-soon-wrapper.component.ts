import {Component, Input, OnInit} from '@angular/core';
import {NgClass, NgIf} from '@angular/common';

@Component({
  selector: 'app-coming-soon-wrapper',
  imports: [
    NgClass,
    NgIf
  ],
  standalone:true,
  templateUrl: './coming-soon-wrapper.component.html',
  styleUrl: './coming-soon-wrapper.component.css'
})
export class ComingSoonWrapperComponent implements OnInit{
  @Input() hideUnReleasedFeature!:boolean
  private dotCount: number = 0;
  private intervalId: any;
  loadingText: string = 'coming soon';

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.dotCount = (this.dotCount + 1) % 4;
      this.loadingText = 'coming soon' + '.'.repeat(this.dotCount);
    }, 500);
  }
}
