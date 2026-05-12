import { Component, EventEmitter, Input, Output, TemplateRef } from '@angular/core';
import { MDialogConfirmData, MDialogService } from '@mercadona/components/dialog';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MIconService, MIconType } from '@mercadona/icons';
import {
  arrowLeft1Svg,
  arrowRight1Svg,
  binSvg,
  checkCircle1Svg,
  commonFileTextSvg,
  floppyDiskSvg,
  messagesBubbleSvg,
  moveBackSvg,
  officeFilePdf1Svg,
  removeBoldSvg
} from '@mercadona/icons/svg';
import { PublicationStatusEnum, PublicationStatusType } from '@pages/planograms/model';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { Planograma, SavePlanogramRequest } from 'app/api/models';
import { UtilsService } from 'app/core/service/utils/utils.service';

export interface MenuItemBase {
  text: string;
  selected: boolean;
  disabled: boolean;
  icon?: MIconType;
  eventClick: string;
}
@Component({
  selector: 'app-new-planogram-menu',
  templateUrl: './new-planogram-menu.component.html',
  styleUrls: ['./new-planogram-menu.component.scss']
})
export class NewPlanogramMenuComponent {
  @Output() planogramSave = new EventEmitter<Planograma>();
  @Output() goToList = new EventEmitter<void>();
  @Input() planogramSelected: Planograma;
  @Input() disabledSave: boolean;
  publicationStatusEnum = PublicationStatusEnum;

  get hasDisabledSave() {
    return this.disabledSave;
  }
  constructor(
    mIconService: MIconService,
    private dialogService: MDialogService,
    private utilsService: UtilsService,
    private mSnackbarService: MSnackbarService,
    private planogramService: PlanogramService,
    private newPlanogramService: NewPlanogramService
  ) {
    mIconService.registerIcon(
      arrowLeft1Svg,
      moveBackSvg,
      commonFileTextSvg,
      checkCircle1Svg,
      arrowRight1Svg,
      floppyDiskSvg,
      binSvg,
      officeFilePdf1Svg,
      messagesBubbleSvg,
      removeBoldSvg
    );
  }

  trackByFn = (index: number, item: MenuItemBase) => item.text;

  undo = () => {
    alert('DESHACER');
  };
  redo = () => {
    alert('REHACER');
  };

  save(exit = false) {
    if (this.planogramSelected) {
      const body: SavePlanogramRequest = this.newPlanogramService.savePlanogramMap(
        this.utilsService.destructuringAndCopy(this.planogramSelected)
      );
      this.planogramService.savePlanogram(body).subscribe((planogramResponse) => {
        this.planogramService.getPlanogramById(planogramResponse.datos.codigo).subscribe((planogram) => {
          this.planogramSelected = {
            ...planogram,
            estado: planogram.estado as PublicationStatusType
          };
          this.planogramService.setPalongramSelected(planogram);
          this.planogramService.setPlanogramIsEdit(false);
          this.planogramSave.emit(planogram);
          const formatStructureFamielesName = this.planogramService.formatStructureFamielesName(
            this.planogramSelected.familias
          );
          const numberOfModules = this.newPlanogramService.calculateNumberOfModules(planogram.modulos);
          this.mSnackbarService.create({
            message: `Planograma de ${numberOfModules} ${
              numberOfModules > 1 ? 'módulos' : 'módulo'
            } de ${formatStructureFamielesName} guardado correctamente`,

            action: 'Cerrar',
            duration: 6000
          });
          if (exit) {
            this.goToList.emit();
          }
        });
      });
    }
  }

  deleteConfirm() {
    const formatStructureFamielesName = this.planogramService.formatStructureFamielesName(
      this.planogramSelected.familias
    );
    const dialogConfirmDialogData: MDialogConfirmData = {
      message: `¿Está seguro que desea eliminar el planograma de ${this.planogramSelected.numeroModulos}  ${
        this.planogramSelected.numeroModulos > 1 ? 'módulos' : 'módulo'
      } de ${formatStructureFamielesName} de la geografía seleccionada?`,
      infoLabel: `Eliminar`,
      confirmButtonLabel: `Eliminar`,
      cancelButtonLabel: `Cancelar`,
      state: 'destructive'
    };

    this.dialogService
      .openConfirm(dialogConfirmDialogData)
      .afterClosed()
      .subscribe((response) => {
        if (response) {
          this.deletePlanogram();
        }
      });
  }

  publishConfirm() {
    const formatStructureFamielesName = this.planogramService.formatStructureFamielesName(
      this.planogramSelected.familias
    );
    const dialogConfirmDialogData: MDialogConfirmData = {
      message: `¿Está seguro de que desea publicar los cambios (que la tienda pueda ver), del planograma de ${this.newPlanogramService.calculateNumberOfModules(
        this.planogramSelected.modulos
      )} módulos de ${formatStructureFamielesName} de la geografía seleccionada?`,
      infoLabel: `Publicar`,
      confirmButtonLabel: `Publicar`,
      cancelButtonLabel: `Cancelar`,
      state: 'default'
    };
    this.dialogService
      .openConfirm(dialogConfirmDialogData)
      .afterClosed()
      .subscribe((response) => {
        if (response) {
          this.publishPlanogram();
        }
      });
  }

  // eslint-disable-next-line complexity
  publishPlanogram = () => {
    if (this.planogramSelected?.codigo) {
      this.planogramService.publishPlanogramById(this.planogramSelected.codigo).subscribe(() => {
        const formatStructureFamielesName = this.planogramService.formatStructureFamielesName(
          this.planogramSelected.familias
        );
        this.planogramSelected.estado = PublicationStatusEnum.PUBLISHED;
        this.planogramService.setPalongramSelected(this.planogramSelected);
        this.planogramSave.emit(this.planogramSelected);

        const options: MSnackbarConfig = {
          message: `Cambios del planograma de ${this.planogramSelected.numeroModulos} ${
            this.planogramSelected.numeroModulos > 1 ? 'módulos' : 'módulo'
          } de ${formatStructureFamielesName}  publicados correctamente`,
          action: 'Cerrar',
          duration: 6000
        };
        this.mSnackbarService.create(options);
      });
    }
  };

  deletePlanogram = () => {
    if (this.planogramSelected?.codigo) {
      this.planogramService.deletePlanogramById(this.planogramSelected.codigo).subscribe(() => {
        const formatStructureFamielesName = this.planogramService.formatStructureFamielesName(
          this.planogramSelected.familias
        );
        this.mSnackbarService.create({
          message: `Planograma de ${this.planogramSelected.numeroModulos}  ${
            this.planogramSelected.numeroModulos > 1 ? 'módulos' : 'módulo'
          } de ${formatStructureFamielesName} eliminado correctamente`,
          action: 'Cerrar',
          duration: 6000
        });
        this.goToList.emit();
      });
    }
  };

  goToPlanogramList = (template: TemplateRef<unknown>) => {
    if (this.disabledSave) {
      this.goToList.emit();
    } else {
      this.confirmSaveAndExit(template);
    }
  };

  confirmSaveAndExit(template: TemplateRef<unknown>) {
    this.dialogService
      .open(template)
      .afterClosed()
      .subscribe((response) => {
        if (response === 'save') {
          this.save(true);
        }
        if (response === 'exit') {
          this.goToList.emit();
        }
      });
  }
}
