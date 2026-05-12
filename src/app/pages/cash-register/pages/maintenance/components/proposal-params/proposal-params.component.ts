/* eslint-disable complexity */
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MTranslateService } from '@mercadona/core/translate';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MDialogService } from '@mercadona/components/dialog';
import { addBoldSvg, pencil1Svg } from '@mercadona/icons/svg';
import { MIconService } from '@mercadona/icons';
import { MTableDataSource } from '@mercadona/components/table';
import { MaintenanceService } from 'app/api/services/maintenance/maintenance.service';
import {
  ProposalParamsResponse,
  ProposalNeed,
  ProposalLimit,
  ProposalGrowth
} from 'app/api/models/maintenance.interface';
import { EditProposalModalComponent } from 'app/pages/cash-register/pages/maintenance/modals/edit-proposal-modal/edit-proposal-modal.component';

@Component({
  selector: 'app-proposal-params',
  templateUrl: './proposal-params.component.html',
  styleUrls: ['./proposal-params.component.scss']
})
export class ProposalParamsComponent implements OnInit {
  userName: string | undefined;
  proposalSelectionForm!: FormGroup;
  needs: ProposalNeed[] = [];
  limits: ProposalLimit[] = [];
  growths: ProposalGrowth[] = [];
  needSelectedValue = 0;
  limitSelectedValue: number;
  dataSource: MTableDataSource<ProposalGrowth>;
  displayedColumns: string[] = ['growth', 'result'];
  selectedNeed: number = 0;
  selectedLimit: number = -1;

  constructor(
    private formBuilder: FormBuilder,
    private authTokenService: MAuthTokenService,
    private translateService: MTranslateService,
    private maintenanceService: MaintenanceService,
    private dialogService: MDialogService,
    private snackbarService: MSnackbarService,
    private iconService: MIconService
  ) {
    iconService.registerIcon(addBoldSvg, pencil1Svg);
  }

  ngOnInit() {
    this.getUserName();
    this.getProposalParams(0, null);
    //this.getProposalParamsMocky();
    this.createProposalSelectionForm();
    this.proposalSelectionForm.get('need')?.setValue(0);

    this.proposalSelectionForm.get('need')?.valueChanges.subscribe((selectedValue) => {
      this.selectedLimit = -1;
      this.selectedNeed = selectedValue;
      this.getProposalParams(this.selectedNeed, null);
    });

    this.proposalSelectionForm.get('limit')?.valueChanges.subscribe((selectedValue) => {
      this.selectedLimit = selectedValue;
      this.getProposalParams(this.selectedNeed, this.selectedLimit);
    });
  }

  getUserName() {
    this.authTokenService.user$.subscribe((res) => {
      const userName = res?.username || '';
      const index = userName.indexOf('\\');
      if (index !== -1) {
        this.userName = userName.substring(index + 1);
      } else {
        this.userName = userName;
      }
    });
  }

  createProposalSelectionForm(): void {
    this.proposalSelectionForm = this.formBuilder.group({
      need: [{ value: '' }],
      limit: [{ value: '' }]
    });
  }

  getProposalParamsMocky() {
    this.maintenanceService.getProposalParamsMocky().subscribe((response: ProposalParamsResponse) => {
      this.needs = response.datos.datosNecesidades;
      this.limits = response.datos.datosTramosNecesidad;
      this.growths = response.datos.datosCrecimientosVentas;
      this.growths.forEach((growth, idx) => {
        growth.id = idx;
      });
      this.dataSource = new MTableDataSource(response.datos.datosCrecimientosVentas);
      this.setInitialLimitValue();
    });
  }

  getProposalParams(need: number, limit: number | null) {
    const requestParams = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        numNecesidad: need,
        numLimiteTramo: limit
      }
    };
    this.maintenanceService.getProposalParams(requestParams).subscribe(
      (response: ProposalParamsResponse) => {
        this.needs = response.datos.datosNecesidades;
        this.limits = response.datos.datosTramosNecesidad;
        this.growths = response.datos.datosCrecimientosVentas;
        if (this.growths.length !== 0) {
          this.growths.forEach((growth, idx) => {
            growth.id = idx;
          });
          this.dataSource = new MTableDataSource(response.datos.datosCrecimientosVentas);
        }
        if (this.selectedLimit === -1) {
          this.setInitialLimitValue();
        }
      },
      (err) => {
        this.showMessage(`Error ${err.status}. ${err.statusText}`);
      }
    );
  }

  setInitialLimitValue() {
    if (this.limits.length !== 0) {
      const initLimitValue = this.limits[0].numLimiteTramo;
      this.selectedLimit = initLimitValue;
      this.proposalSelectionForm.controls.limit.setValue(initLimitValue);
    }
  }

  onOpenEditProposalModal(modalType: string) {
    const needSelected = this.proposalSelectionForm.get('need')?.value;
    const limitSelected = this.proposalSelectionForm.get('limit')?.value;
    const growths = this.growths;
    const needs = this.needs;
    const datos = {
      needSelected,
      limitSelected,
      modalType,
      growths,
      needs
    };
    const modalConfig = { data: datos };
    setTimeout(() => {
      const dialogRef = this.dialogService.open(EditProposalModalComponent, modalConfig);
      dialogRef.afterClosed().subscribe((response) => {
        if (response === undefined) {
          this.getProposalParams(this.selectedNeed, this.selectedLimit);
        } else {
          if (response.hasSaved === 1) {
            this.getProposalParams(response.needValue, response.limitValue);
            this.proposalSelectionForm.get('need')?.setValue(response.needValue);
            this.proposalSelectionForm.get('limit')?.setValue(response.limitValue);
          } else if (response.hasSaved === 3) {
            this.getProposalParams(this.selectedNeed, this.selectedLimit);
          } else {
            if (this.limits.length > 1 && this.limits[0].numLimiteTramo !== response.limitValue) {
              this.proposalSelectionForm.get('need')?.setValue(response.needValue);
              this.proposalSelectionForm.get('limit')?.setValue(this.limits[0].numLimiteTramo);
            } else if (this.limits.length > 1 && this.limits[0].numLimiteTramo === response.limitValue) {
              this.proposalSelectionForm.get('need')?.setValue(response.needValue);
              this.proposalSelectionForm.get('limit')?.setValue(this.limits[1].numLimiteTramo);
            } else {
              this.proposalSelectionForm.get('need')?.setValue(0);
              this.proposalSelectionForm.get('limit')?.setValue(-1);
            }
          }
        }
      });
    }, 300);
  }

  showMessage(messageText: string) {
    const options: MSnackbarConfig = {
      message: messageText,
      action: 'Cerrar'
    };
    this.snackbarService.create(options);
  }
}
