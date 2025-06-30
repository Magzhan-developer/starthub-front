import {Component, Input} from '@angular/core';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-container-with-loader',
  imports: [
    NgIf
  ],
  standalone:true,
  templateUrl: './container-with-loader.component.html',
  styleUrl: './container-with-loader.component.css'
})
export class ContainerWithLoaderComponent {
  @Input() loading!:boolean;
}
