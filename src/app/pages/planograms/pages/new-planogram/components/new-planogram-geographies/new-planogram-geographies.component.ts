import { DOCUMENT } from '@angular/common';
import {
  AfterContentInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  TemplateRef
} from '@angular/core';
import { MDialogConfirmData, MDialogRef, MDialogService } from '@mercadona/components/dialog';
import { MIconService } from '@mercadona/icons';
import {
  addBoldSvg,
  addCircleBoldSvg,
  commonFileEmptySvg,
  commonFileTextSvg,
  delete2BoldSvg,
  removeBoldSvg
} from '@mercadona/icons/svg';
import { ConversionPlanogramEnum, ConversionPlanogramType } from '@pages/planograms/config/conversion-planogram-type';
import {
  ChipsItem,
  ExclusionScopeType,
  GeographicActionEnum,
  GeographicActionType,
  GeographyRule,
  InclusionScopeType
} from '@pages/planograms/model';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { PLANOGRAMA } from 'app/api/mocks/test/mocks-planogrma';
import { FamiliasSummary, PlanogramConversionType, Structures } from 'app/api/models';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { UtilsService } from 'app/core/service/utils/utils.service';
import { Subscription } from 'rxjs';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-new-planogram-geographies',
  templateUrl: './new-planogram-geographies.component.html',
  styleUrls: ['./new-planogram-geographies.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NewPlanogramGeographiesComponent implements OnInit, OnDestroy, AfterContentInit {
  @Output() structursSelected = new EventEmitter<number[]>();
  @Output() familiesSelected = new EventEmitter<FamiliasSummary[]>();
  @Output() planogramConversionTypeSelected = new EventEmitter<ConversionPlanogramType>();
  @Output() typeEightStoreSelected = new EventEmitter<boolean>();
  @Output() geographicRulesSelected = new EventEmitter<GeographyRule[]>();
  @Output() geographicRuleSummarySelected = new EventEmitter<string>();

  @Output() enabledCreateBtn = new EventEmitter<boolean>();

  @Input() disabledEdition: boolean;
  @Input() hasPaletteModules: boolean;
  @Input() isEditMode: boolean;

  geographicRules: GeographyRule[] = [];
  typeEightStore: boolean = false;
  exclude: boolean = false;
  dialogTitle: string;
  subtitle: string;
  structurs: number[] = [];
  familiesCode: number[] = [];
  families: FamiliasSummary[] = [];
  structuresList: Structures[] = [];
  familiesList: FamiliasSummary[] = [];
  planogramConversionType: ConversionPlanogramType;
  planogramConversionTypeBackup: ConversionPlanogramType;
  planogramConversionTypesList: PlanogramConversionType[] = [];
  modalTemplateRef: MDialogRef<unknown>;
  modalGeographicLimitData: GeographyRule;
  inclusionEditable: boolean = true;
  action: GeographicActionType;
  idxRule: number;
  idxExc: number;
  geographicRuleSummary: string = '';

  private subs = new Subscription();
  inclusionSelected: { inclusiones: number[]; selectAll: boolean } = { inclusiones: [], selectAll: false };

  lastStructure: number[] = [];
  get disbaleBtn() {
    return this.disbledStructursAndFamiles || this.disbledAddInEx || this.disbledAddInExPT;
  }

  get disbledStructursAndFamiles() {
    return this.structurs.length < 1 || this.familiesCode.length < 1;
  }
  get disbledAddInEx() {
    return !this.isPT && this.geographicRules.length === 7;
  }
  get disbledAddInExPT() {
    return this.isPT && this.geographicRules.length === 4;
  }

  get isPT() {
    return this.structurs.includes(1);
  }

  get familiesSelectedIsMMFF() {
    return this.families.some((s) => s.esFamiliaMMFF === true);
  }

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private changeDetectorRef: ChangeDetectorRef,
    public mIconService: MIconService,
    private planogramService: PlanogramService,
    private newPlanogramService: NewPlanogramService,
    private dictionaryService: DictionaryService,
    private dialogService: MDialogService,
    private utilsService: UtilsService
  ) {
    mIconService.registerIcon(
      commonFileEmptySvg,
      commonFileTextSvg,
      removeBoldSvg,
      addCircleBoldSvg,
      delete2BoldSvg,
      addBoldSvg
    );
  }

  ngAfterContentInit(): void {
    // Para que funcionene los eventos que emite chip-box.components
    this.changeDetectorRef.detectChanges();
  }

  ngOnInit(): void {
    this.document.body.classList.add('new-planogram-geographies');
    this.createStateStream();
    this.subs.add(
      this.dictionaryService.structures$.subscribe((structuresList) => {
        this.structuresList = structuresList;
      })
    );
    this.subs.add(
      this.dictionaryService.planogramConversionTypes$.subscribe((conversionTypesList) => {
        this.planogramConversionTypesList = conversionTypesList;
      })
    );
    this.subs.add(
      this.newPlanogramService.planogramConversionType$.subscribe((conversionType) => {
        this.planogramConversionType = conversionType;
        this.planogramConversionTypeBackup = conversionType;
      })
    );
  }

  mockData() {
    this.planogramService.setPalongramSelected(this.planogramService.planogramResponseMap(PLANOGRAMA));
  }

  ngOnDestroy(): void {
    this.document.body.classList.remove('new-planogram-geographies');
    if (this.modalTemplateRef) {
      this.modalTemplateRef.close();
    }
    this.subs.unsubscribe();
  }

  // eslint-disable-next-line complexity
  selectEstructuras = ($event: number[]): void => {
    if ($event?.length) {
      if ($event.length > 1 && $event.includes(1)) {
        if ($event[0] === 1) {
          this.structurs = [$event[0]];
        } else {
          this.structurs = $event.filter((e) => e !== 1);
        }
        this.lastStructure = [...this.structurs];
      } else {
        this.subs.add(
          this.dictionaryService.getFamilies($event).subscribe((familiesList) => {
            if (this.structurs.length < 2) {
              this.familiesList = familiesList;
            } else {
              this.familiesList = this.planogramService.handledDescriptionFamilies(familiesList, true);
            }
            this.lastStructure = [...this.structurs];
          })
        );
      }
    } else {
      if (this.geographicRules.length) {
        if (this.lastStructure[0] === 2 || this.lastStructure[0] === 0) {
          this.structurs = [...this.lastStructure];
        }
        if (this.lastStructure[0] === 1) {
          this.structurs = [...this.lastStructure];
        }
      } else {
        this.structurs = [];
        this.familiesCode = [];
        this.families = [];
        this.familiesList = [];
      }
    }

    if (this.families.length) {
      const hasFamiliesStructures = this.families.some((s) => this.structurs.includes(s.estructura.codigoEstructura));
      if (hasFamiliesStructures) {
        this.families = [...this.families.filter((s) => this.structurs.includes(s.estructura.codigoEstructura))];
        this.familiesCode = this.families.map((m) => m.clave);
      } else {
        this.familiesCode = [];
        this.families = [];
      }
      this.familiesSelected.emit(this.families);
    }

    this.planogramService.setStructurs(this.structurs);
    this.enabledCreateBtnFn();
  };

  // eslint-disable-next-line complexity
  selectFamilias = ($event: number[]): void => {
    if (!$event?.length) {
      this.familiesCode = [];
      this.families = [];
    } else {
      if (this.familiesCode.length > 1) {
        this.families = this.familiesList.filter(
          (f) => this.familiesCode.includes(f.clave) && this.families[0].esFamiliaMMFF === f.esFamiliaMMFF
        );
        this.familiesCode = this.families.map((m) => m.clave);
      } else {
        this.families = this.familiesList.filter((f) => this.familiesCode.includes(f.clave));
      }
    }
    this.familiesSelected.emit(this.families);
    if (this.familiesSelectedIsMMFF) {
      this.planogramConversionType = ConversionPlanogramEnum.NORMAL;
      this.planogramConversionTypeSelected.emit(this.planogramConversionType);
    }
    this.enabledCreateBtnFn();
  };

  selectPlanogramConversionType = ($event: number): void => {
    if (ConversionPlanogramEnum.ESTANTES_ELEVADOS === ($event as ConversionPlanogramType) && this.hasPaletteModules) {
      const dialogConfirmDialogData: MDialogConfirmData = {
        message: `Al modificar el Planograma a conversión Estantes elevados, se eliminarán los módulos 1P y 1/2P del Planograma. ¿Está seguro que desea aceptar el cambio?`,
        infoLabel: `Cambio de conversión`,
        confirmButtonLabel: `Aceptar`,
        cancelButtonLabel: `Cancelar`,
        state: 'destructive'
      };
      this.dialogService
        .openConfirm(dialogConfirmDialogData)
        .afterClosed()
        .subscribe((response) => {
          if (!response) {
            this.planogramConversionType = this.planogramConversionTypeBackup;
          } else {
            this.planogramConversionTypeBackup = this.planogramConversionType;
          }
          this.planogramConversionTypeSelected.emit(this.planogramConversionType);
          this.enabledCreateBtnFn();
        });
    } else {
      this.planogramConversionTypeBackup = this.planogramConversionType;
      this.planogramConversionTypeSelected.emit($event);
      this.enabledCreateBtnFn();
    }
  };

  updateTypeEightStore($event: boolean) {
    this.typeEightStoreSelected.emit($event);
  }

  addGeography(template: TemplateRef<unknown>) {
    this.dialogTitle = 'planogramas.geografia_modal_titulo';
    this.subtitle = 'planogramas.geografia_anadir_inclusion';
    this.modalGeographicLimitData = {
      codigo: null,
      tiposAmbitosInclusion: [],
      tiposAmbitosExclusion: []
    };
    this.inclusionEditable = true;
    this.action = GeographicActionEnum.INCLUSION_ADD;
    this.openModalGeographicLimit(template);
  }

  // eslint-disable-next-line complexity
  enabledCreateBtnFn = () => {
    if (
      this.structurs.length &&
      this.familiesCode.length &&
      this.geographicRules.length &&
      this.geographicRuleSummary.length
    ) {
      this.enabledCreateBtn.emit(true);
    } else {
      this.enabledCreateBtn.emit(false);
    }
  };

  trackByFn = () => (index: number, item: unknown) => item;

  // eslint-disable-next-line complexity
  editRule = (
    isInclusion: boolean,
    datasource: GeographyRule[],
    template: TemplateRef<unknown>,
    idxRule: number,
    idxExc: number
  ) => {
    this.dialogTitle = 'planogramas.geografia_modal_titulo';
    this.idxRule = idxRule;
    if (isInclusion) {
      this.subtitle = 'planogramas.geografia_editar_inclusion';
      this.inclusionEditable = datasource[idxRule].tiposAmbitosExclusion?.length ? false : true;
      this.action = GeographicActionEnum.INCLUSION_EDIT;

      if (this.inclusionSelected.inclusiones.length) {
        this.inclusionSelected = {
          inclusiones: datasource[idxRule].tiposAmbitosInclusion[0].inclusiones.map((m) => m.codigo),
          selectAll: datasource[idxRule].tiposAmbitosInclusion[0].inclusiones[0].codigo === 0 ? true : false
        };
      }
    } else {
      this.subtitle = 'planogramas.geografia_editar_exclusion';
      this.action = GeographicActionEnum.EXCLUSION_EDIT;
      this.idxExc = idxExc;
    }
    this.modalGeographicLimitData = datasource[idxRule];
    this.openModalGeographicLimit(template);
  };

  addNewExclusion(datasource: GeographyRule[], template: TemplateRef<unknown>, idxRule: number) {
    this.dialogTitle = 'planogramas.geografia_modal_titulo';
    this.subtitle = 'planogramas.geografia_anadir_nueva_exclusion';
    this.idxRule = idxRule;
    this.action = GeographicActionEnum.EXCLUSION_ADD;
    this.modalGeographicLimitData = datasource[idxRule];
    this.openModalGeographicLimit(template);
  }

  openModalGeographicLimit(template: TemplateRef<unknown>) {
    this.modalTemplateRef = this.dialogService.open(template, {
      width: '80%',
      maxWidth: 915,
      minHeight: '80%',
      maxHeight: '80%'
    });
    this.modalTemplateRef
      .afterClosed()
      // eslint-disable-next-line complexity
      .subscribe((response?: { action: GeographicActionType; data: unknown }) => {
        if (response) {
          if (response.action !== GeographicActionEnum.CLOSE) {
            if (response.action === GeographicActionEnum.INCLUSION_ADD) {
              this.geographicRules.push({
                codigo: null,
                tiposAmbitosInclusion: [response.data as InclusionScopeType],
                tiposAmbitosExclusion: []
              });
            } else {
              const tiposAmbitosExclusion = this.geographicRules.length
                ? this.geographicRules[this.idxRule].tiposAmbitosExclusion
                : null;
              switch (response.action) {
                case GeographicActionEnum.INCLUSION_EDIT:
                  this.geographicRules[this.idxRule].tiposAmbitosInclusion = [response.data as InclusionScopeType];
                  break;
                case GeographicActionEnum.EXCLUSION_EDIT:
                  if (tiposAmbitosExclusion) {
                    tiposAmbitosExclusion[this.idxExc] = response.data as ExclusionScopeType;
                  }
                  this.geographicRules[this.idxRule].tiposAmbitosExclusion = tiposAmbitosExclusion;
                  break;

                case GeographicActionEnum.EXCLUSION_ADD:
                  if (tiposAmbitosExclusion) {
                    this.geographicRules[this.idxRule].tiposAmbitosExclusion = [
                      ...tiposAmbitosExclusion,
                      response.data as ExclusionScopeType
                    ];
                  } else {
                    this.geographicRules[this.idxRule].tiposAmbitosExclusion = [response.data as ExclusionScopeType];
                  }
                  break;
              }
            }
            this.geographicRulesSelected.emit(this.geographicRules);
            this.geographicRuleSummaryEdit(this.newPlanogramService.getGeographicRuleName(this.geographicRules));
          }
          this.enabledCreateBtnFn();
        }
      });
  }

  geographicRuleSummaryEdit($event: string) {
    this.geographicRuleSummary = $event;
    this.geographicRuleSummarySelected.emit(this.geographicRuleSummary);
    this.enabledCreateBtnFn();
  }

  deleteRule = (idx: number) => {
    this.geographicRules.splice(idx, 1);
    this.geographicRulesSelected.emit(this.geographicRules);
    this.geographicRuleSummaryEdit(this.newPlanogramService.getGeographicRuleName(this.geographicRules));
    this.enabledCreateBtnFn();
  };

  // eslint-disable-next-line complexity
  deleteTag = (
    $event: { ruleType: 'I' | 'E'; item: ChipsItem; isLink: boolean; idxLink: number },
    idxRule: number,
    idxExc: number
  ) => {
    if ($event.ruleType === 'I') {
      if ($event.isLink) {
        this.geographicRules[idxRule].tiposAmbitosInclusion[0].inclusiones.splice($event.idxLink, 1);
        if (this.geographicRules[idxRule].tiposAmbitosInclusion[0].inclusiones.length === 0) {
          this.geographicRules.splice(idxRule, 1);
        }
      }
    } else {
      const tiposAmbitosExclusion = this.geographicRules[idxRule].tiposAmbitosExclusion;
      if (tiposAmbitosExclusion) {
        if ($event.isLink) {
          tiposAmbitosExclusion[idxExc].exclusiones.splice($event.idxLink, 1);
          if (tiposAmbitosExclusion[idxExc].exclusiones.length === 0) {
            tiposAmbitosExclusion.splice(idxExc, 1);
          }
        } else {
          tiposAmbitosExclusion.splice(idxExc, 1);
        }
        this.geographicRules[idxRule].tiposAmbitosExclusion = tiposAmbitosExclusion;
      }
    }
    this.geographicRuleSummaryEdit(this.newPlanogramService.getGeographicRuleName(this.geographicRules));
    this.geographicRulesSelected.emit(this.geographicRules);
    this.enabledCreateBtnFn();
  };

  private createStateStream() {
    this.subs.add(
      this.planogramService.palongramSelected$.pipe(first()).subscribe((palongramSelected) => {
        if (palongramSelected) {
          this.structurs = [...new Set(palongramSelected.familias.map((m) => m.estructura.codigoEstructura))];
          this.lastStructure = [...this.structurs];
          this.families = this.utilsService.destructuringAndCopy(palongramSelected.familias);
          this.familiesCode = palongramSelected.familias.map((m) => m.clave);
          this.geographicRules = this.utilsService.destructuringAndCopy(palongramSelected.reglas);
          this.geographicRuleSummary = palongramSelected.geografia;
          this.typeEightStore = palongramSelected.esOchoAsterisco ? true : false;
          this.planogramConversionType = palongramSelected.tipo.codigo as ConversionPlanogramType;
          this.planogramConversionType = palongramSelected.tipo.codigo as ConversionPlanogramType;
          this.planogramConversionTypeBackup = palongramSelected.tipo.codigo as ConversionPlanogramType;
          this.listStructurs(this.structurs);
          this.enabledCreateBtnFn();
          this.changeDetectorRef.detectChanges();
        }
      })
    );
  }

  listStructurs(structurs: number[]) {
    this.subs.add(
      this.dictionaryService.getFamilies(structurs).subscribe((familiesList) => {
        if (this.structurs.length < 2) {
          this.familiesList = familiesList;
        } else {
          this.familiesList = this.planogramService.handledDescriptionFamilies(familiesList, true);
        }
        setTimeout(() => {
          this.changeDetectorRef.detectChanges();
        }, 1);
      })
    );
  }
}
