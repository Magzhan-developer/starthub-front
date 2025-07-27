import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-input',
  imports: [],
  standalone:true,
  templateUrl: './input.component.html',
  styleUrl: './input.component.css'
})
export class InputComponent {
  @Input() isReadOnly!:boolean
  @Input() isRequired!:boolean
  @Input() label!:string
}
