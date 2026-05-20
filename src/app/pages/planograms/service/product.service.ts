/* eslint-disable complexity */
import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { GeographicScopeEnum, GeographicScopeTypes } from '@pages/planograms/model';
import {
  Agujeros,
  ExclusionesRequest,
  FamiliasSummary,
  InclusionesRequest,
  Modulo,
  Posiciones,
  ProductDetail,
  ProductImg,
  ProductItem,
  RuleRequest,
  Tornillo
} from 'app/api/models';
import { PlanogramLocalDataService } from 'app/core/service/planogram-local-data.service';
import { setImage } from 'app/core/store/actions/images.actions';
import { AppState } from 'app/core/store/app.reducer';
import { from, Observable, of, Subject } from 'rxjs';
import { map, pluck } from 'rxjs/operators';
import { GeographyRule } from '../model';
import { NewPlanogramService } from './new-planogram.service';

const PRODUCT_ID_PREFIX = 100000000000;
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private sendProductsToPalettObserver = new Subject<ProductItem[]>();
  private putProductsToPalettObserver = new Subject<ProductItem[]>();

  get sendProductsToPallet$(): Observable<ProductItem[]> {
    return this.sendProductsToPalettObserver.asObservable();
  }
  get putProductsToPallet$(): Observable<ProductItem[]> {
    return this.putProductsToPalettObserver.asObservable();
  }

  productImg: ProductImg | null;
  constructor(
    private planogramLocalDataService: PlanogramLocalDataService,
    private newPlanogramService: NewPlanogramService,
    private store: Store<AppState>
  ) {}

  setSendProductsToPallet(productList: ProductItem[]): void {
    this.sendProductsToPalettObserver.next(productList);
  }
  setPutProductsToPallet(productList: ProductItem[]): void {
    this.putProductsToPalettObserver.next(productList);
  }

  extractProductsFromModule = (modulos: Modulo): ProductItem[] => {
    const product: ProductItem[] = [];
    modulos.agujeros.forEach((agujero) => {
      if (agujero.posiciones) {
        product.push(...this.extractProductsFromPosition(agujero.posiciones));
      }
    });

    return product;
  };

  extractProductsFromSupport = (agujero: Agujeros): ProductItem[] => {
    const product: ProductItem[] = [];
    if (agujero.posiciones) {
      product.push(...this.extractProductsFromPosition(agujero.posiciones));
    }
    return product;
  };

  extractProductsFromPosition = (posiciones: Posiciones[]): ProductItem[] => {
    const product: ProductItem[] = [];
    if (posiciones.length) {
      posiciones.forEach((posicion) => {
        if (posicion.elementos) {
          // eslint-disable-next-line complexity
          posicion.elementos.forEach((e) => {
            if (e.tornillo !== null) {
              product.push({ ...e.tornillo });
            }
            if (e.grupoTornillos !== null) {
              if (e.grupoTornillos.alturas) {
                e.grupoTornillos.alturas.forEach((a) => {
                  if (a.posiciones) {
                    const productGroupe = this.extractProductsFromPosition(a.posiciones);
                    product.push(...productGroupe);
                  }
                });
              }
            }
          });
        }
      });
    }
    return product;
  };

  getTornillosFamilias(
    codPlanograma: number | null,
    esOchoAsterisco: boolean,
    familiesSelected: FamiliasSummary[],
    reglas: GeographyRule[],
    tornillosPl: number[],
    categoryId?: number | null
  ): Observable<Tornillo[]> {
    const ruleMap = this.rulesMap(reglas);
    const tornillosSelected = tornillosPl || [];

    if (categoryId) {
      return from(this.planogramLocalDataService.getStoreProductsByCategory(categoryId)).pipe(
        map((items) =>
          items
            .filter((product) => product.id > 0 && !tornillosSelected.includes(product.id))
            .map((product) => ({
              codigo: product.id,
              descripcion: product.displayName,
              descripcionCorta: product.shortName,
              estado: product.status,
              utd: product.unitPrice,
              variablesLogisticas: [],
              comentarios: [],
              esDuplicado: false,
              numApariciones: 1,
              imgFile: product.thumbnail || null
            }))
        )
      );
    }

    return from(this.planogramLocalDataService.getProducts()).pipe(
      pluck('datos', 'items'),
      map((m) =>
        m.map((t) => ({
          codigo: t.codigo,
          descripcion: t.descripcion,
          descripcionCorta: t.descripcionCorta,
          // duplicado: false,
          estado: t.estado,
          utd: t.utd,
          variablesLogisticas: t.variablesLogisticas || [],
          comentarios: [],
          esDuplicado: t.esDuplicado,
          numApariciones: t.numApariciones
        }))
      )
    );
  }

  getStoreCategoriesByFamily(familyId: number): Observable<Array<{ id: number; familyId: number; name: string }>> {
    return from(this.planogramLocalDataService.getStoreCategoriesByFamily(familyId));
  }

  getInformacionTornillo(
    codigo: number,
    codPlanograma: number | null,
    esOchoAsterisco: boolean,
    familiesSelected: FamiliasSummary[],
    reglas: GeographyRule[]
  ): Observable<ProductDetail> {
    const ruleMap = this.rulesMap(reglas);
    return from(this.planogramLocalDataService.getProductDetail(codigo)).pipe(map((m) => m.datos));
  }

  private rulesMap(reglas: GeographyRule[]): RuleRequest[] {
    const ruleRequest: RuleRequest[] = [];
    reglas.forEach((rule) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      const inclusiones: InclusionesRequest[] = [];
      rule.tiposAmbitosInclusion.forEach((tai) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        const inclusion: InclusionesRequest[] =
          tai.esTodo && tai.codigoAmbito !== GeographicScopeEnum.AGRUPADOR
            ? [{ codigo: null, tipoAmbito: tai.codigoAmbito, esTodo: tai.esTodo }]
            : tai.inclusiones.map((i) => {
                const scopeParam = this.getScopeParam(tai.codigoAmbito, i.codigo, tai.agrupadorGeografico);
                return { codigo: null, tipoAmbito: tai.codigoAmbito, esTodo: tai.esTodo, ...scopeParam };
              });
        inclusiones.push(...inclusion);
      });
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      const exclusiones: ExclusionesRequest[] = [];
      if (rule.tiposAmbitosExclusion) {
        rule.tiposAmbitosExclusion.forEach((tae) => {
          const exclusion: ExclusionesRequest[] = tae.exclusiones.map((e) => {
            const scopeParam = this.getScopeParam(tae.codigoAmbito, e.codigo, tae.agrupadorGeografico);
            return { codigo: null, tipoAmbito: tae.codigoAmbito, ...scopeParam };
          });
          exclusiones.push(...exclusion);
        });
      }
      ruleRequest.push({ codigo: rule.codigo, inclusiones, exclusiones });
    });
    // console.log(ruleRequest);
    return ruleRequest;
  }

  // eslint-disable-next-line complexity
  private getScopeParam(
    scope: GeographicScopeTypes,
    scopeValue: number,
    grogrphyGrouper: { codigo: number; descripcion: string } | null
  ) {
    let result = null;
    switch (scope) {
      case GeographicScopeEnum.AGRUPADOR:
        result = { agrupadorGeografico: grogrphyGrouper?.codigo };
        break;
      case GeographicScopeEnum.COMUNIDAD:
        result = { comunidadAutonoma: scopeValue };
        break;
      case GeographicScopeEnum.PROVINCIA:
        result = { provincia: scopeValue };
        break;
      case GeographicScopeEnum.BLOQUE:
        result = { bloqueLogistico: scopeValue };
        break;
      case GeographicScopeEnum.ZONA:
        result = { zonaComercial: scopeValue };
        break;
      case GeographicScopeEnum.CENTRO:
        result = { centro: scopeValue };
        break;
    }
    return result;
  }

  getImagenId = (productId: number): Observable<ProductImg> =>
    from(this.planogramLocalDataService.getProductImage(productId));

  setStorageImg(productId: number, productImg: ProductImg): void {
    localStorage.setItem(`${PRODUCT_ID_PREFIX + productId}`, JSON.stringify(productImg));
  }
  setStoreReduxImg(productId: number, productImg: ProductImg) {
    this.store.dispatch(setImage({ image: { codigo: PRODUCT_ID_PREFIX + productId, img: productImg } }));
  }

  getImagenIdUcml = (
    productId: number
  ): Observable<{
    file: string | null;
    fileName: string | null;
    mimeType: string | null;
  }> => from(this.planogramLocalDataService.getProductImage(productId));

  handledImageProduct(): Observable<{
    file: string | null;
    fileName: string | null;
    mimeType: string | null;
  }> {
    return of({ file: null, fileName: null, mimeType: null });
  }
}
