import {Component, OnDestroy, OnInit} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faEllipsisVertical, faInfo} from '@fortawesome/free-solid-svg-icons';
import {Editor, NgxEditorComponent, NgxEditorMenuComponent, schema, Toolbar} from 'ngx-editor';
import {FormsModule} from '@angular/forms';
import {ComingSoonWrapperComponent} from '../../../components/coming-soon-wrapper/coming-soon-wrapper.component';
import {StaticMethodsService} from '../../../utils/static-methods.service';
import {DOMOutputSpec, DOMSerializer, Schema} from 'prosemirror-model';
import { nodes as basicNodes, marks as basicMarks } from 'prosemirror-schema-basic';
import OrderedMap from 'orderedmap';
import { Node as ProseMirrorNode } from 'prosemirror-model';

const customParagraph = {
  ...basicNodes.paragraph,
  attrs: {
    ...basicNodes.paragraph.attrs,
    id: { default: null }
  },
  parseDOM: [{
    tag: 'p',
    getAttrs: (dom: HTMLElement) => ({
      id: dom.getAttribute('id')
    })
  }],
  toDOM(node:ProseMirrorNode) :DOMOutputSpec {
    return ['p', node.attrs, 0];
  }
};

// Создаём кастомные узлы
const nodes = OrderedMap.from({
  ...basicNodes,
  paragraph: customParagraph
});


const customScheme = new Schema({
  nodes,
  marks: OrderedMap.from(basicMarks),
});






@Component({
  selector: 'app-blog-create',
  imports: [
    NgForOf,
    FaIconComponent,
    NgxEditorComponent,
    NgxEditorMenuComponent,
    FormsModule,
    ComingSoonWrapperComponent,
    NgIf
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
    },
    // {
    //   label:'В черновик',
    //   code:'toDraft'
    // },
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
  ];
  articleTitle = '';
  articleSubtitle = '';
  articleContentHtml = '';

  constructor(private staticMethods:StaticMethodsService) {}

  ngOnInit() {
    this.articleEditor = new Editor({
      content:'',
      history:true,
      inputRules:true,
      schema:customScheme,
      plugins:[

      ]
    })
  }

  insertImage(url: string) {
    const { state, dispatch } = this.articleEditor.view;
    const imageNode = schema.nodes.image.create({ src: url });
    const transaction = state.tr.replaceSelectionWith(imageNode);
    dispatch(transaction);
  }

  onSelectImage(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    this.insertImage(objectUrl);
  }

  addAnchorAuto() {
    const { state, dispatch } = this.articleEditor.view;
    const { from, to } = state.selection;
    if (from === to) return;

    const text = state.doc.textBetween(from, to, ' ');
    const id = this.staticMethods.slugify(text);

    let tr = state.tr;
    state.doc.nodesBetween(from, to, (node, pos) => {
      if (node.isBlock) {
        tr = tr.setNodeMarkup(pos, undefined, { ...node.attrs, id });
      }
    });

    if (tr.docChanged) dispatch(tr)

    console.log('articleContentHtml:',this.getEditorHtml())
  }

  getEditorHtml(): string {
    const state = this.articleEditor.view.state;
    const fragment = DOMSerializer
      .fromSchema(state.schema)
      .serializeFragment(state.doc.content);

    const div = document.createElement('div');
    div.appendChild(fragment);
    return div.innerHTML;
  }

  hasSelection(): boolean {
    if (!this.articleEditor?.view) return false;
    const { from, to } = this.articleEditor.view.state.selection;
    return from !== to; // true, если выделен хотя бы 1 символ
  }

  ngOnDestroy(): void {
    this.articleEditor.destroy();
  }

  protected readonly faInfo = faInfo;
  protected readonly faEllipsisVertical = faEllipsisVertical;
}
