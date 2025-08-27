import { Injectable } from '@angular/core';
import {createBlogData, EditorImage} from './blog-create.component';

@Injectable({
  providedIn: 'root'
})
export class PreviewService {
  private data: createBlogData | null = null;

  setData(data: createBlogData): void {
    this.data = data;
  }

  setImage(
    type: 'cover' | 'blog_images',
    fileOrImages?: File | EditorImage[]
  ): void {
    if (type === 'cover' && fileOrImages instanceof File) {
      const reader = new FileReader();
      reader.onload = () => {
        if (this.data?.coverInfo) {
          this.data.coverInfo.url = reader.result as string;
          this.data.coverInfo.file = fileOrImages;
          this.data.coverInfo.fileName = fileOrImages.name;
        }
      };
      reader.readAsDataURL(fileOrImages);
    } else if (type === 'blog_images' && Array.isArray(fileOrImages)) {
      fileOrImages.forEach(img => {
        const reader = new FileReader();
        reader.onload = () => {
          img.url = reader.result as string;
          if(img.file){
            img.fileName = img.file.name;
          }
        };
        if(img.file){
          reader.readAsDataURL(img.file);
        }
      });
      if (this.data) {
        this.data.articleInfo.images = fileOrImages;
      }
    }
  }

  getDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
      reader.readAsDataURL(file);
    });
  }

  getData(): createBlogData | null {
    return this.data;
  }

  clear(): void {
    this.data = null;
  }

  hasData(): boolean {
    return this.data !== null;
  }
}
