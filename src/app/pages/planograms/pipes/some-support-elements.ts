import { Pipe, PipeTransform } from '@angular/core';
import { Posiciones } from 'app/api/models';

@Pipe({
  name: 'someSupportElements'
})
export class SomeSupportElementsPipe implements PipeTransform {
  transform(styleClass: string, posiciones: Posiciones[]): string {
    return posiciones.some((s) => s.elementos.length > 0) ? styleClass : `${styleClass} support-empty`;
  }
}
