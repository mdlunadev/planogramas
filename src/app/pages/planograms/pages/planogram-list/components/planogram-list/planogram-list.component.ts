import { Component, OnDestroy, OnInit, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import {
  MDialogAlertData,
  MDialogCardComponent,
  MDialogConfirmData,
  MDialogService
} from '@mercadona/components/dialog';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MIconService } from '@mercadona/icons';
import { addBoldSvg, removeBoldSvg } from '@mercadona/icons/svg';
import { FAMILIES_PICTOGRAM } from '@pages/planograms/config/pictograms-families';
import { PlanogramCreateStateEnum } from '@pages/planograms/config/planogrma-create-state';
import { PlanogramActionMenuEnum, PlanogramActionMenuType, PLANOGRAM_ACTION_MENU } from '@pages/planograms/model';
import { PublicationStatusEnum, PublicationStatusType } from '@pages/planograms/model/publication-status';
import { ShowStructure } from '@pages/planograms/model/show-structure';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import {
  FamiliasSummary,
  FamiliesCheckAnchorBase,
  FamiliesCheckAnchorDatosResponse,
  FamiliesCheckAnchorRequest,
  Planograma,
  PlanogramsSummary,
  PlanogramsSummaryItem
} from 'app/api/models';
import { FamiliesApiService } from 'app/api/services/families/families-api.service';
import { RouterMenu } from 'app/core/config/router';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';
import { Observable, Subscription } from 'rxjs';
import { filter, map, mergeMap, tap } from 'rxjs/operators';

@Component({
  selector: 'app-planogram-list',
  templateUrl: './planogram-list.component.html',
  styleUrls: ['./planogram-list.component.scss']
})
export class PlanogramListComponent implements OnInit, OnDestroy {
  showStructureList = ShowStructure;
  showStructure = ShowStructure.SHELVING;
  datasource: PlanogramsSummary[] = [];
  modulesLits: { id: number; name: string }[] = [];
  private publicationStatus: PublicationStatusType;
  private structurs: number[] = [];
  private modulos: number[] = [];
  codPlanograma: number;
  familiesSelected: FamiliasSummary[] = [];
  private subs = new Subscription();
  role$ = this.authenticationService.role$;

  familiesSelectedAnchor: FamiliesCheckAnchorBase[] = [];
  familias: FamiliesCheckAnchorRequest;

  constructor(
    mIconService: MIconService,
    private planogramService: PlanogramService,
    private dialogService: MDialogService,
    private mSnackbarService: MSnackbarService,
    private newPlanogramService: NewPlanogramService,
    private router: Router,
    private authenticationService: AuthenticationService,
    private familiesApiService: FamiliesApiService
  ) {
    mIconService.registerIcon(removeBoldSvg, addBoldSvg);
  }

  ngOnInit(): void {
    // clean planogram copy
    this.getPlanogramContext();
    this.newPlanogramService.setPlanogramCopy(null);
    this.planogramService.showStruture$.subscribe((structure) => (this.showStructure = structure));
    this.getModulos$();
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    this.datasource = [];
  }

  private getPlanogramContext() {
    this.subs.add(
      this.planogramService.publicationStatus$
        .pipe(tap((publicationStatus) => (this.publicationStatus = publicationStatus)))
        .subscribe(() => {
          this.getPlanogramsList();
        })
    );
    this.subs.add(
      this.planogramService.familiesSelected$
        .pipe(tap((families) => (this.familiesSelected = families)))
        .subscribe(() => {
          this.getPlanogramsList();
        })
    );

    this.subs.add(this.planogramService.structurs$.pipe(tap((structurs) => (this.structurs = structurs))).subscribe());
  }

  private getModulos$ = () => {
    this.subs.add(
      this.planogramService.racks$.pipe(tap((modulos) => (this.modulos = modulos))).subscribe((modules) => {
        this.modulos = modules;
        this.datasource = this.filterDatasourceByModules();
      })
    );
  };

  // eslint-disable-next-line complexity
  private getPlanogramsList = (): void => {
    if (this.publicationStatus !== null && this.familiesSelected.length) {
      this.planogramService
        .getPlanogramsSummary(this.publicationStatus, this.familiesSelected)
        .pipe(
          map((m) =>
            m.map((ps) => ({ ...ps, planogramas: this.includeFamiliesMap(ps.planogramas, this.structurs.length > 1) }))
          )
        )
        .subscribe((planogramsSummary: PlanogramsSummary[]) => {
          this.datasource = planogramsSummary;
          this.planogramService.setDataSource(planogramsSummary);
          this.modulesLits = this.buildModulesList(planogramsSummary);
          this.builModuleSelected();
          this.datasource = this.filterDatasourceByModules();
        });
    } else {
      this.datasource = [];
      this.planogramService.setDataSource(this.datasource);
    }
  };

  includeFamiliesMap = (planogramas: PlanogramsSummaryItem[], filterMultiStructure: boolean): PlanogramsSummaryItem[] =>
    planogramas.map((p) => ({
      ...p,
      descripcionConcatenada: this.planogramService.formatStructureFamielesName(p.familias, filterMultiStructure),
      familias: p.familias.map((f) => ({
        ...f,
        pictograma: FAMILIES_PICTOGRAM.find((picto) => picto.codigoFamilia === f.codigoFamilia)?.img
      }))
    }));

  private buildModulesList = (datasource: PlanogramsSummary[]) =>
    this.planogramService.getDataSource().length
      ? (this.modulesLits = datasource
          .filter((a, i) => datasource.findIndex((s) => a.numeroModulos === s.numeroModulos) === i)
          .map((item) => ({ id: item.numeroModulos, name: `${item.numeroModulos} módulos` }))
          .sort((a, b) => (a.id > b.id ? 1 : -1)))
      : [];

  private builModuleSelected = () => {
    if (this.modulos.length < 1) {
      this.modulos = this.modulesLits.map((item) => item.id);
    }
  };

  private filterDatasourceByModules = () => {
    const datasourceToFilter = this.planogramService.getDataSource();
    if (!this.checkSelctedModulesIsInModuleList()) {
      this.modulos = [];
    }
    return datasourceToFilter.filter((item) => this.modulos.includes(item.numeroModulos));
  };

  private checkSelctedModulesIsInModuleList = () =>
    this.modulesLits.filter((item) => this.modulos.includes(item.id)).length ? true : false;

  // eslint-disable-next-line complexity
  openDialagoAction($event: { action: PlanogramActionMenuType; planogram: PlanogramsSummaryItem }) {
    switch ($event.action) {
      case PlanogramActionMenuEnum.EDIT:
        this.editPlanogram($event.planogram);
        break;
      case PlanogramActionMenuEnum.DOUBLE:
        this.doublePlanogram($event.planogram);
        break;
      case PlanogramActionMenuEnum.PUBLISH:
      case PlanogramActionMenuEnum.UNPUBLISH:
      case PlanogramActionMenuEnum.RESTORE:
        this.publishUnpublishRestorePlanogram($event.planogram, $event.action);
        break;
      case PlanogramActionMenuEnum.DELETE:
        this.dialagoConfirmDelete($event.planogram);
        break;
    }
  }
  doublePlanogram(planogram: PlanogramsSummaryItem) {
    // eslint-disable-next-line @typescript-eslint/no-shadow
    this.checkFamiliesAnchor(planogram).subscribe((checkFamiliesAnchorResponse) => {
      if (checkFamiliesAnchorResponse.anclaDistinta) {
        this.dialagoAlertDistinctAnchor();
      } else if (!checkFamiliesAnchorResponse.anclaCalculada) {
        this.dialagoAlertCalculatingAnchor();
      } else {
        this.planogramService.getPlanogramById(planogram.codigo).subscribe((rs: Planograma) => {
          const planogramClean = this.planogramService.cleanCodePlanogram(rs);
          planogramClean.action = PlanogramCreateStateEnum.DOUBLE;
          planogramClean.estado = PublicationStatusEnum.DRAFT;
          this.planogramService.setPalongramSelected(planogramClean);
          this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS_CREATE]);
        });
      }
    });
  }

  publishUnpublishRestorePlanogram(planogram: PlanogramsSummaryItem, action: PlanogramActionMenuType) {
    const formatStructureFamielesName = this.planogramService.formatStructureFamielesModalName(planogram.familias);
    const dialogConfirmDialogData: MDialogConfirmData = this.handledEditDobleConfirmDialogo(action, planogram);
    this.dialogService
      .openConfirm(dialogConfirmDialogData)
      .afterClosed()
      // eslint-disable-next-line complexity
      .subscribe((response) => {
        if (response) {
          let publishOserver = this.planogramService.publishPlanogramById(planogram.codigo);
          if (action === PlanogramActionMenuEnum.UNPUBLISH) {
            publishOserver = this.planogramService.unpublishPlanogramById(planogram.codigo);
          } else if (action === PlanogramActionMenuEnum.RESTORE) {
            publishOserver = this.planogramService.restorePlanogramById(planogram.codigo);
          }
          publishOserver.subscribe(() => {
            const options: MSnackbarConfig = {
              message: `Cambios del planograma de ${planogram.numeroModulos} ${
                planogram.numeroModulos > 1 ? 'módulos' : 'módulo'
              } de ${formatStructureFamielesName}  ${this.handledActionOkName(action)} correctamente`,
              action: 'Cerrar',
              duration: 6000
            };
            this.mSnackbarService.create(options);
            this.getPlanogramsList();
          });
        }
      });
  }

  // eslint-disable-next-line complexity
  handledEditDobleConfirmDialogo = (
    action: PlanogramActionMenuType,
    planogram: PlanogramsSummaryItem
  ): MDialogConfirmData => {
    const formatStructureFamielesName = this.planogramService.formatStructureFamielesModalName(planogram.familias);
    let message = `¿Está seguro de que desea ${this.handledActionName(
      action
    ).toLowerCase()} los cambios (que la tienda pueda ver), del planograma de ${planogram.numeroModulos}  ${
      planogram.numeroModulos > 1 ? 'módulos' : 'módulo'
    } de ${formatStructureFamielesName} de la geografía seleccionada?`;
    if (action === PlanogramActionMenuEnum.RESTORE) {
      message = `¿Está seguro de que desea recuperar la versión publicada (la que ven las tiendas), del planograma de ${
        planogram.numeroModulos
      }  ${
        planogram.numeroModulos > 1 ? 'módulos' : 'módulo'
      } de ${formatStructureFamielesName} de la geografía seleccionada, y descartar los cambios?`;
    }
    return {
      message,
      infoLabel: `${this.handledActionName(action)}`,
      confirmButtonLabel: `${this.handledActionName(action)}`,
      cancelButtonLabel: `Cancelar`,
      state: 'default'
    };
  };

  editPlanogram(planogram: PlanogramsSummaryItem) {
    // eslint-disable-next-line @typescript-eslint/no-shadow
    this.checkFamiliesAnchor(planogram)
      .pipe(
        tap((checkFamiliesAnchorResponse) => {
          if (checkFamiliesAnchorResponse.anclaDistinta) {
            this.dialagoAlertDistinctAnchor();
          } else if (!checkFamiliesAnchorResponse.anclaCalculada) {
            this.dialagoAlertCalculatingAnchor();
          }
        }),
        filter((checkFamiliesAnchorResponse) =>
          !checkFamiliesAnchorResponse.anclaDistinta && checkFamiliesAnchorResponse.anclaCalculada ? true : false
        ),
        mergeMap(() => this.planogramService.getPlanogramById(planogram.codigo)),
        tap((planograma: Planograma) => {
          planograma.action = PlanogramCreateStateEnum.EDIT;
          this.planogramService.setPalongramSelected(planograma);
        })
      )
      .subscribe(() => {
        this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS_CREATE]);
      });
  }

  handledActionName = (action: PlanogramActionMenuType): string =>
    PLANOGRAM_ACTION_MENU.filter((f) => f.codigo === action)[0].nombre;

  handledActionOkName = (action: PlanogramActionMenuType): string =>
    PLANOGRAM_ACTION_MENU.filter((f) => f.codigo === action)[0].accionOk;

  dialagoConfirmDelete(planogram: PlanogramsSummaryItem) {
    const formatStructureFamielesName = this.planogramService.formatStructureFamielesModalName(planogram.familias);
    const dialogConfirmDialogData: MDialogConfirmData = {
      message: `¿Está seguro que desea eliminar el planograma de ${planogram.numeroModulos} ${
        planogram.numeroModulos > 1 ? 'módulos' : 'módulo'
      } de ${formatStructureFamielesName} de la geografía seleccionada?`,
      infoLabel: `Confirmación`,
      confirmButtonLabel: 'Eliminar',
      cancelButtonLabel: 'Cancelar',
      state: 'destructive'
    };

    this.dialogService
      .openConfirm(dialogConfirmDialogData)
      .afterClosed()
      .subscribe((response) => {
        if (response) {
          this.planogramService.deletePlanogramById(planogram.codigo).subscribe(() => {
            this.getPlanogramsList();
            const options: MSnackbarConfig = {
              message: `Planograma de ${planogram.numeroModulos} ${
                planogram.numeroModulos > 1 ? 'módulos' : 'módulo'
              } de ${formatStructureFamielesName} eliminado correctamente`,
              action: 'Cerrar',
              duration: 6000
            };
            this.mSnackbarService.create(options);
          });
        }
      });
  }

  openDialogVersiones(planogram: PlanogramsSummaryItem, template: TemplateRef<MDialogCardComponent>) {
    this.codPlanograma = planogram.codigo;
    this.familiesSelected = planogram.familias;
    const ref = this.dialogService.open(template, {
      width: '80%',
      maxWidth: 1100,
      minHeight: '80%',
      maxHeight: '80%'
    });
    ref.afterClosed().subscribe(() => {});
  }

  checkFamiliesAnchor = (planogram: PlanogramsSummaryItem): Observable<FamiliesCheckAnchorDatosResponse> => {
    this.familiesSelectedAnchor = [];
    planogram.familias.forEach((value, index) => {
      this.familiesSelectedAnchor[index] = {
        codigoFamilia: value.codigoFamilia,
        codigoEstructura: value.estructura.codigoEstructura,
        versionFamilia: value.versionFamilia,
        esFamiliaBorrada: value.esFamiliaBorrada,
        esFamiliaMMFF: value.esFamiliaMMFF
      };
    });
    this.familias = { familias: this.familiesSelectedAnchor };

    return this.familiesApiService.checkFamiliesAnchor(this.familias);
  };

  dialagoAlertDistinctAnchor() {
    const dialogAlertData: MDialogAlertData = {
      message: `El Planograma tiene familias con diferentes anclas. Unifica el ancla para poder calcular las UTD.`,
      infoLabel: `Información`,
      buttonLabel: 'Cerrar'
    };
    this.dialogService.openAlert(dialogAlertData);
  }

  dialagoAlertCalculatingAnchor() {
    const dialogAlertData: MDialogAlertData = {
      message: `Se están calculando las UTD de las familias del Planograma. Intenténtelo de nuevo en unos instantes.`,
      infoLabel: `Información`,
      buttonLabel: 'Cerrar'
    };
    this.dialogService.openAlert(dialogAlertData);
  }
}
