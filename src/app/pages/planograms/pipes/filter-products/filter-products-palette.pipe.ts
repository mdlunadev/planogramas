import { Pipe, PipeTransform } from '@angular/core';
import { Tornillo } from 'app/api/models';

/**
 * FilterSearchPipe
 */
@Pipe({
  name: 'filterProductPalette'
})
export class FilterProductPalettePipe implements PipeTransform {
  // eslint-disable-next-line complexity
  transform(items: Tornillo[], searchText: string, searchVlogistic: number[], isMMFF: boolean): Tornillo[] {
    if (!items) return [];
    if (searchText.startsWith('0')) {
      searchText = searchText.slice(1);
    }
    const searchTextTc = searchText.toLowerCase();

    if (!isMMFF) {
      if (searchTextTc.length) {
        return items.filter(
          (item: Tornillo) =>
            (item.descripcion.toLowerCase().includes(searchTextTc) || item.codigo.toString().includes(searchTextTc)) &&
            item.variablesLogisticas.some((s) => searchVlogistic.includes(s.codigoVariableLogistica))
        );
      }

      return items.filter((item: Tornillo) =>
        item.variablesLogisticas.some((s) => searchVlogistic.includes(s.codigoVariableLogistica))
      );
    }
    if (searchTextTc.length) {
      return items.filter(
        (item: Tornillo) =>
          item.descripcion.toLowerCase().includes(searchTextTc) || item.codigo.toString().includes(searchTextTc)
      );
    }

    return items;
  }
}
