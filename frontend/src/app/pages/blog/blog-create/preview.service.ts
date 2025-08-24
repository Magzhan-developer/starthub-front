import { Injectable } from '@angular/core';
import {EditorImage} from './blog-create.component';

@Injectable({
  providedIn: 'root'
})
export class PreviewService {
  private readonly key = 'blog-preview';

  setData(data: any): void {
    localStorage.setItem(this.key, JSON.stringify(data));
  }

  setImage(
    type: 'cover' | 'blog_images',
    fileOrImages?: File | EditorImage[]
  ): void {
    if (type === 'cover' && fileOrImages instanceof File) {
      const reader = new FileReader();
      reader.onload = () => {
        localStorage.setItem('previewCoverArticle', reader.result as string);
      };
      reader.readAsDataURL(fileOrImages);
    } else if (type === 'blog_images' && Array.isArray(fileOrImages)) {
      localStorage.setItem('previewBlogImages', JSON.stringify(fileOrImages));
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

  getImage(): string | null {
    return localStorage.getItem('previewCoverArticle');
  }

  getData(): any | null {
    const item = localStorage.getItem(this.key);
    return item ? JSON.parse(item) : null;
  }


  dataURLtoFile(dataUrl: string, fileName: string): File {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)![1];
    const bstr = atob(arr[1].replace(/\s/g, ''));
    let n = bstr.length;
    const u8arr = new Uint8Array(n);

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }

    return new File([u8arr], fileName, { type: mime });
  }

  dataURItoBlob(dataURI:string) {
    // convert base64 to raw binary data held in a string
    // doesn't handle URLEncoded DataURIs - see SO answer #6850276 for code that does this
    const byteString = atob(dataURI.split(',')[1]);

    // separate out the mime component
    const mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];

    // write the bytes of the string to an ArrayBuffer
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }

    //Old Code
    //write the ArrayBuffer to a blob, and you're done
    //var bb = new BlobBuilder();
    //bb.append(ab);
    //return bb.getBlob(mimeString);

    //New Code
    return new Blob([ab], {type: mimeString});
  }

  getCoverArticleImageFile():File{
    const previewInfo = this.getData()
    return this.dataURLtoFile(this.getImage() ?? '',previewInfo.fileInfo.fileName)
  }

  getArticleImagesInFile(blogImages:EditorImage[]):File[]{
    return blogImages.map(item => this.dataURLtoFile(item.url,item.fileName))
  }

  getArticleImages() :EditorImage[] | null{
    const obj = localStorage.getItem('previewBlogImages')
    if(obj){
      return JSON.parse(obj);
    }
    return null
  }

  clear(): void {
    localStorage.removeItem(this.key);
  }

  hasData(): boolean {
    return localStorage.getItem(this.key) !== null;
  }
}
