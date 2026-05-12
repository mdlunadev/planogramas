import { Directive, ElementRef } from '@angular/core';
import { MPaginatorComponent } from '@mercadona/components/paginator';

/**
 * NewStudyDirective
 */
export let NEW_HANDLER = 0;
@Directive()
export class NewStudySharedDirective {
  /**
   * Class constructor
   */
  constructor() {}

  sumTotal(sourceDataTable: number[]) {
    const total = sourceDataTable.reduce((a: number, b: number) => a + b);
    NEW_HANDLER = total;
  }

  paginatorFirstPage(paginatorComponent: MPaginatorComponent) {
    if (paginatorComponent) {
      paginatorComponent.firstPage();
    }
  }

  setLabelPaginator(containerRef: ElementRef, labelPaginator: string, paginatorComponent: MPaginatorComponent): string {
    if (paginatorComponent) {
      const rangeItems = paginatorComponent.rangeItemsToShow.toString();
      const itemsLength = paginatorComponent.itemsLength.toString();
      const label = labelPaginator.toString();
      return rangeItems + ' de ' + itemsLength + ' ' + label;
    }
    return containerRef.toString().replace(/\bitems/g, labelPaginator);
  }
}
