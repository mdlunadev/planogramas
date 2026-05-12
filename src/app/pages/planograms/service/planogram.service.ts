import { Injectable } from '@angular/core';
import { PublicationStatusEnum, PublicationStatusType } from '@pages/planograms/model/publication-status';
import { ShowStructure, ShowStructureType } from '@pages/planograms/model/show-structure';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import {
  Agujeros,
  AgujerosResponse,
  Elementos,
  ElementosResponse,
  FamiliasPlanogramsSummaryRequest,
  FamiliasSummary,
  GrupoTornillos,
  GrupoTornillosResponse,
  Planograma,
  PlanogramaResponse,
  PlanogramsSummary,
  PlanogramVersionItem,
  Posiciones,
  RefreshPlanogramRequest,
  SavePlanogramRequest,
  Tornillo,
  TornilloResponse
} from 'app/api/models';
import { PlanogramsApiService } from 'app/api/services';
import { BehaviorSubject, Observable, ReplaySubject } from 'rxjs';
import { map, pluck } from 'rxjs/operators';
import { PlanogramCreateStateEnum } from '../config/planogrma-create-state';
import { RackStateEnum, RACK_STATE } from '../config/rack-state';
import { SupportType } from '../model';
import { SUPPORTS } from './../config/racks-suppoerts';

@Injectable({
  providedIn: 'root'
})
export class PlanogramService {
  private palongramSelectedObserver = new ReplaySubject<Planograma | null>(1);
  private palongramIsEditObserver = new ReplaySubject<boolean>(1);
  private structursObserver = new ReplaySubject<number[]>(1);
  private familiesSelectedObserver = new ReplaySubject<FamiliasSummary[]>(1);
  private familiesListObserver = new ReplaySubject<FamiliasSummary[]>(1);
  private modulosObserver = new ReplaySubject<number[]>(1);

  private showStrutureObserver = new BehaviorSubject<ShowStructureType>(ShowStructure.SHELVING);
  private publicationStatusObserver = new BehaviorSubject<PublicationStatusType>(PublicationStatusEnum.PUBLISHED);
  private datasource: PlanogramsSummary[] = [];

  get palongramSelected$(): Observable<Planograma | null> {
    return this.palongramSelectedObserver.asObservable();
  }
  get palongramIsEdit$(): Observable<boolean> {
    return this.palongramIsEditObserver.asObservable();
  }

  get structurs$(): Observable<number[]> {
    return this.structursObserver.asObservable();
  }
  get familiesSelected$(): Observable<FamiliasSummary[]> {
    return this.familiesSelectedObserver.asObservable();
  }

  get familiesList$(): Observable<FamiliasSummary[]> {
    return this.familiesListObserver.asObservable();
  }
  get racks$(): Observable<number[]> {
    return this.modulosObserver.asObservable();
  }

  get showStruture$(): Observable<ShowStructureType> {
    return this.showStrutureObserver.asObservable();
  }
  get publicationStatus$(): Observable<PublicationStatusType> {
    return this.publicationStatusObserver.asObservable();
  }

  constructor(private planogramsApiService: PlanogramsApiService, private newPlanogramService: NewPlanogramService) {}

  setPalongramSelected = (palongram: Planograma | null): void => this.palongramSelectedObserver.next(palongram);

  setPlanogramIsEdit = (isEdit: boolean): void => this.palongramIsEditObserver.next(isEdit);

  setStructurs = (estructura: number[]): void => this.structursObserver.next(estructura);

  setFamilies = (familias: FamiliasSummary[]): void => this.familiesSelectedObserver.next(familias);

  setFamiliesList = (familiesList: FamiliasSummary[]): void => this.familiesListObserver.next(familiesList);

  setRacks = (modulos: number[]): void => this.modulosObserver.next(modulos);

  getDataSource = (): PlanogramsSummary[] => this.datasource;

  setDataSource = (datasource: PlanogramsSummary[]): void => {
    this.datasource = datasource;
  };

  setShowStruture = (structure: ShowStructureType): void => this.showStrutureObserver.next(structure);

  setPublicationStatus = (publicationStatus: PublicationStatusType): void =>
    this.publicationStatusObserver.next(publicationStatus);

  getPlanogramById = (id: number): Observable<Planograma> =>
    this.planogramsApiService.getPlanogramById(id).pipe(map((m) => this.planogramResponseMap(m)));

  refreshPlanogram = (body: RefreshPlanogramRequest): Observable<Planograma> =>
    this.planogramsApiService.refreshPlanogram(body).pipe(map((m) => this.planogramResponseMap(m)));

  deletePlanogramById = (id: number): Observable<{ codigo: number; version: number }> =>
    this.planogramsApiService.deletePlanogramById(id).pipe(pluck('datos'));

  savePlanogram = (body: SavePlanogramRequest): Observable<PlanogramaResponse> =>
    this.planogramsApiService.savePlanogram(body);

  publishPlanogramById = (id: number): Observable<{ codigo: number; version: number }> =>
    this.planogramsApiService.publishPlanogramById(id).pipe(pluck('datos'));

  unpublishPlanogramById = (id: number): Observable<{ codigo: number; version: number }> =>
    this.planogramsApiService.unpublishPlanogramById(id).pipe(pluck('datos'));

  restorePlanogramById = (id: number): Observable<{ codigo: number; version: number }> =>
    this.planogramsApiService.restorePlanogramById(id).pipe(pluck('datos'));

  planogramResponseMap({ datos }: PlanogramaResponse): Planograma {
    const reglasOverride = datos.reglas.map((r) => ({
      ...r,
      tiposAmbitosInclusion: r.tiposAmbitosInclusion.map((tai) => ({
        ...tai,
        agrupadorGeografico: tai?.agrupadorGeografico || null,
        codigoOrdenAmbito: this.newPlanogramService.getOrderScopeTypeByGeographicScope(
          tai.codigoAmbito,
          tai.agrupadorGeografico
        )
      })),
      tiposAmbitosExclusion: r.tiposAmbitosExclusion
        ? r.tiposAmbitosExclusion.map((tae) => ({
            ...tae,
            agrupadorGeografico: tae?.agrupadorGeografico || null,
            codigoOrdenAmbito: this.newPlanogramService.getOrderScopeTypeByGeographicScope(
              tae.codigoAmbito,
              tae.agrupadorGeografico || null
            )
          }))
        : null
    }));

    const modulosOveride =
      datos.modulos !== null
        ? // eslint-disable-next-line complexity
          datos.modulos.map((m) => ({
            ...m,
            libresConfig: m.agujeros?.length
              ? this.getlibresConfig(m.agujeros, m.tipo.base !== null ? true : false)
              : { header: [{ id: 1, name: '' }], enCentimetros: false, multiple: false },
            comentarios: m.comentarios !== null ? [{ codigo: null, comentario: m.comentarios }] : [],
            comentariosBase: m.comentariosBase !== null ? [{ codigo: null, comentario: m.comentariosBase }] : [],
            agujeros:
              m.agujeros !== null
                ? m.agujeros.reverse().map((a) => ({
                    ...a,
                    tipoSoporte: this.getSupportType(a.esBalda412, a.esInclinada, a.esFuerza),
                    descripcion: this.getSupportDescription(a.esBalda412, a.esInclinada, a.esFuerza),
                    comentarios: a.comentarios !== null ? [{ codigo: null, comentario: a.comentarios }] : [],
                    posiciones:
                      a.posiciones !== null
                        ? a.posiciones.map((p) => ({
                            ...p,
                            comentarios: p.comentarios !== null ? [{ codigo: null, comentario: p.comentarios }] : [],
                            elementos: p.elementos !== null ? this.elementosMap(p.elementos) : []
                          }))
                        : []
                  }))
                : [],
            baseConfiguration: null,
            widthState: RACK_STATE.filter((f) => f.state === RackStateEnum.EMPTY)[0]
          }))
        : [];
    return {
      ...datos,
      action: PlanogramCreateStateEnum.EDIT,
      estado: datos.estado as PublicationStatusType,
      comentarios: datos.comentarios ? [{ codigo: null, comentario: datos.comentarios }] : [],
      tipo: datos.tipo,
      familias: datos.familias.map((families) => ({
        ...families,
        descripcionFamiliaOriginal: families.descripcionFamilia
      })),
      reglas: reglasOverride,
      modulos: modulosOveride
    };
  }

  private elementosMap = (elementos: ElementosResponse[]) =>
    // eslint-disable-next-line complexity
    elementos.map((e) => ({
      ...e,
      tornillo: e.tornillo !== null ? this.tornillosMap(e.tornillo) : null,
      comentarios: e.comentarios !== null ? [{ ...e.comentarios }] : null,
      grupoTornillos: e.grupoTornillos !== null ? this.grupoTornillosMap(e.grupoTornillos) : null,
      separador: e.separador !== null ? { codigo: e.separador.codigo, tipo: e.separador.tipo.codigo } : null
    }));

  private alturasMap = (alturas: AgujerosResponse[]): Agujeros[] =>
    alturas.map((a) => ({
      ...a,
      tipoSoporte: null,
      descripcion: '',
      comentarios: a.comentarios !== null ? [{ codigo: null, comentario: a.comentarios }] : [],
      posiciones: a.posiciones.map((p) => ({
        ...p,
        comentarios: p.comentarios !== null ? [{ codigo: null, comentario: p.comentarios }] : [],
        elementos: p.elementos !== null ? this.elementosMap(p.elementos) : []
      }))
    }));

  private tornillosMap = (tornillo: TornilloResponse): Tornillo => ({
    ...tornillo,
    // duplicado: false,
    comentarios: tornillo.comentarios ? [{ codigo: null, comentario: tornillo.comentarios }] : []
  });

  private grupoTornillosMap = (grupoTornillos: GrupoTornillosResponse): GrupoTornillos => ({
    ...grupoTornillos,
    alturas: this.alturasMap(grupoTornillos.alturas)
  });

  private getSupportDescription = (esBalda412: boolean, esInclinada: boolean, esFuerza: boolean): string =>
    SUPPORTS.filter(
      (f: Agujeros) => f.esBalda412 === esBalda412 && f.esInclinada === esInclinada && f.esFuerza === esFuerza
    )[0].descripcion;

  private getSupportType = (esBalda412: boolean, esInclinada: boolean, esFuerza: boolean): SupportType | null =>
    SUPPORTS.filter(
      (f: Agujeros) => f.esBalda412 === esBalda412 && f.esInclinada === esInclinada && f.esFuerza === esFuerza
    )[0].tipoSoporte;

  // eslint-disable-next-line complexity
  private getlibresConfig = (
    agujeros: AgujerosResponse[],
    isPalett: boolean
  ): {
    header: { id: number; name: string }[];
    enCentimetros: boolean;
    multiple: boolean;
  } => {
    if (agujeros.length) {
      if (isPalett && agujeros.length > 1) {
        if (agujeros[1].libres?.length) {
          const header: { id: number; name: string }[] = [];
          agujeros[1].libres.forEach((libre, idx) => {
            header.push({ id: idx + 1, name: libre.descripcion || '' });
          });
          return {
            header,
            enCentimetros: agujeros[1].libres[0].esCentimetros || false,
            multiple: agujeros[1].libres.length > 1
          };
        }
      } else {
        if (agujeros[0].libres?.length) {
          const header: { id: number; name: string }[] = [];
          agujeros[0].libres.forEach((libre, idx) => {
            header.push({ id: idx + 1, name: libre.descripcion || '' });
          });
          return {
            header,
            enCentimetros: agujeros[0].libres[0].esCentimetros || false,
            multiple: agujeros[0].libres.length > 1
          };
        }
      }
    }

    return {
      header: [{ id: 1, name: '' }],
      enCentimetros: false,
      multiple: false
    };
  };

  getPlanogramsSummary = (
    estado: PublicationStatusType,
    familiasSummary: FamiliasSummary[]
  ): Observable<PlanogramsSummary[]> => {
    const familias: FamiliasPlanogramsSummaryRequest[] = familiasSummary.map((m) => ({
      codigoFamilia: m.codigoFamilia,
      versionFamilia: m.versionFamilia,
      codigoEstructura: m.estructura.codigoEstructura,
      esFamiliaMMFF: m.esFamiliaMMFF
    }));
    return this.planogramsApiService.getPlanogramsSummary({ estado, familias }).pipe(pluck('datos', 'items'));
  };

  getPlanogramsVersions = (planogramId: number): Observable<PlanogramVersionItem[]> =>
    this.planogramsApiService.getPlanogramsVersions(planogramId).pipe(pluck('datos', 'items'));

  formatFamielesName = (familiesSummary: FamiliasSummary[]): string => {
    let familyName = '';
    if (familiesSummary.length > 1) {
      const names: string[] = [];
      familiesSummary.forEach((family) =>
        names.push(`${family.esFamiliaBorrada ? '(X) ' : ''}${family.descripcionFamilia}`)
      );
      const result = names.filter((v, i, a) => a.indexOf(v) === i);
      familyName = result.join(' / ');
    } else {
      familyName = familiesSummary[0].descripcionFamilia;
    }
    return familyName;
  };

  formatStructuresName = (familiesSummary: FamiliasSummary[]): string => {
    let structureName = '';
    if (familiesSummary.length > 1) {
      const names: string[] = [];
      familiesSummary.forEach((family) => names.push(family.estructura.descripcionEstructura));
      const result = names.filter((v, i, a) => a.indexOf(v) === i);
      structureName = result.join(' / ');
    } else {
      structureName = familiesSummary[0].estructura.descripcionEstructura;
    }
    return structureName;
  };

  formatStructureFamielesName = (familiesSummary: FamiliasSummary[], isFilterMultiStructure = false): string => {
    let familyName = '';
    const names: string[] = [];
    if (!isFilterMultiStructure) {
      const structureCode = familiesSummary.map((f) => f.estructura.codigoEstructura);
      const unique = structureCode.filter((v, i, a) => a.indexOf(v) === i);
      isFilterMultiStructure = unique.length > 1;
    }
    familiesSummary.forEach((family) =>
      names.push(
        `${isFilterMultiStructure ? '(' + family.estructura.descripcionCortaEstructura + ') ' : ' '}${
          family.esFamiliaBorrada ? '(X) ' : ' '
        }${family.descripcionFamilia}`
      )
    );
    const result = names.filter((v, i, a) => a.indexOf(v) === i);
    familyName = result.join(' / ');
    return familyName;
  };

  handledDescriptionFamilies = (familiesList: FamiliasSummary[], isFilterMultiStructure = false): FamiliasSummary[] =>
    familiesList.map((family) => ({
      ...family,
      descripcionFamilia: `${isFilterMultiStructure ? '(' + family.estructura.descripcionCortaEstructura + ') ' : ' '}${
        family.esFamiliaBorrada ? ' (X) ' : ' '
      }${family.descripcionFamiliaOriginal}`
    }));

  formatStructureFamielesModalName = (familiesSummary: FamiliasSummary[]): string => {
    const names = familiesSummary.map(
      (family) => `(${family.estructura.descripcionCortaEstructura}) ${family.descripcionFamilia}`
    );
    const result = names.filter((v, i, a) => a.indexOf(v) === i);
    return result.join(' / ');
  };

  // eslint-disable-next-line complexity
  handledPublicationStatus = (publicationStatusCode: PublicationStatusEnum): { name: string; color: string } => {
    const result = {
      name: '',
      color: ''
    };
    switch (publicationStatusCode) {
      case PublicationStatusEnum.PUBLISHED:
        result.name = 'Publicado';
        result.color = 'main';
        break;
      case PublicationStatusEnum.PUBLISHED_CHANGE:
        result.name = 'Cambios sin publicar';
        result.color = 'warning';
        break;
      case PublicationStatusEnum.HISTORICAL:
        result.name = 'Histórico';
        result.color = 'base';
        break;
      case PublicationStatusEnum.HISTORICAL_CHANGE:
        result.name = 'Histórico con cambios';
        result.color = 'base';
        break;
      default:
        result.name = 'Borrador';
        result.color = 'base';
        break;
    }
    return result;
  };

  cleanCodePlanogram = (planogram: Planograma): Planograma => ({
    ...planogram,
    codigo: null,
    reglas: planogram.reglas.map((r) => ({
      ...r,
      codigo: null,
      tiposAmbitosInclusion: r.tiposAmbitosInclusion.map((tai) => ({
        ...tai,
        inclusiones: tai.inclusiones.map((i) => ({ ...i, codigoInclusion: null }))
      })),
      tiposAmbitosExclusion:
        r.tiposAmbitosExclusion !== null
          ? r.tiposAmbitosExclusion.map((tae) => ({
              ...tae,
              exclusiones: tae.exclusiones.map((e) => ({ ...e, codigoExclusion: null }))
            }))
          : null
    })),
    modulos: planogram.modulos.length
      ? planogram.modulos.map((m) => ({
          ...m,
          codigo: null,
          agujeros: m.agujeros.length ? this.cleanCodeAgujeros(m.agujeros) : []
        }))
      : []
  });

  private cleanCodeAgujeros = (agujeros: Agujeros[]): Agujeros[] =>
    // eslint-disable-next-line complexity
    agujeros.map((a) => ({
      ...a,
      codigo: null,
      posiciones: a.posiciones.length ? this.cleanCodePosiciones(a.posiciones) : [],
      libres: a.libres !== null && a.libres?.length ? a.libres.map((l) => ({ ...l, codigo: null })) : null
    }));

  private cleanCodePosiciones = (posiciones: Posiciones[]): Posiciones[] =>
    posiciones.map((p) => ({
      ...p,
      codigo: null,
      elementos: p.elementos.length ? this.cleanCodeElementos(p.elementos) : []
    }));

  private cleanCodeElementos = (elementos: Elementos[]): Elementos[] =>
    // eslint-disable-next-line complexity
    elementos.map((e) => ({
      ...e,
      codigo: null,
      comentarios: e.comentarios !== null ? [{ codigo: null, comentario: e.comentarios[0].comentario }] : null,
      separador: e.separador !== null ? { codigo: null, tipo: e.separador.tipo } : null,
      grupoTornillos:
        e.grupoTornillos !== null
          ? {
              ...e.grupoTornillos,
              codigo: null,
              alturas: e.grupoTornillos.alturas.length ? this.cleanCodeAgujeros(e.grupoTornillos.alturas) : []
            }
          : null
    }));
}
