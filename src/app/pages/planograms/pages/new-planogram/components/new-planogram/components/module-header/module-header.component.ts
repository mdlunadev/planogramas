import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MIconService } from '@mercadona/icons';
import { binSvg, commonFileDouble2Svg } from '@mercadona/icons/svg';
import { PublicationStatusEnum, PublicationStatusType, RackTypeEnum } from '@pages/planograms/model';
import { Comentario, Modulo } from 'app/api/models';

@Component({
  selector: 'app-module-header',
  templateUrl: './module-header.component.html',
  styleUrls: ['./module-header.component.scss']
})
export class ModuleHeaderComponent {
  @Input() publicationStatus: PublicationStatusType;
  @Input() modulo: Modulo;
  @Input() idxModulo: number;
  @Output() deleteModulo = new EventEmitter();
  @Output() doubleModulo = new EventEmitter();
  @Output() color = new EventEmitter();
  @Input() isEditMode = true;
  publicationStatusList = PublicationStatusEnum;
  rackTypeEnum = RackTypeEnum;
  publicationStatusEnum = PublicationStatusEnum;

  constructor(mIconService: MIconService) {
    mIconService.registerIcon(binSvg, commonFileDouble2Svg);
  }

  dropModuleComment = (event: CdkDragDrop<Comentario[]>) => {
    if (event.previousContainer.id === 'commentFrom') {
      this.modulo.comentarios = [
        { codigo: new Date().getTime(), comentario: event.previousContainer.data[0].comentario }
      ];
    } else {
      this.modulo.comentarios = [];
    }
  };
}
