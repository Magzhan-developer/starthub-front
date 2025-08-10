import {Component, OnDestroy, OnInit} from '@angular/core';
import {NgForOf} from '@angular/common';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faEllipsisVertical, faInfo} from '@fortawesome/free-solid-svg-icons';
import {Editor, NgxEditorComponent, NgxEditorMenuComponent, Toolbar} from 'ngx-editor';
import {FormsModule} from '@angular/forms';
import {ComingSoonWrapperComponent} from '../../../components/coming-soon-wrapper/coming-soon-wrapper.component';

@Component({
  selector: 'app-blog-create',
  imports: [
    NgForOf,
    FaIconComponent,
    NgxEditorComponent,
    NgxEditorMenuComponent,
    FormsModule,
    ComingSoonWrapperComponent
  ],
  standalone:true,
  templateUrl: './blog-create.component.html',
  styleUrl: './blog-create.component.css'
})
export class BlogCreateComponent implements OnInit, OnDestroy{
  actionBtns = [
    {
      label:'Опубликовать',
      code:'publish'
    },{
      label:'Предпросмотр',
      code:'preview'
    },{
      label:'В черновик',
      code:'toDraft'
    },
  ]
  articleEditor!:Editor
  toolbar: Toolbar = [
    ['undo', 'redo'],
    ['bold', 'italic', 'underline', 'strike'],
    ['code', 'blockquote'],
    ['ordered_list', 'bullet_list'],
    ['align_left', 'align_center', 'align_right', 'align_justify'],
    ['indent','outdent'],
    ['subscript','superscript'],
    ['image'],
  ];
  articleTitle = '';
  articleSubtitle = '';

  constructor() {}

  ngOnInit() {
    this.articleEditor = new Editor({
      content:'',
      keyboardShortcuts:true,
      history:true,
      inputRules:true,
      plugins:[

      ]
    })
  }

  ngOnDestroy(): void {
    this.articleEditor.destroy();
  }

  protected readonly faInfo = faInfo;
  protected readonly faEllipsisVertical = faEllipsisVertical;
}
