import { Component } from '@angular/core';
import {ComingSoonWrapperComponent} from '../../../components/coming-soon-wrapper/coming-soon-wrapper.component';

@Component({
  selector: 'app-manage-projects',
  imports: [
    ComingSoonWrapperComponent
  ],
  standalone:true,
  templateUrl: './manage-projects.component.html',
  styleUrl: './manage-projects.component.css'
})
export class ManageProjectsComponent {

}
