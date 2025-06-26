import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-save-button',
  imports: [],
  standalone:true,
  templateUrl: './save-button.component.html',
  styleUrl: './save-button.component.css'
})
export class SaveButtonComponent {
  @Input() isChecked!: boolean;

  onChangeInput(event:any) {
    this.isChecked = event.target.checked;
    console.log('isChecked:',this.isChecked)
  }
}
