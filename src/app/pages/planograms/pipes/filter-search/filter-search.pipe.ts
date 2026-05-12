import { Pipe, PipeTransform } from '@angular/core';
import { AdvanceListGeographicLimit, GeographicOrderScopeEnum } from '@pages/planograms/model';
@Pipe({
  name: 'filterSearch'
})
export class FilterSearchPipe implements PipeTransform {
  transform(items: AdvanceListGeographicLimit[], searchText: string): AdvanceListGeographicLimit[] | [] {
    if (!items) return [];
    if (!searchText) return items;

    searchText = searchText.toLowerCase();

    return items.filter((item: AdvanceListGeographicLimit) =>
      item.codigoOrderAmbito === GeographicOrderScopeEnum.CENTRO
        ? item.descripcion.toLowerCase().includes(searchText) || item.codigoItem.toString().includes(searchText)
        : item.descripcion.toLowerCase().includes(searchText)
    );
  }
}
