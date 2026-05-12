import { Component, Inject } from '@angular/core';
import { M_DIALOG_REF, M_DIALOG_DATA, MDialogRef } from '@mercadona/components/dialog';
import { MIconService } from '@mercadona/icons';
import { removeBoldSvg, addBoldSvg, arrowDown1BoldSvg, arrowUp1BoldSvg } from '@mercadona/icons/svg';
import { NeedOptimalUse, NeedOptimalUseModalSummary } from 'app/api/models/need-data.interface';

@Component({
  selector: 'app-optimal-use-modal',
  templateUrl: './optimal-use-modal.component.html',
  styleUrls: ['./optimal-use-modal.component.scss']
})
export class OptimalUseModalComponent {
  modalTitle: string = '';
  needDate: string = '';
  optimalUseNeeds: NeedOptimalUse[];
  positiveNeedsData: NeedOptimalUse[] = [];
  negativeNeedsData: NeedOptimalUse[] = [];
  positiveNeedsNumber: number;
  negativeNeedsNumber: number;

  constructor(
    @Inject(M_DIALOG_REF) public ref: MDialogRef<OptimalUseModalComponent>,
    @Inject(M_DIALOG_DATA) public data: NeedOptimalUseModalSummary,
    private iconService: MIconService
  ) {
    iconService.registerIcon(removeBoldSvg, addBoldSvg, arrowDown1BoldSvg, arrowUp1BoldSvg);
    this.setOptimalUseData();
  }

  setOptimalUseData() {
    this.positiveNeedsData = [];
    this.negativeNeedsData = [];
    if (this.data.selectedNeed.codigoSalida === -1) {
      this.modalTitle = 'Detalle Uso Óptimo';
    } else {
      this.modalTitle = `Detalle Uso Óptimo Salida ${this.data.selectedNeed.codigoSalida}`;
    }
    this.needDate = this.parseDate(this.data.selectedNeed.fechaNecesidad);
    this.optimalUseNeeds = this.data.optimalUse;
    if (this.optimalUseNeeds.length !== 0) {
      this.optimalUseNeeds.forEach((element: NeedOptimalUse) => {
        if (element.codigoTipoNecesidad === 0) {
          this.positiveNeedsData.push(element);
        } else {
          this.negativeNeedsData.push(element);
        }
      });
      this.positiveNeedsNumber = this.positiveNeedsData.length;
      this.negativeNeedsNumber = this.negativeNeedsData.length;
    }
  }

  parseDate(stringDate: string): string {
    const dateParts = stringDate.split('-');
    const parsedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
    return parsedDate;
  }
}
