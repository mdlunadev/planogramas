import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/**
 * FilterSearchPipe
 */
@Pipe({
  name: 'imgBase64'
})
export class ImgBase64Pipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}
  transform(imgBase64: string | null | undefined): SafeResourceUrl | string {
    if (!imgBase64) return './assets/img/img-empty.png';

    if (imgBase64.startsWith('http://') || imgBase64.startsWith('https://') || imgBase64.startsWith('data:')) {
      return imgBase64;
    }

    return this.sanitizer.bypassSecurityTrustResourceUrl('data:image/jpg;base64,' + imgBase64);
  }
}
