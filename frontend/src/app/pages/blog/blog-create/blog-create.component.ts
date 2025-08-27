import {Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faEllipsisVertical, faInfo, faTrash} from '@fortawesome/free-solid-svg-icons';
import {Editor, NgxEditorComponent, NgxEditorMenuComponent, Toolbar} from 'ngx-editor';
import {FormsModule} from '@angular/forms';
import {ComingSoonWrapperComponent} from '../../../components/coming-soon-wrapper/coming-soon-wrapper.component';
import {StaticMethodsService} from '../../../utils/static-methods.service';
import {DOMOutputSpec, Node as ProseMirrorNode, NodeSpec, Schema} from 'prosemirror-model';
import {marks as basicMarks, nodes as basicNodes} from 'prosemirror-schema-basic';
import OrderedMap from 'orderedmap';
import {TextSelection} from 'prosemirror-state';
import {NotificationService} from '../../../components/notification/notification.service';
import {PreviewService} from './preview.service';
import {defaultMarkdownSerializer, MarkdownSerializer} from 'prosemirror-markdown';
import {EditorService} from '../../../services/editor.service';
import {ContainerWithLoaderComponent} from '../../../components/container-with-loader/container-with-loader.component';
import {ApiUrlsService} from '../../../services/api-urls.service';
import {TokenService} from '../../../services/token-service';

export const imageNode: NodeSpec = {
  inline: true,
  attrs: {
    src: {},
    alt: { default: null },
    title: { default: null },
    style: { default: null },
    width: { default: null },
    height: { default: null },
    previewUrl: { default: null },
  },
  group: "inline",
  draggable: true,
  parseDOM: [
    {
      tag: "img[src]",
      getAttrs(dom: any) {
        return {
          src: dom.getAttribute("src"),
          title: dom.getAttribute("title"),
          alt: dom.getAttribute("alt"),
          style: dom.getAttribute("style") || null,
          width: dom.getAttribute("width"),
          height: dom.getAttribute("height"),
        };
      },
    },
  ],
  toDOM(node) {
    const { src, alt, title, style, height, width, previewUrl } = node.attrs;
    const attrs: any = { src };
    console.log('attrs:',attrs)
    if (alt) attrs.alt = alt;
    if (title) attrs.title = title;
    if (style) attrs.style = style;
    if (width) attrs.width = width;
    if (height) attrs.height = height;
    return ["img", attrs];
  }
};

const customParagraph = {
  ...basicNodes.paragraph,
  attrs: {
    ...basicNodes.paragraph.attrs,
    id: { default: null },
    isHeading: { default: false },
  },
  parseDOM: [{
    tag: 'p',
    getAttrs: (dom: HTMLElement) => ({
      id: dom.getAttribute('id'),
      isHeading: dom.classList.contains('is-heading'),
    })
  }],
  toDOM(node: ProseMirrorNode): DOMOutputSpec {
    const attrs: any = { ...node.attrs };
    const classes = [];

    if (node.attrs['isHeading']) {
      classes.push('is-heading');
    }

    return ['p', { ...attrs, class: classes.join(' ') }, 0];
  }
};

// Создаём кастомные узлы
const nodes = OrderedMap.from({
  ...basicNodes,
  paragraph: customParagraph,
  image:imageNode
});


const customScheme = new Schema({
  nodes,
  marks: OrderedMap.from(basicMarks),
});

const customSerializer = new MarkdownSerializer(
  {
    ...defaultMarkdownSerializer.nodes,
    paragraph(state, node) {
      const id = node.attrs['id'];
      state.write("\n\n");
      state.renderInline(node);
      if (node.attrs['isHeading'] && id) {
        state.write(` {#${id}}`);
      }

      state.write("\n\n");
    },
    image(state, node) {
      const alt = node.attrs['alt'] || "image";
      const fileName = alt.includes(".")
        ? alt.substring(0, alt.lastIndexOf("."))
        : alt;

      state.write(`![${fileName}](${alt})`);
    },
  },
  {
    ...defaultMarkdownSerializer.marks,
  }
  )


export interface createBlogData{
  articleInfo:{
    title:string,
    subTitle:string,
    headingIDS:headingInfo[],
    html:string,
    images:EditorImage[],
    published_at?:string
  },
  coverInfo:EditorImage,
}

export interface headingInfo{
  headingId:string,
  headingText:string,
  uuid?:string
}

export interface EditorImage {
  file?: File;
  url: string;
  fileName?:string
}

@Component({
  selector: 'app-blog-create',
  imports: [
    NgForOf,
    FaIconComponent,
    NgxEditorComponent,
    NgxEditorMenuComponent,
    FormsModule,
    ComingSoonWrapperComponent,
    NgIf,
    ContainerWithLoaderComponent
  ],
  standalone:true,
  templateUrl: './blog-create.component.html',
  styleUrl: './blog-create.component.css'
})
export class BlogCreateComponent implements OnInit, OnDestroy{
  @ViewChild('coverArticleImage') coverArticleImage!: ElementRef<HTMLInputElement>;
  headingIdInformations:headingInfo[] = []
  allowedImageTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/avif',
  ];
  actionBtns = [
    {
      label:'Опубликовать',
      code:'publish',
      onClick:() => this.publishArticle()
    },{
      label:'Предпросмотр',
      code:'preview',
      onClick:() => this.previewArticle()
    },{
      label:'Выбрать изображение для обложки',
      code:'imageCover',
      onClick: () => this.chooseCoverImage()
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
  selectedCoverArticleImage!:{
    file:File,
    sizeInMB:number,
  }
  images: EditorImage[] = [];
  isCreateBlogPageLoading = false
  private resizeObserver!: MutationObserver;

  constructor(private staticMethods:StaticMethodsService,
              private notification:NotificationService,
              private _previewService:PreviewService,
              private editorService:EditorService,
              private _apiUrlService:ApiUrlsService,
              private _tokenService:TokenService) {}

  ngOnInit() {

    this.articleEditor = new Editor({
      content:'',
      history:true,
      inputRules:true,
      schema:customScheme,
      plugins:[

      ]
    })
    const savedArticleData = this._previewService.getData()
    if(savedArticleData){
      this.articleTitle = savedArticleData.articleInfo.title
      this.articleSubtitle = savedArticleData.articleInfo.subTitle
      this.editorService.setHtmlContent(this.articleEditor,savedArticleData.articleInfo.html)
      this.articleContentHtml = savedArticleData.articleInfo.html
      this.headingIdInformations = savedArticleData.articleInfo.headingIDS
      if(savedArticleData.coverInfo.file){
        this.selectedCoverArticleImage = {
          file:savedArticleData.coverInfo.file,
          sizeInMB:this.staticMethods.getFileSize('mb',savedArticleData.coverInfo.file.size),
        }
      }
      console.log('selectedCoverArticleImage:',this.selectedCoverArticleImage)
      this.images = savedArticleData.articleInfo.images ?? [];
      console.log('this.images on init:',this.images,this.selectedCoverArticleImage)
    }

    this.resizeObserver = new MutationObserver(() => {
      const { state, dispatch } = this.articleEditor.view;
      state.doc.descendants((node, pos) => {
        if (node.type.name === 'image') {
          const domImg = this.articleEditor.view.nodeDOM(pos) as HTMLImageElement;
          if (domImg && (domImg.width.toString() !== node.attrs['width'] || domImg.height.toString() !== node.attrs['height'])) {
            dispatch(state.tr.setNodeMarkup(pos, undefined, {
              ...node.attrs,
              width: domImg.width.toString(),
              height: domImg.height.toString()
            }));
          }
        }
      });
    });

    this.resizeObserver.observe(this.articleEditor.view.dom, { subtree: true, attributes: true, attributeFilter: ['width','height'] });
  }

  insertImage(file: File, url: string) {
    const { state, dispatch } = this.articleEditor.view;
    const { schema } = state;

    if (!schema.nodes['image']) {
      console.error('Image node is not defined in schema');
      return;
    }

    const imageNode = schema.nodes['image'].create({
      src: url,
      previewUrl: url,
      alt: file.name,
      title: file.name,
      style: 'max-width:100%;height:auto;',
      width: '400',
      height: 'auto',
    });

    const transaction = state.tr.replaceSelectionWith(imageNode);
    dispatch(transaction);
  }


  onSelectImage(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if(this.allowedImageTypes.includes(file.type)){
      this._previewService.getDataUrl(file).then(url => {
        this.images.push({ file, url: url,fileName:file.name });
        this.insertImage(file,url);
      });
    }else{
      this.notification.warning({warningDescription:'onlySuchMediaFilesAllowedCreateProject'})
    }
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
        tr = tr.setNodeMarkup(pos, undefined, {
          ...node.attrs,
          id,
          isHeading: true
        });
        const foundId = this.headingIdInformations.find(elem => elem.headingId === id)
        if(!foundId){
          this.headingIdInformations.push({
            headingId:id,
            headingText:text,
            uuid:this.staticMethods.getRandomUuid()
          })
        }
      }
    });

    if (tr.docChanged) dispatch(tr)
  }

  hasSelection(): boolean {
    if (!this.articleEditor?.view) return false;
    const { state } = this.articleEditor.view;
    const { selection } = state;
    return selection instanceof TextSelection && !selection.empty;
  }
  publishArticle() {
    const content = this.editorService.getEditorHtml(this.articleEditor);

    if (!this.articleTitle || !this.selectedCoverArticleImage || this.isEditorEmpty(content)) {
      this.notification.warning({ warningDescription: 'blogCreate.missedRequiredField' });
      return;
    }
    this.isCreateBlogPageLoading = true

    this.images = this.images.filter(img => {
      const stillExists = content.includes(img.url);
      if (!stillExists) {
        URL.revokeObjectURL(img.url);
      }
      return stillExists;
    });
    const formData = new FormData();
    formData.append('title', this.articleTitle);
    if (this.articleSubtitle) {
      formData.append('subtitle', this.articleSubtitle);
    }
    formData.append('content', customSerializer.serialize(this.articleEditor.view.state.doc));
    this.images.forEach((img, index) => {
      if(img.file){
        formData.append('images', img.file, img.file.name);
      }
    });
    formData.append('cover', this.selectedCoverArticleImage.file, this.selectedCoverArticleImage.file.name);

    console.log('formData:',formData)
    this._apiUrlService.blog.createNewBlogPost(formData).subscribe({
      next: (res) => {
        if(res.code === 'SUCCESS'){
          this.notification.success({successDescription:'blogCreate.successPostCreation'})
        }
        this.isCreateBlogPageLoading = false
        this.staticMethods.saveNavigate('/blog-catalog')
      },error:(err) => {
        if(err.error.code === 'ADD_PERMISSION_DENIED'){
          this.notification.errorNotif({errorDescription:'blogCreate.err.youDontHaveAccessToCreateBlogPost'})
        }
        this.isCreateBlogPageLoading = false
      }
    });
  }
  isEditorEmpty(value: string): boolean {
    if (!value) return true;
    const text = value.replace(/<[^>]*>/g, '').trim();
    return text.length === 0;
  }
  async previewArticle(){
    if(!this.selectedCoverArticleImage){
      this.notification.warning({warningDescription:'blogCreate.coverArticleNotChosen'})
      return
    }
    this.isCreateBlogPageLoading = true
    const content = this.editorService.getEditorHtml(this.articleEditor)
    this.headingIdInformations = this.headingIdInformations.filter(h => {
      return content.includes(`id="${h.headingId}"`);
    });
    const previewData: createBlogData = {
      articleInfo: {
        title: this.articleTitle,
        subTitle: this.articleSubtitle,
        headingIDS: this.headingIdInformations,
        html: this.editorService.getEditorHtml(this.articleEditor),
        images: this.images
      },
      coverInfo: {
        file: this.selectedCoverArticleImage.file,
        url: await this._previewService.getDataUrl(this.selectedCoverArticleImage.file),
        fileName: this.selectedCoverArticleImage.file.name
      }
    };
    this._previewService.setData(previewData)
    this.isCreateBlogPageLoading = false
    this.staticMethods.saveNavigate('/blog/preview')
  }
  chooseCoverImage(){
    this.coverArticleImage.nativeElement.click();
  }

  onCoverSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if(this.allowedImageTypes.includes(file.type)){
      this.selectedCoverArticleImage = {file,sizeInMB:this.staticMethods.getFileSize('mb',file.size)}
      console.log('selectedCoverArticleImage:',this.selectedCoverArticleImage)
    }else{
      this.notification.warning({warningDescription:'onlySuchMediaFilesAllowedCreateProject'})
    }
  }


  ngOnDestroy(): void {
    this.articleEditor.destroy();
  }

  protected readonly faInfo = faInfo;
  protected readonly faEllipsisVertical = faEllipsisVertical;
  protected readonly faTrash = faTrash;
}
