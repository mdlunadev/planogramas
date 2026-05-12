/* eslint-disable complexity */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  DoCheck,
  ElementRef,
  Inject,
  OnDestroy,
  OnInit,
  QueryList,
  TemplateRef,
  ViewChild,
  ViewChildren
} from '@angular/core';
import { Router } from '@angular/router';
import { MChipColor, MChipType } from '@mercadona/components/chip';
import { MColorpickerComponent } from '@mercadona/components/colorpicker';
import { MDialogCardComponent, MDialogConfirmData, MDialogService } from '@mercadona/components/dialog';
import { MIconService } from '@mercadona/icons';
import {
  addCircleSvg,
  arrowLeft1BoldSvg,
  arrowLeft1Svg,
  arrowRight1BoldSvg,
  arrowRight1Svg,
  cogSvg,
  colorPaintingPaletteBoldSvg,
  commonFileCheckBoldSvg,
  delete1Svg,
  delete2BoldSvg,
  dragAndDropSvg,
  informationCircleSvg,
  navigationMenuVerticalBoldSvg,
  pencil1Svg,
  redoSvg,
  removeBoldSvg,
  search1BoldSvg,
  undoSvg
} from '@mercadona/icons/svg';
import { DragDropService } from '@pages/planograms/components/drag-drop/drag-drop.service';
import { ConversionPlanogramEnum, ConversionPlanogramType } from '@pages/planograms/config/conversion-planogram-type';
import { PlanogramCreateStateEnum, PlanogramCreateStateType } from '@pages/planograms/config/planogrma-create-state';
import { RackStateEnum, RackStateType, RACK_STATE } from '@pages/planograms/config/rack-state';
import { BASES_1P, BASES_1_2P, VERTICAL_SEPARATOR } from '@pages/planograms/config/racks-suppoerts';
import {
  BasesEnum,
  CreatePlanogramType,
  GeographyRule,
  LogisticVariablesEnum,
  PublicationStatusType,
  RackTypeEnum,
  SupportTypeEnum
} from '@pages/planograms/model';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { ProductService } from '@pages/planograms/service/product.service';
import { ScrollService } from '@pages/planograms/service/scroll.service';
import { PLANOGRAMA } from 'app/api/mocks/test/mocks-planogrma';
import {
  Agujeros,
  BaseModulo,
  CalculatedBase,
  Comentario,
  Elementos,
  FamiliasSummary,
  IndexElements,
  LogisticVariableItem,
  Modulo,
  Planograma,
  PlanogramConversionType,
  Posiciones,
  ProductItem,
  Separador,
  TipoModulo,
  Tornillo
} from 'app/api/models';
import { CreateAgujeros, CreateModule } from 'app/api/models/newItem.model';
import { RouterMenu } from 'app/core/config/router';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { UtilsService } from 'app/core/service/utils/utils.service';
import { isEqual } from 'lodash';
import { EMPTY, Observable, of, ReplaySubject, Subscription } from 'rxjs';
import { catchError, delay, distinctUntilChanged, filter, first, map, mergeMap, take, tap } from 'rxjs/operators';
import { ModuleFooterComponent } from './components/module-footer/module-footer.component';
import { ProductItemComponent } from './components/product-item/product-item.component';
import { SupportHeaderComponent } from './components/support-header/support-header.component';

interface IDuplicated {
  codigo: number;
  numApariciones: number;
}
@Component({
  selector: 'app-new-planogram',
  templateUrl: './new-planogram.component.html',
  styleUrls: ['./new-planogram.component.scss']
})
export class NewPlanogramComponent implements OnInit, DoCheck, AfterViewInit, OnDestroy {
  @ViewChild('templateModalStepper') tempModalStepper!: TemplateRef<MDialogCardComponent>;
  // starts possible colorized elements declaration
  @ViewChildren('suppCPicker') suppCPickers: QueryList<MColorpickerComponent>;
  @ViewChildren(MColorpickerComponent) moduleColorPickers: QueryList<MColorpickerComponent>;
  @ViewChildren(ModuleFooterComponent) moduleFooters: QueryList<ModuleFooterComponent>;
  @ViewChildren(SupportHeaderComponent) supportHeaderComponents: QueryList<SupportHeaderComponent>;
  // ends possible colorized elements declaration

  @ViewChildren(ProductItemComponent) productItemComponents: QueryList<ProductItemComponent>;

  connectedToComment: string[] = [];
  planogram: Planograma;
  planogramCopy: Planograma;
  showMenu: 'M' | 'P' = 'M';
  modalIsClose!: boolean;
  createType: CreatePlanogramType | undefined;
  geographicRules: GeographyRule[] = [];
  familiesList: FamiliasSummary[] = [];
  structurs: number[] = [];
  familiesSelected: FamiliasSummary[] = [];
  planogramRackType: number | null = null;
  typeEightStore: boolean = false;
  familiesName: string;
  structursName: string;
  geographicRuleName: string;
  isEditMode: boolean = true;
  selectedTabIndex: number = 0;
  isShowCentimeter: boolean;
  planogramConversionType: ConversionPlanogramType;
  planogramConversionTypesList: PlanogramConversionType[] = [];
  conversionName: string;
  publicationStatus = {
    codigo: 'B' as PublicationStatusType,
    name: 'Borrador',
    color: 'base' as MChipColor,
    chipType: 'outline' as MChipType
  };
  planogramIsEdit: boolean = false;
  ultimoTornillo: any;
  indexObjectMoved: IndexElements;
  scrollWidthChange$ = new ReplaySubject<number>();
  planogramContainerScrollWidthDelete = false;
  tronillosPl: number[];
  showError: boolean = false;
  itemInView: boolean[] = [];
  planogramActionRefresh: PlanogramCreateStateType[] = [
    PlanogramCreateStateEnum.EDIT_CONFIG,
    PlanogramCreateStateEnum.DOUBLE
  ];
  containerModulesScrollWidth: number;
  public queryClassSuppCPickers = 'supp-c-pickers';
  rackTypeEnum = RackTypeEnum;
  pCopyFromService: Planograma | null = null;
  loadProductList = false;

  private subs = new Subscription();

  get showCratePlanogram() {
    return this.planogram !== undefined;
  }

  get disabledSave() {
    return this.planogram?.codigo !== null && this.isEqual(this.planogram, this.planogramCopy) && !this.planogramIsEdit;
  }

  get hasMmFfModule() {
    return this.planogram.modulos.some((s) => s.tipo.codigo === this.rackTypeEnum.MODULO_MMFF);
  }
  get hasIslandModule() {
    return this.planogram.modulos.some((s) => s.tipo.codigo === this.rackTypeEnum.ISLA);
  }

  get hasDoorModule() {
    return this.planogram.modulos.some((s) => s.tipo.codigo === this.rackTypeEnum.PUERTA);
  }

  constructor(
    @Inject(DOCUMENT) private document: Document,
    mIconService: MIconService,
    private dictionaryService: DictionaryService,
    private planogramService: PlanogramService,
    private productService: ProductService,
    private newPlanogramService: NewPlanogramService,
    private router: Router,
    private scrollService: ScrollService,
    private utilsService: UtilsService,
    private dialogService: MDialogService,
    public dragDropService: DragDropService,
    private elementRef: ElementRef,
    private cdr: ChangeDetectorRef
  ) {
    mIconService.registerIcon(
      removeBoldSvg,
      pencil1Svg,
      commonFileCheckBoldSvg,
      search1BoldSvg,
      undoSvg,
      redoSvg,
      dragAndDropSvg,
      navigationMenuVerticalBoldSvg,
      arrowLeft1Svg,
      arrowLeft1BoldSvg,
      arrowRight1BoldSvg,
      arrowRight1Svg,
      delete1Svg,
      delete2BoldSvg,
      cogSvg,
      addCircleSvg,
      colorPaintingPaletteBoldSvg,
      informationCircleSvg
    );
  }

  ngOnInit(): void {
    // this.mockData();
    this.getPlanogramContext();

    this.dragDropService.scrollObs$
      .pipe(distinctUntilChanged<any>((ant, act) => ant.target.scrollLeft === act.target.scrollLeft))
      .subscribe(() => this.checkSliderItemsInView());

    // this.subs.add(
    //   this.planogramService.publicationStatus$.subscribe((publicationStatus) =>
    //     this.handledPublicationStatus(publicationStatus)
    //   )
    // );
    this.subs.add(
      this.planogramService.palongramIsEdit$.subscribe((isEdit) => {
        this.planogramIsEdit = isEdit;
      })
    );

    this.subs.add(
      this.newPlanogramService.indexElement$.pipe(distinctUntilChanged()).subscribe((data) => {
        this.indexObjectMoved = data;
      })
    );
  }

  ngDoCheck(): void {
    const scrollWidth = this.document.getElementsByClassName('drop-container-modules')[0]?.scrollWidth;
    if (!this.planogramContainerScrollWidthDelete && scrollWidth > this.containerModulesScrollWidth) {
      this.scrollWidthChange$.next(scrollWidth);
    }
    this.checkSliderItemsInView();
  }

  ngAfterViewInit(): void {
    this.checkSliderItemsInView();
    of(EMPTY)
      .pipe(delay(1000))
      .subscribe((r) => {
        this.containerModulesScrollWidth =
          this.document.getElementsByClassName('drop-container-modules')[0]?.scrollWidth;
      });
    // order module footer color picker components on changes
    this.subs.add(this.moduleFootersColorOnChanges().subscribe((sorted) => this.moduleFooters.reset(sorted)));
    // order support color headers on changes
    this.subs.add(
      this.supportsHeaderColorOnChanges().subscribe((sorted) => this.supportHeaderComponents.reset(sorted))
    );
    // order support color picker components on changes
    this.subs.add(this.supportCPickersOnChanges().subscribe((sortedRows) => this.suppCPickers.reset(sortedRows)));
  }

  checkSliderItemsInView() {
    this.itemInView = [];
    const container = this.document.getElementsByClassName('new-planogram__modules') as HTMLCollection;
    const allItems = this.document.getElementsByClassName('drop-container-baldas') as HTMLCollection;
    const allItemsArray = Array.from(allItems);
    if (allItems) {
      allItemsArray.forEach((item: any, i: number) => {
        if (
          allItems[i].getBoundingClientRect().left + 10 > container[0].getBoundingClientRect().left &&
          allItems[i].getBoundingClientRect().right - 10 < container[0].getBoundingClientRect().right
        ) {
          this.itemInView.push(true);
        } else {
          this.itemInView.push(false);
        }
      });
    }
    this.cdr.detectChanges();
  }

  ngOnDestroy(): void {
    if (!this.disabledSave) {
      this.newPlanogramService.setPlanogramCopy(this.planogramCopy);
    } else {
      this.newPlanogramService.setPlanogramCopy(null);
    }
    this.subs.unsubscribe();
  }

  setLastItemSelected(elemento: Elementos) {
    this.ultimoTornillo = this.utilsService.findById(elemento, this.planogram);
  }

  scrollToId(idModulo: string) {
    this.scrollService.scrollToElementById(idModulo);
  }

  private isEqual(a: Planograma, b: Planograma): boolean {
    const planogramOriginal = this.preparePlanogramToCompare(this.utilsService.destructuringAndCopy(a)) as any;
    const planogramCopy = this.preparePlanogramToCompare(this.utilsService.destructuringAndCopy(b)) as any;
    //console.log(planogramOriginal, planogramCopy);
    return isEqual(planogramOriginal, planogramCopy);
  }

  preparePlanogramToCompare(planogram: Planograma | any) {
    delete planogram.estado;
    delete planogram.action;
    planogram?.modulos?.forEach((m: any) => {
      delete m.widthState;
      m.agujeros.forEach((ag: any) => {
        delete ag.numeroOrdenAgujero;
        ag.posiciones.forEach((pos: any) => {
          delete pos.numeroOrden;
          pos.elementos.forEach((el: any) => {
            delete el.numeroOrden;
            if (el.tornillo) {
              delete el.tornillo.imgFile;
            }
            if (el.grupoTornillos) {
              el.grupoTornillos.alturas.forEach((altura: Agujeros) => {
                delete altura.numeroOrdenAgujero;
                altura.posiciones.forEach((gtPosiciones: Posiciones) => {
                  delete gtPosiciones.numeroOrden;
                  gtPosiciones.elementos.forEach((gtElementos: Elementos | any) => {
                    delete gtElementos.numeroOrden;
                    if (gtElementos.tornillo) {
                      delete gtElementos.tornillo.imgFile;
                    }
                  });
                });
              });
            }
          });
        });
      });
    });

    return planogram;
  }

  private mockData = () => {
    of(EMPTY)
      .pipe(delay(1000))
      .subscribe((r) => {
        if (this.planogram === undefined) {
          this.planogram = this.planogramService.planogramResponseMap(PLANOGRAMA);
          this.planogramService.setPalongramSelected(this.planogram);
          this.planogramService.setPublicationStatus(this.planogram.estado as PublicationStatusType);
          this.planogramService.setStructurs(this.planogram.familias.map((m) => m.estructura.codigoEstructura));
          this.planogramService.setFamilies(this.planogram.familias);
          this.newPlanogramService.setGeographicRules(this.planogram.reglas);
          this.newPlanogramService.setTypeEightStore(this.planogram.esOchoAsterisco);
        }
      });
  };

  private getPlanogramContext() {
    this.planogramService.palongramSelected$
      .pipe(
        first(),
        mergeMap((m) => {
          if (m) {
            if (this.planogramActionRefresh.includes(m.action)) {
              this.tronillosPl = this.newPlanogramService.getTornillosInModules(m);
              if (this.tronillosPl.length) {
                const refreshPlanograRequest = this.newPlanogramService.savePlanogramMap(m);
                return this.planogramService.refreshPlanogram(refreshPlanograRequest).pipe(
                  catchError(() => {
                    this.showError = true;
                    return of(m);
                  })
                );
              }
            }
          }
          return of(m);
        })
      )
      .subscribe((planogram) => {
        if (planogram) {
          this.isEditMode = this.checkIsEditMode(planogram.action);
          this.selectedTabIndex = this.isEditMode ? 0 : 1;
          this.structurs = planogram.familias
            .map((m) => m.estructura.codigoEstructura)
            .filter((v, i, a) => a.indexOf(v) === i);
          this.familiesSelected = planogram.familias;
          this.handledPublicationStatus(planogram.estado as PublicationStatusType);
          this.typeEightStore = planogram.esOchoAsterisco;
          this.planogramConversionType = planogram.tipo.codigo as ConversionPlanogramType;
          this.geographicRules = planogram.reglas;
          this.geographicRuleName = planogram.geografia;
          // this.getFamiliesList();
          this.getConversionTypeList();
          this.newPlanogramService.setPlanogramConversionType(this.planogramConversionType);
          this.planogramService.setStructurs(this.familiesSelected.map((m) => m.estructura.codigoEstructura));
          this.planogramService.setFamilies(this.familiesSelected);
          this.newPlanogramService.setGeographicRules(this.geographicRules);
          this.newPlanogramService.setTypeEightStore(this.typeEightStore);
          this.structursName = this.getStructursName();
          this.familiesName = this.getFamiliesName();
          this.buildPlanogram(planogram);
        }
      });
  }

  private checkIsEditMode = (action: PlanogramCreateStateType): boolean =>
    ![PlanogramCreateStateEnum.EDIT, PlanogramCreateStateEnum.EDIT_CONFIG, PlanogramCreateStateEnum.DOUBLE].includes(
      action
    );

  private buildPlanogram(planogram: Planograma) {
    this.planogram = {
      ...planogram,
      estado: planogram.estado,
      esOchoAsterisco: planogram.esOchoAsterisco,
      geografia: planogram.geografia,
      comentarios: planogram.comentarios || [],
      tipo: {
        codigo: planogram.tipo.codigo,
        descripcion: ''
      },
      familias: planogram.familias,
      reglas: planogram.reglas,
      // eslint-disable-next-line complexity
      modulos: planogram.modulos.map((m, i) => {
        if (m.tipo.esPaletizado && m.tipo.base) {
          const base = this.newPlanogramService.calculateBaseWidth(m.tipo.base.descripcionCorta);
          const bases = m.tipo.esPaletizado && m.tipo.esEntero ? BASES_1P : BASES_1_2P;
          return {
            ...m,
            tipo: {
              ...m.tipo,
              bases,
              calculatedBases: this.calculateBase(m.tipo.base.descripcionCorta)
            },
            baseConfiguration: base[0],
            widthState: RACK_STATE.filter((f) => f.state === RackStateEnum.EMPTY)[0]
          };
        }
        return { ...m };
      })
    };
    this.initPlanogramColors().subscribe();
    this.subs.add(
      this.newPlanogramService.planogramCopy$
        .pipe(distinctUntilChanged())
        .subscribe((pcopy) => (this.planogramCopy = pcopy || this.utilsService.destructuringAndCopy(this.planogram)))
    );
    this.handledPublicationStatus(planogram.estado as PublicationStatusType);
    this.handledWidthState();
    this.moduleIteratorCalcWidthBaseSupport();
  }

  handledWidthState(): void {
    let rackStateType: RackStateType = RackStateEnum.EMPTY;

    const MODULOS = this.planogram?.modulos;

    if (MODULOS?.length)
      if (MODULOS.some((m) => m.agujeros.length)) {
        rackStateType = RackStateEnum.FURNITURE;

        if (MODULOS.some((m) => m.agujeros.length > 5)) {
          rackStateType = RackStateEnum.BIG_FURNITURE;

          if (MODULOS.some((m) => m.agujeros.some((a) => a.posiciones.some((p) => p.elementos.length)))) {
            rackStateType = RackStateEnum.BIG_FURNITURE_SCREW;
          }
        } else {
          if (MODULOS.some((m) => m.agujeros.some((a) => a.posiciones.some((p) => p.elementos.length)))) {
            rackStateType = RackStateEnum.SCREW;
          }
        }
      }

    const rackState = RACK_STATE.filter((f) => f.state === rackStateType)[0];

    this.planogram.modulos.forEach((m) => {
      m.widthState = { ...rackState };

      if (m.tipo.codigo === RackTypeEnum.ISLA) {
        const rackStateIsla = m.widthState;

        rackStateIsla.class =
          m.agujeros.length > 1
            ? `${rackStateIsla.class} modulo-isla`
            : `${rackStateIsla.class} modulo-isla furniture-one`;

        m.widthState = { ...rackStateIsla };
      }
    });
  }

  selectedTabIndexChange = (tabIndex: number) => {
    this.isEditMode = tabIndex === 0 ? true : false;
    this.moduleIteratorCalcWidthBaseSupport();
  };

  moduleIteratorCalcWidthBaseSupport = () => {
    this.planogram.modulos.forEach((modulo, idx) => {
      if (modulo.tipo.esPaletizado) {
        of(EMPTY)
          .pipe(delay(10))
          .subscribe((r) => this.handleCalcWidthBaseSupport(idx));
      }
    });
  };

  addLibres = (idxModulo: number) => {
    const libreConfig = this.getModuleConfig(idxModulo);
    if (libreConfig) {
      if (libreConfig.header[0].name === '') {
        libreConfig.header[0].name = 'Sin madera';
      }
      libreConfig.header.push({ id: 2, name: 'Con madera' });
      this.planogram.modulos[idxModulo].libresConfig = { ...libreConfig, multiple: true };
    }
    // eslint-disable-next-line complexity
    this.planogram.modulos[idxModulo].agujeros.forEach((agujero) => {
      if (agujero.libres) {
        if (agujero.libres.length < 2) {
          // const total = agujero.libres.reduce((accumulator) => accumulator);
          if (agujero.libres[0].descripcion === '') {
            agujero.libres[0].descripcion = 'Sin madera';
          }
          agujero.libres.push({
            codigo: null,
            numeroOrdenTipo: 2,
            descripcion: 'Con madera',
            numeroAgujeros: 0,
            esCentimetros: libreConfig?.enCentimetros || false,
            numeroCentimetros: null
          });
        }
      }
    });
  };

  deleteLibre = (idxModulo: number) => {
    const libreConfig = this.getModuleConfig(idxModulo);
    if (libreConfig) {
      libreConfig.header[0].name = '';
      libreConfig.header.splice(1, 1);
      this.planogram.modulos[idxModulo].libresConfig = { ...libreConfig, multiple: false };
    }
    this.planogram.modulos[idxModulo].agujeros.forEach((agujero) => {
      if (agujero.libres) {
        agujero.libres[0].descripcion = '';
        agujero.libres.splice(1, 1);
      }
    });
  };

  showCentimeter = (idxModulo: number, show: boolean) => {
    const barraFuerzaElement = this.elementRef.nativeElement.querySelectorAll('.barra-fuerza') as HTMLElement[];
    if (barraFuerzaElement?.length > 0) {
      barraFuerzaElement.forEach((element: HTMLElement) => {
        if (show) {
          element.classList.add('no-centimetros');
        } else {
          element.classList.remove('no-centimetros');
        }
      });
    }
    this.isShowCentimeter = show;
    const libreConfig = this.planogram.modulos[idxModulo].libresConfig;
    if (libreConfig) {
      this.planogram.modulos[idxModulo].libresConfig = { ...libreConfig, enCentimetros: show };
    }
    this.planogram.modulos[idxModulo].agujeros.forEach((agujero) => {
      if (agujero.libres) {
        agujero.libres.forEach((libre) => {
          libre.esCentimetros = show;
        });
      }
    });
  };

  private handleCalcWidthBaseSupport(idxModulo: number) {
    const modulo = this.planogram.modulos[idxModulo];
    const idxSupport = modulo.agujeros.length - 1;
    const elementBase = this.document.getElementById(`positions-container-${idxModulo}-${idxSupport}`);
    if (elementBase) {
      this.calculateWidthBaseByType(elementBase, this.planogram.modulos[idxModulo]);
    }
  }

  private calculateWidthBaseByType = (elementBase: HTMLElement, modulo: Modulo) => {
    switch (modulo.tipo.base?.codigo) {
      case BasesEnum.MEDIA_PALETA_MEDIA_PALETA:
        elementBase.classList.add('base-container--dos-medio-pale');

        break;
      case BasesEnum.CUARTO_PALETA_CUARTO_PALETA_CUARTO_PALETA:
        elementBase.classList.add('base-container--tres-cuarto-pale');

        break;
      case BasesEnum.MEDIA_PALETA_CUARTO_PALETA:
        elementBase.classList.add('base-container--medio-pale-cuarto-pale');

        break;
      case BasesEnum.CUARTO_PALETA_MEDIA_PALETA:
        elementBase.classList.add('base-container--cuarto-pale-medio-pale');

        break;
      case BasesEnum.PALETA:
      case BasesEnum.CUARTO_PALETA:
      case BasesEnum.MEDIA_PALETA:
        elementBase.classList.add('base-container--completo-medio-o-cuarto-pale');

        break;
    }
  };

  private applyWidthBasePercentage = (positionsItems: NodeListOf<HTMLElement>, idxModulo: number) => {
    positionsItems.forEach((element: HTMLElement, idxPosition) => {
      element.style.minWidth = `${this.planogram.modulos[idxModulo]?.baseConfiguration?.defaultWidth[idxPosition]}%`;
    });
  };

  goToAddInfo() {
    if (this.planogram) {
      this.planogram.action = PlanogramCreateStateEnum.EDIT_CONFIG;
      this.planogramService.setPalongramSelected(this.planogram);
      this.planogramService.setFamilies(this.planogram.familias);
      this.planogramService.setStructurs(this.planogram.familias.map((m) => m.estructura.codigoEstructura));
      this.newPlanogramService.setTypeEightStore(this.planogram.esOchoAsterisco);
      this.newPlanogramService.setGeographicRules(this.planogram.reglas);
      this.newPlanogramService.setGeographicRulesSummary(this.planogram.geografia);
      this.newPlanogramService.setPlanogramConversionType(this.planogram.tipo.codigo as ConversionPlanogramType);
    }
    this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS_ADD_INFO]);
  }

  goToList() {
    if (this.planogramConversionType !== ConversionPlanogramEnum.NORMAL) {
      this.newPlanogramService.setPlanogramConversionType(ConversionPlanogramEnum.NORMAL);
    }
    this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.PLANOGRAMS_LIST]);
  }

  // eslint-disable-next-line complexity
  private handledPublicationStatus = (publicationStatusCode: PublicationStatusType) => {
    const publicationStatus = this.planogramService.handledPublicationStatus(publicationStatusCode);
    this.publicationStatus = {
      codigo: publicationStatusCode,
      name: publicationStatus.name,
      color: publicationStatus.color as MChipColor,
      chipType: 'outline' as MChipType
    };
  };

  private getFamiliesList() {
    this.dictionaryService
      .getFamilies(this.structurs)
      .pipe(first())
      .subscribe((familiesList) => {
        this.familiesList = familiesList;
      });
  }

  private getStructursName() {
    const structurs = this.familiesSelected.map((m) => m.estructura.descripcionEstructura);
    const structursName = structurs.filter((valor, indice) => structurs.indexOf(valor) === indice);
    return structursName.join(' / ');
  }

  private getFamiliesName() {
    if (this.structurs.length > 1) {
      return this.planogramService
        .handledDescriptionFamilies(this.familiesSelected, true)
        .map((m) => m.descripcionFamilia)
        .join(', ');
    }
    return this.familiesSelected.map((m) => m.descripcionFamiliaOriginal).join(', ');
  }

  private getConversionTypeList() {
    this.subs.add(
      this.dictionaryService.planogramConversionTypes$
        .pipe(filter((f) => f.length > 0))
        .subscribe((conversionTypesList) => {
          this.planogramConversionTypesList = conversionTypesList;
          this.getConversionTypeName();
        })
    );
  }

  private getConversionTypeName() {
    this.conversionName = this.planogramConversionTypesList.filter(
      (f) => this.planogramConversionType === (f.codigo as ConversionPlanogramType)
    )[0].descripcion;
  }

  private getGeographicRuleName(geographicRules: GeographyRule[]) {
    return this.newPlanogramService.getGeographicRuleName(geographicRules);
  }
  //DRAG PLANOGRAM COMMENT
  dropPalnogramComment = (event: CdkDragDrop<Comentario[]>) => {
    if (event.previousContainer.id === 'commentFrom') {
      this.planogram.comentarios = [{ codigo: null, comentario: event.previousContainer.data[0].comentario }];
    } else {
      this.planogram.comentarios = [];
    }
  };

  // DRAG DROP MODULES
  dropRacks = (event: CdkDragDrop<Modulo[]>) => {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      this.addModulesList(event.currentIndex, event.previousContainer.data[event.previousIndex]);
    }
  };

  private addModulesList(idxModulo: number, item: Modulo) {
    const tipo: TipoModulo = {
      ...item.tipo,
      calculatedBases: item.tipo.bases
        ? this.calculateBase(item.tipo.bases.filter((f) => f.esPorDefecto)[0].descripcionCorta)
        : null
    };
    const modulo: Modulo = {
      ...item,
      codigo: null,
      tipo: {
        ...tipo
      },
      libresConfig: {
        header: [{ id: 1, name: '' }],
        enCentimetros: false,
        multiple: false
      },
      agujeros: [],
      baseConfiguration: null,
      widthState: RACK_STATE.filter((f) => f.state === RackStateEnum.EMPTY)[0]
    };
    const moduleCopy = this.utilsService.destructuringAndCopy(modulo);
    const newModule = new CreateModule(moduleCopy);
    this.planogram.modulos.splice(idxModulo, 0, { ...newModule });
    this.planogramContainerScrollWidthDelete = false;

    const isPalletizedModule = this.isPalletizedModule(idxModulo);
    const base = this.planogram.modulos[idxModulo].tipo.base;
    const isIslandModule = tipo.codigo === this.rackTypeEnum.ISLA;

    // TODO: Hemos añadido la configuración de una balda por defecto al crear el módulo 1P o 1/2P segun incidencia ESTND-773
    if (isPalletizedModule && base) {
      const calculatedBase = this.newPlanogramService.calculateBaseWidth(base.descripcionCorta);
      this.generateBase(idxModulo, calculatedBase);
    }

    if (isIslandModule) {
      const verticalSeparator = VERTICAL_SEPARATOR[0];
      verticalSeparator.posiciones = [
        {
          codigo: null,
          numeroOrden: 1,
          comentarios: [],
          esBloqueo: false,
          elementos: []
        }
      ];
      this.addBaldasList(0, verticalSeparator, idxModulo);
    }
    this.handledWidthState();
  }

  deleteModulo = (index: number) => {
    if (this.planogram.modulos[index].agujeros) {
      const productList = this.productService.extractProductsFromModule(this.planogram.modulos[index]);
      this.handleDeleteModuleAndSupp(productList, index);
    }

    this.planogram.modulos.splice(index, 1);
    this.handledWidthState();
  };

  handleDeleteModuleAndSupp(productList: ProductItem[], index?: number) {
    const duplicatedProd = productList.filter((e) => e.esDuplicado);
    // si hay elementos duplicados
    if (duplicatedProd?.length > 0) {
      const duplicatedInOtherModules: IDuplicated[] = [];
      for (const dup of duplicatedProd) {
        const total = duplicatedProd.filter((el) => el.codigo === dup.codigo).length;
        // si todas las apariciones de ese producto están en el módulo que estamos eliminando
        if (total === dup.numApariciones) {
          dup.numApariciones = 1;
          dup.esDuplicado = false;
        } else {
          // sino nos quedamos con el código y el número de apariciones para decrementarlo en el resto de modulos
          const noExists = duplicatedInOtherModules.findIndex((e) => e.codigo === dup.codigo) === -1;
          if (noExists) {
            duplicatedInOtherModules.push({ codigo: dup.codigo, numApariciones: total });
          }
        }
      }
      // si quedan duplicados en otros módulos
      if (duplicatedInOtherModules?.length > 0) {
        // recorremos el resto de módulos en busca de los duplicados y decrementamos el num de apariciones
        this.planogram.modulos.forEach((planogram) => {
          // recorremos los módulos y actualizamos el número de posiciones y el estado
          planogram.agujeros.forEach((ag) => {
            if (ag?.posiciones?.length > 0) {
              ag.posiciones.forEach((pos) => {
                if (pos.elementos?.length > 0) {
                  pos.elementos.forEach((ele) => {
                    // si no es agrupación de tornillo
                    const isNotAGroup = !ele?.grupoTornillos && ele.tornillo;
                    if (isNotAGroup) {
                      const elemdup = duplicatedInOtherModules.find((e) => e.codigo === ele.tornillo?.codigo);
                      const tornillo = { ...ele.tornillo } as Tornillo;
                      if (elemdup) {
                        tornillo.numApariciones = tornillo.numApariciones - elemdup.numApariciones;
                        tornillo.esDuplicado = tornillo.numApariciones > 1;
                        ele.tornillo = tornillo;
                      }
                    } else {
                      //si lo es
                      ele.grupoTornillos?.alturas.forEach((alt) => {
                        alt.posiciones.forEach((posg) => {
                          posg.elementos.forEach((posgel) => {
                            const elemposgeldup = duplicatedInOtherModules.find(
                              (e) => e.codigo === posgel.tornillo?.codigo
                            );
                            const tornillogroup = { ...posgel.tornillo } as Tornillo;
                            if (elemposgeldup && tornillogroup) {
                              tornillogroup.numApariciones =
                                tornillogroup.numApariciones - elemposgeldup.numApariciones;
                              tornillogroup.esDuplicado = tornillogroup.numApariciones > 1;
                              posgel.tornillo = tornillogroup;
                            }
                          });
                        });
                      });
                    }
                  });
                }
              });
            }
          });
        });
      }
    }
    // filtramos por código y nos quedamos con los no duplicados
    productList = [...new Map(productList.filter((e) => !e.esDuplicado).map((item) => [item.codigo, item])).values()];
    this.productService.setSendProductsToPallet(productList);
  }

  doubleModulo = (index: number) => {
    const copyModule: Modulo = this.utilsService.destructuringAndCopy(this.planogram.modulos[index]);
    const doubleModulo: Modulo = {
      ...copyModule,
      codigo: null,
      comentarios: [],
      agujeros: copyModule.agujeros.map((a) => ({
        ...a,
        codigo: null,
        colorBalda: '',
        comentarios: [],
        posiciones: a.posiciones.map((p) => ({ ...p, codigo: null, elementos: [] })),
        libres: a.libres !== null ? a.libres.map((l) => ({ ...l, codigo: null })) : null
      })),
      widthState: RACK_STATE.filter((f) => f.state === RackStateEnum.EMPTY)[0]
    };
    const doubleModuloIdx = index + 1;
    this.planogram.modulos.splice(doubleModuloIdx, 0, { ...doubleModulo });
    this.handledWidthState();
    if (doubleModulo.tipo.esPaletizado) {
      of(EMPTY)
        .pipe(delay(1))
        .subscribe((r) => this.handleCalcWidthBaseSupport(doubleModuloIdx));
    }
  };

  moduleFootersColorOnChanges(): Observable<ModuleFooterComponent[]> {
    const moduleFootersChanges$: Observable<QueryList<ModuleFooterComponent>> = this.moduleFooters.changes;
    return moduleFootersChanges$.pipe(
      map((elems) => elems.toArray()),
      filter((arrElems) => arrElems.length > 0),
      map((arr) => arr.sort(({ idxModulo: a }, { idxModulo: b }) => a - b))
    );
  }

  supportsHeaderColorOnChanges(): Observable<SupportHeaderComponent[]> {
    const supportsHeaderChanges$: Observable<QueryList<SupportHeaderComponent>> = this.supportHeaderComponents.changes;
    return supportsHeaderChanges$.pipe(
      map((elems) => elems.toArray()),
      filter((arrElems) => arrElems.length > 0),
      map((arr) => arr.sort(({ idxModulo: a }, { idxModulo: b }) => a - b))
    );
  }

  supportCPickersOnChanges(): Observable<MColorpickerComponent[]> {
    const suppCPickersChanges$: Observable<QueryList<MColorpickerComponent>> = this.suppCPickers.changes;
    const indexOfRow = (row: MColorpickerComponent) =>
      Array.from(this.elementRef.nativeElement.querySelectorAll(`.${this.queryClassSuppCPickers}`)).indexOf(
        (row as any).elementRef.nativeElement
      );
    const sortedSuppCPickers$ = suppCPickersChanges$.pipe(
      map((rows) => rows.toArray()),
      filter((rows) => rows.length > 1),
      map((rows) => rows.sort((a, b) => indexOfRow(a) - indexOfRow(b)))
    );
    return sortedSuppCPickers$;
  }

  // SE CONECTA DESDE EL HTML AL COMPONENTE COLORPICKER POR INCOMPATIBILIDAD EN LOS INDICES
  // openColorModule(idxModulo: number) {
  //   const colorPicker = this.moduleColorPickers.get(idxModulo) as MColorpickerComponent;
  //   colorPicker.showPanel();
  // }

  initPlanogramColors() {
    return of(EMPTY).pipe(
      take(1),
      delay(0),
      tap(() => {
        let startIndex = 0;
        this.planogram?.modulos.forEach((module, index) => {
          if (module.agujeros.length > 0) {
            // coloreamos la base
            const colorBase = module.agujeros[module.agujeros.length - 1].colorBalda;
            if (colorBase) {
              this.colorModuleBase(index, colorBase);
            }
            // save color of first module support element
            const initialColor = module.agujeros[0].colorBalda || '';
            // if color exists and all supports have the same color
            const allModuleColorsEqual =
              initialColor &&
              module.agujeros.filter((ag) => ag.colorBalda === initialColor).length === module.agujeros.length;
            // we set general module color (context menu colorpicker) equal to common color
            if (allModuleColorsEqual) {
              this.moduleColorPickers.get(startIndex)?.setColor(initialColor);
            }
            // calculate index
            const supportsLength = module.agujeros.length;
            startIndex += supportsLength + 1;
          } else {
            startIndex++;
          }
        });
      })
    );
  }

  setModuleColor(color: string, idxModulo: number) {
    // color base
    this.colorModuleBase(idxModulo, color);
    const supports = this.planogram.modulos[idxModulo].agujeros;
    // color supports
    if (supports.length > 0) {
      this.setSupportsColor(supports, idxModulo, color);
    }
  }

  colorModuleBase(idxModulo: number, color: string) {
    const baseModule = this.moduleFooters.get(idxModulo) as ModuleFooterComponent;
    baseModule.bgColor = color;
  }

  setIndividualSupportColor(
    color: string,
    supportHeaderComponent: SupportHeaderComponent,
    idxSupport: number,
    idxModulo: number
  ) {
    // seteamos el color en el modelo
    const agujero = this.planogram.modulos[idxModulo].agujeros[idxSupport];
    agujero.colorBalda = color;
    // seteamos el color seleccionado en el componente colorpicker
    supportHeaderComponent.bgColor = color;
    // si es base coloreamos por separado también la base del mismo color
    const isBase = this.planogram.modulos[idxModulo].agujeros.length === idxSupport + 1;
    if (isBase) {
      this.colorModuleBase(idxModulo, color);
    }
  }

  setSupportsColor(supports: Agujeros[], idxModulo: number, color: string) {
    // update color in data model
    supports.forEach((supp) => {
      supp.colorBalda = color;
    });
    // initialize index of range supports
    let startIndex = 0;
    let endIndex = supports.length;
    if (idxModulo !== 0) {
      // calculate range of indexes that we need to color
      for (let i = 0; i < idxModulo; i++) {
        const length = this.planogram.modulos[i].agujeros.length;
        startIndex += length;
        endIndex += length;
      }
    }
    // we color the supports of that module
    const moduleSupports = this.supportHeaderComponents.toArray().slice(startIndex, endIndex);
    moduleSupports.forEach((supp) => {
      supp.bgColor = color;
    });
  }

  // DRAG DROP SUPPORTS
  // eslint-disable-next-line complexity
  dropSupports = (event: CdkDragDrop<Agujeros[]>, idxModulo: number) => {
    // Si el módulo es paletizado y no tiene ningun soporte, añadimos la base
    const isPalletizedModule = this.isPalletizedModule(idxModulo);
    const hasSupport = event.container.data.length > 0 ? true : false;
    const base = this.planogram.modulos[idxModulo].tipo.base;

    if (isPalletizedModule && !hasSupport && base) {
      const calculatedBase = this.newPlanogramService.calculateBaseWidth(base.descripcionCorta);
      this.generateBase(idxModulo, calculatedBase);
    }

    if (event.previousContainer === event.container) {
      const tryingMovenBase =
        isPalletizedModule &&
        (event.previousIndex === event.previousContainer.data.length - 1 ||
          event.currentIndex === event.container.data.length - 1);
      if (!tryingMovenBase) {
        moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      }
    } else {
      if (event.previousContainer.id === 'baldasFrom') {
        const agujerosLength = this.planogram.modulos[idxModulo].agujeros.length;
        const support = event.previousContainer.data[event.previousIndex] as Agujeros;
        support.posiciones = [
          {
            codigo: null,
            numeroOrden: 1,
            comentarios: [],
            esBloqueo: false,
            elementos: []
          }
        ];
        let currentIndex = event.currentIndex;
        if (isPalletizedModule && agujerosLength === currentIndex) {
          currentIndex = event.currentIndex - 1;
        }
        this.addBaldasList(currentIndex, event.previousContainer.data[event.previousIndex], idxModulo);
      } else {
        this.applyModuleConfigToSupport(event, idxModulo);
        const currentArray = event.previousContainer.data;
        const targetArray = event.container.data;
        transferArrayItem(currentArray, targetArray, event.previousIndex, event.currentIndex);
        // if current array or target array has 5 or more supports, we resize
        const isNeededToResize = currentArray.length >= 5 || targetArray.length >= 5;
        if (isNeededToResize) {
          this.handledWidthState();
        }
      }
    }
  };

  private getModuleConfig(idxModulo: number) {
    return this.planogram.modulos[idxModulo].libresConfig ? this.planogram.modulos[idxModulo].libresConfig : null;
  }

  private isPalletizedModule(idxModulo: number) {
    const codigo = this.planogram.modulos[idxModulo].tipo.codigo;
    return codigo === 1 ? true : codigo === 3 ? true : false;
  }

  // eslint-disable-next-line complexity
  private createSupportAndConfiguration(support: Agujeros, idxModulo: number) {
    // const copySupport = this.utilsService.copyElement(support);
    const newAgujero = new CreateAgujeros(support);
    const enCentimetros = this.planogram.modulos[idxModulo].libresConfig.enCentimetros;
    const esMultiple = this.planogram.modulos[idxModulo].libresConfig.multiple;

    if (newAgujero.libres !== null) {
      if (newAgujero.libres.length < 2) {
        if (esMultiple) {
          newAgujero.libres[0].descripcion = 'Sin madera';
          newAgujero.libres.push({
            codigo: null,
            numeroOrdenTipo: 2,
            descripcion: 'Con madera',
            numeroAgujeros: 0,
            esCentimetros: false,
            numeroCentimetros: null
          });
        }
      } else {
        if (!esMultiple) {
          newAgujero.libres.splice(1, 1);
        }
      }
      if (enCentimetros) {
        newAgujero.libres.forEach((element) => {
          element.esCentimetros = true;
        });
      }
    }
    return this.utilsService.destructuringAndCopy(newAgujero);
  }

  // eslint-disable-next-line complexity
  private applyModuleConfigToSupport(event: CdkDragDrop<Agujeros[]>, idxModulo: number) {
    const moduleConfig = this.getModuleConfig(idxModulo);
    const libres = event.previousContainer.data[event.previousIndex].libres;
    if (libres !== null) {
      if (moduleConfig) {
        if (moduleConfig.enCentimetros) {
          libres.forEach((element) => {
            element.esCentimetros = true;
          });
        } else {
          libres.forEach((element) => {
            element.esCentimetros = false;
          });
        }

        if (moduleConfig.multiple) {
          const total = libres.reduce((accumulator) => accumulator);
          libres.push({
            codigo: null,
            numeroOrdenTipo: 1,
            descripcion: 'Sin madera',
            numeroAgujeros: 0,
            esCentimetros: total.esCentimetros,
            numeroCentimetros: null
          });
        } else if (libres.length > 1) {
          libres.splice(0, 1);
        }
      } else {
        if (libres.length > 1) {
          const evento = event.previousContainer.data[event.previousIndex].libres;
          if (evento !== null) {
            evento.splice(0, 1);
            evento[0].esCentimetros = false;
            evento[0].numeroAgujeros = 0;
            evento[0].numeroCentimetros = null;
          }
        }
      }
    }
  }

  private removeModuleConfiguration(idxModulo: number) {
    if (!this.planogram.modulos[idxModulo].agujeros.length) {
      this.planogram.modulos[idxModulo].libresConfig = {
        header: [{ id: 1, name: '' }],
        enCentimetros: false,
        multiple: false
      };
    }
  }

  private addBaldasList(currentIndex: number, item: Agujeros, idxModulo: number) {
    const newAgujero = this.createSupportAndConfiguration(item, idxModulo);
    this.planogram.modulos[idxModulo].agujeros.splice(currentIndex, 0, {
      ...newAgujero,
      codigo: null
    });
    this.handledWidthState();
  }

  deleteSupport(idxModulo: number, idxSupport: number) {
    if (this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones) {
      const productList = this.productService.extractProductsFromSupport(
        this.planogram.modulos[idxModulo].agujeros[idxSupport]
      );
      this.handleDeleteModuleAndSupp(productList);
    }
    this.planogram.modulos[idxModulo].agujeros.splice(idxSupport, 1);
    this.removeModuleConfiguration(idxModulo);
    this.handledWidthState();
  }

  increaseOrdecreaseAndSendToPallet(tornillo: Tornillo, increase = false) {
    // recorremos el resto de módulos en busca de los duplicados y decrementamos el num de apariciones
    this.planogram.modulos.forEach((planogram) => {
      // recorremos los módulos y actualizamos el número de posiciones y el estado
      planogram.agujeros.forEach((ag) => {
        if (ag?.posiciones?.length > 0) {
          ag.posiciones.forEach((pos) => {
            if (pos.elementos?.length > 0) {
              pos.elementos.forEach((ele) => {
                // si no es agrupación de tornillo
                if (!ele?.grupoTornillos && ele.tornillo) {
                  if (ele.tornillo.codigo === tornillo.codigo) {
                    const t = { ...ele.tornillo } as Tornillo;
                    if (!t.numApariciones || isNaN(t.numApariciones)) {
                      t.numApariciones = 1;
                    }
                    if (!increase) {
                      t.numApariciones--;
                    } else {
                      t.comentarios = JSON.parse(JSON.stringify(t.comentarios));
                      t.numApariciones++;
                    }
                    t.esDuplicado = t.numApariciones > 1;
                    ele.tornillo = t;
                  }
                } else {
                  //si lo es
                  ele.grupoTornillos?.alturas.forEach((alt) => {
                    alt.posiciones.forEach((posg) => {
                      posg.elementos.forEach((posgel) => {
                        if (posgel.tornillo?.codigo === tornillo.codigo) {
                          const t = { ...posgel.tornillo } as Tornillo;
                          if (!t.numApariciones || isNaN(t.numApariciones)) {
                            t.numApariciones = 1;
                          }
                          if (!increase) {
                            t.numApariciones--;
                          } else {
                            t.comentarios = JSON.parse(JSON.stringify(t.comentarios));
                            t.numApariciones++;
                          }
                          t.esDuplicado = t.numApariciones > 1;
                          posgel.tornillo = t;
                        }
                      });
                    });
                  });
                }
              });
            }
          });
        }
      });
    });
    if (tornillo.numApariciones === 1 && !increase) {
      this.productService.setSendProductsToPallet([tornillo]);
    }
  }

  // eslint-disable-next-line complexity
  deleteProduct = (
    tornillo: ProductItem,
    idxModulo: number,
    idxSupport: number,
    idxPosition: number,
    idxElement: number
  ) => {
    const posiciones = this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones;
    const elementos = posiciones[idxPosition].elementos;
    if (tornillo.esDuplicado) {
      this.increaseOrdecreaseAndSendToPallet(tornillo);
    } else {
      this.productService.setSendProductsToPallet([tornillo]);
    }
    elementos.splice(idxElement, 1);
    this.handledWidthState();
  };

  // eslint-disable-next-line complexity
  deleteProductInGroup(
    tornillo: ProductItem,
    idxModulo: number,
    idxSupport: number,
    idxPosition: number,
    idxElemento: number,
    idxAltura: number,
    idxGrupoPosicion: number,
    idxGroupElement: number
  ) {
    if (tornillo.esDuplicado) {
      this.increaseOrdecreaseAndSendToPallet(tornillo);
    } else {
      this.productService.setSendProductsToPallet([tornillo]);
    }
    const posiciones = this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones;
    const groupElements =
      posiciones[idxPosition].elementos[idxElemento].grupoTornillos?.alturas[idxAltura].posiciones[idxGrupoPosicion]
        .elementos;
    if (groupElements) {
      if (groupElements.length > 1) {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        groupElements.splice(idxGroupElement, 1);
        if (groupElements.length === 1) {
          posiciones[idxPosition].elementos.splice(idxElemento, 1);
          posiciones[idxPosition].elementos.splice(idxElemento, 0, {
            ...groupElements[0]
          });
        }
      } else {
        posiciones[idxPosition].elementos.splice(idxElemento, 1);
      }
    }
  }

  duplicateProduct(
    tornillo: ProductItem,
    idxModulo: number,
    idxSupport: number,
    idxPosition: number,
    idxElement: number
  ) {
    const posiciones = this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones;
    const elementos = posiciones[idxPosition].elementos;
    const group = JSON.parse(JSON.stringify(elementos[idxElement]));
    const newDuplicateElement: Elementos = {
      numeroOrden: group.numeroOrden,
      tipo: group.tipo,
      comentarios: group.comentarios,
      grupoTornillos: group.grupoTornillos,
      separador: null,
      tornillo
    };
    // hacemos hueco para el nuevo elemento duplicado y lo insertamos
    elementos.splice(idxElement + 1, 0, newDuplicateElement);
    this.increaseOrdecreaseAndSendToPallet(tornillo, true);
  }

  duplicateProductInGroup(
    tornillo: ProductItem,
    idxModulo: number,
    idxSupport: number,
    idxPosition: number,
    idxElemento: number,
    idxAltura: number,
    idxGrupoPosicion: number,
    idxGroupElement: number
  ) {
    const posiciones = this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones;
    const groupElements =
      posiciones[idxPosition].elementos[idxElemento].grupoTornillos?.alturas[idxAltura].posiciones[idxGrupoPosicion];
    const group = JSON.parse(JSON.stringify(groupElements?.elementos[idxGroupElement]));
    const newDuplicateElement: Elementos = {
      numeroOrden: group.numeroOrden,
      tipo: group.tipo,
      comentarios: group.comentarios,
      grupoTornillos: group.grupoTornillos,
      separador: null,
      tornillo
    };
    // hacemos hueco para el nuevo elemento duplicado y lo insertamos
    groupElements?.elementos.splice(idxGroupElement + 1, 0, newDuplicateElement);
    this.increaseOrdecreaseAndSendToPallet(tornillo, true);
  }

  private getHandleConfirmDialog(message: string) {
    const dialogConfirmDialogData: MDialogConfirmData = this.handledConfirmDialogo(message);
    return this.dialogService.openConfirm(dialogConfirmDialogData).afterClosed();
  }

  private vlModalConfirmation(
    variableLogistica: LogisticVariableItem[] | null,
    base: BaseModulo | null,
    agujero: Agujeros,
    containerId: string,
    isMoveItemInArray: boolean
  ): Observable<boolean> {
    if (variableLogistica !== null && variableLogistica?.length) {
      // if (!isMoveItemInArray) {
      const vlListCode = variableLogistica.map((vl) => vl.codigoVariableLogistica);
      if (agujero.esBase && base !== null) {
        if (agujero.esBase && !vlListCode.includes(LogisticVariablesEnum.PALE) && base.codigo === BasesEnum.PALETA) {
          return this.getHandleConfirmDialog(
            'El tornillo no está disponible en Palé, ¿Está seguro de colocarlo en la base de paletizada?'
          );
        }
        if (
          !vlListCode.includes(LogisticVariablesEnum.SEMIPALE) &&
          (base.codigo === BasesEnum.MEDIA_PALETA || base.codigo === BasesEnum.MEDIA_PALETA_MEDIA_PALETA)
        ) {
          return this.getHandleConfirmDialog(
            'El tornillo no está disponible en Medio Palé, ¿Está seguro de colocarlo en la base de medio paletizada?'
          );
        }
        if (
          base.codigo === BasesEnum.CUARTO_PALETA ||
          base.codigo === BasesEnum.CUARTO_PALETA_CUARTO_PALETA_CUARTO_PALETA
        ) {
          return this.getHandleConfirmDialog(
            'La variable logística Cuarto de palé no existe, ¿Está seguro de colocar el tornillo en la base de un cuarto de palé?'
          );
        }
        if (
          base.codigo === BasesEnum.CUARTO_PALETA ||
          base.codigo === BasesEnum.CUARTO_PALETA_CUARTO_PALETA_CUARTO_PALETA
        ) {
          return this.getHandleConfirmDialog(
            'La variable logística Cuarto de palé no existe, ¿Está seguro de colocar el tornillo en la base de un cuarto de palé?'
          );
        }
        if (base.codigo === BasesEnum.MEDIA_PALETA_CUARTO_PALETA && containerId.endsWith('1')) {
          return this.getHandleConfirmDialog(
            'La variable logística Cuarto de palé no existe, ¿Está seguro de colocar el tornillo en la base de un cuarto de palé?'
          );
        }
        if (
          base.codigo === BasesEnum.MEDIA_PALETA_CUARTO_PALETA &&
          containerId.endsWith('0') &&
          !vlListCode.includes(LogisticVariablesEnum.SEMIPALE)
        ) {
          return this.getHandleConfirmDialog(
            'El tornillo no está disponible en Medio Palé, ¿Está seguro de colocarlo en la base de medio paletizada?'
          );
        }
        if (base.codigo === BasesEnum.CUARTO_PALETA_MEDIA_PALETA && containerId.endsWith('0')) {
          return this.getHandleConfirmDialog(
            'La variable logística Cuarto de palé no existe, ¿Está seguro de colocar el tornillo en la base de un cuarto de palé?'
          );
        }
        if (
          base.codigo === BasesEnum.CUARTO_PALETA_MEDIA_PALETA &&
          containerId.endsWith('1') &&
          !vlListCode.includes(LogisticVariablesEnum.SEMIPALE)
        ) {
          return this.getHandleConfirmDialog(
            'El tornillo no está disponible en Medio Palé, ¿Está seguro de colocarlo en la base de medio paletizada?'
          );
        }
      } else {
        if (!vlListCode.includes(LogisticVariablesEnum.CAJA)) {
          const msjBase = 'El tornillo no está disponible en Caja, ¿Está seguro de colocarlo en la';
          if (agujero.esFuerza) {
            return this.getHandleConfirmDialog(`${msjBase} barra de fuerza?`);
          }
          return this.getHandleConfirmDialog(`${msjBase} balda?`);
        }
      }
    }
    return of(true);
  }

  // DRAG DROP ELEMENTOS

  // setImage(e: any) {
  //   const isNotSettedAndExists = !e.imgFile && this.getImgFromChildren(e.codigo);
  //   if (isNotSettedAndExists) {
  //     e.imgFile = this.getImgFromChildren(e.codigo);
  //   }
  // }

  // getImgFromChildren(code: number): string {
  //   return this.productItemComponents
  //     .toArray()
  //     .map((el) => ({ product: el.product, img: el.productImg }))
  //     .find((el) => el.product.codigo === code)?.img as string;
  // }

  // eslint-disable-next-line complexity
  dropElementos(event: CdkDragDrop<Elementos[]>, idxModulo: number, idxSupport: number, idxPosition: number) {
    let tornilloInt = null;
    const tipoModulo = this.planogram.modulos[idxModulo].tipo;
    const agujero = this.planogram.modulos[idxModulo].agujeros[idxSupport];
    if (event.previousContainer.id === 'productoFrom') {
      tornilloInt = event.previousContainer.data[event.previousIndex] as unknown as Tornillo;
    }

    if (
      event.previousContainer.id.startsWith('elements-list') ||
      event.previousContainer.id.startsWith('element-groups-list')
    ) {
      tornilloInt = event.previousContainer.data[event.previousIndex].tornillo as unknown as Tornillo;
      //
      // const code = tornilloInt.codigo;
      // tornilloInt.imgFile = this.getImgFromChildren(code);
      //
    }

    const variableLogistica = tornilloInt?.variablesLogisticas || null;
    const base = tipoModulo.base || null;
    const isMoveItemInArray = event.previousContainer.id === event.container.id;
    this.subs.add(
      this.vlModalConfirmation(variableLogistica, base, agujero, event.container.id, isMoveItemInArray).subscribe(
        (response) => {
          if (response) {
            if (isMoveItemInArray) {
              moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
            } else {
              if (event.previousContainer.id === 'productoFrom' || event.previousContainer.id === 'commentFrom') {
                let tornillo = null;
                let comentarios = null;
                if (event.previousContainer.id === 'productoFrom') {
                  tornillo = event.previousContainer.data[event.previousIndex] as unknown as Tornillo;
                } else {
                  comentarios = event.previousContainer.data[0] as unknown as Comentario;
                }
                const element: Elementos = {
                  numeroOrden: 0,
                  tipo: tornillo !== null ? 1 : 2,
                  tornillo,
                  comentarios: comentarios !== null ? [{ ...comentarios }] : null,
                  separador: null,
                  grupoTornillos: null
                };
                this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones[idxPosition].elementos.splice(
                  event.currentIndex,
                  0,
                  { ...element }
                );
                if (tornillo !== null) {
                  this.productService.setPutProductsToPallet([tornillo]);
                }
              } else {
                if (event.previousContainer.id === 'productoFrom' || event.previousContainer.id === 'commentFrom') {
                  let tornillo = null;
                  let comentarios = null;
                  if (event.previousContainer.id === 'productoFrom') {
                    tornillo = event.previousContainer.data[event.previousIndex] as unknown as Tornillo;
                  } else {
                    comentarios = event.previousContainer.data[0] as unknown as Comentario;
                  }
                  const element: Elementos = {
                    separador: null,
                    numeroOrden: 0,
                    tipo: tornillo !== null ? 1 : 2,
                    tornillo,
                    comentarios: comentarios !== null ? [{ ...comentarios }] : null,
                    grupoTornillos: null
                  };
                  this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones[idxPosition].elementos.splice(
                    event.currentIndex,
                    0,
                    { ...element }
                  );
                  if (tornillo !== null) {
                    this.productService.setPutProductsToPallet([tornillo]);
                  }
                } else {
                  transferArrayItem(
                    event.previousContainer.data,
                    event.container.data,
                    event.previousIndex,
                    event.currentIndex
                  );
                  if (event.previousContainer.id.startsWith('element-groups-list-')) {
                    if (event.previousContainer.data.length === 1) {
                      const arrayIndex = event.previousContainer.id.split('-');
                      const idxModuloOut = Number(arrayIndex[3]);
                      const idxSupportOut = Number(arrayIndex[4]);
                      const idxPositionOut = Number(arrayIndex[5]);
                      const idxAlturaOut = Number(arrayIndex[7]);
                      const idxAlturaPosicionOut = Number(arrayIndex[7]);

                      const elementGruopOut = this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[
                        idxPositionOut
                      ].elementos.findIndex(
                        (f) =>
                          f.grupoTornillos?.alturas[idxAlturaOut].posiciones[idxAlturaPosicionOut].elementos.length ===
                          1
                      );

                      transferArrayItem(
                        event.previousContainer.data,
                        this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[idxPositionOut]
                          .elementos,
                        0,
                        elementGruopOut
                      );

                      this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[
                        idxPositionOut
                      ].elementos.splice(elementGruopOut + 1, 1);
                    }
                  }
                }
              }
            }
            this.handledWidthState();
          }
        }
      )
    );
  }

  // DRAG DROP PRODUCTS
  dropTornillo(event: CdkDragDrop<Tornillo[]>) {
    if (event.previousContainer.id === event.container.id) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
  }

  dropGroupItems = (
    event: CdkDragDrop<Elementos[] | Tornillo[] | Comentario[]>,
    idxModulo: number,
    idxSupport: number,
    idxPosition: number,
    idxElemento: number
  ) => {
    const elementos: Elementos[] =
      this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones[idxPosition].elementos;
    const isElement = event.previousContainer.id.startsWith('elements-list-');
    const isElementGroup = event.previousContainer.id.startsWith('element-groups-list');
    const elementoIn: Elementos = elementos[idxElemento];
    const elementoOut = event.previousContainer.data[event.previousIndex] as unknown as Elementos;
    const isComment =
      event.previousContainer.id.startsWith('commentFrom') ||
      (elementoOut?.comentarios !== null && elementoOut?.comentarios?.length > 0);
    const isTornillo = event.previousContainer.id.startsWith('productoFrom');
    const tornillo = isTornillo
      ? (event.previousContainer.data[event.previousIndex] as unknown as Tornillo)
      : isElement && !isComment
      ? (event.previousContainer.data[event.previousIndex] as unknown as Elementos).tornillo
      : null;
    const comentario = event.previousContainer.id.startsWith('commentFrom')
      ? (event.previousContainer.data[event.previousIndex] as unknown as Comentario)
      : null;

    const variableLogistica = tornillo?.variablesLogisticas || null;
    const tipoModulo = this.planogram.modulos[idxModulo].tipo;
    const agujero = this.planogram.modulos[idxModulo].agujeros[idxSupport];
    const base = tipoModulo.base || null;
    const isMoveItemInArray = event.previousContainer.id === event.container.id;
    this.vlModalConfirmation(variableLogistica, base, agujero, event.container.id, isMoveItemInArray).subscribe(
      (response) => {
        if (response) {
          const grupoTornillo = this.buildGrupoTornillo(elementoIn, elementoOut, tornillo, comentario, null);
          this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones[idxPosition].elementos[idxElemento] = {
            ...elementoIn,
            tipo: 3,
            tornillo: null,
            comentarios: null,
            separador: null,
            grupoTornillos: { ...grupoTornillo }
          };

          if (isElement) {
            const arrayIndex = event.previousContainer.id.split('-');
            const idxModuloOut = Number(arrayIndex[2]);
            const idxSupportOut = Number(arrayIndex[3]);
            const idxPositionOut = Number(arrayIndex[4]);

            this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[idxPositionOut].elementos.splice(
              event.previousIndex,
              1
            );
          } else if (isElementGroup) {
            const arrayIndex = event.previousContainer.id.split('-');
            const idxModuloOut = Number(arrayIndex[3]);
            const idxSupportOut = Number(arrayIndex[4]);
            const idxPositionOut = Number(arrayIndex[5]);
            const idxElementoOut = Number(arrayIndex[6]);
            const idxAlturaOut = Number(arrayIndex[7]);
            const idxAlturaPosicionOut = Number(arrayIndex[7]);

            this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[idxPositionOut].elementos[
              idxElementoOut
            ].grupoTornillos?.alturas[idxAlturaOut].posiciones[idxPositionOut].elementos.splice(event.previousIndex, 1);

            if (event.previousContainer.data.length === 1) {
              const element =
                this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[idxPositionOut].elementos[
                  idxElementoOut
                ].grupoTornillos?.alturas[idxAlturaOut].posiciones[idxPositionOut].elementos[0];

              const elementGruopOut = this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[
                idxPositionOut
              ].elementos.findIndex(
                (f) => f.grupoTornillos?.alturas[idxAlturaOut].posiciones[idxAlturaPosicionOut].elementos.length === 1
              );

              this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[idxPositionOut].elementos.splice(
                elementGruopOut + 1,
                0,
                { ...(element as Elementos) }
              );

              this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[idxPositionOut].elementos.splice(
                elementGruopOut,
                1
              );
            }
          }
          if (isTornillo) {
            if (tornillo !== null) {
              this.productService.setPutProductsToPallet([tornillo]);
            }
          }
        }
      }
    );
  };

  buildGrupoTornillo = (
    elemento: Elementos,
    elementoIn: Elementos,
    tornillo: Tornillo | null,
    comentarios: Comentario | null,
    separador: Separador | null
  ) => {
    const newElement = {
      numeroOrden: 0,
      tipo: tornillo !== null ? 1 : 2,
      tornillo,
      comentarios: comentarios !== null ? [{ ...comentarios }] : null,
      separador,
      grupoTornillos: null
    };

    return {
      alturas: [
        {
          posiciones: [
            {
              codigo: null,
              numeroOrden: 1,
              esBloqueo: false,
              comentarios: [],
              elementos: [
                { ...elemento },
                tornillo === null && comentarios === null ? { ...elementoIn } : { ...newElement }
              ]
            }
          ],
          comentarios: [],
          codigo: null,
          numeroColgadores: null,
          numeroOrdenAgujero: 0,
          tipoSoporte: null,
          esBase: false,
          esBalda412: false,
          esInclinada: false,
          esFuerza: false,
          colorBalda: '',
          descripcion: '',
          libres: null
        }
      ],
      codigo: null,
      tipo: {
        codigo: 1,
        descripcionCorta: '',
        descripcionLarga: ''
      },
      esSustituto: true
    };
  };

  dropGroup(
    event: CdkDragDrop<any[]>,
    idxModulo: number,
    idxSupport: number,
    idxPosition: number,
    idxElement: number,
    idxAltura?: number,
    idxGrupoPosicion?: number,
    idxGroupElement?: number
  ) {
    if (event.previousContainer.id === event.container.id) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
  }

  dropGroupElement(
    event: CdkDragDrop<Elementos[]>,
    idxModulo: number,
    idxSupport: number,
    idxPosition: number,
    idxElement: number,
    idxAltura: number,
    idxGrupoPosicion: number
  ) {
    const tornilloVl = event.previousContainer.id.startsWith('elements-list-')
      ? event.previousContainer.data[event.previousIndex].tornillo
      : event.previousContainer.id === 'productoFrom'
      ? (event.previousContainer.data[event.previousIndex] as unknown as Tornillo)
      : event.previousContainer.id.startsWith('element-groups-list-')
      ? event.previousContainer.data[event.previousIndex].tornillo
      : null;
    const variableLogistica = tornilloVl?.variablesLogisticas || null;
    const tipoModulo = this.planogram.modulos[idxModulo].tipo;
    const agujero = this.planogram.modulos[idxModulo].agujeros[idxSupport];
    const base = tipoModulo.base || null;
    const isMoveItemInArray = event.previousContainer.id === event.container.id;
    this.subs.add(
      this.vlModalConfirmation(variableLogistica, base, agujero, event.container.id, isMoveItemInArray).subscribe(
        (response) => {
          if (response) {
            if (isMoveItemInArray) {
              moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
            } else {
              if (
                event.previousContainer.id === 'productoFrom' ||
                event.previousContainer.id.startsWith('elements-list-')
              ) {
                const tornillo = event.previousContainer.data[event.previousIndex] as unknown as Tornillo;
                const elemento: Elementos =
                  event.previousContainer.id === 'productoFrom'
                    ? {
                        numeroOrden: 0,
                        tipo: 1,
                        tornillo: { ...tornillo },
                        comentarios: null,
                        separador: null,
                        grupoTornillos: null
                      }
                    : event.previousContainer.data[event.previousIndex];
                this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones[idxPosition].elementos[
                  idxElement
                ].grupoTornillos?.alturas[idxAltura].posiciones[idxGrupoPosicion].elementos.splice(
                  event.currentIndex,
                  0,
                  {
                    ...elemento
                  }
                );
                if (event.previousContainer.id === 'productoFrom') {
                  this.productService.setPutProductsToPallet([tornillo]);
                } else {
                  const arrayIndex = event.previousContainer.id.split('-');
                  const idxModuloOut = Number(arrayIndex[2]);
                  const idxSupportOut = Number(arrayIndex[3]);
                  const idxPositionOut = Number(arrayIndex[4]);
                  this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[
                    idxPositionOut
                  ].elementos.splice(event.previousIndex, 1);
                }
              }
              if (event.previousContainer.id === 'commentFrom') {
                const comentario = event.previousContainer.data[event.previousIndex] as unknown as Comentario;
                const elemento: Elementos = {
                  numeroOrden: 0,
                  tipo: 2,
                  tornillo: null,
                  comentarios: comentario !== null ? [{ ...comentario }] : null,
                  separador: null,
                  grupoTornillos: null
                };
                this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones[idxPosition].elementos[
                  idxElement
                ].grupoTornillos?.alturas[idxAltura].posiciones[idxGrupoPosicion].elementos.splice(
                  event.currentIndex,
                  0,
                  {
                    ...elemento
                  }
                );
              }

              if (event.previousContainer.id.startsWith('element-groups-list-')) {
                transferArrayItem(
                  event.previousContainer.data,
                  event.container.data,
                  event.previousIndex,
                  event.currentIndex
                );

                if (event.previousContainer.data.length === 1) {
                  const arrayIndex = event.previousContainer.id.split('-');
                  const idxModuloOut = Number(arrayIndex[3]);
                  const idxSupportOut = Number(arrayIndex[4]);
                  const idxPositionOut = Number(arrayIndex[5]);
                  const idxAlturaOut = Number(arrayIndex[7]);
                  const idxAlturaPosicionOut = Number(arrayIndex[7]);

                  const elementGruopOut = this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[
                    idxPositionOut
                  ].elementos.findIndex(
                    (f) =>
                      f.grupoTornillos?.alturas[idxAlturaOut].posiciones[idxAlturaPosicionOut].elementos.length === 1
                  );

                  transferArrayItem(
                    event.previousContainer.data as Elementos[],
                    this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[idxPositionOut].elementos,
                    0,
                    elementGruopOut
                  );

                  this.planogram.modulos[idxModuloOut].agujeros[idxSupportOut].posiciones[
                    idxPositionOut
                  ].elementos.splice(elementGruopOut + 1, 1);
                }
              }
            }
          }
        }
      )
    );
  }

  dropGroupPosition(
    event: CdkDragDrop<Elementos[]>,
    idxModulo: number,
    idxSupport: number,
    idxPosition: number,
    idxElement: number,
    idxAltura: number,
    idxGrupoPosicion?: number,
    idxGroupElement?: number
  ) {
    if (event.previousContainer.id === event.container.id) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
  }

  // BASES
  private calculateBase(baseDescription: string) {
    return this.newPlanogramService.calculateBaseWidth(baseDescription);
  }

  private getSupportBase = (idxModulo: number): { supportBase: Agujeros | null; idxBase: number } => {
    const supportBaseLength = this.planogram.modulos[idxModulo].agujeros.length;
    const idxBase = supportBaseLength > 0 ? supportBaseLength - 1 : -1;
    return { supportBase: idxBase !== -1 ? this.planogram.modulos[idxModulo].agujeros[idxBase] : null, idxBase };
  };

  // TODO eliminar cuando se pruebe y se dé por OK el desarrollo de coloreado bases, baldas
  // changeBase(base: BaseModulo, idxModulo: number) {
  //   const calculatedBase = this.newPlanogramService.calculateBaseWidth(base.descripcionCorta);
  //   this.subs.push(
  //     this.checkElementsInBase(calculatedBase[0].elements, idxModulo).subscribe((applyChange) => {
  //       if (applyChange) {
  //         this.applyChangeBase(base, idxModulo);
  //       }
  //     })
  //   );
  // }

  changeBase(base: BaseModulo, idxModulo: number) {
    const colorBase: string = (this.moduleFooters.get(idxModulo) as ModuleFooterComponent).bgColor;
    const calculatedBase = this.newPlanogramService.calculateBaseWidth(base.descripcionCorta);
    this.subs.add(
      this.checkElementsInBase(calculatedBase[0].elements, idxModulo)
        .pipe(
          filter((applyChange) => applyChange),
          tap(() => this.applyChangeBase(base, idxModulo)),
          map(() => colorBase),
          filter((color) => Boolean(color)),
          delay(0),
          tap(() => {
            let moduLength = 0;
            for (let i = 0; i <= idxModulo; i++) {
              moduLength = moduLength + this.planogram.modulos[i].agujeros.length;
            }
            this.suppCPickers.get(moduLength - 1)?.setColor(colorBase);
          })
        )
        .subscribe()
    );
  }

  private checkElementsInBase = (
    positionsNewBase: number,

    idxModulo: number
  ): Observable<boolean> => {
    const { supportBase, idxBase } = this.getSupportBase(idxModulo);
    if (supportBase) {
      if (positionsNewBase < supportBase.posiciones.length) {
        let showMessageConfirm = false;
        if (supportBase.posiciones.some((s) => s.elementos.length)) {
          if (positionsNewBase > 1) {
            if (supportBase.posiciones.length > 2) {
              showMessageConfirm = supportBase.posiciones[2].elementos.length > 0;
            } else {
              showMessageConfirm = supportBase.posiciones[1].elementos.length > 0;
            }
          } else {
            if (supportBase.posiciones.length > 2) {
              showMessageConfirm =
                supportBase.posiciones[1].elementos.length > 0 || supportBase.posiciones[2].elementos.length > 0;
            } else {
              showMessageConfirm = supportBase.posiciones[1].elementos.length > 0;
            }
          }

          if (showMessageConfirm) {
            const dialogConfirmDialogData: MDialogConfirmData = this.handledConfirmDialogo(
              `Hay productos que podrian no mostrarse en la nueva configuracíón de la base ¿Esta seguro que desea continuar?`
            );
            return this.dialogService.openConfirm(dialogConfirmDialogData).afterClosed();
          }
        }
      }
    }
    return of(true);
  };

  private applyChangeBase = (base: BaseModulo, idxModulo: number) => {
    const calculatedBase = this.newPlanogramService.calculateBaseWidth(base.descripcionCorta);
    this.planogram.modulos[idxModulo].baseConfiguration = calculatedBase[0];
    this.planogram.modulos[idxModulo].tipo.base = base;
    this.planogram.modulos[idxModulo].tipo.calculatedBases = calculatedBase;
    if (this.planogram.modulos[idxModulo].agujeros[0]) {
      this.generateBase(idxModulo, calculatedBase);
    }
  };

  private handledConfirmDialogo = (message: string): MDialogConfirmData => ({
    message,
    infoLabel: `Confirmación`,
    confirmButtonLabel: `Aceptar`,
    cancelButtonLabel: `Cancelar`,
    state: 'default'
  });

  // eslint-disable-next-line complexity
  private generateBase(idxModulo: number, calculatedBase: CalculatedBase[]) {
    this.planogram.modulos[idxModulo].baseConfiguration = calculatedBase[0];
    const calculatedBaseElements = calculatedBase[0].elements;
    const supportBaseLength = this.planogram.modulos[idxModulo].agujeros.length;
    const idxBase = supportBaseLength > 0 ? supportBaseLength - 1 : supportBaseLength;
    const posicionesBackup: Posiciones[] =
      supportBaseLength > 0
        ? this.utilsService.destructuringAndCopy(this.planogram.modulos[idxModulo].agujeros[idxBase].posiciones)
        : [];
    const newPosicionesBase: Posiciones[] = this.utilsService.destructuringAndCopy(
      this.generateBasesPositions(calculatedBaseElements)
    );

    // TODO: Tomar posicionesBackup y mergeralo con la nueva configuracion de la base.
    // Si posicionesBackup.lenght es mayor que las nueva configuracion de posiciones de la base, los tornillos que no se puedan añadir vuelven a la paleta de productos.

    this.planogram.modulos[idxModulo].agujeros[idxBase] = {
      codigo: null,
      tipoSoporte: SupportTypeEnum.BALDA_NORMAL,
      numeroOrdenAgujero: 0,
      // numeroColgadores: 0,
      esBase: true,
      esBalda412: false,
      esInclinada: false,
      esFuerza: false,
      colorBalda: '',
      descripcion: '',
      libres: null,
      comentarios: [],
      posiciones: this.mergeBasesPositions(newPosicionesBase, posicionesBackup)
    };

    if (this.planogram.modulos[idxModulo].tipo.esPaletizado) {
      of(EMPTY)
        .pipe(delay(1))
        .subscribe((r) => this.handleCalcWidthBaseSupport(idxModulo));
    }
  }

  // eslint-disable-next-line complexity
  private mergeBasesPositions = (newPosicionesBase: Posiciones[], posicionesBackup: Posiciones[]) => {
    if (posicionesBackup.length) {
      if (posicionesBackup.some((s) => s.elementos.length)) {
        if (newPosicionesBase.length !== posicionesBackup.length) {
          if (newPosicionesBase.length > posicionesBackup.length) {
            posicionesBackup.forEach((p, idx) => {
              newPosicionesBase[idx] = p;
            });
          } else {
            const posicionesBackupInput = posicionesBackup.splice(0, newPosicionesBase.length);
            const posicionesBackupOutput = posicionesBackup;
            const productList = this.productService.extractProductsFromPosition(posicionesBackupOutput);
            this.productService.setSendProductsToPallet(productList);
            posicionesBackupInput.forEach((p, idx) => {
              newPosicionesBase[idx] = p;
            });
          }
          return newPosicionesBase;
        }
        return newPosicionesBase.map((m, idx) => ({ ...m, elementos: [...posicionesBackup[idx].elementos] }));
      }
    }
    return newPosicionesBase;
  };

  private generateBasesPositions(elements: number) {
    return Array(elements).fill({
      codigo: null,
      numeroOrden: 1,
      comentarios: [],
      esBloqueo: false,
      elementos: []
    });
  }

  deleteComment(idxModulo: number, idxSupport: number, idxPosition: number, idxElement: number) {
    this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones[idxPosition].elementos?.splice(idxElement, 1);
  }

  deleteGroupItemComment(
    idxModulo: number,
    idxSupport: number,
    idxPosition: number,
    idxElement: number,
    idxAltura: number,
    idxGroupPosition: number,
    idxGroupElement: number
  ) {
    const posiciones = this.planogram.modulos[idxModulo].agujeros[idxSupport].posiciones;
    const groupElements =
      posiciones[idxPosition].elementos[idxElement].grupoTornillos?.alturas[idxAltura].posiciones[idxGroupPosition]
        .elementos;
    if (groupElements) {
      if (groupElements.length > 1) {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        groupElements.splice(idxGroupElement, 1);
        if (groupElements.length === 1) {
          posiciones[idxPosition].elementos.splice(idxElement, 1);
          posiciones[idxPosition].elementos.splice(idxElement, 0, {
            ...groupElements[0]
          });
        }
      } else {
        posiciones[idxPosition].elementos.splice(idxElement, 1);
      }
    }
  }

  updatdePlangraSave = (planogram: Planograma) => {
    this.buildPlanogram(planogram);
  };

  trackByFnBaldas = (index: number, item: Agujeros) => item;
  trackByFnPosiciones = (index: number, item: Posiciones) => item;
  trackByFnTornillo = (index: number, item: Tornillo) => item;
  trackByFnModule = (index: number, item: Modulo) => item;
  trackByFnLibreLits = (index: number, item: { id: number; name: string }) => item;
}
