/* eslint-disable complexity */
import { Injectable } from '@angular/core';
import { PublicationStatusEnum, PublicationStatusType } from '@pages/planograms/model/publication-status';
import { ShowStructure, ShowStructureType } from '@pages/planograms/model/show-structure';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { MocksPlanogramas } from 'app/api/mocks/test/mocks-planogramas';
import { PLANOGRAMA } from 'app/api/mocks/test/mocks-planogrma';
import {
  Agujeros,
  AgujerosResponse,
  Elementos,
  ElementosResponse,
  FamiliasSummary,
  GrupoTornillos,
  GrupoTornillosResponse,
  Planograma,
  PlanogramaResponse,
  PlanogramsSummary,
  PlanogramsSummaryItem,
  PlanogramVersionItem,
  Posiciones,
  RefreshPlanogramRequest,
  Tornillo,
  TornilloResponse
} from 'app/api/models';
import { PlanogramIndexDbService } from 'app/core/service/planogram-indexdb.service';
import { PlanogramLocalDataService } from 'app/core/service/planogram-local-data.service';
import { BehaviorSubject, from, Observable, of, ReplaySubject } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { PlanogramCreateStateEnum } from '../config/planogrma-create-state';
import { RACK_STATE, RackStateEnum } from '../config/rack-state';
import { RackTypeEnum, SupportType } from '../model';
import { RACKS, SUPPORTS } from './../config/racks-suppoerts';

type LocalPlanogram = Planograma & {
  fecha?: string;
  usuario?: string;
  otrasVersiones?: boolean;
  localVersions?: PlanogramVersionItem[];
};

@Injectable({
  providedIn: 'root'
})
export class PlanogramService {
  private currentPlanogramSelected: Planograma | null = null;
  private palongramSelectedObserver = new ReplaySubject<Planograma | null>(1);
  private palongramIsEditObserver = new ReplaySubject<boolean>(1);
  private structursObserver = new ReplaySubject<number[]>(1);
  private familiesSelectedObserver = new ReplaySubject<FamiliasSummary[]>(1);
  private familiesListObserver = new ReplaySubject<FamiliasSummary[]>(1);
  private modulosObserver = new ReplaySubject<number[]>(1);

  private showStrutureObserver = new BehaviorSubject<ShowStructureType>(ShowStructure.SHELVING);
  private publicationStatusObserver = new BehaviorSubject<PublicationStatusType | null>(null);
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
  get publicationStatus$(): Observable<PublicationStatusType | null> {
    return this.publicationStatusObserver.asObservable();
  }

  constructor(
    private newPlanogramService: NewPlanogramService,
    private planogramIndexDbService: PlanogramIndexDbService,
    private planogramLocalDataService: PlanogramLocalDataService
  ) {}

  setPalongramSelected = (palongram: Planograma | null): void => {
    this.currentPlanogramSelected = palongram ? this.cloneValue(palongram) : null;
    this.palongramSelectedObserver.next(palongram);
  };

  setPlanogramIsEdit = (isEdit: boolean): void => this.palongramIsEditObserver.next(isEdit);

  setStructurs = (estructura: number[]): void => {
    if (this.sameNumberArray(this.lastStructurs, estructura)) {
      return;
    }

    this.lastStructurs = [...(estructura || [])];
    this.structursObserver.next(estructura);
  };

  setFamilies = (familias: FamiliasSummary[]): void => this.familiesSelectedObserver.next(familias);

  setFamiliesList = (familiesList: FamiliasSummary[]): void => this.familiesListObserver.next(familiesList);

  setRacks = (modulos: number[]): void => {
    if (this.sameNumberArray(this.lastRacks, modulos)) {
      return;
    }

    this.lastRacks = [...(modulos || [])];
    this.modulosObserver.next(modulos);
  };

  getDataSource = (): PlanogramsSummary[] => this.datasource;

  setDataSource = (datasource: PlanogramsSummary[]): void => {
    this.datasource = datasource;
  };

  setShowStruture = (structure: ShowStructureType): void => this.showStrutureObserver.next(structure);

  setPublicationStatus = (publicationStatus: PublicationStatusType | null): void =>
    this.publicationStatusObserver.next(publicationStatus);

  private lastStructurs: number[] = [];
  private lastRacks: number[] = [];

  private sameNumberArray = (left: number[] = [], right: number[] = []): boolean =>
    left.length === right.length && left.every((value, index) => value === right[index]);

  ensureLocalPlanogramsSeeded = (): Promise<void> =>
    this.planogramIndexDbService.getAll().then((entities) => {
      const seedPlanograms = this.buildSeedPlanogramsFromMocks();

      if (!entities.length) {
        return Promise.all(
          seedPlanograms.map((planogram) => this.planogramIndexDbService.create(planogram, String(planogram.codigo)))
        ).then(() => undefined);
      }

      const seedByCode = new Map(seedPlanograms.map((planogram) => [String(planogram.codigo), planogram]));
      const repairOperations = entities
        .filter((entity) => this.needsSeedRepair(entity.payload))
        .map((entity) => {
          const repairedPlanogram = seedByCode.get(entity.id);

          if (!repairedPlanogram) {
            return Promise.resolve(undefined);
          }

          return this.planogramIndexDbService.update(repairedPlanogram, entity.id).then(() => undefined);
        });

      return Promise.all(repairOperations).then(() => undefined);
    });

  getPlanogramById = (id: number): Observable<Planograma> =>
    from(this.planogramIndexDbService.getById(String(id))).pipe(
      switchMap((entity) => {
        if (!entity) {
          return of({} as Planograma);
        }

        return of(this.normalizeStoredPlanogram(entity.payload, entity.id));
      })
    );

  resolveEditablePlanogram = (summaryItem: PlanogramsSummaryItem): Observable<Planograma> =>
    this.getPlanogramById(summaryItem.codigo).pipe(
      map((planogram) =>
        this.isEditablePlanogram(planogram) ? planogram : this.buildEditablePlanogramFromSummary(summaryItem)
      )
    );

  refreshPlanogram = (body: RefreshPlanogramRequest): Observable<Planograma> =>
    body.codigo
      ? this.getPlanogramById(body.codigo)
      : of(this.currentPlanogramSelected || this.planogramResponseMap(PLANOGRAMA));

  deletePlanogramById = (id: number): Observable<{ codigo: number; version: number }> =>
    from(this.planogramIndexDbService.delete(String(id))).pipe(switchMap(() => of({ codigo: id, version: 1 })));

  savePlanogram = (planogram: Planograma): Observable<PlanogramaResponse> => {
    const localPlanogram = this.preparePlanogramForLocalStore(planogram);

    if (localPlanogram.codigo === null || localPlanogram.codigo === undefined) {
      return from(this.getNextLocalPlanogramCode()).pipe(
        switchMap((codigo) =>
          from(
            this.planogramIndexDbService.create(
              {
                ...localPlanogram,
                codigo,
                version: 1
              },
              String(codigo)
            )
          ).pipe(
            switchMap(() =>
              of({
                datos: {
                  codigo,
                  version: 1
                }
              } as PlanogramaResponse)
            )
          )
        )
      );
    }

    return from(this.planogramIndexDbService.update(localPlanogram, String(localPlanogram.codigo))).pipe(
      switchMap(() =>
        of({
          datos: {
            codigo: localPlanogram.codigo,
            version: localPlanogram.version || 1
          }
        } as PlanogramaResponse)
      )
    );
  };

  publishPlanogramById = (id: number): Observable<{ codigo: number; version: number }> =>
    this.updatePlanogramStatus(id, PublicationStatusEnum.PUBLISHED, 'Planograma publicado');

  unpublishPlanogramById = (id: number): Observable<{ codigo: number; version: number }> =>
    this.updatePlanogramStatus(id, PublicationStatusEnum.DRAFT, 'Planograma despublicado');

  restorePlanogramById = (id: number): Observable<{ codigo: number; version: number }> =>
    this.updatePlanogramStatus(id, PublicationStatusEnum.PUBLISHED, 'Planograma restaurado');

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
    estado: PublicationStatusType | null,
    familiasSummary: FamiliasSummary[]
  ): Observable<PlanogramsSummary[]> =>
    from(this.planogramIndexDbService.getAll()).pipe(
      map((entities): PlanogramsSummary[] => {
        const summaryMap = entities
          .map((entity) => this.normalizeStoredPlanogram(entity.payload, entity.id))
          .filter(
            (planogram) => this.matchesEstado(planogram, estado) && this.matchesFamilias(planogram, familiasSummary)
          )
          .reduce((groupedPlanograms, planogram) => {
            const existing = groupedPlanograms.get(planogram.numeroModulos);
            const planogramSummaryItem = this.toPlanogramsSummaryItem(planogram);

            if (existing) {
              existing.planogramas.push(planogramSummaryItem);
              return groupedPlanograms;
            }

            groupedPlanograms.set(planogram.numeroModulos, {
              numeroModulos: planogram.numeroModulos,
              planogramas: [planogramSummaryItem]
            });

            return groupedPlanograms;
          }, new Map<number, PlanogramsSummary>());

        return Array.from(summaryMap.values()).sort((a, b) => a.numeroModulos - b.numeroModulos);
      })
    );

  getPlanogramsVersions = (planogramId: number): Observable<PlanogramVersionItem[]> =>
    from(this.planogramIndexDbService.getById(String(planogramId))).pipe(
      map((entity) => this.getLocalVersions(entity?.payload, entity?.id || String(planogramId)))
    );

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

  private matchesEstado(planogram: Planograma | undefined | null, estado: PublicationStatusType | null): boolean {
    if (!planogram) return false;
    if (estado === null) return true;
    return planogram.estado === estado;
  }

  // eslint-disable-next-line complexity
  private matchesFamilias(planogram: Planograma | undefined | null, familias: FamiliasSummary[]): boolean {
    if (!planogram) return false;
    if (!familias?.length) return true;

    const payloadFamilias: FamiliasSummary[] = planogram.familias ?? [];

    return familias.some((f) => payloadFamilias.some((pf) => this.sameFamilia(pf, f)));
  }

  // eslint-disable-next-line complexity
  private sameFamilia(pf: FamiliasSummary, f: FamiliasSummary): boolean {
    return (
      pf.codigoFamilia === f.codigoFamilia &&
      pf.versionFamilia === f.versionFamilia &&
      pf.estructura?.codigoEstructura === f.estructura.codigoEstructura &&
      pf.esFamiliaBorrada === f.esFamiliaBorrada
    );
  }

  private toPlanogramsSummaryItem(planogram: LocalPlanogram): PlanogramsSummaryItem {
    return {
      codigo: (planogram.codigo ?? 0) as number,
      numeroModulos: planogram.numeroModulos,
      familias: planogram.familias,
      geografia: planogram.geografia,
      estado: planogram.estado,
      otrasVersiones: planogram.otrasVersiones || false,
      fecha: planogram.fecha || new Date().toISOString(),
      usuario: planogram.usuario || ''
    };
  }

  private preparePlanogramForLocalStore(planogram: Planograma): LocalPlanogram {
    const currentDate = new Date().toISOString();
    const localPlanogram = this.cloneValue(planogram) as LocalPlanogram;

    return {
      ...localPlanogram,
      familias: this.planogramLocalDataService.normalizePlanogramFamilies(localPlanogram.familias || []),
      action: localPlanogram.action || PlanogramCreateStateEnum.EDIT,
      version: localPlanogram.version || 1,
      fecha: localPlanogram.fecha || currentDate,
      usuario: localPlanogram.usuario || '',
      otrasVersiones: localPlanogram.otrasVersiones || false,
      localVersions: localPlanogram.localVersions || this.createDefaultVersions(localPlanogram)
    };
  }

  private normalizeStoredPlanogram(payload: unknown, id: string): LocalPlanogram {
    const fallbackPlanogram = this.cloneValue(this.planogramResponseMap(PLANOGRAMA));

    if (!payload || typeof payload !== 'object') {
      return {
        ...fallbackPlanogram,
        codigo: Number(id) || fallbackPlanogram.codigo,
        version: fallbackPlanogram.version || 1
      } as LocalPlanogram;
    }

    const localPlanogram = this.cloneValue(payload) as Partial<LocalPlanogram>;

    return {
      ...fallbackPlanogram,
      ...localPlanogram,
      action: localPlanogram.action || PlanogramCreateStateEnum.EDIT,
      codigo: (localPlanogram.codigo ?? Number(id) ?? fallbackPlanogram.codigo) as number,
      version: localPlanogram.version || 1,
      estado: (localPlanogram.estado || fallbackPlanogram.estado) as PublicationStatusType,
      comentarios: localPlanogram.comentarios || [],
      familias: this.planogramLocalDataService.normalizePlanogramFamilies(
        (localPlanogram.familias || fallbackPlanogram.familias).map((familia) => ({
          ...familia,
          descripcionFamiliaOriginal: familia.descripcionFamiliaOriginal || familia.descripcionFamilia
        }))
      ),
      reglas: localPlanogram.reglas || fallbackPlanogram.reglas,
      modulos: localPlanogram.modulos || fallbackPlanogram.modulos,
      fecha: localPlanogram.fecha,
      usuario: localPlanogram.usuario,
      otrasVersiones: localPlanogram.otrasVersiones,
      localVersions: this.getLocalVersions(localPlanogram, id)
    };
  }

  private getNextLocalPlanogramCode = (): Promise<number> =>
    this.planogramIndexDbService.getAll().then(
      (entities) =>
        entities.reduce((maxCode, entity) => {
          const payload = entity.payload as { codigo?: number } | undefined;
          const entityId = Number(entity.id);
          const payloadCode = Number(payload?.codigo);

          return Math.max(
            maxCode,
            Number.isFinite(entityId) ? entityId : 0,
            Number.isFinite(payloadCode) ? payloadCode : 0
          );
        }, 0) + 1
    );

  private buildSeedPlanogramsFromMocks = (): LocalPlanogram[] => {
    const basePlanogram = this.planogramResponseMap(this.cloneValue(PLANOGRAMA));
    const mockPlanograms = MocksPlanogramas.datos.items.flatMap((group) => group.planogramas);

    return mockPlanograms.map((mockPlanogram, index) => {
      const familias = this.planogramLocalDataService.normalizePlanogramFamilies(
        mockPlanogram.familias.map((familia) => ({
          ...familia,
          descripcionFamiliaOriginal: familia.descripcionFamiliaOriginal || familia.descripcionFamilia
        }))
      );
      const modulos = this.createSeedModules(mockPlanogram.numeroModulos);

      return {
        ...this.cloneValue(basePlanogram),
        action: PlanogramCreateStateEnum.EDIT,
        codigo: index + 1,
        version: 1,
        estado: mockPlanogram.estado as PublicationStatusType,
        numeroModulos: mockPlanogram.numeroModulos,
        descripcion: familias.map((familia) => familia.descripcionFamilia).join(' / '),
        geografia: mockPlanogram.geografia,
        familias,
        comentarios: [],
        modulos,
        fecha: mockPlanogram.fecha,
        usuario: mockPlanogram.usuario,
        otrasVersiones: mockPlanogram.otrasVersiones,
        localVersions: this.createDefaultVersions({
          codigo: index + 1,
          estado: mockPlanogram.estado as PublicationStatusType,
          fecha: mockPlanogram.fecha,
          usuario: mockPlanogram.usuario
        })
      } as LocalPlanogram;
    });
  };

  private updatePlanogramStatus(
    id: number,
    estado: PublicationStatusType,
    comentario: string
  ): Observable<{ codigo: number; version: number }> {
    return from(this.planogramIndexDbService.getById(String(id))).pipe(
      switchMap((entity) => {
        const localPlanogram = this.normalizeStoredPlanogram(entity?.payload, entity?.id || String(id));
        const version = (localPlanogram.version || 1) + 1;
        const updatedPlanogram: LocalPlanogram = {
          ...localPlanogram,
          estado,
          version,
          fecha: new Date().toISOString(),
          otrasVersiones: true,
          localVersions: [
            {
              version,
              fechaCreacion: new Date().toISOString().slice(0, 10),
              comentario,
              usuarioCreacion: localPlanogram.usuario || 'local',
              cambios: [comentario],
              esVersionActual: true,
              estado
            },
            ...this.getLocalVersions(localPlanogram, String(id)).map((item) => ({ ...item, esVersionActual: false }))
          ]
        };

        return from(this.planogramIndexDbService.update(updatedPlanogram, String(id))).pipe(
          switchMap(() => {
            if (this.currentPlanogramSelected?.codigo === id) {
              this.setPalongramSelected(updatedPlanogram);
            }

            return of({ codigo: id, version });
          })
        );
      })
    );
  }

  private getLocalVersions(payload: unknown, id: string): PlanogramVersionItem[] {
    const localPlanogram = this.asLocalPlanogram(payload);
    return localPlanogram?.localVersions?.length
      ? localPlanogram.localVersions
      : this.createDefaultVersions({
          codigo: Number(id),
          estado: localPlanogram?.estado || PublicationStatusEnum.DRAFT,
          fecha: localPlanogram?.fecha,
          usuario: localPlanogram?.usuario
        });
  }

  private createDefaultVersions(planogram: Partial<LocalPlanogram>): PlanogramVersionItem[] {
    const fallbackDate = (planogram.fecha || new Date().toISOString()).slice(0, 10);
    const fallbackUser = planogram.usuario || 'local';

    return this.planogramLocalDataService.getDefaultPlanogramVersions().map((item, index) => ({
      ...item,
      version: index + 1,
      fechaCreacion: item.fechaCreacion || fallbackDate,
      usuarioCreacion: item.usuarioCreacion || fallbackUser,
      esVersionActual: index === 0,
      estado: index === 0 ? planogram.estado || item.estado : item.estado
    }));
  }

  private isEditablePlanogram(planogram: Planograma | null | undefined): boolean {
    return Boolean(planogram?.familias?.length && planogram?.reglas && planogram?.modulos);
  }

  private buildEditablePlanogramFromSummary(summaryItem: PlanogramsSummaryItem): Planograma {
    const fallbackPlanogram = this.cloneValue(this.planogramResponseMap(PLANOGRAMA));

    return {
      ...fallbackPlanogram,
      action: PlanogramCreateStateEnum.EDIT,
      codigo: summaryItem.codigo,
      numeroModulos: summaryItem.numeroModulos,
      geografia: summaryItem.geografia,
      estado: summaryItem.estado,
      familias: summaryItem.familias.map((familia) => ({
        ...familia,
        descripcionFamiliaOriginal: familia.descripcionFamiliaOriginal || familia.descripcionFamilia
      })),
      modulos: this.createSeedModules(summaryItem.numeroModulos)
    } as LocalPlanogram;
  }

  private asLocalPlanogram(payload: unknown): Partial<LocalPlanogram> | null {
    return payload && typeof payload === 'object' ? (payload as Partial<LocalPlanogram>) : null;
  }

  private needsSeedRepair(payload: unknown): boolean {
    return !this.hasValidSeedModules(this.asLocalPlanogram(payload));
  }

  private createSeedModules(numeroModulos: number): Planograma['modulos'] {
    const rackType = this.getSeedRackType();

    return Array.from({ length: numeroModulos }, (_value, index) => ({
      codigo: null,
      numeroOrden: index + 1,
      comentarios: [],
      comentariosBase: [],
      tipo: this.cloneValue(rackType),
      configuracion: {
        codigo: rackType.codigo,
        descripcion: rackType.descripcionLarga
      },
      libresConfig: {
        header: [{ id: 1, name: '' }],
        enCentimetros: false,
        multiple: false
      },
      agujeros: [],
      baseConfiguration: null,
      widthState: RACK_STATE.filter((f) => f.state === RackStateEnum.EMPTY)[0]
    }));
  }

  private getSeedRackType(): Planograma['modulos'][number]['tipo'] {
    const moduleRackType = RACKS.datos.items.find((rackType) => rackType.codigo === RackTypeEnum.MODULO_MMFF);

    if (moduleRackType) {
      return this.cloneValue({
        ...moduleRackType,
        base: null
      });
    }

    return {
      codigo: RackTypeEnum.MODULO_MMFF,
      esEntero: true,
      esPaletizado: false,
      numeroEspacio: 1,
      descripcionCorta: 'Módulo',
      descripcionLarga: 'Módulo',
      base: null,
      bases: null
    };
  }

  private hasValidSeedModules(localPlanogram: Partial<LocalPlanogram> | null): boolean {
    if (!localPlanogram?.modulos?.length) {
      return false;
    }

    return this.getTotalModuleSpace(localPlanogram.modulos) === localPlanogram.numeroModulos;
  }

  private getTotalModuleSpace(modulos: Planograma['modulos']): number {
    return modulos.reduce((total, modulo) => total + (modulo?.tipo?.numeroEspacio || 0), 0);
  }

  private cloneValue = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;
}
