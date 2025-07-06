import { ErrorHandler, Injectable} from '@angular/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: any): void {
    if (error?.ngNavigationCancelingError) {
      // игнорируем навигационные отмены
      return;
    }

    if (error instanceof Error && error.message.includes('NavigationError')) {
      alert('Недопустимая страница!');
    }

    console.error('[Global Error]', error);
  }
}
