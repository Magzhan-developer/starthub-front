import { Component } from '@angular/core';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faPaperPlane} from '@fortawesome/free-solid-svg-icons';
import {NgForOf} from '@angular/common';
import {MatSelect} from '@angular/material/select';
import {MatOptionModule} from '@angular/material/core';
import {MatLabel} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {adminConstants, catalogConstants} from '../../../constants';
import {ComingSoonWrapperComponent} from '../../../coming-soon-wrapper/coming-soon-wrapper.component';

@Component({
  selector: 'app-manage-users',
  imports: [
    FaIconComponent,
    MatFormFieldModule,
    MatLabel,
    MatOptionModule,
    MatSelect,
    NgForOf,
    ComingSoonWrapperComponent,
  ],
  standalone:true,
  templateUrl: './manage-users.component.html',
  styleUrl: './manage-users.component.css'
})
export class ManageUsersComponent {
  filterItems = adminConstants.filterItems

  protected readonly faPaperPlane = faPaperPlane;
}
