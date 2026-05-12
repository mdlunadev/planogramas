import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Agujeros, Comentario, Elementos, Modulo, Planograma, Posiciones, ProductItem, Tornillo } from 'app/api/models';

import { RackStateEnum } from '@pages/planograms/config/rack-state';
import { CreateAgujeros } from 'app/api/models/newItem.model';
import { UtilsService } from 'app/core/service/utils/utils.service';
import { PublicationStatus } from '../new-planogram-header/new-planogram-header.component';

@Component({
  selector: 'app-new-planogram-island',
  templateUrl: './new-planogram-island.component.html',
  styleUrls: ['./new-planogram-island.component.scss']
})
export class NewPlanogramIslandComponent {
  @Output() deleteModulo = new EventEmitter<void>();
  @Output() deleteVerticalSeparator = new EventEmitter<{ idxModulo: number; idxVerticalSeparator: number }>();
  @Output() doubleModulo = new EventEmitter<void>();
  @Output() handledWidthState = new EventEmitter<void>();
  @Output() dropElementos = new EventEmitter<{
    dropEvent: CdkDragDrop<Elementos[]>;
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
  }>();
  @Output() dropGroupItems = new EventEmitter<{
    dropEvent: CdkDragDrop<Elementos[] | Tornillo[] | Comentario[]>;
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
    idxElemento: number;
  }>();
  @Output() deleteProduct = new EventEmitter<{
    tornillo: ProductItem;
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
    idxElemento: number;
  }>();

  @Output() duplicateProduct = new EventEmitter<{
    tornillo: ProductItem;
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
    idxElemento: number;
  }>();
  @Output() deleteComment = new EventEmitter<{
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
    idxElemento: number;
  }>();
  @Output() dropGroupPosition = new EventEmitter<{
    dropEvent: CdkDragDrop<Elementos[]>;
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
    idxElement: number;
    idxAltura: number;
    idxGrupoPosicion?: number;
    idxGroupElement?: number;
  }>();
  @Output() dropGroupElement = new EventEmitter<{
    dropEvent: CdkDragDrop<Elementos[]>;
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
    idxElement: number;
    idxAltura: number;
    idxGrupoPosicion: number;
  }>();
  @Output() deleteProductInGroup = new EventEmitter<{
    tornillo: ProductItem;
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
    idxElemento: number;
    idxAltura: number;
    idxGrupoPosicion: number;
    idxGroupElement: number;
  }>();
  @Output() duplicateProductInGroup = new EventEmitter<{
    tornillo: ProductItem;
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
    idxElemento: number;
    idxAltura: number;
    idxGrupoPosicion: number;
    idxGroupElement: number;
  }>();
  @Output() deleteGroupItemComment = new EventEmitter<{
    idxModulo: number;
    idxVerticalSeparator: number;
    idxPosition: number;
    idxElemento: number;
    idxAltura: number;
    idxGrupoPosicion: number;
    idxGroupElement: number;
  }>();

  @Output() planogramChange = new EventEmitter<Planograma>();
  @Input() planogram: Planograma;
  @Input() modulo: Modulo;
  @Input() idxModulo: number;
  @Input() isEditMode: boolean;
  @Input() publicationStatus: PublicationStatus;
  @Input() loadProductList: boolean;
  rackStateEnum = RackStateEnum;

  get isIslaBigForniture() {
    return this.planogram.modulos?.some((m) =>
      m.agujeros?.some((a) => a.posiciones?.some((p) => p.elementos.filter((f) => f.tipo !== 4).length >= 5))
    );
  }

  constructor(private utilsService: UtilsService) {}

  dropVerticalSeparator = (event: CdkDragDrop<Agujeros[]>, idxModulo: number) => {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      if (event.previousContainer.id === 'verticalSeparatorFrom') {
        const support = event.previousContainer.data[event.previousIndex] as Agujeros;
        support.posiciones = [
          {
            codigo: null,
            numeroOrden: 1,
            comentarios: [],
            esBloqueo: false,
            elementos: []
          }
        ];

        this.addVerticalSeparator(event.currentIndex, support, idxModulo);
      } else {
        transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
      }
    }
    this.handledWidthState.emit();
  };

  addVerticalSeparator(currentIndex: number, item: Agujeros, idxModulo: number) {
    const newAgujero = this.createVerticalSeparatorAndConfiguration(item);
    this.planogram.modulos[idxModulo].agujeros.splice(currentIndex, 0, {
      ...newAgujero,
      codigo: null
    });
  }
  // eslint-disable-next-line complexity
  private createVerticalSeparatorAndConfiguration(support: Agujeros) {
    const newAgujero = new CreateAgujeros(support);
    newAgujero.libres = null;
    return this.utilsService.destructuringAndCopy(newAgujero);
  }
  dropElementosFn = (
    dropEvent: CdkDragDrop<Elementos[]>,
    idxModulo: number,
    idxVerticalSeparator: number,
    idxPosition: number
  ) => {
    if (dropEvent.previousContainer.id === 'horizontalSeparatorFrom') {
      const element: Elementos = {
        numeroOrden: 0,
        tipo: 4,
        tornillo: null,
        comentarios: null,
        separador: { codigo: null, tipo: 1 },
        grupoTornillos: null
      };
      this.planogram.modulos[idxModulo].agujeros[idxVerticalSeparator].posiciones[idxPosition].elementos.splice(
        dropEvent.currentIndex,
        0,
        element
      );
    } else {
      this.dropElementos.emit({
        dropEvent,
        idxModulo,
        idxVerticalSeparator,
        idxPosition
      });
    }
  };
  dropGroupItemsFn = (
    event: CdkDragDrop<Elementos[] | Tornillo[] | Comentario[]>,
    idxModulo: number,
    idxVerticalSeparator: number,
    idxPosition: number,
    idxElemento: number
  ) => {
    this.dropGroupItems.emit({ dropEvent: event, idxModulo, idxVerticalSeparator, idxPosition, idxElemento });
  };

  deleteProductFn = (
    tornillo: ProductItem,
    idxModulo: number,
    idxVerticalSeparator: number,
    idxPosition: number,
    idxElemento: number
  ) => {
    this.deleteProduct.emit({ tornillo, idxModulo, idxVerticalSeparator, idxPosition, idxElemento });
  };

  deleteCommentFn = (idxModulo: number, idxVerticalSeparator: number, idxPosition: number, idxElemento: number) => {
    this.deleteComment.emit({ idxModulo, idxVerticalSeparator, idxPosition, idxElemento });
  };

  dropGroupPositionFn = (
    event: CdkDragDrop<Elementos[]>,
    idxModulo: number,
    idxVerticalSeparator: number,
    idxPosition: number,
    idxElement: number,
    idxAltura: number,
    idxGrupoPosicion?: number,
    idxGroupElement?: number
  ) =>
    this.dropGroupPosition.emit({
      dropEvent: event,
      idxModulo,
      idxVerticalSeparator,
      idxPosition,
      idxElement,
      idxAltura,
      idxGrupoPosicion,
      idxGroupElement
    });

  dropGroupElementFn = (
    event: CdkDragDrop<Elementos[]>,
    idxModulo: number,
    idxVerticalSeparator: number,
    idxPosition: number,
    idxElement: number,
    idxAltura: number,
    idxGrupoPosicion: number
  ) =>
    this.dropGroupElement.emit({
      dropEvent: event,
      idxModulo,
      idxVerticalSeparator,
      idxPosition,
      idxElement,
      idxAltura,
      idxGrupoPosicion
    });

  trackByFnPosiciones = (index: number, item: Posiciones) => item;

  deleteSeparator = (idxModulo: number, idxVerticalSeparator: number, idxPosition: number, idxElemento: number) => {
    this.planogram.modulos[idxModulo].agujeros[idxVerticalSeparator].posiciones[idxPosition].elementos.splice(
      idxElemento,
      1
    );
  };
}
