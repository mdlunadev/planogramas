/* eslint-disable no-undef */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  CdkDrag,
  CdkDragDrop,
  CdkDragEnd,
  CdkDragEnter,
  CdkDragExit,
  CdkDragMove,
  CdkDragRelease,
  CdkDragStart,
  CdkDropList,
  DragAxis,
  DropListOrientation
} from '@angular/cdk/drag-drop';
import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ContentChild,
  EventEmitter,
  HostListener,
  Inject,
  Input,
  OnDestroy,
  Output,
  TemplateRef,
  ViewChild
} from '@angular/core';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { Agujeros, Comentario, Modulo } from 'app/api/models';
import { Subscription } from 'rxjs';
import { DragDropService } from './drag-drop.service';

interface PreviewConfig {
  active: boolean;
  elementPreview: string;
}

@Component({
  selector: 'app-drag-drop',
  templateUrl: './drag-drop.component.html',
  styleUrls: ['./drag-drop.component.scss']
})
export class DragDropComponent implements AfterViewInit, OnDestroy {
  @Input() id: string;
  @Input() previewConfig: PreviewConfig;
  @Input() lockAxis: DragAxis;

  @Input() orientation: DropListOrientation = 'horizontal';
  @Input() data: any;
  @Input() ghost: boolean = false;
  @Input() name: string = '';
  @Input() auto?: boolean = false;
  @Input() connectedTo: string[] | string;
  @Input() cdkDropListGroupClass: string;
  @Input() cdkDropListClass: string;
  @Input() cdkDragClass: string;
  @Input() cdkDragBoundary: boolean = false;
  @Input() hasIsla: boolean = false;

  @Input() isRack?: boolean;
  @Input() isSupport: boolean = false;
  @Input() cdkDragDisabled: boolean;
  @Input() ghostClass: string;
  @Input() sortingDisabled?: boolean = true;
  @Output() dropEvent: EventEmitter<any> = new EventEmitter();
  @Output() itemSelected: EventEmitter<any> = new EventEmitter();

  @ContentChild(TemplateRef) templateRef: TemplateRef<DragDropComponent>;
  @ViewChild(CdkDropList) dropList?: CdkDropList;

  comentarios: Comentario[] = [];

  private subs = new Subscription();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    public dragDropService: DragDropService,
    private newPlanogramService: NewPlanogramService
  ) {}

  ngOnDestroy(): void {
    this.dragDropService.unregister(this.id);
    this.subs.unsubscribe();
  }

  @HostListener('scroll', ['$event'])
  onWindowScroll($event: any) {
    this.dragDropService.setScrollInfo($event);
  }

  ngAfterViewInit(): void {
    if (this.dropList) {
      this.subs.add(this.dragDropService.register(this.dropList).subscribe());
    }
  }

  sortPredicate(index: number, item: CdkDrag<any>) {
    return false;
  }

  dropped(event: CdkDragDrop<any>) {
    if (event.previousContainer.id === 'horizontalSeparatorFrom' && !event.isPointerOverContainer) {
      return;
    }
    this.dropEvent.emit(event);
  }

  // eslint-disable-next-line complexity
  dragMoved(event: CdkDragMove<any>, index: number) {
    const listIds = event.source.dropContainer.id.split('-');
    const indices = {
      indexModulo: listIds[1] ? Number(listIds[1]) : null,
      indexAgujero: listIds[2] ? Number(listIds[2]) : null,
      indexPosicion: listIds[3] ? Number(listIds[3]) : null,
      indexElemento: listIds[4] ? Number(listIds[4]) : null,
      indexAltura: listIds[5] ? Number(listIds[5]) : null,
      indexGrupoPosicion: listIds[6] ? Number(listIds[6]) : null,
      indexMovido: index,
      esGrupo: listIds[5] ? true : false
    };
    this.newPlanogramService.setIndexElement(indices);
    this.dragDropService.dragMoved(event);
  }

  dragReleased(event: CdkDragRelease) {
    this.dragDropService.dragReleased(event);
  }

  cdkDragEntered($event: CdkDragEnter<any>) {
    // console.log('cdkDragEntered: ', $event);
    // this.dragDropService.changeWidthElements(true);
  }

  cdkDragStarted($event: CdkDragStart<any>) {
    if ($event.source.data) {
      this.itemSelected.emit($event.source.data);
    }
    // console.log('cdkDragStarted: ', $event);
    // this.dragDropService.changeWidthElements(true);
    // this.dragDropService.changeHeightElements(true);
  }

  cdkDragExited($event: CdkDragExit<any>) {
    // console.log('cdkDragExited: ', $event);
  }

  cdkDragEnded($event: CdkDragEnd) {
    // console.log('cdkDragEnded: ', $event);
    // this.dragDropService.changeWidthElements(false);
    // this.dragDropService.changeHeightElements(false);
    /* if (event.source.data) {
      this.itemSelected.emit(event.source.data);
    } */
  }

  // eslint-disable-next-line complexity
  cdkDropListExited(event: CdkDragExit<any>) {
    // console.log('cdkDropListExited', event);
    /* if (event.item.data?.comentarios !== null && event.item.data.comentarios.length) {
      console.log(
        event.container.data.findIndex((f: { comentarios: string | any[] }) => {
          if (f.comentarios?.length) {
            return f.comentarios[0] === event.item.data.comentarios[0];
          }
          return -1;
        })
      );
    } */
  }

  cdkDropListEntered(event: CdkDragEnter<any>) {
    // console.log('cdkDropListEntered', event);
    /* if (event.item.data?.comentarios !== null && event.item.data.comentarios.length) {
      console.log(
        event.container.data.findIndex((f: { comentarios: string | any[] }) => {
          if (f.comentarios?.length) {
            return f.comentarios[0] === event.item.data.comentarios[0];
          }
          return -1;
        })
      );
    } */
  }

  trackByDrag = (index: number, item: DragEvent) => item;

  // eslint-disable-next-line complexity
  handledCdkDragClass = (item: any): string => {
    if (this.isRack) {
      const modulo = item as Modulo;
      return modulo.widthState.class;
    }
    if (this.cdkDragClass === 'drop-container-baldas__items') {
      const agujero = item as Agujeros;
      const arrayClass = [this.cdkDragClass];
      if (agujero.comentarios.length) {
        arrayClass.push(` ${this.cdkDragClass}--w-comment`);
      }
      if (agujero?.esBase) {
        arrayClass.push('base');
      }
      return arrayClass.join(' ');
    }
    return this.cdkDragClass;
  };
}
