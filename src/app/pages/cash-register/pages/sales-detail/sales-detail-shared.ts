import { Directive } from '@angular/core';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MTranslateService } from '@mercadona/core/translate';

/**
 * SalesDetailDirective
 */
@Directive()
export class SalesDetailSharedDirective {
  idOutput: number = 1;
  idCenter: number = 2;
  idAllOutput: number = -1;

  monthNames: string[] = [];

  constructor(protected translateService: MTranslateService, protected mSnackbarService: MSnackbarService) {
    this.monthNames = [
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre'
    ];
  }

  getDateDescription(date: Date, shortFormat: boolean = false) {
    const monthName: string = this.monthNames[date.getMonth()];
    return (shortFormat ? monthName.substring(0, 3) : monthName) + ' ' + date.getFullYear().toString();
  }

  getStringDateDescription(dateISO: string, shortFormat: boolean = false) {
    return this.getDateDescription(new Date(dateISO), shortFormat);
  }

  protected showMessage(messageType: string, messageText: string) {
    const options: MSnackbarConfig = {
      message: messageText,
      action: 'Cerrar',
      duration: 4000
    };
    this.mSnackbarService.create(options);
  }
}
