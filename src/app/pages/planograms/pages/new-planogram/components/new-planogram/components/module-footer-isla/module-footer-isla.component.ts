import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { Component, Input } from '@angular/core';
import { Comentario, Modulo } from 'app/api/models';

@Component({
  selector: 'app-module-footer-isla',
  templateUrl: './module-footer-isla.component.html',
  styleUrls: ['./module-footer-isla.component.scss']
})
export class ModuleFooterIslaComponent {
  @Input() idxModulo: number;
  @Input() modulo: Modulo;
  @Input() isEditMode: boolean;

  dropModuleComment = (event: CdkDragDrop<Comentario[]>) => {
    if (event.previousContainer.id === 'commentFrom') {
      this.modulo.comentariosBase = [{ codigo: new Date().getTime(), comentario: '' }];
    } else {
      this.modulo.comentariosBase = [];
    }
  };
}
