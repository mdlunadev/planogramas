import { Pipe, PipeTransform } from '@angular/core';

/**
 * ChangeProductCodePipe
 */
@Pipe({
  name: 'changeProductCode'
})
export class ChangeProductCodePipe implements PipeTransform {
  // eslint-disable-next-line complexity
  transform(code: number) {
    if (!code) return '';
    const codeString = String(code);
    if (codeString.length > 4) {
      return code;
    }

    if (codeString.length === 4) {
      return `0${codeString}`;
    }

    return code;
  }
}
