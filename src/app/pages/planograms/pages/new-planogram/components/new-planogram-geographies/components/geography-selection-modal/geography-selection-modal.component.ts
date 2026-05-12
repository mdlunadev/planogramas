import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output
} from '@angular/core';
import { MIconService } from '@mercadona/icons';
import { arrowRight1Svg, search1BoldSvg } from '@mercadona/icons/svg';
import { D_CET_TIPO_CENTRO } from '@pages/planograms/config/geographic-scope-grouper';
import {
  AdvanceListGeographicLimit,
  ExclusionesItem,
  ExclusionScopeType,
  GeographicActionEnum,
  GeographicActionType,
  GeographicGrouperTypes,
  GeographicOrderScopeEnum,
  GeographicOrderScopeTypes,
  GeographicScope,
  GeographicScopeEnum,
  GeographyRule,
  InclusionesItem,
  InclusionScopeType
} from '@pages/planograms/model';
import { GeographicalLimitsService } from '@pages/planograms/service/geographical-limits.service';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { FamiliasSummary, ProvinceItem } from 'app/api/models';
import { GeographicalLimitsItem } from 'app/api/models/geographies.interface';
import { forkJoin, Observable, of, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-geography-selection-modal',
  templateUrl: './geography-selection-modal.component.html',
  styleUrls: ['./geography-selection-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GeographySelectionModalComponent implements OnInit, OnDestroy {
  @Output() closeModal = new EventEmitter<{
    action: GeographicActionType;
    data?: unknown;
  }>();

  @Input() geographyRuleSelected: GeographyRule;
  @Input() geographyRules: GeographyRule[];
  @Input() inclusionEditable: boolean = true;
  @Input() action: GeographicActionType;
  @Input() ruleIndex: number;
  @Input() exclusionIndex: number;

  @Input() inclusionSelected: { inclusiones: number[]; selectAll: boolean };
  @Output() inclusionSelectedChange = new EventEmitter<{ inclusiones: number[]; selectAll: boolean }>();

  geographicAction = GeographicActionEnum;
  geographicScopeTypes = GeographicScopeEnum;
  filterScopeList: number[] | null = null;
  advancedList: AdvanceListGeographicLimit[] = [];
  geographicOrderScopeSelected: GeographicOrderScopeTypes;
  geographicGrouperSelected: { codigo: GeographicGrouperTypes; descripcion: string } | null;
  structurs: number[];
  familiesCode: number[];
  familiesSelected: FamiliasSummary[];
  planogramConversionType: number;
  subs = new Subscription();
  geographicScope: GeographicScope;
  searchText: string = '';
  tipoAmbitoInclusiones: InclusionScopeType;
  tipoAmbitoExclusiones: ExclusionScopeType;

  get advancedListIsEmpty() {
    return this.advancedList.length > 0 ? (this.advancedList.filter((f) => f.checked).length ? false : true) : true;
  }
  get selectAll(): boolean {
    return this.advancedList.filter((f) => !f.checked).length ? false : true;
  }

  get isInclusion() {
    return this.action === GeographicActionEnum.INCLUSION_ADD || this.action === GeographicActionEnum.INCLUSION_EDIT;
  }

  get searchFilter() {
    return this.searchText.length > 0;
  }

  // eslint-disable-next-line complexity
  get disablesInclusionEdit() {
    return this.geographyRuleSelected?.tiposAmbitosExclusion !== null
      ? this.action === this.geographicAction.INCLUSION_EDIT && this.geographyRuleSelected.tiposAmbitosExclusion.length
        ? true
        : false
      : false;
  }

  constructor(
    private changeDetectorRef: ChangeDetectorRef,
    public mIconService: MIconService,
    private newPlanogramService: NewPlanogramService,
    private geographicalLimitsService: GeographicalLimitsService,
    private planogramService: PlanogramService
  ) {
    mIconService.registerIcon(arrowRight1Svg, search1BoldSvg);
  }

  ngOnInit(): void {
    this.subs.add(this.planogramService.structurs$.subscribe((structurs) => (this.structurs = structurs)));
    this.subs.add(this.planogramService.familiesSelected$.subscribe((families) => (this.familiesSelected = families)));
    this.subs.add(
      this.newPlanogramService.planogramConversionType$.subscribe(
        (conversionType) => (this.planogramConversionType = conversionType)
      )
    );

    if (this.action === GeographicActionEnum.INCLUSION_EDIT) {
      this.subs.add(
        this.initListInclusion().subscribe((response) => {
          this.advancedList = response as AdvanceListGeographicLimit[];
          this.advancedList = [
            ...this.advancedList.map((m) => ({
              ...m,
              checkCompare: m.checked && this.inclusionSelected.inclusiones.includes(m.codigoItem)
            }))
          ];
          this.changeDetectorRef.detectChanges();
        })
      );
    }
    if (this.action === GeographicActionEnum.EXCLUSION_EDIT) {
      this.subs.add(
        this.initListExclusion().subscribe((response) => {
          this.advancedList = response as AdvanceListGeographicLimit[];
          this.changeDetectorRef.detectChanges();
        })
      );
    }
    this.filterScopeList = this.newPlanogramService.filterScope(
      this.action,
      this.geographyRules,
      this.ruleIndex,
      this.exclusionIndex
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  // eslint-disable-next-line complexity
  initListInclusion() {
    this.tipoAmbitoInclusiones = this.geographyRuleSelected.tiposAmbitosInclusion[0];

    this.geographicScope = this.newPlanogramService.getGeographicScopeByOrderScopeType(
      this.tipoAmbitoInclusiones.codigoOrdenAmbito
    );

    if (this.geographicScope) {
      this.geographicOrderScopeSelected = this.geographicScope.codigoOrdenAmbito;
      if (this.geographicScope.codigoTipoAmbito !== this.geographicScopeTypes.AGRUPADOR) {
        this.geographicGrouperSelected = null;
        return this.loadAdvancedList(this.geographicScope);
      }
      return of([
        {
          codigoItem: this.geographicOrderScopeSelected === GeographicOrderScopeEnum.PENINSULA_BALEARES ? 2 : 1,
          codigoOrderAmbito: this.geographicOrderScopeSelected,
          codigoTipoAmbito: this.tipoAmbitoInclusiones.codigoAmbito,
          esAgrupadorGeografico: true,
          agrupadorGeografico: this.tipoAmbitoInclusiones.agrupadorGeografico,
          checked: true,
          descripcion: this.tipoAmbitoInclusiones.descripcion
        }
      ]);
    }
    return of([]);
  }

  // eslint-disable-next-line complexity
  initListExclusion() {
    if (this.geographyRuleSelected.tiposAmbitosExclusion) {
      this.tipoAmbitoExclusiones = this.geographyRuleSelected.tiposAmbitosExclusion[this.exclusionIndex];
      this.geographicScope = this.newPlanogramService.getGeographicScopeByOrderScopeType(
        this.tipoAmbitoExclusiones.codigoOrdenAmbito
      );
      if (this.geographicScope) {
        this.geographicOrderScopeSelected = this.geographicScope.codigoOrdenAmbito;
        if (this.geographicScope.codigoTipoAmbito !== this.geographicScopeTypes.AGRUPADOR) {
          this.geographicGrouperSelected = null;
          return this.loadAdvancedList(this.geographicScope);
        }
        return of([
          {
            codigoItem: this.geographicOrderScopeSelected === GeographicOrderScopeEnum.PENINSULA_BALEARES ? 2 : 1,
            codigoOrderAmbito: this.geographicOrderScopeSelected,
            codigoTipoAmbito: this.tipoAmbitoExclusiones.codigoAmbito,
            esAgrupadorGeografico: true,
            agrupadorGeografico: this.tipoAmbitoExclusiones.agrupadorGeografico,
            checked: true,
            descripcion: this.tipoAmbitoExclusiones.descripcion
          }
        ]);
      }
    }
    return of([]);
  }

  // eslint-disable-next-line complexity
  getListScopes(selectScope: { geographicScope: GeographicScope }) {
    this.geographicScope = selectScope.geographicScope;
    if (this.geographicScope.codigoOrdenAmbito !== this.geographicOrderScopeSelected) {
      this.geographicOrderScopeSelected = this.geographicScope.codigoOrdenAmbito;
      if (this.geographicScope.esAgrupadorGeografico) {
        if (this.geographicScope.codigoAgrupadorGeografico !== this.geographicGrouperSelected) {
          this.geographicGrouperSelected = this.geographicScope.codigoAgrupadorGeografico;
          this.advancedList = [
            {
              codigoItem: this.geographicOrderScopeSelected === GeographicOrderScopeEnum.PENINSULA_BALEARES ? 2 : 1,
              codigoOrderAmbito: this.geographicOrderScopeSelected,
              codigoTipoAmbito: this.geographicScope.codigoTipoAmbito,
              esAgrupadorGeografico: true,
              agrupadorGeografico: this.geographicGrouperSelected,
              checked: this.isInclusion,
              descripcion: this.geographicScope.descripcion
            }
          ];
        }
      } else {
        this.geographicGrouperSelected = null;
        this.loadAdvancedList(this.geographicScope).subscribe((communities) => {
          this.advancedList = communities as AdvanceListGeographicLimit[];
          this.changeDetectorRef.detectChanges();
        });
      }
    }
  }

  // eslint-disable-next-line complexity
  loadAdvancedList(geographicScope: GeographicScope | null) {
    if (geographicScope) {
      switch (geographicScope.codigoTipoAmbito) {
        case this.geographicScopeTypes.COMUNIDAD:
          return this.getCommunities();
        case this.geographicScopeTypes.BLOQUE:
          return this.getLogisticsBlocks();
        case this.geographicScopeTypes.PROVINCIA:
          return this.getProvinces();
        case this.geographicScopeTypes.ZONA:
          return this.getComercialZones();
        case this.geographicScopeTypes.CENTRO:
          return this.getCenters();
      }
    }

    return of();
  }

  // eslint-disable-next-line complexity
  getPayload(structur: number) {
    const inclusiones: number[] = [];
    if (this.action === GeographicActionEnum.EXCLUSION_ADD || this.action === GeographicActionEnum.EXCLUSION_EDIT) {
      if (this.geographyRuleSelected.tiposAmbitosInclusion[0].codigoAmbito === GeographicScopeEnum.AGRUPADOR) {
        if (this.geographyRuleSelected.tiposAmbitosInclusion[0].agrupadorGeografico)
          inclusiones.push(this.geographyRuleSelected.tiposAmbitosInclusion[0].agrupadorGeografico?.codigo);

        return {
          codigoEstructura: structur,
          codigoTipo: D_CET_TIPO_CENTRO.codigoTipoCentro,
          esMntoTallas: true,
          ...this.getPayloadByType(inclusiones)
        };
      }

      if (
        this.geographyRuleSelected.tiposAmbitosInclusion[0].codigoAmbito !== GeographicScopeEnum.AGRUPADOR &&
        !this.geographyRuleSelected.tiposAmbitosInclusion[0].esTodo
      ) {
        this.geographyRuleSelected.tiposAmbitosInclusion[0].inclusiones.forEach((inclusion) =>
          inclusiones.push(inclusion.codigo)
        );

        return {
          codigoEstructura: structur,
          codigoTipo: D_CET_TIPO_CENTRO.codigoTipoCentro,
          esMntoTallas: true,
          ...this.getPayloadByType(inclusiones)
        };
      }
    }

    return {
      codigoEstructura: structur,
      codigoTipo: D_CET_TIPO_CENTRO.codigoTipoCentro,
      esMntoTallas: true
    };
  }

  // eslint-disable-next-line complexity
  getPayloadByOrdenScope(inclusiones: number[]) {
    switch (this.codeOrdenScope()) {
      case GeographicOrderScopeEnum.COMUNIDAD:
        return { codigosComunidades: inclusiones };
      case GeographicOrderScopeEnum.PROVINCIA:
        return { codigosProvincias: inclusiones };
      case GeographicOrderScopeEnum.BLOQUE:
        return { codigosBloques: inclusiones };
      case GeographicOrderScopeEnum.ZONA:
        return { codigosZonas: inclusiones };
      case GeographicOrderScopeEnum.CENTRO:
        return { codigosCentros: inclusiones };
    }

    return {};
  }

  getPayloadByType(inclusiones: number[]) {
    if (this.geographyRuleSelected.tiposAmbitosInclusion[0].codigoAmbito === GeographicScopeEnum.AGRUPADOR) {
      return { codigoAgrupador: inclusiones[0] };
    }

    if (
      this.geographicScope.codigoOrdenAmbito === this.geographyRuleSelected.tiposAmbitosInclusion[0].codigoOrdenAmbito
    ) {
      return { codigos: inclusiones };
    }

    return this.getPayloadByOrdenScope(inclusiones);
  }

  codeOrdenScope() {
    return this.geographyRuleSelected.tiposAmbitosInclusion[0].codigoOrdenAmbito;
  }

  getCommunities() {
    const concatObservable: Observable<GeographicalLimitsItem[]>[] = [];
    // this.structurs.forEach((structur) => {
    concatObservable.push(
      this.geographicalLimitsService.getCommunities(this.getPayload(this.structurs.includes(0) ? 2 : this.structurs[0]))
    );
    // });
    return forkJoin(concatObservable).pipe(
      map((c) => c.flat().map((a) => ({ codigo: a.codigo, nombre: a.nombre }))),
      map((c) => c.flat().map((a) => this.handledMap(a, this.geographyRuleSelected)))
    );
  }

  getLogisticsBlocks() {
    const concatObservable: Observable<GeographicalLimitsItem[]>[] = [];
    // this.structurs.forEach((structur) => {
    concatObservable.push(
      this.geographicalLimitsService.getLogisticsBlocks(
        this.getPayload(this.structurs.includes(0) ? 2 : this.structurs[0])
      )
    );
    // });
    return forkJoin(concatObservable).pipe(
      map((c) => c.flat().map((a) => ({ codigo: a.codigo, nombre: a.nombre }))),
      map((c) => c.flat().map((a) => this.handledMap(a, this.geographyRuleSelected)))
    );
  }

  getProvinces() {
    const concatObservable: Observable<ProvinceItem[]>[] = [];
    // this.structurs.forEach((structur) => {
    concatObservable.push(
      this.geographicalLimitsService.getProvinces(this.getPayload(this.structurs.includes(0) ? 2 : this.structurs[0]))
    );
    // });
    return forkJoin(concatObservable).pipe(
      map((c) => c.flat().map((a) => ({ codigo: a.codigo, nombre: a.nombre }))),
      map((c) => c.flat().map((a) => this.handledMap(a, this.geographyRuleSelected)))
    );
  }

  getComercialZones() {
    const concatObservable: Observable<GeographicalLimitsItem[]>[] = [];
    // this.structurs.forEach((structur) => {
    concatObservable.push(
      this.geographicalLimitsService.getComercialZones(
        this.getPayload(this.structurs.includes(0) ? 2 : this.structurs[0])
      )
    );
    // });
    return forkJoin(concatObservable).pipe(
      map((c) => c.flat().map((a) => ({ codigo: a.codigo, nombre: a.nombre }))),
      map((c) => c.flat().map((a) => this.handledMap(a, this.geographyRuleSelected))),
      map((z) =>
        z.filter(
          // eslint-disable-next-line complexity
          (a) =>
            ((this.structurs.includes(0) || this.structurs.includes(2)) && a.codigoItem !== 99) ||
            (this.structurs.includes(1) && a.codigoItem !== 77)
        )
      )
    );
  }

  getCenters() {
    const concatObservable: Observable<GeographicalLimitsItem[]>[] = [];
    // this.structurs.forEach((structur) => {
    concatObservable.push(
      this.geographicalLimitsService.getCenters(this.getPayload(this.structurs.includes(0) ? 2 : this.structurs[0]))
    );
    // });
    return forkJoin(concatObservable).pipe(
      map((c) =>
        c
          .flat()
          .map((a) => ({ codigo: a.codigo, nombre: a.nombre }))
          .sort((a, b) => (a.codigo > b.codigo ? 1 : -1))
      ),
      map((c) => c.flat().map((a) => this.handledMap(a, this.geographyRuleSelected)))
    );
  }

  private handledMap(advancedListItem: GeographicalLimitsItem, data: GeographyRule): AdvanceListGeographicLimit {
    switch (this.action) {
      case GeographicActionEnum.INCLUSION_EDIT:
        return this.handledMapInclusiones(advancedListItem, data.tiposAmbitosInclusion);

      case GeographicActionEnum.EXCLUSION_EDIT:
        return this.handledMapExclusiones(advancedListItem, data.tiposAmbitosExclusion);

      default:
        return this.handledMapInclusionesDefault(advancedListItem, data.tiposAmbitosInclusion);
    }
  }

  // eslint-disable-next-line complexity
  private handledMapInclusiones(
    advancedListItem: GeographicalLimitsItem,
    dataCompare: InclusionScopeType[]
  ): AdvanceListGeographicLimit {
    const descripcion = this.checkGeographicSelected(advancedListItem);
    const advanceListGeographicLimit = this.checkAdvanceListGeographicLimit(advancedListItem, descripcion, true);

    if (dataCompare.length) {
      const isChecked = this.isChecked(dataCompare, advancedListItem);
      return {
        ...advanceListGeographicLimit,
        checked:
          this.geographicOrderScopeSelected === dataCompare[0].codigoOrdenAmbito
            ? dataCompare[0].esTodo || isChecked
            : true
      };
    }
    return advanceListGeographicLimit;
  }

  private handledMapInclusionesDefault(
    advancedListItem: GeographicalLimitsItem,
    dataCompare: InclusionScopeType[]
  ): AdvanceListGeographicLimit {
    const descripcion = this.checkGeographicSelected(advancedListItem);
    const advanceListGeographicLimit = this.checkAdvanceListGeographicLimit(advancedListItem, descripcion, true);

    if (dataCompare.length) {
      return { ...advanceListGeographicLimit, checked: false };
    }
    return advanceListGeographicLimit;
  }

  // eslint-disable-next-line complexity
  private handledMapExclusiones(
    advancedListItem: GeographicalLimitsItem,
    dataCompare: ExclusionScopeType[] | null
  ): AdvanceListGeographicLimit {
    const descripcion = this.checkGeographicSelected(advancedListItem);
    const advanceListGeographicLimit = this.checkAdvanceListGeographicLimit(advancedListItem, descripcion, false);
    if (dataCompare)
      if (dataCompare.length) {
        const ambito = dataCompare.find((f) => f.codigoAmbito === this.geographicScope?.codigoTipoAmbito);
        const isChecked = ambito?.exclusiones.filter((f) => f.codigo === advancedListItem.codigo).length ? true : false;
        return { ...advanceListGeographicLimit, checked: isChecked };
      }
    return advanceListGeographicLimit;
  }

  isChecked(dataCompare: InclusionScopeType[], advancedListItem: GeographicalLimitsItem) {
    return dataCompare[0].inclusiones.filter((f) => f.codigo === advancedListItem.codigo).length ? true : false;
  }

  checkGeographicSelected(advancedListItem: GeographicalLimitsItem) {
    return this.geographicOrderScopeSelected === GeographicOrderScopeEnum.ZONA
      ? `Zona ${advancedListItem.codigo}`
      : advancedListItem.nombre;
  }

  checkAdvanceListGeographicLimit(advancedListItem: GeographicalLimitsItem, descripcion: string, checked: boolean) {
    return {
      codigoItem: advancedListItem.codigo,
      codigoOrderAmbito: this.geographicOrderScopeSelected,
      codigoTipoAmbito: this.geographicScope.codigoTipoAmbito,
      esAgrupadorGeografico: false,
      agrupadorGeografico: null,
      checked,
      descripcion
    };
  }

  inputChange = () => {
    this.advancedList = [
      ...this.advancedList.map((element) => ({
        ...element,
        checked: !this.selectAll && element.checked ? true : false
      }))
    ];
  };

  trackByFn = (index: number, item: unknown) => item;

  checkAdvancedList = ($event: boolean, item: AdvanceListGeographicLimit) => {
    this.advancedList.forEach((d) => {
      if (d.codigoItem === item.codigoItem) {
        d.checked = $event;
      }
    });
  };

  checkSelectAll = ($event: boolean, advancedList: AdvanceListGeographicLimit[]) => {
    advancedList.map((item) => (item.checked = $event));
    this.changeDetectorRef.detectChanges();
  };

  // eslint-disable-next-line complexity
  saveChange = () => {
    if (this.action === GeographicActionEnum.INCLUSION_ADD || this.action === GeographicActionEnum.INCLUSION_EDIT) {
      const tipoAmbitoInclusiones: InclusionScopeType = {
        esTodo: this.selectAll,
        codigoAmbito: this.geographicScope?.codigoTipoAmbito,
        codigoOrdenAmbito: this.geographicOrderScopeSelected,
        agrupadorGeografico: this.geographicScope.codigoAgrupadorGeografico,
        descripcion: this.geographicScope.descripcion,
        descripcionCorta: this.geographicScope.descripcion,
        inclusiones: this.selectAll
          ? [
              {
                codigo: 0,
                codigoInclusion: null,
                nombre:
                  this.geographicOrderScopeSelected === GeographicOrderScopeEnum.BLOQUE ||
                  this.geographicOrderScopeSelected === GeographicOrderScopeEnum.CENTRO
                    ? 'Todos'
                    : 'Todas'
              }
            ]
          : this.advancedListMapInclusionesItem()
      };
      if (this.geographicScope.codigoAgrupadorGeografico) {
        tipoAmbitoInclusiones.inclusiones = [
          {
            codigo: this.geographicScope.codigoAgrupadorGeografico.codigo,
            codigoInclusion: null,
            nombre: this.geographicScope.descripcion
          }
        ];
      }
      //TODO:

      this.inclusionSelectedChange.emit({
        inclusiones: tipoAmbitoInclusiones.inclusiones.map((m) => m.codigo),
        selectAll: this.selectAll
      });
      this.closeModal.emit({ action: this.action, data: tipoAmbitoInclusiones });
    } else {
      const tipoAmbitoExclusion: ExclusionScopeType = {
        codigoAmbito: this.geographicScope?.codigoTipoAmbito,
        codigoOrdenAmbito: this.geographicOrderScopeSelected,
        agrupadorGeografico: this.geographicScope.codigoAgrupadorGeografico,
        descripcion: this.geographicScope.descripcion,
        descripcionCorta: this.geographicScope.descripcion,
        exclusiones: []
      };
      if (this.geographicScope.codigoAgrupadorGeografico) {
        tipoAmbitoExclusion.exclusiones = [
          {
            codigo: this.geographicScope.codigoAgrupadorGeografico.codigo,
            codigoExclusion: null,
            nombre: this.geographicScope.descripcion
          }
        ];
      } else {
        tipoAmbitoExclusion.exclusiones = this.advancedListMapExclusionesItem();
      }
      this.closeModal.emit({ action: this.action, data: tipoAmbitoExclusion });
    }
  };

  advancedListMapInclusionesItem(): InclusionesItem[] {
    return this.advancedList
      .filter((f) => f.checked)
      .map((al) => ({
        codigo: al.codigoItem,
        codigoInclusion: this.tipoAmbitoInclusiones?.inclusiones?.length
          ? this.tipoAmbitoInclusiones.inclusiones.find((f) => f.codigo === al.codigoItem)?.codigoInclusion || null
          : null,
        nombre: al.descripcion
      }));
  }

  advancedListMapExclusionesItem(): ExclusionesItem[] {
    return this.advancedList
      .filter((f) => f.checked)
      .map((al) => ({
        codigo: al.codigoItem,
        codigoExclusion: this.tipoAmbitoExclusiones?.exclusiones?.length
          ? this.tipoAmbitoExclusiones.exclusiones.find((f) => f.codigo === al.codigoItem)?.codigoExclusion || null
          : null,
        nombre: al.descripcion
      }));
  }
}
