import { Injectable } from '@angular/core';
import {Editor} from 'ngx-editor';
import {DOMSerializer,DOMParser as ProseMirrorDOMParser} from 'prosemirror-model';

@Injectable({
  providedIn: 'root'
})
export class EditorService {

  setHtmlContent(editor: Editor, htmlString: string): void {
    if (!editor) {
      console.error('Editor is not initialized yet.');
      return;
    }

    const parser = new DOMParser();
    const dom = parser.parseFromString(htmlString, 'text/html');

    const doc = ProseMirrorDOMParser.fromSchema(editor.schema).parse(dom.body);

    const transaction = editor.view.state.tr.replaceWith(
      0,
      editor.view.state.doc.content.size,
      doc.content
    );

    editor.view.dispatch(transaction);
  }

  /**
   * Получает HTML-контент из редактора
   */
  getEditorHtml(editor: Editor): string {
    if (!editor) return '';

    const state = editor.view.state;
    const fragment = DOMSerializer
      .fromSchema(state.schema)
      .serializeFragment(state.doc.content);

    const div = document.createElement('div');
    div.appendChild(fragment);
    return div.innerHTML;
  }
}
