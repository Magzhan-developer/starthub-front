import {Component, Input, OnInit} from '@angular/core';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-save-button',
  imports: [
    MatProgressSpinnerModule,
    NgIf
  ],
  standalone:true,
  templateUrl: './save-button.component.html',
  styleUrl: './save-button.component.css'
})
export class SaveButtonComponent implements OnInit{
  @Input() isChecked!: boolean;
  @Input() cardId?: number;
  @Input() onClickSaveButton!: Function;
  @Input() onChangeSaveButtonValue!: Function;

  ngOnInit() {
    console.log('isChecked:',this.isChecked)
  }

}
