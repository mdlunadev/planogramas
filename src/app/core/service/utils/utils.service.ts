import { Injectable } from '@angular/core';
import { Elementos, Planograma } from 'app/api/models';

/* interface Indices {
  indexModulo: number;
  indexAgujero: number;
  indexPosicion: number;
  indexElement?: number;
  indexAltura?: number;
  indexGPosition?: number;
} */
@Injectable({
  providedIn: 'root'
})
export class UtilsService {
  constructor() {}

  destructuringAndCopy(element: unknown) {
    return JSON.parse(JSON.stringify(element));
  }

  findById(elemento: Elementos | undefined, planogram: Planograma) {
    if (!elemento?.tornillo?.codigo) {
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const productById: any[] = [];
    planogram.modulos.filter((modulo, idxModulo) => {
      modulo.agujeros.filter((agujero, idxAgujero) => {
        agujero.posiciones.filter((posicion, idxPosicion) => {
          posicion.elementos.filter((element, idxElement) => {
            if (element.tornillo?.codigo === elemento?.tornillo?.codigo) {
              productById.push({
                indexModulo: idxModulo,
                indexAgujero: idxAgujero,
                indexPosicion: idxPosicion,
                indexElement: idxElement,
                tornillo: element.tornillo
              });
            }
            element.grupoTornillos?.alturas.filter((altura, idxAltura) => {
              altura.posiciones.filter((groupPosition, idxGroupPosition) => {
                groupPosition.elementos.map((groupElement, idxGroupElement) => {
                  if (groupElement.tornillo?.codigo === elemento?.tornillo?.codigo) {
                    productById.push({
                      indexModulo: idxModulo,
                      indexAgujero: idxAgujero,
                      indexPosicion: idxPosicion,
                      indexElement: idxElement,
                      indexAltura: idxAltura,
                      indexGPosition: idxGroupPosition,
                      indexGroupElement: idxGroupElement,
                      tornillo: groupElement.tornillo
                    });
                  }
                });
              });
            });
          });
        });
      });
    });
    // eslint-disable-next-line consistent-return
    return productById[0];
  }
}
