/* eslint-disable @typescript-eslint/no-explicit-any */
import { CdkDrag, CdkDragMove, CdkDragRelease, CdkDropList } from '@angular/cdk/drag-drop';
import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Agujeros } from 'app/api/models';
import { EMPTY, of, Subject } from 'rxjs';
import { first, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DragDropService {
  dropLists: CdkDropList[] = [];
  currentHoverDropListId?: string;
  cdkDropListSortingDisabled = false;

  private scrollEventObservable = new Subject<any>();
  public scrollObs$ = this.scrollEventObservable.asObservable();
  constructor(@Inject(DOCUMENT) private document: Document) {}

  setScrollInfo(event: any) {
    this.scrollEventObservable.next(event);
  }

  public register(dropList: CdkDropList) {
    return of(EMPTY).pipe(
      // delay(20),
      first(),
      tap(() => {
        this.dropLists = [...this.sortDropLists(dropList)];
      })
    );
  }

  public unregister(id: string) {
    let idxRemove = this.dropLists.findIndex((f) => f.id === id);
    const indexes: number[] = [];
    const isElementDuplicated = this.dropLists.filter((e) => e.id === id).length > 1;
    if (isElementDuplicated) {
      this.dropLists.forEach((e, index) => {
        if (e.id === id) {
          indexes.push(index);
        }
      });
      idxRemove = Math.max(...indexes);
    }
    this.dropLists.splice(idxRemove, 1);
  }

  private sortDropLists = (dropList: CdkDropList) => {
    const droplist = [dropList, ...this.dropLists];

    const elementGroupProduct = droplist.filter((f) => f.id.startsWith('element-group-product'));
    const alturaList = droplist.filter((f) => f.id.startsWith('altura-list'));
    const elementsList = droplist.filter((f) => f.id.startsWith('elements-list'));
    const otherList = droplist.filter(
      (f) =>
        !f.id.startsWith('element-group-product') &&
        !f.id.startsWith('altura-list') &&
        !f.id.startsWith('elements-list')
    );
    return [...elementGroupProduct, ...alturaList, ...elementsList, ...otherList];
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  dragReleased(event: CdkDragRelease) {
    this.currentHoverDropListId = undefined;
  }

  // eslint-disable-next-line complexity
  dragMoved(event: CdkDragMove<any>) {
    const elementFromPoint = this.document.elementFromPoint(event.pointerPosition.x, event.pointerPosition.y);

    if (!elementFromPoint) {
      this.currentHoverDropListId = undefined;
      return;
    }

    const dropList = elementFromPoint.classList.contains('cdk-drop-list')
      ? elementFromPoint
      : elementFromPoint.closest('.cdk-drop-list');

    if (!dropList) {
      this.currentHoverDropListId = undefined;
      return;
    }
    this.currentHoverDropListId = dropList.id;
  }

  allowDropPredicate = (drag: CdkDrag, drop: CdkDropList) => this.isDropAllowed(drag, drop);

  // eslint-disable-next-line complexity
  isDropAllowed(drag: CdkDrag, drop: CdkDropList) {
    /*     console.log('drag: ', drag);
    console.log('drop: ', drop); */

    const dragProductoFrom = drag.dropContainer.id === 'productoFrom';
    const dragElementList = drag.dropContainer.id.startsWith('elements-list-');
    const dragGroupList = drag.dropContainer.id.startsWith('element-groups-list-');
    const dragCommentFrom = drag.dropContainer.id === 'commentFrom';
    const dragSupportList = drag.dropContainer.id.startsWith('support-list');
    const dragBaldasFrom = drag.dropContainer.id === 'baldasFrom';
    const dragVerticalSeparatorFrom = drag.dropContainer.id === 'verticalSeparatorFrom';
    const dragHorizontalSeparatorFrom = drag.dropContainer.id === 'horizontalSeparatorFrom';
    const dragModulosFrom = drag.dropContainer.id === 'modulosFrom';

    const dropElementList = drop.id.startsWith('elements-list-');
    const dropElementGroupProduct = drop.id.startsWith('element-group-product-');
    const dropElementGroupsList = drop.id.startsWith('element-groups-list-');
    // const dropSupport = drop.id.startsWith('support');
    // const dropModulosFrom = drop.id.startsWith('modulosFrom');
    // const dropRacks = drop.id.startsWith('racks');
    // const dropCommentFrom = drop.id.startsWith('commentFrom');
    const dropPlanogramComment = drop.id === 'planogram-comment';
    const dropModuleComment = drop.id.startsWith('module-comment-');
    const dropModuleBaseComment = drop.id.startsWith('module-commentBase-');
    const dropSupportComment = drop.id.startsWith('support-comment-');
    const dropProductComment = drop.id.startsWith('product-comment-');
    const dropSupportList = drop.id.startsWith('support-list');
    const dropRackList = drop.id.startsWith('racks-list');

    if (this.currentHoverDropListId === undefined) {
      // ************* PERMISOS PRODUCTOS Y ELEMENTOS *************
      if (dragProductoFrom && dropElementGroupProduct) return true;
      if (dragProductoFrom && dropElementGroupsList) return true;
      if (dragProductoFrom && dropElementList) return true;
      if (dragGroupList && dropElementGroupsList) return true;
      if (dragGroupList && dropElementGroupProduct) return true;
      if (dragElementList && dropElementList) return true;
      if (dragElementList && dropElementGroupProduct) return drag.data.separador === null;
      if (dragElementList && dropElementGroupsList) return drag.data.separador === null;
      if (dragGroupList && dropElementList) return true;

      // ************* PERMISOS SEPARADOR HORIZONTAL *************

      if (dragHorizontalSeparatorFrom && dropElementList) return true;

      // *************  COMENTARIOS  *************
      if (dragCommentFrom && dropProductComment) return true;
      if (dragCommentFrom && dropElementGroupProduct) return true;
      if (dragCommentFrom && dropElementGroupsList) return true;
      if (dragCommentFrom && dropElementList) return true;
      if (dragCommentFrom && dropPlanogramComment) return true;
      if (dragCommentFrom && dropModuleComment) return true;
      if (dragCommentFrom && dropModuleBaseComment) return true;
      if (dragCommentFrom && dropSupportComment) return true;

      // ************* SOPORTES *************
      if (dragSupportList && dropSupportList) return true;
      if (dragBaldasFrom && dropSupportList) return true;
      if (dragVerticalSeparatorFrom && dropSupportList) return true;

      // ************* MODULOS *************
      if (dragModulosFrom && dropRackList) return true;
    } else {
      if (dragProductoFrom && dropElementGroupProduct) return drop.id === this.currentHoverDropListId;
      if (dragProductoFrom && dropElementGroupsList) return drop.id === this.currentHoverDropListId;
      if (dragProductoFrom && dropElementList) return drop.id === this.currentHoverDropListId;
      if (dragGroupList && dropElementGroupsList) return drop.id === this.currentHoverDropListId;
      if (dragGroupList && dropElementGroupProduct) return drop.id === this.currentHoverDropListId;
      if (dragElementList && dropElementList) return drop.id === this.currentHoverDropListId;
      if (dragElementList && dropElementGroupProduct)
        return drop.id === this.currentHoverDropListId && drag.data.separador === null;
      if (dragElementList && dropElementGroupsList)
        return drop.id === this.currentHoverDropListId && drag.data.separador === null;
      if (dragGroupList && dropElementList) return drop.id === this.currentHoverDropListId;

      // ************* PERMISOS SEPARADOR HORIZONTAL *************
      if (dragHorizontalSeparatorFrom && dropElementList) return drop.id === this.currentHoverDropListId;

      // *************  COMENTARIOS  *************
      if (dragCommentFrom && dropProductComment) return drop.id === this.currentHoverDropListId;
      if (dragCommentFrom && dropElementGroupProduct) return drop.id === this.currentHoverDropListId;
      if (dragCommentFrom && dropElementGroupsList) return drop.id === this.currentHoverDropListId;
      if (dragCommentFrom && dropElementList) return drop.id === this.currentHoverDropListId;
      if (dragCommentFrom && dropPlanogramComment) return drop.id === this.currentHoverDropListId;
      if (dragCommentFrom && dropModuleComment) return drop.id === this.currentHoverDropListId;
      if (dragCommentFrom && dropModuleBaseComment) return drop.id === this.currentHoverDropListId;
      if (dragCommentFrom && dropSupportComment) return drop.id === this.currentHoverDropListId;

      // ************* SOPORTES *************
      if (dragSupportList && dropSupportList) return true;
      if (dragBaldasFrom && dropSupportList) return true;
      if (dragVerticalSeparatorFrom && dropSupportList) return true;

      // ************* MODULOS *************
      if (dragModulosFrom && dropRackList) return true;
    }
    return false;
  }

  // changeWidthElements(start: boolean) {
  //   const items = this.document.getElementsByClassName('drop-container-elements__items');

  //   const frameZones = Array.from(items);
  //   frameZones.forEach((el) => {
  //     //(el as HTMLElement).style.width = allWidth ? '100%' : 'auto';
  //     (el as HTMLElement).style.padding = start ? '0 10px' : '';
  //   });
  // }

  // changeHeightElements(start: boolean) {
  //   const items = this.document.getElementsByClassName('drop-container-isla-elements__items');
  //   const frameElements = Array.from(items);
  //   // eslint-disable-next-line complexity
  //   frameElements.forEach((el) => {
  //     // console.log('changeHeightElements');
  //     // (el as HTMLElement).style.height = start ? '100%' : '';
  //     (el as HTMLElement).style.padding = start ? '10px 0px' : '';
  //   });
  // }

  // eslint-disable-next-line complexity
  sortPredicate = (index: number, drag: CdkDrag, drop: CdkDropList): boolean => {
    if (drop.id.startsWith('support-list')) {
      const esPalette = drop.data.filter((f: Agujeros) => f.esBase === true).length > 0;
      if (esPalette) {
        if (drag.dropContainer.id === 'baldasFrom' || drag.dropContainer.id !== drop.id) {
          return index !== drop.data.length ? true : false;
        }
        return index !== drop.data.length - 1 ? true : false;
      }
    }
    return true;
  };
}
