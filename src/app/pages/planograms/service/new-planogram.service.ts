import { Injectable } from '@angular/core';
import {
  CreatePlanogramType,
  ExclusionScopeType,
  GeographicActionEnum,
  GeographicActionType,
  GeographicScope,
  GeographyRule,
  InclusionScopeType
} from '@pages/planograms/model';
import {
  Agujeros,
  CalculatedBase,
  Comentario,
  Elementos,
  FamiliasSummary,
  GrupoTornillos,
  IndexElements,
  Libre,
  Modulo,
  Planograma,
  Posiciones,
  SavePlanogramGeographicExclusionsRequest,
  SavePlanogramGeographicInclusionsRequest,
  SavePlanogramGeographicRule,
  SavePlanogramGrupoTornillosRequest,
  SavePlanogramRequest,
  Tornillo
} from 'app/api/models';
import { BehaviorSubject, Observable, ReplaySubject, Subject } from 'rxjs';
import { ConversionPlanogramEnum, ConversionPlanogramType } from '../config/conversion-planogram-type';
import { D_CET_TIPO_AMBITO } from './../config/geographic-scope-grouper';
import {
  GeographicOrderScopeEnum,
  GeographicOrderScopeTypes,
  GeographicScopeEnum,
  GeographicScopeTypes
} from './../model/geographic-scope-group-type';

@Injectable({
  providedIn: 'root'
})
export class NewPlanogramService {
  private createPlanogramTypeSource = new ReplaySubject<CreatePlanogramType>(1);
  private geographicRulesSource = new ReplaySubject<GeographyRule[]>(1);
  private geographicRulesSummarySource = new ReplaySubject<string>(1);
  private planogramConversionTypeObserver = new BehaviorSubject<ConversionPlanogramType>(
    ConversionPlanogramEnum.NORMAL
  );
  private typeEightStoreObserver = new BehaviorSubject<boolean>(false);
  private planogramCopyBS = new BehaviorSubject<Planograma | null>(null);
  public readonly planogramCopy$ = this.planogramCopyBS.asObservable();
  // private runDragAndropConnectionObserver = new ReplaySubject<boolean>();
  // private connectedToRacksObserver = new BehaviorSubject<string[]>([]);
  // private connectedToSupportsObserver = new BehaviorSubject<string[]>([]);
  // private connectedToPositionsObserver = new BehaviorSubject<string[]>([]);
  // private connectedToProductsObserver = new BehaviorSubject<string[]>([]);
  // private connectedToAlturasObserver = new BehaviorSubject<string[]>([]);
  // private connectedToGrupoPosicionesObserver = new BehaviorSubject<string[]>([]);
  // private connectedToGrupoElementosObserver = new BehaviorSubject<string[]>([]);
  // private connectedToCommentsObserver = new BehaviorSubject<string[]>([]);

  // private baseConfigurationObserver = new Subject<CalculatedBase>();
  private indexElementObserver = new Subject<IndexElements>();

  get indexElement$(): Observable<IndexElements> {
    return this.indexElementObserver.asObservable();
  }

  get createPlanogramType$(): Observable<CreatePlanogramType> {
    return this.createPlanogramTypeSource.asObservable();
  }

  get geographicRules$(): Observable<GeographyRule[]> {
    return this.geographicRulesSource.asObservable();
  }
  get geographicRulesSummary$(): Observable<string> {
    return this.geographicRulesSummarySource.asObservable();
  }
  get planogramConversionType$(): Observable<ConversionPlanogramType> {
    return this.planogramConversionTypeObserver.asObservable();
  }
  get typeEightStore$(): Observable<boolean> {
    return this.typeEightStoreObserver.asObservable();
  }

  // get runDragAndropConnection$(): Observable<boolean> {
  //   return this.runDragAndropConnectionObserver.asObservable();
  // }
  // get connectedToRacks$(): Observable<string[]> {
  //   return this.connectedToRacksObserver.asObservable();
  // }
  // get connectedToSupports$(): Observable<string[]> {
  //   return this.connectedToSupportsObserver.asObservable();
  // }
  // get connectedToPositions$(): Observable<string[]> {
  //   return this.connectedToPositionsObserver.asObservable();
  // }
  // get conectedToProducts$(): Observable<string[]> {
  //   return this.connectedToProductsObserver.asObservable();
  // }
  // get connectedToComments$(): Observable<string[]> {
  //   return this.connectedToCommentsObserver.asObservable();
  // }

  // get conectedToGroups$(): Observable<string[]> {
  //   return this.connectedToAlturasObserver.asObservable();
  // }

  // get conectedToGroupsPositions$(): Observable<string[]> {
  //   return this.connectedToGrupoPosicionesObserver.asObservable();
  // }

  // get conectedToGroupsElements$(): Observable<string[]> {
  //   return this.connectedToGrupoElementosObserver.asObservable();
  // }

  // get calculatedBase$(): Observable<CalculatedBase> {
  //   return this.baseConfigurationObserver.asObservable();
  // }

  constructor() {}

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setIndexElement = (index: any): void => {
    this.indexElementObserver.next(index);
  };

  setCreatePlanogramType = (createPlanogramType: CreatePlanogramType): void => {
    this.createPlanogramTypeSource.next(createPlanogramType);
  };

  setGeographicRules = (geographicRules: GeographyRule[]): void => {
    this.geographicRulesSource.next(geographicRules);
  };

  setGeographicRulesSummary = (geographicRulesSummary: string): void => {
    this.geographicRulesSummarySource.next(geographicRulesSummary);
  };

  setPlanogramConversionType = (planogramType: ConversionPlanogramType): void =>
    this.planogramConversionTypeObserver.next(planogramType);

  setTypeEightStore = (typeEightStore: boolean): void => this.typeEightStoreObserver.next(typeEightStore);

  setPlanogramCopy(planogramCopy: Planograma | null) {
    this.planogramCopyBS.next(planogramCopy);
  }

  // applyConnectionDragAndDrop = (): void => this.runDragAndropConnectionObserver.next(true);

  // setConnectedToRacks = (connectedToRacks: string[]) => this.connectedToRacksObserver.next(connectedToRacks);

  // setConnectedToSupports = (connectedToSupports: string[]) =>
  //   this.connectedToSupportsObserver.next(connectedToSupports);

  // setConnectedToPositions = (connectedToPositions: string[]) =>
  //   this.connectedToPositionsObserver.next(connectedToPositions);

  // setConnectedToProducts = (connectedToProducts: string[]) =>
  //   this.connectedToProductsObserver.next(connectedToProducts);

  // setConnectedToGrupoAlturas = (connectedToGroupAlturas: string[]) =>
  //   this.connectedToAlturasObserver.next(connectedToGroupAlturas);

  // setConnectedToGrupoPosiciones = (connectedToGroupPosiciones: string[]) =>
  //   this.connectedToGrupoPosicionesObserver.next(connectedToGroupPosiciones);

  // setConnectedToGrupoElementos = (connectedToGroupElementos: string[]) =>
  //   this.connectedToGrupoElementosObserver.next(connectedToGroupElementos);

  // setConnectedToComments = (connectedToComments: string[]) =>
  //   this.connectedToCommentsObserver.next(connectedToComments);

  // setBaseConfiguration = (calculatedBase: CalculatedBase) => {
  //   this.baseConfigurationObserver.next(calculatedBase);
  // };

  getGeographicScopeByOrderScopeType(orderScopeType: GeographicOrderScopeTypes): GeographicScope {
    const geographicScope = D_CET_TIPO_AMBITO.filter((f) => f.codigoOrdenAmbito === orderScopeType);
    return geographicScope[0];
  }
  getOrderScopeTypeByGeographicScope(
    geographicScopeTypes: GeographicScopeTypes,
    geographicGrouperTypes: { codigo: number; descripcion: string } | null
  ): GeographicOrderScopeTypes {
    const geographicScopeList = D_CET_TIPO_AMBITO.filter((f) => f.codigoTipoAmbito === geographicScopeTypes);
    if (geographicGrouperTypes) {
      return geographicScopeList.filter((f) => f.codigoAgrupadorGeografico?.codigo === geographicGrouperTypes.codigo)[0]
        .codigoOrdenAmbito;
    }
    return geographicScopeList[0].codigoOrdenAmbito;
  }

  // eslint-disable-next-line complexity
  savePlanogramMap = (planogram: Planograma): SavePlanogramRequest => ({
    codigo: planogram.codigo || null,
    estado: planogram.estado || null,
    esOchoAsterisco: planogram.esOchoAsterisco,
    numeroModulos: this.calculateNumberOfModules(planogram.modulos),
    descripcion: planogram.descripcion,
    codigoTalla: planogram.codigoTalla || null,
    codigoVersionParrilla: planogram.codigoVersionParrilla || null,
    familias: this.saveFamiliasMap(planogram.familias),
    tipo: planogram.tipo.codigo,
    geografia: planogram.geografia,
    alias: '',
    comentarios: planogram.comentarios?.length ? planogram.comentarios[0].comentario : null,
    reglas: this.savePlanogramRulesMap(planogram.reglas),
    modulos: planogram.modulos.length ? this.saveModulosMap(planogram.modulos) : []
  });

  calculateNumberOfModules = (modulos: Modulo[]) => modulos.map((m) => m.tipo.numeroEspacio).reduce((a, b) => a + b, 0);

  saveFamiliasMap = (familias: FamiliasSummary[]) =>
    familias.map((m) => ({
      codigoFamilia: m.codigoFamilia,
      versionFamilia: m.versionFamilia,
      codigoEstructura: m.estructura.codigoEstructura,
      localeEstructura: m.estructura.localeEstructura,
      esFamiliaMMFF: m.esFamiliaMMFF,
      esFamiliaBorrada: m.esFamiliaBorrada
    }));

  private savePlanogramRulesMap = (rules: GeographyRule[]): SavePlanogramGeographicRule[] =>
    rules.map((m) => ({
      codigo: m.codigo || null,
      inclusiones: this.getSaveGeographicInclusion(m.tiposAmbitosInclusion),
      exclusiones: this.getSaveGeographicExclusion(m.tiposAmbitosExclusion)
    }));

  private saveModulosMap = (modulos: Modulo[]) =>
    // eslint-disable-next-line complexity
    modulos.map((m, idx) => ({
      codigo: m.codigo || null,
      numeroOrden: idx + 1,
      comentarios: m.comentarios.length ? m.comentarios[0].comentario : null,
      comentariosBase: m.comentariosBase.length ? m.comentariosBase[0].comentario : null,
      tipo: m.tipo.codigo,
      base: m.tipo.base?.codigo || null,
      configuracion: m.configuracion.codigo,
      agujeros: m.agujeros.length ? this.saveAgujerosMap(m.agujeros, m) : null
    }));

  private saveAgujerosMap = (agujeros: Agujeros[], modulo: Modulo) =>
    // eslint-disable-next-line complexity
    agujeros.reverse().map((a, idx) => ({
      codigo: a.codigo || null,
      numeroOrdenAgujero: idx,
      esBalda412: a.esBalda412,
      esInclinada: a.esInclinada,
      esFuerza: a.esFuerza,
      colorBalda: a.colorBalda,
      comentarios: a.comentarios.length ? a.comentarios[0].comentario : null,
      libres: a.libres?.length ? this.saveLibresMap(a.libres, modulo.libresConfig.header) : null,
      posiciones: a.posiciones.length ? this.savePosicionesMap(a.posiciones) : null
    }));

  private saveLibresMap = (libres: Libre[], libreConfigHeader: { id: number; name: string }[]) =>
    libres.map((l, idx) => ({
      codigo: l.codigo || null,
      numeroOrdenTipo: idx,
      descripcion: libreConfigHeader[idx].name,
      numeroAgujeros: l.numeroAgujeros,
      esCentimetros: l.esCentimetros,
      numeroCentimetros: l.numeroCentimetros
    }));

  private savePosicionesMap = (posiciones: Posiciones[]) =>
    // eslint-disable-next-line complexity
    posiciones.map((p, idx) => ({
      codigo: p.codigo || null,
      numeroOrden: idx,
      esBloqueo: p.esBloqueo,
      comentarios: p.comentarios.length ? p.comentarios[0].comentario : null,
      elementos: p.elementos.length ? this.saveElementosMap(p.elementos) : null
    }));

  private saveElementosMap = (elementos: Elementos[]) =>
    // eslint-disable-next-line complexity
    elementos.map((e, idx) => ({
      numeroOrden: idx,
      tipo: e.comentarios !== null ? 2 : e.grupoTornillos !== null ? 3 : e.separador !== null ? 4 : 1,
      tornillo: e.tornillo !== null ? this.saveTornilloMap(e.tornillo) : null,
      comentarios: e.comentarios !== null ? this.saveComentariosMap(e.comentarios[0]) : null,
      separador: e.separador !== null ? { ...e.separador } : null,
      grupoTornillos: e.grupoTornillos !== null ? this.saveGrupoTornillosMap(e.grupoTornillos) : null
    }));

  private saveTornilloMap = (tornillo: Tornillo) => ({
    codigo: tornillo.codigo,
    comentarios: tornillo.comentarios.length ? tornillo.comentarios[0].comentario : null
  });

  private saveComentariosMap = (item: Comentario): { codigo: number | null; comentario: string } => ({
    codigo: item.codigo || null,
    comentario: item.comentario
  });

  private saveGrupoTornillosMap = (grupo: GrupoTornillos): SavePlanogramGrupoTornillosRequest => ({
    codigo: grupo.codigo || null,
    tipo: grupo.tipo.codigo,
    esSustituto: grupo.esSustituto,
    alturas: grupo.alturas.length
      ? // eslint-disable-next-line complexity
        grupo.alturas.map((a, idx) => ({
          codigo: a.codigo || null,
          numeroOrdenAgujero: idx,
          esBalda412: false,
          esInclinada: false,
          esFuerza: false,
          posiciones: a.posiciones.length ? this.savePosicionesMap(a.posiciones) : [],
          libres: null,
          comentarios: a.comentarios.length ? a.comentarios[0].comentario : null
        }))
      : null
  });

  getSaveGeographicInclusion = (inclusionScope: InclusionScopeType[]): SavePlanogramGeographicInclusionsRequest[] => {
    const inclusionRequest: SavePlanogramGeographicInclusionsRequest[] = [];
    inclusionScope.forEach((m) => {
      m.inclusiones.forEach((i) => {
        inclusionRequest.push({
          codigo: i.codigoInclusion,
          tipoAmbito: m.codigoAmbito,
          esTodo: m.esTodo,
          ...this.getPayloadByScope(m.codigoAmbito, i.codigo, m.esTodo, m.agrupadorGeografico?.codigo)
        });
      });
    });
    return inclusionRequest;
  };

  private getSaveGeographicExclusion = (
    exclusionScope: ExclusionScopeType[] | null
  ): SavePlanogramGeographicExclusionsRequest[] | null => {
    if (exclusionScope) {
      const exclusionsRequest: SavePlanogramGeographicExclusionsRequest[] = [];
      exclusionScope.forEach((m) =>
        m.exclusiones.forEach((i) => {
          exclusionsRequest.push({
            codigo: i.codigoExclusion,
            tipoAmbito: m.codigoAmbito,
            ...this.getPayloadByScope(m.codigoAmbito, i.codigo, false, m.agrupadorGeografico?.codigo)
          });
        })
      );
      return exclusionsRequest;
    }
    return null;
  };

  // eslint-disable-next-line complexity
  private getPayloadByScope = (
    codigoTipoAmbito: GeographicScopeTypes,
    codigoAmbitoItem: number,
    esTodo: boolean,
    codigoAgrupadorItem?: number
  ):
    | { agrupadorGagrupadorGeograficoeografico?: number }
    | { comunidadAutonoma: number }
    | { provincia: number }
    | { bloqueLogistico: number }
    | { zonaComercial: number }
    | { centro: number } => {
    let paramResponse = {};
    switch (codigoTipoAmbito) {
      case GeographicScopeEnum.AGRUPADOR:
        paramResponse = { agrupadorGeografico: codigoAgrupadorItem };
        break;
      case GeographicScopeEnum.COMUNIDAD:
        paramResponse = { comunidadAutonoma: esTodo ? null : codigoAmbitoItem };
        break;
      case GeographicScopeEnum.PROVINCIA:
        paramResponse = { provincia: esTodo ? null : codigoAmbitoItem };
        break;
      case GeographicScopeEnum.BLOQUE:
        paramResponse = { bloqueLogistico: esTodo ? null : codigoAmbitoItem };
        break;
      case GeographicScopeEnum.ZONA:
        paramResponse = { zonaComercial: esTodo ? null : codigoAmbitoItem };
        break;
      case GeographicScopeEnum.CENTRO:
        paramResponse = { centro: esTodo ? null : codigoAmbitoItem };
        break;
    }
    return paramResponse;
  };

  // eslint-disable-next-line complexity
  filterScope(
    action: GeographicActionType,
    geographyRules: GeographyRule[],
    ruleIndex: number,
    exclusionIndex: number
  ): number[] | null {
    // const isEditExclusion: boolean = action === GeographicActionEnum.EXCLUSION_EDIT;
    let scopesFilter: number[] = [];

    if (action === GeographicActionEnum.INCLUSION_ADD || action === GeographicActionEnum.INCLUSION_EDIT) {
      if (geographyRules.length) {
        scopesFilter = geographyRules.map((f) => f.tiposAmbitosInclusion.map((t) => t.codigoOrdenAmbito)).flat();
      }
      if (action === GeographicActionEnum.INCLUSION_EDIT) {
        const ordenRuleSelected = geographyRules[ruleIndex].tiposAmbitosInclusion[0].codigoOrdenAmbito;
        const i = scopesFilter.indexOf(ordenRuleSelected);
        scopesFilter.splice(i, 1);
      }
    }

    if (action === GeographicActionEnum.EXCLUSION_ADD || action === GeographicActionEnum.EXCLUSION_EDIT) {
      const scopesIn = geographyRules[ruleIndex].tiposAmbitosInclusion.map((t) => t.codigoOrdenAmbito);
      let scopesEx: number[] = [];
      const tiposAmbitosExclusion = geographyRules[ruleIndex].tiposAmbitosExclusion;
      if (tiposAmbitosExclusion) {
        if (tiposAmbitosExclusion.length) {
          scopesEx = tiposAmbitosExclusion.map((t) => t.codigoOrdenAmbito);
          scopesFilter = [...scopesIn, ...scopesEx];
        } else {
          scopesFilter = [...scopesIn];
        }
      }

      if (scopesIn.includes(GeographicOrderScopeEnum.PENINSULA)) {
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA_BALEARES);
      }

      if (scopesIn.includes(GeographicOrderScopeEnum.COMUNIDAD)) {
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA_BALEARES);
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA);
        if (!scopesEx.includes(GeographicOrderScopeEnum.COMUNIDAD)) {
          scopesFilter.splice(scopesFilter.indexOf(GeographicOrderScopeEnum.COMUNIDAD), 1);
        }
      }

      if (scopesIn.includes(GeographicOrderScopeEnum.PROVINCIA)) {
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA_BALEARES);
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA);
        scopesFilter.push(GeographicOrderScopeEnum.COMUNIDAD);
        if (!scopesEx.includes(GeographicOrderScopeEnum.PROVINCIA)) {
          scopesFilter.splice(scopesFilter.indexOf(GeographicOrderScopeEnum.PROVINCIA), 1);
        }
      }

      if (scopesIn.includes(GeographicOrderScopeEnum.BLOQUE)) {
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA_BALEARES);
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA);
        if (!scopesEx.includes(GeographicOrderScopeEnum.BLOQUE)) {
          scopesFilter.splice(scopesFilter.indexOf(GeographicOrderScopeEnum.BLOQUE), 1);
        }
      }
      if (scopesIn.includes(GeographicOrderScopeEnum.ZONA)) {
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA_BALEARES);
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA);
        if (!scopesEx.includes(GeographicOrderScopeEnum.ZONA)) {
          scopesFilter.splice(scopesFilter.indexOf(GeographicOrderScopeEnum.ZONA), 1);
        }
      }
      if (scopesIn.includes(GeographicOrderScopeEnum.CENTRO)) {
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA_BALEARES);
        scopesFilter.push(GeographicOrderScopeEnum.PENINSULA);
        scopesFilter.push(GeographicOrderScopeEnum.COMUNIDAD);
        scopesFilter.push(GeographicOrderScopeEnum.PROVINCIA);
        scopesFilter.push(GeographicOrderScopeEnum.BLOQUE);
        scopesFilter.push(GeographicOrderScopeEnum.ZONA);
        if (!scopesEx.includes(GeographicOrderScopeEnum.CENTRO)) {
          scopesFilter.splice(scopesFilter.indexOf(GeographicOrderScopeEnum.CENTRO), 1);
        }
      }

      if (action === GeographicActionEnum.EXCLUSION_EDIT) {
        // eslint-disable-next-line @typescript-eslint/no-shadow
        const tiposAmbitosExclusion = geographyRules[ruleIndex].tiposAmbitosExclusion;
        if (tiposAmbitosExclusion) {
          const unicos = scopesFilter.filter((valor, indice) => scopesFilter.indexOf(valor) === indice);
          const ordenRuleSelected = tiposAmbitosExclusion[exclusionIndex].codigoOrdenAmbito;
          const i = unicos.indexOf(ordenRuleSelected);
          unicos.splice(i, 1);
          scopesFilter = [...unicos];
        }
      }
    }

    // return scopesFilter
    return scopesFilter;
  }

  getGeographicRuleName(geographicRules: GeographyRule[]) {
    let geographicRuleName = '';
    // eslint-disable-next-line complexity
    geographicRules.forEach((element, idx) => {
      const tai = element.tiposAmbitosInclusion[0];
      if (tai.esTodo) {
        if (
          tai.codigoOrdenAmbito === GeographicOrderScopeEnum.PENINSULA_BALEARES ||
          tai.codigoOrdenAmbito === GeographicOrderScopeEnum.PENINSULA
        ) {
          geographicRuleName += idx === 0 ? `Toda la ` : ` toda la `;
        } else {
          if (
            tai.codigoOrdenAmbito === GeographicOrderScopeEnum.BLOQUE ||
            tai.codigoOrdenAmbito === GeographicOrderScopeEnum.CENTRO
          ) {
            geographicRuleName += idx === 0 ? `Todos los ` : `todos los `;
          } else {
            geographicRuleName += idx === 0 ? `Todas las ` : `todas las `;
          }
        }
        geographicRuleName += `${
          D_CET_TIPO_AMBITO.find((f) => f.codigoOrdenAmbito === tai.codigoOrdenAmbito)?.descripcionPlurales
        } `;
      } else {
        const descripcionPlurales = D_CET_TIPO_AMBITO.find(
          (f) => f.codigoOrdenAmbito === tai.codigoOrdenAmbito
        )?.descripcionPlurales;
        if (tai.codigoOrdenAmbito === GeographicOrderScopeEnum.CENTRO) {
          geographicRuleName += idx === 0 ? `Los ` : ` los `;
          geographicRuleName += `${descripcionPlurales}: ${tai.inclusiones.map((i) => i.codigo).join(', ')}`;
        } else if (
          tai.codigoOrdenAmbito === GeographicOrderScopeEnum.COMUNIDAD ||
          tai.codigoOrdenAmbito === GeographicOrderScopeEnum.PROVINCIA
        ) {
          geographicRuleName += `${descripcionPlurales} de: ${tai.inclusiones.map((i) => i.nombre).join(', ')}`;
        } else if (tai.codigoOrdenAmbito === GeographicOrderScopeEnum.ZONA) {
          geographicRuleName += `${descripcionPlurales}: ${tai.inclusiones.map((i) => i.codigo).join(', ')}`;
        } else {
          geographicRuleName += `${tai.descripcion}: ${tai.inclusiones.map((i) => i.nombre).join(', ')}`;
        }
      }
      if (element.tiposAmbitosExclusion) {
        if (element.tiposAmbitosExclusion.length) {
          // eslint-disable-next-line complexity
          element.tiposAmbitosExclusion.forEach((tae, idxTae) => {
            const descripcionPluralesExc = D_CET_TIPO_AMBITO.find(
              (f) => f.codigoOrdenAmbito === tae.codigoOrdenAmbito
            )?.descripcionPlurales;

            const descripcionSingularExc = D_CET_TIPO_AMBITO.find(
              (f) => f.codigoOrdenAmbito === tae.codigoOrdenAmbito
            )?.descripcion;

            if (
              tae.codigoOrdenAmbito === GeographicOrderScopeEnum.PENINSULA_BALEARES ||
              tae.codigoOrdenAmbito === GeographicOrderScopeEnum.PENINSULA
            ) {
              geographicRuleName += ` menos la ${descripcionPluralesExc}`;
            } else if (tae.codigoOrdenAmbito === GeographicOrderScopeEnum.BLOQUE) {
              geographicRuleName +=
                tae.codigoOrdenAmbito !== tai.codigoOrdenAmbito ? ` menos ${descripcionPluralesExc}: ` : ` menos `;
              geographicRuleName += tae.exclusiones.map((m) => m.nombre).join(', ');
            } else if (tae.codigoOrdenAmbito === GeographicOrderScopeEnum.CENTRO) {
              geographicRuleName +=
                tae.codigoOrdenAmbito !== tai.codigoOrdenAmbito ? ` menos ${descripcionPluralesExc}: ` : ` menos `;
              geographicRuleName += tae.exclusiones.map((m) => m.codigo).join(', ');
            } else if (tae.codigoOrdenAmbito === GeographicOrderScopeEnum.ZONA) {
              geographicRuleName += ` menos ${
                tae.exclusiones.length === 1 ? descripcionSingularExc?.toLowerCase() : descripcionPluralesExc
              }: `;
              geographicRuleName += tae.exclusiones.map((m) => m.codigo).join(', ');
            } else {
              geographicRuleName +=
                tae.codigoOrdenAmbito !== tai.codigoOrdenAmbito
                  ? ` menos las ${descripcionPluralesExc} de: `
                  : ` menos `;
              geographicRuleName += tae.exclusiones.map((m) => m.nombre).join(', ');
            }
            if (element.tiposAmbitosExclusion) {
              if (idxTae + 1 < element.tiposAmbitosExclusion.length) {
                geographicRuleName += `, `;
              }
            }
          });
        }
      }
      if (idx + 1 < geographicRules.length) {
        geographicRuleName += ` y `;
      }
    });
    return geographicRuleName;
  }

  // eslint-disable-next-line complexity
  calculateBaseWidth = (shortDescription: string): CalculatedBase[] => {
    const base: CalculatedBase = { name: [], defaultWidth: [], pixelWidth: [], elements: 0 };
    switch (shortDescription) {
      case '1P':
        base.name = ['1P'];
        base.defaultWidth = [100];
        base.pixelWidth = [785];
        base.elements = 1;
        break;
      case '1/2P':
        base.name = ['1/2P'];
        base.defaultWidth = [100];
        base.pixelWidth = [785];
        base.elements = 1;
        break;
      case '1/4P':
        base.name = ['1/4P'];
        base.defaultWidth = [100];
        base.pixelWidth = [785];
        base.elements = 1;
        break;
      case '1/2P - 1/2P':
        base.name = ['1/2P', '1/2P'];
        base.defaultWidth = [50, 50];
        base.pixelWidth = [393, 393];
        base.elements = 2;
        break;
      case '1/4P - 1/4P - 1/4P':
        base.name = ['1/4P', '1/4P', '1/4P'];
        base.defaultWidth = [33.33, 33.33, 33.33];
        base.pixelWidth = [261, 261, 261];
        base.elements = 3;
        break;
      case '1/2P - 1/4P':
        base.name = ['1/2P', '1/4P'];
        base.defaultWidth = [66.66, 33.33];
        base.pixelWidth = [523, 261];
        base.elements = 2;
        break;
      case '1/4P - 1/2P':
        base.name = ['1/4P', '1/2P'];
        base.defaultWidth = [33.33, 66.66];
        base.pixelWidth = [261, 523];
        base.elements = 2;
        break;
      default:
        base.name = [''];
        base.defaultWidth = [100];
        base.pixelWidth = [100];
        base.elements = 1;
        break;
    }
    return [base];
  };

  getTornillosInModules = (planogram: Planograma): number[] => {
    const tonrillosPL: number[] = [];
    planogram.modulos.forEach((m) => {
      if (m.agujeros) {
        m.agujeros.forEach((a) => {
          if (a.posiciones) {
            a.posiciones.forEach((p) => {
              if (p.elementos) {
                p.elementos.forEach((e) => {
                  if (e.tornillo) {
                    tonrillosPL.push(e.tornillo.codigo);
                  }
                  if (e.grupoTornillos) {
                    tonrillosPL.push(...this.getTornillosInGrupoTornillos(e.grupoTornillos.alturas));
                  }
                });
              }
            });
          }
        });
      }
    });
    return tonrillosPL;
  };

  private getTornillosInGrupoTornillos = (alturas: Agujeros[]) => {
    const tonrillosPL: number[] = [];
    if (alturas) {
      alturas.forEach((gta) => {
        if (gta.posiciones) {
          gta.posiciones.forEach((gtap) => {
            if (gtap.elementos) {
              gtap.elementos.forEach((gtae) => {
                if (gtae.tornillo) {
                  tonrillosPL.push(gtae.tornillo.codigo);
                }
                if (gtae.grupoTornillos) {
                  tonrillosPL.push(...this.getTornillosInGrupoTornillos(gtae.grupoTornillos.alturas));
                }
              });
            }
          });
        }
      });
    }
    return tonrillosPL;
  };

  countElementsInPositionBase = (supportBase: Agujeros): number[] => {
    const arrayCount: number[] = [];
    supportBase.posiciones.forEach((p) => {
      let count: number = 0;
      if (p.elementos) {
        p.elementos.forEach((e) => {
          if (e.tipo !== 3) {
            count++;
          } else {
            if (e.grupoTornillos?.alturas) {
              count += this.countElementsInGrupoTornillosBase(e.grupoTornillos?.alturas);
            }
          }
        });
      }
      arrayCount.push(count);
    });
    return arrayCount;
  };

  countElementsInGrupoTornillosBase = (alturas: Agujeros[]): number => {
    let count: number = 0;
    if (alturas.length) {
      alturas.forEach((gta) => {
        if (gta.posiciones) {
          gta.posiciones.forEach((gtap) => {
            if (gtap.elementos) {
              gtap.elementos.forEach((gtae) => {
                if (gtae.tipo !== 3) {
                  count++;
                } else {
                  if (gtae.grupoTornillos?.alturas) {
                    count += this.countElementsInGrupoTornillosBase(gtae.grupoTornillos.alturas);
                  }
                }
              });
            }
          });
        }
      });
    }
    return count;
  };
}
