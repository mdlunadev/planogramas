import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { MIconService } from '@mercadona/icons';
import { binSvg, informationCircleSvg, alertTriangleSvg, deleteSvg } from '@mercadona/icons/svg';
import { MAlertColor, MAlertShape } from '@mercadona/components/alert';
import { MDialogService } from '@mercadona/components/dialog';
import { InfoMasivoComponent } from 'app/pages/cash-register/pages/new-study/modals/info-masivo/info-masivo.component';
import { DeleteMasivoResponse, PetitionMasiveResponse } from 'app/api/models/calculation.interface';
import { CalculationService } from 'app/api/services/calculation/calculation.service';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MTranslateService } from '@mercadona/core/translate';

@Component({
  selector: 'app-alert-masivo',
  templateUrl: './alert-masivo.component.html',
  styleUrls: ['./alert-masivo.component.scss']
})
export class AlertMasivoComponent {
  @Input()
  peticionResultado: PetitionMasiveResponse;

  @Input()
  userName: string | undefined;

  @Output()
  emitirRefreshMasivePetitionDeleted = new EventEmitter();

  colors: MAlertColor[] = ['alert', 'warning', 'info'];
  color: MAlertColor = 'warning';
  shapes: MAlertShape[] = ['default', 'outline'];
  shape: MAlertShape = 'default';

  alertsVisibility: boolean = true;

  constructor(
    private router: Router,
    iconService: MIconService,
    private dialogService: MDialogService,
    private calculationService: CalculationService,
    private mSnackbarService: MSnackbarService,
    private translateService: MTranslateService
  ) {
    iconService.registerIcon(informationCircleSvg);
    iconService.registerIcon(binSvg);
    iconService.registerIcon(alertTriangleSvg);
    iconService.registerIcon(deleteSvg);
  }
  showMessage(messageText: string) {
    const options: MSnackbarConfig = {
      message: messageText,
      action: 'Cerrar'
    };
    this.mSnackbarService.create(options);
  }

  openInfoMasivoModal() {
    const modalConfig = {
      data: { peticion: this.peticionResultado },
      width: '500px',
      height: 'auto',
      minheight: 600
      //maxHeight: 1003
    };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const ref = this.dialogService.open(InfoMasivoComponent, modalConfig);
  }
  /* --PDTE ver si incluimos mensaje de confirmacion
  openConfirmDeleteMasivo(){
    const modalConfig = {
      data: { peticion : this.peticionResultado },
      width: '100%',
      height: 'auto',
      minWidth: 866,
      maxWidth: 866
      //maxHeight: 1003
    };
      this.dialogService.open(ConfirmMasivoComponent, modalConfig);
  }
  */
  deleteMasivo() {
    const params = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        codigoCentro: -1
      }
    };
    this.calculationService.deleteMasivo(params).subscribe(
      (response: DeleteMasivoResponse) => {
        if (response.datos === true) {
          this.emitirRefreshMasivePetitionDeleted.emit();
          this.showMessage('La peticion masiva se ha borrado correctamente');
          this.alertsVisibility = false;
        }
      },
      // eslint-disable-next-line
      (err) => {
        this.showMessage('No ha sido posible borrar peticiones masivas.');
      }
    );
  }
}
