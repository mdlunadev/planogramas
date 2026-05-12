import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Agujeros, Comentario } from 'app/api/models';

@Component({
  selector: 'app-support-header-isla',
  templateUrl: './support-header-isla.component.html',
  styleUrls: ['./support-header-isla.component.scss']
})
export class SupportHeaderIslaComponent {
  @Input() verticalSeparator: Agujeros;
  @Input() verticalSeparatorLength: number;
  @Input() isEditMode: boolean;
  @Input() idxModulo: number;
  @Input() idxVerticalSeparator: number;
  @Output() deleteSupport = new EventEmitter<void>();
  constructor() {}

  dropSupportComment = (event: CdkDragDrop<Comentario[]>) => {
    if (event.previousContainer.id === 'commentFrom') {
      this.verticalSeparator.comentarios = [{ codigo: null, comentario: event.previousContainer.data[0].comentario }];
    } else {
      this.verticalSeparator.comentarios = [];
    }
  };
}
