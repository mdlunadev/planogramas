import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Agujeros, Comentario } from 'app/api/models';

@Component({
  selector: 'app-support-header',
  templateUrl: './support-header.component.html',
  styleUrls: ['./support-header.component.scss']
})
export class SupportHeaderComponent {
  @Input() support: Agujeros;
  @Input() isEditMode: boolean;
  @Input() idxModulo: number;
  @Input() idxSupport: number;
  @Output() deleteSupport = new EventEmitter<void>();
  bgColor: string;

  constructor() {}
  dropSupportComment = (event: CdkDragDrop<Comentario[]>) => {
    if (event.previousContainer.id === 'commentFrom') {
      this.support.comentarios = [{ codigo: null, comentario: event.previousContainer.data[0].comentario }];
    } else {
      this.support.comentarios = [];
    }
  };
}
