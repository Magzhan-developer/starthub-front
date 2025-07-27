import {
  Component,
  Input,
  HostListener,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-copilot-popup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './copilot-popup.component.html',
  styleUrls: ['./copilot-popup.component.css'],
})
export class CopilotPopupComponent {
  @Input() apiUrl = '/copilot/ask/'; // Можно менять адрес API через @Input()
  copilotVisible = false;
  iconVisible = true; // иконка всегда видна
  // Открыть popup по клику на иконку
  openCopilot() {
    this.copilotVisible = true;
    this.selectedText = '';
    this.copilotQuestion = '';
    this.copilotAnswer = '';
    // Позиционируем по центру экрана
    this.copilotPosition = {
      top: window.innerHeight / 2 - 100,
      left: window.innerWidth / 2 - 150,
    };
  }

  // Закрыть popup
  closeCopilot() {
    this.copilotVisible = false;
  }
  selectedText = '';
  copilotQuestion = '';
  copilotAnswer = '';
  copilotPosition = { top: 0, left: 0 };
  isLoading = false;

  @ViewChild('copilotBox') copilotBoxRef!: ElementRef;

  constructor(private http: HttpClient) {}

  @HostListener('document:selectionchange')
  onTextSelectChange() {
    const selection = window.getSelection();
    const text = selection?.toString()?.trim();

    if (selection && text && selection.rangeCount > 0) {
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      this.copilotPosition = {
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX,
      };
      this.selectedText = text;
      this.copilotVisible = true;
      this.copilotQuestion = '';
      this.copilotAnswer = '';
    }
  }

  @HostListener('document:mousedown', ['$event'])
  onGlobalClick(event: MouseEvent) {
    if (
      this.copilotBoxRef &&
      !this.copilotBoxRef.nativeElement.contains(event.target)
    ) {
      this.copilotVisible = false;
    }
  }

  askCopilot() {
    if (!this.selectedText || !this.copilotQuestion) return;
    this.isLoading = true;
    this.copilotAnswer = '';
    this.http
      .post<{ answer: string }>(this.apiUrl, {
        question: this.copilotQuestion,
        context: this.selectedText,
      })
      .subscribe({
        next: (res) => {
          this.copilotAnswer = res.answer;
          this.isLoading = false;
        },
        error: () => {
          this.copilotAnswer = 'Ошибка при обращении к Copilot.';
          this.isLoading = false;
        },
      });
  }
}
