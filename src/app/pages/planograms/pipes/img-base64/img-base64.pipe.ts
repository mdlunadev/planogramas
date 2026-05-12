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
    return this.sanitizer.bypassSecurityTrustResourceUrl('data:image/jpg;base64,' + imgBase64);
  }
}
