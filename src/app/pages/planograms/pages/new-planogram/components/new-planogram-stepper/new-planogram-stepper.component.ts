import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MDialogAlertData, MDialogConfirmData, MDialogService } from '@mercadona/components/dialog';
import { MIconService } from '@mercadona/icons';
import { removeBoldSvg } from '@mercadona/icons/svg';
import { ConversionPlanogramEnum, ConversionPlanogramType } from '@pages/planograms/config/conversion-planogram-type';
import { PlanogramCreateStateEnum } from '@pages/planograms/config/planogrma-create-state';
import { CreatePlanogram, CreatePlanogramType, GeographyRule } from '@pages/planograms/model';
import { PublicationStatusEnum, PublicationStatusType } from '@pages/planograms/model/publication-status';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { SuitsService } from '@pages/planograms/service/suits.service';
import {
  FamiliasSummary,
  FamiliesCheckAnchorBase,
  FamiliesCheckAnchorDatosResponse,
  FamiliesCheckAnchorRequest,
  Planograma
} from 'app/api/models';
import { FamiliesApiService } from 'app/api/services/families/families-api.service';
import { RouterMenu } from 'app/core/config/router';
import { UtilsService } from 'app/core/service/utils/utils.service';
import { Observable, of, Subscription } from 'rxjs';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-new-planogram-stepper',
  templateUrl: './new-planogram-stepper.component.html',
  styleUrls: ['./new-planogram-stepper.component.scss']
})
export class NewPlanogramStepperComponent implements OnInit, OnDestroy {
  createPlanogram = CreatePlanogram;
  createPlanogramType!: CreatePlanogramType;
  btnDisabled = true;
  selectedIndex = 0;
  planogram: Planograma;
  planogramCopy: Planograma;
  publicationStatus: PublicationStatusType;
  structurs: number[];
  familiesSelected: FamiliasSummary[];
  familiesSelectedAnchor: FamiliesCheckAnchorBase[] = [];
  familias: FamiliesCheckAnchorRequest;
  planogramConversionType: ConversionPlanogramType;
  typeEightStore: boolean;
  geographicRules: GeographyRule[];
  geographicRulesCopy: GeographyRule[];
  geographicRulesSummary: string;
  isEditMode: boolean = false;
  suitIdSelected: number;

  private subs = new Subscription();

  get disabledEdition() {
    return this.planogram ? (this.planogram.estado !== PublicationStatusEnum.DRAFT ? true : false) : false;
  }

  get hasPaletteModules() {
    return this.planogram?.modulos.length ? this.planogram.modulos.some((m) => m.tipo.base !== null) : false;
  }

  // eslint-disable-next-line complexity
  get disabledBtnEdition() {
    return (
      JSON.stringify(this.planogram.familias) === JSON.stringify(this.familiesSelected) &&
      JSON.stringify(this.geographicRulesCopy) === JSON.stringify(this.geographicRules) &&
      this.planogram.esOchoAsterisco === this.typeEightStore &&
      this.planogram.geografia === this.geographicRulesSummary &&
      this.planogramConversionType === (this.planogram.tipo.codigo as ConversionPlanogramType)
    );
  }

  constructor(
    public mIconService: MIconService,
    private newPlanogramService: NewPlanogramService,
    private planogramService: PlanogramService,
    private suitsService: SuitsService,
    private utilsService: UtilsService,
    private router: Router,
    private dialogService: MDialogService,
    private familiesApiService: FamiliesApiService
  ) {
    mIconService.registerIcon(removeBoldSvg);
  }
  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  ngOnInit(): void {
    this.getPlanogramContext();
  }

  private getPlanogramContext() {
    this.subs.add(
      // eslint-disable-next-line complexity
      this.planogramService.palongramSelected$.pipe(first()).subscribe((planogram) => {
        if (planogram) {
          this.planogram = planogram;
          this.planogramCopy = this.utilsService.destructuringAndCopy(this.planogram);
          this.newPlanogramService.setCreatePlanogramType(this.createPlanogram.NEW);
          this.isEditMode = true;
          this.selectedIndex = 1;
        } else {
          this.isEditMode = false;
        }
      })
    );

    this.subs.add(
      this.newPlanogramService.createPlanogramType$.subscribe((createPlanogramType) => {
        this.createPlanogramType = createPlanogramType;
      })
    );

    this.subs.add(
      this.planogramService.familiesSelected$.subscribe(
        (familiesSelected) => (this.familiesSelected = familiesSelected)
      )
    );
    this.subs.add(
      this.planogramService.publicationStatus$.subscribe(
        (publicationStatus) => (this.publicationStatus = publicationStatus)
      )
    );
    this.subs.add(
      this.newPlanogramService.geographicRulesSummary$.subscribe(
        (geographicRulesSummary) => (this.geographicRulesSummary = geographicRulesSummary)
      )
    );
    this.subs.add(
      this.newPlanogramService.geographicRules$.subscribe((geographicRules) => {
        this.geographicRules = geographicRules;
        if (!this.geographicRulesCopy) {
          this.geographicRulesCopy = this.utilsService.destructuringAndCopy(this.geographicRules);
        }
      })
    );

    this.subs.add(
      this.newPlanogramService.typeEightStore$.subscribe((typeEightStore) => (this.typeEightStore = typeEightStore))
    );
    this.subs.add(
      this.newPlanogramService.planogramConversionType$.subscribe(
        (planogramConversionType) => (this.planogramConversionType = planogramConversionType)
      )
    );
  }

  selectedCreatePlanogramType = (event: CreatePlanogramType) => {
    this.createPlanogramType = event;
    this.newPlanogramService.setCreatePlanogramType(this.createPlanogramType);
  };

  setSuitIdSelected = (event: number) => {
    this.suitIdSelected = event;
  };

  // eslint-disable-next-line complexity
  buildEditPlanogram() {
    // eslint-disable-next-line complexity
    this.checkFamiliesAnchor().subscribe((checkFamiliesAnchorResponse) => {
      if (checkFamiliesAnchorResponse.anclaDistinta) {
        this.dialagoAlertDistinctAnchor();
      } else if (!checkFamiliesAnchorResponse.anclaCalculada) {
        this.dialagoAlertCalculatingAnchor();
      } else {
        if (this.planogramConversionType === ConversionPlanogramEnum.ESTANTES_ELEVADOS) {
          this.deleteModulosPalette();
        }
        this.planogram = {
          ...this.planogram,
          action: PlanogramCreateStateEnum.EDIT_CONFIG,
          esOchoAsterisco: this.typeEightStore,
          geografia: this.geographicRulesSummary,
          tipo: {
            codigo: this.planogramConversionType,
            descripcion: ''
          },
          familias: this.familiesSelected.map((f) => ({ ...f, descripcionFamilia: f.descripcionFamiliaOriginal })),
          reglas: this.geographicRules
        };
        this.planogramService.setPlanogramIsEdit(true);
        this.planogramService.setPalongramSelected(this.planogram);
        this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS_CREATE]);
      }
    });
  }

  buildNewPlanogram = () => {
    // eslint-disable-next-line complexity
    this.checkFamiliesAnchor().subscribe((checkFamiliesAnchorResponse) => {
      if (checkFamiliesAnchorResponse.anclaDistinta) {
        this.dialagoAlertDistinctAnchor();
      } else if (!checkFamiliesAnchorResponse.anclaCalculada) {
        this.dialagoAlertCalculatingAnchor();
      } else {
        if (this.createPlanogramType === CreatePlanogram.LAYOUT) {
          this.suitsService.getTallaById(this.suitIdSelected).subscribe((planogramBaseSuit) => {
            this.planogram = {
              action: PlanogramCreateStateEnum.CREATE,
              codigo: planogramBaseSuit.codigo,
              version: planogramBaseSuit.version,
              estado: PublicationStatusEnum.DRAFT,
              esOchoAsterisco: planogramBaseSuit.esOchoAsterisco,
              numeroModulos: planogramBaseSuit.numeroModulos,
              descripcion: planogramBaseSuit.descripcion,
              codigoTalla: planogramBaseSuit.codigoTalla,
              codigoVersionParrilla: planogramBaseSuit.codigoVersionParrilla,
              geografia: planogramBaseSuit.geografia,
              comentarios: planogramBaseSuit.comentarios,
              tipo: {
                codigo: planogramBaseSuit.tipo.codigo,
                descripcion: planogramBaseSuit.tipo.descripcion
              },
              familias: planogramBaseSuit.familias.map((f) => ({
                ...f,
                descripcionFamilia: f.descripcionFamiliaOriginal
              })),
              reglas: planogramBaseSuit.reglas,
              modulos: planogramBaseSuit.modulos
            };
            this.createNewPlanogram(this.planogram);
          });
        } else {
          this.planogram = {
            action: PlanogramCreateStateEnum.CREATE,
            codigo: null,
            version: null,
            estado: PublicationStatusEnum.DRAFT,
            esOchoAsterisco: this.typeEightStore,
            numeroModulos: 0,
            descripcion: '',
            codigoTalla: null,
            codigoVersionParrilla: null,
            geografia: this.geographicRulesSummary,
            comentarios: [],
            tipo: {
              codigo: this.planogramConversionType,
              descripcion: ''
            },
            familias: this.familiesSelected,
            reglas: this.geographicRules,
            modulos: []
          };
          this.createNewPlanogram(this.planogram);
        }
      }
    });
  };

  private createNewPlanogram = (planogram: Planograma) => {
    this.planogramService.setPlanogramIsEdit(true);
    this.planogramService.setPalongramSelected(planogram);
    this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS_CREATE]);
  };

  goToEditPlanogram = () => {
    this.cancelConfirm(this.disabledBtnEdition).subscribe((rs) => {
      if (rs) {
        this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS_CREATE]);
      }
    });
  };

  cancelConfirm = (disabledBtnEdition: boolean): Observable<boolean> => {
    if (!disabledBtnEdition) {
      const dialogConfirmDialogData: MDialogConfirmData = {
        message: `Ha editado la información del Planograma. ¿Está seguro de que desea descartar los cambios?`,
        infoLabel: `Editar Planograma`,
        confirmButtonLabel: `Aceptar`,
        cancelButtonLabel: `Cancelar`,
        state: 'destructive'
      };
      return this.dialogService.openConfirm(dialogConfirmDialogData).afterClosed();
    }
    return of(true);
  };

  goToPlanogramList = () => {
    this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.PLANOGRAMS_LIST]);
  };

  enabledCreateBtn($event: boolean) {
    this.btnDisabled = !$event;
  }

  deleteModulosPalette = () => {
    const modulosNotPallete = this.planogram.modulos.filter((f) => f.tipo.base === null);
    this.planogram.modulos = [...modulosNotPallete];
  };

  udateStructurs = (structurs: number[]) => {
    this.structurs = structurs;
  };

  udateFamilies = (familiesSelected: FamiliasSummary[]) => {
    this.familiesSelected = familiesSelected;
  };

  udatePlanogramConversionType = (planogramConversionType: ConversionPlanogramType) => {
    this.planogramConversionType = planogramConversionType;
  };

  udateTypeEightStore = (typeEightStore: boolean) => {
    this.typeEightStore = typeEightStore;
  };

  udateGeographicRules = (geographicRules: GeographyRule[]) => {
    this.geographicRules = geographicRules;
  };

  udateGeographicRuleSummary = (geographicRulesSummary: string) => {
    this.geographicRulesSummary = geographicRulesSummary;
  };

  checkFamiliesAnchor = (): Observable<FamiliesCheckAnchorDatosResponse> => {
    this.familiesSelectedAnchor = [];
    this.familiesSelected.forEach((value, index) => {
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

  familiesSelection = ($event: FamiliasSummary[]) => {
    this.familiesSelected = $event;
  };
}
